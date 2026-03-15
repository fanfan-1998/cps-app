<!--
 * @Author: 冯杰
 * @Date: 2021-08-17 14:44:51
 * @LastEditors: chenlei
 * @LastEditTime: 2021-09-30 13:59:25
 * @Description: 收货地址管理
-->
<template>
  <bm-layout
    class="bm-address-wrapper"
    title="收货地址管理"
    :header="true"
    :on-back="onBack"
  >
    <at-card
      v-for="(listData, index) in list"
      :key="index"
    >
      <view
        class="topstyle"
        @tap="() => goPage(2, listData)"
      >
        <view class="name">
          {{ listData.receiveName }}
          <span class="phone"> {{ listData.receivePhone }} </span>
        </view>
        <view class="address">
          {{
            listData.province +
              " " +
              listData.city +
              " " +
              listData.district +
              " " +
              listData.street
          }}
        </view>
      </view>
      <at-divider />
      <view class="bottomstyle">
        <view class="default">
          <view class="radio-box">
            <view
              class="radio"
              @tap="() => setDefaultAddress(listData)"
            >
              <bm-icon
                v-show="listData.isDefault === 1"
                type="bm-a-xuanze-xuanzhong-gouwuche1x"
              />
              <view
                v-if="listData.isDefault === 0"
                class="radio-border"
              />
            </view>

            <view :class="`text ${listData.isDefault && 'text-action'}`">
              设为默认
            </view>
          </view>
        </view>
        <view class="buttonstyle">
          <view
            class="spanButton"
            @tap="() => editAddress(listData)"
          >
            <bm-icon type="bm-a-bianji1x" /><span>编辑</span>
          </view>
          <view
            class="spanButton spanButton-delete"
            @tap="() => delAddress(listData.id)"
          >
            <bm-icon type="bm-delete" /><span>删除</span>
          </view>
        </view>
      </view>
    </at-card>
    <at-button
      type="primary"
      circle
      :on-click="moduleOpen"
      class="addButton"
    >
      新增收货地址
    </at-button>
    <bm-modal
      :visible="clickOpen"
      :height="620"
      :closable="false"
      :mask-closable="true"
      ok-text="保存"
      :on-cancel="() => onModal('one', 0)"
      :on-ok="() => onModal('one', 1)"
      :title="modalTitle"
    >
      <view class="bm-form">
        <view
          v-for="(item, ruleIndex) in rule"
          :key="ruleIndex"
          class="form-item"
        >
          <view class="form-item-control">
            <view class="form-item-control-row">
              <view class="form-item-control-label">
                {{ item.title }}:
              </view>
              <view
                :class="`form-item-control-input form-item-control-${item.type}`"
              >
                <view class="form-item-control-flex">
                  <input
                    v-if="item.type === 'input' && item.props.type !== 'code'"
                    class="control"
                    :maxlength="
                      item.props.maxlength ? item.props.maxlength : 50
                    "
                    :type="
                      item.props.type === 'phone'
                        ? 'number'
                        : item.props.type || 'text'
                    "
                    :placeholder="item.props.placeholder"
                    :value="address.addAddress[item.field]"
                    @input="
                      (event) => handleChange({ item, ruleIndex, event })
                    "
                  >
                  <view
                    v-if="item.type === 'location'"
                    class="picker"
                    @tap="() => goPage(1)"
                  >
                    <view class="picker-item">
                      <view
                        v-show="!address.addAddress[item.field]"
                        class="picker-item-placeholder"
                      >
                        {{ item.props.placeholder }}
                      </view>
                      <view
                        v-show="address.addAddress[item.field]"
                        class="picker-item-value"
                      >
                        {{ address.addAddress[item.field] }}
                      </view>
                      <bm-icon
                        class="picker-item-icon"
                        type="bm-a-dingweidizhi1x"
                      />
                    </view>
                  </view>
                  <view
                    v-if="item.type === 'radio'"
                    class="radio-warpper"
                  >
                    <view
                      v-for="(i,ids) in item.props.dataSourse"
                      :key="ids"
                      class="radio-item"
                    >
                      <view
                        :class="(address.addAddress[item.field] == i.value && address.addAddress[item.field] !=='0') || (list && list.length === 0) ? 'radio-checked img':'img'"
                        @tap="()=>handleRadioChange({ item, ruleIndex,event:i.value})"
                      />
                      <view v-if="typeof i.label !== 'undefined'">
                        {{ i.label }}
                      </view>
                    </view>
                  </view>
                </view>
              </view>
            </view>
          </view>
        </view>
      </view>
    </bm-modal>
    <bm-modal
      :visible="deleteVisible"
      :height="80"
      :on-cancel="() => onModal('two', 0)"
      :on-ok="() => onModal('two', 1)"
      :closable="false"
      title="提示"
      content="确认删除？"
    />
  </bm-layout>
</template>

<script>
import Taro from "@tarojs/taro";
import request from "@/utils/request.ts";
import address from "@/api/address.ts";
import { mapState } from "vuex";
import "./index.scss";

export default {
  name: "Address",
  data() {
    return {
      deleteVisible: false,
      modalTitle: '新增收货地址',
      // 新增编辑表单数据
      rule: [
        {
          type: "input",
          field: "receiveName",
          value: undefined,
          title: "收货人",
          validate: [{ required: true, message: "请输入收货人" }],
          props: {
            placeholder: "请输入收货人",
            maxlength: 10,
          },
        },
        {
          type: "input",
          field: "receivePhone",
          value: undefined,
          title: "手机号码",
          validate: [
            { required: true, message: "请输入联系电话" },
            {
              pattern: /^1[23456789]\d{9}$/,
              message: "请输入正确的手机号",
            },
          ],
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
          validate: [{ required: true, message: "请选择地区" }],
          props: {
            placeholder: "请选择地区",
          },
        },
        {
          type: "input",
          field: "street",
          value: undefined,
          title: "详细地址",
          validate: [{ required: true, message: "请输入详细地址" }],
          props: {
            placeholder: "请输入详细地址",
            maxlength: 50,
          },
        },
        {
          type: "radio",
          field: "isDefault",
          value: "0",
          title: "设为默认",
          validate: [{ required: false, message: "请选择" }],
          props: {
            dataSourse: [
              {
                value: "1"
              }
            ],
          },
        },
      ],
      clickOpen: false,
      list: [],
      id:'',
    };
  },
  computed: mapState({
    address: (state) => state.address,
    app: (state) => state.app,
  }),
  mounted() {
    this.getAddressList();
    let {
      router: { params },
    } = Taro.getCurrentInstance();

    if (params.module) {
      this.clickOpen = Boolean(params.module);
      const {
        latlng: { lat, lng },
        poiPlace,
        poiaddress,
      } = this.app.location;
      this.$store.commit("addAddress", { poiPlace, street: poiaddress });
    }
  },
  methods: {
    radioChange(prames){
      const { item, ruleIndex } = prames;
      console.log('address.addAddress==',this.address)

    },
    onBack() {
      Taro.redirectTo({
        url: "/views/confirm/index",
      });
    },
    // 设置默认地址
    setDefaultAddress(data) {
      this.$store.commit("addAddress", {
        ...data,
        isDefault: "1",
      });
      this.onModal("one", 1, true);
    },
    // 获取地址数据list
    async getAddressList() {
      const result = await request.get(address.ADDRESSLIST);
      if (result && result !== true) {
        this.list = result.map((res) => {
          res.poiPlace =
            (res.province || "") +
            (" " + res.city || "") +
            (" " + res.district || "");
          return res;
        });

        // 地址列表为空时，设置为默认
        if(this.list && this.list.length === 0) {
          this.$store.commit("addAddress", { isDefault: "1" });
        }
      }
    },
    // 删除 按钮事件
    delAddress(id) {
      this.deleteVisible = true;
      this.id = id
    },
    // 编辑 按钮事件
    editAddress(data) {
      this.modalTitle = '编辑收货地址'
      this.clickOpen = true;
      this.$store.commit("addAddress", { ...data });
    },
    // 新增 按钮事件
    moduleOpen() {
      this.modalTitle = '新增收货地址'
      this.clickOpen = true;
      this.$store.commit("initAddress");
    },
    // 表单每个控件事件
    handleChange(prames) {
      const { item, event } = prames;
      this.$store.commit("addAddress", {
        [item.field]: event.target ? event.target.value : event,
      });
    },
    // 单个radio事件
    handleRadioChange(prames) {
      const { item } = prames;
      console.log("address.addAddress>>",this.address.addAddress);
      let value = this.address.addAddress[item.field];
      this.$store.commit("addAddress", {
        [item.field]: value === '0' ? '1' : '0'
      });
    },
    // 表单校验
    regRule() {
      let ruleItem;
      let status = false;
      this.rule.forEach((v) => {
        const { required, message } = v.validate[0] || {};
        if (required) {
          if (
            [undefined, null, ""].includes(this.address.addAddress[v.field])
          ) {
            if (!status) ruleItem = { ...v, message };
            status = true;
          } else {
            // 遍历validate校验规则
            v.validate.forEach((valItem) => {
              if (
                valItem.pattern &&
                valItem.pattern !== "" &&
                !valItem.pattern.test(this.address.addAddress[v.field])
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
        console.log("当前控件对象校验>>>>>", ruleItem);
        Taro.showToast({
          title: message || props?.placeholder,
          icon: "none",
          duration: 1000,
        });
        return false;
      }
      return true;
    },
    // 弹出框确认取消事件
    async onModal(type, i, hideToast) {
      const _this = this;
      if (type === "one") {
        if (i) {
          const isSubmit = _this.regRule();
          if (isSubmit) {
            console.log(";onOk>>>>", isSubmit, _this.address.addAddress);
            const addAddress = _this.address.addAddress;
            const par = {
              city: addAddress.poiPlace.split(" ")[1], //市,
              district: addAddress.poiPlace.split(" ")[2], //县,
              province: addAddress.poiPlace.split(" ")[0], //省,
              isDefault: addAddress.isDefault.toString(), //是否默认,
              receiveName: addAddress.receiveName, //姓名,
              receivePhone: addAddress.receivePhone, //手机号,
              street: addAddress.street, //详细地址
            };
            if (_this.address.addAddress.id) {
              const res = await request.patch(address.EDIT_ADDRESS, {
                ...par,
                id: _this.address.addAddress.id,
              });
              if (res) {
                _this.onCancel("编辑成功", hideToast);
              }
            } else {
              const res = await request.post(address.ADD_ADDRESS, par);
              if (res) {
                _this.onCancel("新增成功", hideToast);
              }
            }
          }
        } else {
          _this.clickOpen = false;
        }
      }
      if (type === "two") {
        if (i) {
          request.delete(address.DELETE_ADDRESS + this.id).then((res) => {
            if (res) {
              _this.list = [];
              _this.getAddressList();
              _this.deleteVisible = false
              Taro.showToast({
                title:'删除成功',
                icon:'none'
              })
            }
          });
        } else {
          _this.deleteVisible = false;
        }
      }
    },
    onCancel(title, hideToast) {
      if (!hideToast) {
        Taro.showToast({
          title,
          icon: "none",
          duration: 1000,
        });
      }
      this.deleteVisible = false;
      this.clickOpen = false;
      setTimeout(() => {
        Taro.redirectTo({
          url: "/views/address/index?",
        });
      }, 1000);
    },
    goPage(type, addressItem) {
      if (type == 1) {
        Taro.navigateTo({ url: "/views/location/index" });
      }
      if(type == 2) {
        // const addressItem = this.list.find(v => v.isDefault == 1);
        Taro.redirectTo({ url: `/views/confirm/index?addressItem=${JSON.stringify(addressItem)}` });
      }
    },
  },
};
</script>
