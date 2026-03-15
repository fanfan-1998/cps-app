<!--
 * @Author: kasuie
 * @Date: 2022-10-12 18:27:39
 * @LastEditors: FengJie
 * @LastEditTime: 2022-10-15 16:14:16
 * @Description: 
-->
<template>
  <div class="content">
    <!--clientManage/pages/addClient/terminal/checkExist/index.wxml-->
    <div class="top-bg" />
    <div class="container step_1">
      <card-title
        title="终端信息"
        title-color="#333"
      >
        <div class="list">
          <div class="required">
            *
          </div>
          <image
            src="./assets/images/terminal.png"
            class="list-icon"
          />
          <div class="list-left">
            终端名称：
          </div>
          <input
            v-model="formData.name"
            class="list-right"
            placeholder-class="color-999"
            placeholder="请输入终端名称"
            data-key="name"
            @input="getValue($event, 'name')"
          >
        </div>
        <div class="list">
          <image
            src="./assets/images/address.png"
            class="list-icon"
          />
          <div class="list-left">
            终端地址：
          </div>
          <div class="list-right">
            {{ formData.addressDetail || "" }}
          </div>
          <!-- <image
            v-if="formData.addressDetail == null"
            src="./assets/images/refresh.png"
            class="icon-refresh"
            @click="reLocation()"
          /> -->
          <div
            class="icon-refresh"
            @click="openMap"
          >
            <at-icon
              value="map-pin"
              size="30"
              color="blue"
            />
          </div>
        </div>
        <div class="list">
          <div class="required">
            *
          </div>
          <image
            src="./assets/images/code.png"
            class="list-icon"
          />
          <div class="list-left">
            营业执照注册号：
          </div>
          <input
            v-model="formData.code"
            class="list-right"
            placeholder-class="color-999"
            placeholder="请输入营业执照注册号"
            data-key="code"
            @input="getValue($event, 'code')"
          >
        </div>
      </card-title>
    </div>

    <!-- 底部按钮 -->
    <div class="bottom-cover" />
    <div class="bottom">
      <div
        :class="['bottom-btn', !canClick ? 'bottom-btn-disabled' : '']"
        @click="next"
      >
        下一步
      </div>
    </div>

    <!-- 提示弹窗 -->
    <AtToast
      :is-opened="toastOpened"
      :text="toastText"
    />
    <!-- 地图弹窗 -->
    <dealer-map
      :open-map="mapOpen"
      @setLocation="setLocation"
      @closeMap="closeMap"
    />
  </div>
</template>
<script>
import CardTitle from "./components/card-title.vue";
import { AtToast  } from "taro-ui-vue";
import { getPosition } from "@/utils/util";
import Taro from "@tarojs/taro";
import './index.scss';
import dealerMap from "../location"
export default {
  components: {
    CardTitle,
    AtToast,
    dealerMap,
  },
  data() {
    return {
      addressDetail: "四川省成都市武侯区武侯祠大街264号",
      code: "",
      name: "",
      formData: {
        name: "",
        addressDetail: null,
        code: ""
      },
      latitude: "",
      longitude: "",
      flag: true,
      canClick: false, // 能否点击下一布按钮
      client: null, // 上一页带入的客户信息
      toastOpened: false, // 是否展示提示
      toastText: "", // 轻提示信息
      mapOpen:false
    };
  },
  mounted () {
    this.reLocation();
  },
  methods: {
    /**
     * @description: 
     * @param {*} detail 事件对象
     * @param {*} type 字段名
     */    
    getValue: function ({ detail }, type) {
      this.formData[type] = detail.value;
      let { name, addressDetail, code } = this.formData;
      if (name && addressDetail && code) {
        this.canClick = true;
      } else {
        this.canClick = false;
      }
    },
    /**
     * @description: 验证表单
     */    
    checkForm: function () {
      let { name, addressDetail, code } = this.formData;
      if (!name) {
        this.toastText = "请输入终端名称";
        this.toastOpened = true;
        return false;
      }
      if (!addressDetail) {
        this.toastText = "请输入终端地址";
        this.toastOpened = true;
        return false;
      }
      if (!code) {
        this.toastText = "请输入营业执照注册号";
        this.toastOpened = true;
        return false;
      }
      return true;
    },
    /**
     * @description: 点击下一步
     */    
    next: function () {
      if (!this.checkForm()) return false;
      let { name, addressDetail, code } = this.formData;
      let params = {
        terminalName: name,
        licenseRegisterNumber: code,
      };
      let msg = {
        ...params,
        latitude: this.latitude,
        longitude: this.longitude,
        terminalAddress: addressDetail,
        amapId: this.amapId,
      };
      Taro.navigateTo({
        url:
          "/views/mdm-terminal/next/index?msg=" +
          JSON.stringify(msg),
      });
    },
    /**
     * @description: 定位地址
     */    
    reLocation: function () {
        if(this.flag) {
            this.flag = false;
            // 获取位置
            getPosition((succ)=>{
                console.log('成功回调', succ);
                if(!this.latitude&&!this.longitude){
                  // 设置详细地址
                  const { province, city, district, street, streetNumber } = succ.addressComponents || {};
                  this.formData.addressDetail = province + city + district + street + streetNumber
                  // 获取经纬度
                  const {lat, lng} = succ.position;
                  this.latitude = lat;
                  this.longitude = lng;
                  this.flag = true;
                  let { name, addressDetail, code } = this.formData;
                  if(name != "" && addressDetail != "" && code != "") {
                    this.canClick = true;
                  }
                }else{
                  return false
                }
                
            },(err)=>{
                this.flag = true;
                console.log('失败回调',err);
            })
        }else {
            this.toastText = "定位地址中...";
            this.toastOpened = true;
        }
    },
    /**
     * 打开地图
    */
    openMap(){
      this.mapOpen = true
    },
    /**
     * 地图数据返回
     * @info Object
    */
    setLocation(info){
      this.formData.addressDetail = info.poiPlace +info.poiaddress
      this.latitude = info.latlng.lat
      this.longitude = info.latlng.lng
      this.mapOpen = false
    },
    /**
     * 关闭地图
    */
    closeMap(){
      this.mapOpen = false
    },
  },
};
</script>
