<!--
 * @Author: liyang
 * @Date: 2021-08-17 14:44:51
 * @LastEditors: Tang Hao
 * @LastEditTime: 2023-08-25 10:23:45
 * @Description: 填写地址
-->
<template>
  <bm-layout class="address-wrapper" title="填写地址" :header="true">
    <view class="address-box">
      <view class="address">
        <view class="address-form bm-form">
          <bm-title title="请输入您的基本信息">
            <view class="bm-list">
              <bm-list-item
                :icon="item.icon"
                v-for="(item, index) in rule"
                :key="index"
                :lineType="
                  index !== 1 && rule.length !== index + 1 ? 'solid' : ''
                "
                :rightLineType="index === 1 ? 'dashed' : ''"
              >
                <input
                  v-if="item.type === 'input'"
                  class="control"
                  :type="item.props.type"
                  :placeholder="item.props.placeholder"
                  :maxlength="item.props.maxlength || 50"
                  :value="app.address[item.field]"
                  @input="(event) => handleChange({ item, event })"
                />
                <!-- 地图选择省市区 -->
                <!-- <view
                  class="picker"
                  v-if="item.type === 'location'"
                  @tap="() => goPage(1)"
                >
                  <view class="picker-item">
                    <view
                        class="picker-item-placeholder"
                        v-show="!app.address[item.field]"
                        >{{ item.props.placeholder }}</view
                      >
                      <view
                        class="picker-item-value"
                        v-show="app.address[item.field]"
                      >
                        {{ app.address[item.field] }}
                      </view>
                      <image
                        class="picker-item-icon"
                        src="../../assets/images/turntable/location@2x.png"
                      />
                  </view>
                </view> -->
                <!-- 下拉式选择省市区 -->
                <view
                  class="picker"
                  v-if="item.type === 'location'"
                >
                  <view class="picker-item">
                    <picker
                      mode="multiSelector"
                      :value="multiIndex"
                      @change="onChange"
                      @columnchange="onColumnChange"
                      :range="addressMulti"
                    >
                      <view
                        class="picker-item-placeholder"
                        v-show="!app.address[item.field]"
                        >{{ item.props.placeholder }}</view
                      >
                      <view
                        class="picker-item-value"
                        v-show="app.address[item.field]"
                      >
                        {{ app.address[item.field] }}
                      </view>
                      
                    </picker>
                    <image
                        class="picker-item-icon"
                        src="../../assets/images/turntable/location@2x.png"
                      />
                  </view>
                </view>
              </bm-list-item>
            </view>
          </bm-title>
        </view>
      </view>
      <view class="footer">
        <view class="bm-button bm-button-linear" @tap="submit"> 确认 </view>
      </view>
    </view>
  </bm-layout>
</template>

<script>
import Taro from "@tarojs/taro";
import request from "@/utils/request.ts";
import { mapState } from "vuex";
import { turntable } from "@/api";
import "./index.scss";
import { getUrlPrames } from "@/utils/common";

export default {
  name: "Address",
  data() {
    return {
      // 新增编辑表单数据
      rule: [
        {
          type: "input",
          field: "name",
          value: undefined,
          title: "收货人",
          validate: [{ required: true, message: "请输入收货人姓名" }],
          icon: "bm-contacts",
          props: {
            placeholder: "请输入收货人姓名",
            maxlength: 10,
          },
        },
        {
          type: "input",
          field: "phone",
          value: undefined,
          title: "手机号码",
          validate: [
            { required: true, message: "请输入手机号码" },
            {
              pattern: /^1[23456789]\d{9}$/,
              message: "请输入正确的手机号",
            },
          ],
          icon: "bm-address-book",
          props: {
            type: "phone",
            maxlength: 11,
            placeholder: "请输入手机号码",
          },
        },
        {
          type: "location",
          field: "poiPlace",
          value: undefined,
          title: "选择地区",
          validate: [{ required: true, message: "请选择所在地区" }],
          icon: "bm-diqu",
          props: {
            placeholder: "所在地区(省、市、区、街道)",
          },
        },
        {
          type: "input",
          field: "poiaddress",
          value: undefined,
          title: "详细地址",
          validate: [{ required: true, message: "请输入详细地址" }],
          icon: "bm-location",
          props: {
            placeholder: "详细地址",
            maxlength: 50,
          },
        },
      ],

      // <!-- 下拉式选择省市区
      multiIndex: [0, 0, 0],
      addressMulti: [],
      addressMultiJson: [],
      multiIndex: [0, 0, 0],
      province: [],
      city: [],
      district: [],
      key: "regionName",
      address: "",
      poiPlace: "",
      // -->
    };
  },
  computed: mapState({
    app: (state) => state.app,
  }),
  mounted() {
    this.getProvince();
  },
  methods: {
    // <!-- 下拉式选择省市区
    // 获取行政区域
    async getRegion(params, level) {
      const url = "/mdm/mdmRegionController/pageList";
      const res = await request.post(url, {
        parentCode: params ? params.regionCode : "00",
      });
      if (res) {
        const regionList = res.data.map((a) => {
          return {
            parentCode: a.parentCode,
            regionCode: a.regionCode,
            regionName: a.regionName,
          };
        });
        return regionList;
      }
    },
    //获取省份
    async getProvince() {
      const province = await this.getRegion();
      this.addressMultiJson[0] = province.map((v) => {
        return v.regionName;
      });
      this.province = province;
      this.getCity(province[0]);
    },
    // 获取城市
    async getCity(params, cityIndex) {
      const city = await this.getRegion(params);
      this.addressMultiJson[1] = city.map((v) => {
        return v.regionName;
      });
      this.city = city;
      if (typeof cityIndex !== "undefined") {
        return this.getDistirct(city[cityIndex]);
      }
      this.getDistirct(city[0]);
    },
    // 获取区
    async getDistirct(params) {
      const district = await this.getRegion(params);
      this.addressMultiJson[2] = district.map((v) => {
        return v.regionName;
      });
      this.district = district;
      this.$nextTick(() => {
        this.addressMulti = JSON.parse(JSON.stringify(this.addressMultiJson));
        // console.log('this.addressMultiJson==',this.addressMultiJson)
      });
    },
    // picker改变
    onChange(val) {
      console.log(val);
      console.log("地理数据", this.province, this.city, this.district);
      const value = val.detail.value;
      const poiPlace = `${this.addressMulti[0][value[0]]} ${
        this.addressMulti[1][value[1]]
      } ${this.addressMulti[2][value[2]]}`;
      this.$store.commit("setAddAddress", {
        provinceCode: this.province[value[0]].regionCode,
        province: this.province[value[0]].regionName,
        cityCode: this.city[value[1]].regionCode,
        city: this.city[value[1]].regionName,
        regionCode: this.district[value[2]].regionCode,
        region: this.district[value[2]].regionName,
        poiPlace
      });
    },
    // picker行改变
    onColumnChange(val) {
      if (val.detail.value !== null) {
        const column = val.detail.column;
        const index = val.detail.value;
        this.multiIndex[column] = index;
        let params = {};
        if (column === 0) {
          params = this.province[index];
          this.multiIndex[1] = 0;
          this.multiIndex[2] = 0;
          this.getCity(params);
        }
        if (column === 1) {
          this.multiIndex[2] = 0;
          params = this.city[index];
          this.getDistirct(params);
        }
      }
    },
    //  -->


    
    // 表单校验
    regRule() {
      let ruleItem;
      let status = false;
      this.rule.forEach((v) => {
        const { required, message } = v.validate[0] || {};
        if (required) {
          if ([undefined, null, ""].includes(this.app.address[v.field])) {
            if (!status) ruleItem = { ...v, message };
            status = true;
          } else {
            // 遍历validate校验规则
            v.validate.forEach((valItem) => {
              if (
                valItem.pattern &&
                valItem.pattern !== "" &&
                !valItem.pattern.test(this.app.address[v.field])
              ) {
                if (!status) ruleItem = { ...v, message: valItem.message };
                status = true;
              }
            });
          }
        }
      });
      if (ruleItem) {
        const { props, message } = ruleItem; // 当前控件对象校验
        Taro.hideLoading()
        Taro.showToast({
          title: message || props?.placeholder,
          icon: "none",
          duration: 3000,
        });
        return false;
      }
      return true;
    },
    handleChange(prames) {
      const { item, event } = prames;
      this.$store.commit("setAddAddress", {
        [item.field]: event.target ? event.target.value : event,
      });
    },
    async submit() {
      const isSubmit = this.regRule();
      const { code } = getUrlPrames();
      if (isSubmit) {
        const address = this.app.address;
        const par = {
          city: address.poiPlace.split(" ")[1], //市,
          region: address.poiPlace.split(" ")[2], //县,
          province: address.poiPlace.split(" ")[0], //省,
          name: address.name, //姓名,
          phone: address.phone, //手机号,
          address: address.terminalAddress, //详细地址
          code,
        };
        console.log("xxxxxxxx", par);
        const res = await request.post(turntable.ADD_ADRESS, par);
        if (res) {
          Taro.hideLoading()
          Taro.showToast({
            title: "操作成功",
            icon: "none",
            duration: 3000,
          });
          setTimeout(() => {
            this.goPage(2);
          }, 1000);
        }
      }
    },
    goPage(type) {
      if (type == 1) {
        Taro.navigateTo({ url: "/views/location/index" });
        // let path = "/customer/address";
        // if (process.env.TARO_ENV === "weapp") {
        //   path = "/views/address/index";
        // }
        // window.location.href = `https://apis.map.qq.com/tools/locpicker?search=1&type=1&radius=2000&mapdraggable=1&zoom=16&radius=2000&backurl=${
        //   window.location.origin
        // }${path}&key=${process.env.LOCATION_APIKEY}&referer=${"blackpink"}`;
      }
      if (type == 2) {
        Taro.redirectTo({ url: `/views/winrecord/index` });
      }
    },
  },
};
</script>
