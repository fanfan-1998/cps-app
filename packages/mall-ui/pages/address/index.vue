<!--
 * @Author: Tang Hao
 * @Date: 2023-12-01 14:16:49
 * @LastEditors: Tang Hao
 * @LastEditTime: 2024-01-19 14:31:35
 * @Description: 兑换成功
-->
<template>
  <bm-layout title="收货地址管理" :header="true" class="mall-address-page">
    <bm-scroll-view
      ref="scrollView"
      :data-source-url="url"
      :default-params="searchParams"
      :onDataSourses="getData"
    >
      <template v-slot="{ data }">
        <view class="list">
          <List
            @edit="handleEditAddress"
            @modifyDefault="handleModifyDefault"
            @delete="handleDelete"
            :address-data="data"
            :customerType='customerType'
          ></List>
        </view>
      </template>
    </bm-scroll-view>

    <view class="footer">
      <view @tap="handAddAddress" 
      :class="customerType == 'consumer' ? 
        'bm-button bm-button-linear bm-button-linear-red' : 
        'bm-button bm-button-linear'"  
        >新增收货地址</view
      >
    </view>

    <view v-if="addressDialog" class="add-address-dialog">
      <view class="address-content">
        <view class="header">新增收货地址</view>
        <view class="content">
          <view class="row">
            <span class="title">收货人</span>
            <input
              :value="form.contactName"
              @input="(e) => handleInput('contactName', e)"
              placeholder="收货人姓名"
              class="input"
            />
          </view>
          <view class="row">
            <span class="title">手机号码</span>
            <input
              :value="form.contactPhone"
              @input="(e) => handleInput('contactPhone', e)"
              placeholder="收货人手机号"
              class="input"
              maxlength="11"
            />
          </view>
          <view class="row flex-start">
            <span class="title">选择地区</span>
            <view class="location" @tap="handleSelectAddress">
              {{ form.districtCode || "点击选择" }}
              <view class="location-icon"></view>
            </view>
          </view>
          <view class="row flex-start">
            <span class="title">详细地址</span>
            <view class="textarea-container">
              <textarea
                :value="form.detailedAddress"
                @input="(e) => handleInput('detailedAddress', e)"
                placeholder-style="height: 46rpx;padding-top: 18rpx"
                placeholder="如街道、门牌号、小区、乡镇、村等"
                :auto-height="true"
                class="textarea"
              />
            </view>
          </view>
          <view class="row row-default">
            <label
              class="set-default"
              @tap="form.defaultAddress = !form.defaultAddress"
            >
              <view
                :class="
                  form.defaultAddress
                    ? 'default-address default'
                    : 'default-address'
                "
              ></view>
              设为默认地址
            </label>
          </view>
          <view 
            @tap="handleSaveLocation" 
            :class="customerType == 'consumer' ? 
              'bm-button bm-button-linear bm-button-linear-red' : 
              'bm-button bm-button-linear'"  
            >保存</view
          >
        </view>
        <view @tap="addressDialog = false" class="close"></view>
      </view>
    </view>
  </bm-layout>
</template>

<script>
import Taro from "@tarojs/taro";
import "./index.scss";
import List from "./list";
import request from "@/utils/request"; // 这里的request 是指向的引用模块的request
import { mall } from '../../main'
import {
  Layout,
  ScrollView
} from "bm-ui/components";
import { selectAddress } from '@/utils/common'

export default {
  name: "product-success",
  components: {
    'bm-layout': Layout,
    'bm-scroll-view': ScrollView,
    List,
  },
  props: {
    customerType: {
      type: String,
      default: "terminal",
    }
  },
  data() {
    return {
      url: mall.USER_ADDRESS_LIST,

      addressDialog: false,
      form: {
        contactName: "",
        contactPhone: "",
        defaultAddress: false,
        detailedAddress: "",
        districtCode: "",
        districtName: "",
        customerCode: "",
      },
      searchParams: {
        customerCode: "",
      },

      dialogType: "add",
    };
  },
  created() {
    const user = Taro.getStorageSync("userInfo");
    this.searchParams.customerCode = user.participatorCode;
    this.form.customerCode = user.participatorCode;
  },
  methods: {
    // 新增按钮
    handAddAddress() {
      this.addressDialog = true;
      this.dialogType = "add";
    },
    // 选择地址
    async handleSelectAddress() {
      const location = await selectAddress()
      this.form.districtName = location.address
      this.form.districtCode = location.address
    },
    // 保存地址信息
    handleSaveLocation() {
      const phoneReg = /^1[23456789]\d{9}$/;
      if (phoneReg.test(this.form.contactPhone)) {
        const data = {
          ...this.form,
        };
        const url =
          this.dialogType === "add"
            ? mall.ADD_USER_ADDRESS
            : mall.EDIT_USER_ADDRESS;
        const method = this.dialogType === "add" ? "post" : "patch";
        request[method](url, data).then((response) => {
          this.addressDialog = false;
          // 清空数据
          this.form.contactName = "";
          this.form.contactPhone = "";
          this.form.detailedAddress = "";
          this.form.districtName = "";
          this.form.districtCode = "";
          this.form.defaultAddress = false;

          this.$refs.scrollView.getList({ current: 1, page: 1 });
        });
      } else {
        Taro.showToast({
          title: "联系电话格式有误",
          icon: "none",
          duration: 3000,
        });
      }
    },
    // 绑定输入
    handleInput(str, e) {
      const { value } = e.detail;
      this.form[str] = value;
    },
    // 编辑
    handleEditAddress(data) {
      this.form = {
        customerCode: this.form.customerCode,
        contactName: data.contactName,
        contactPhone: data.contactPhone,
        detailedAddress: data.detailedAddress,
        districtName: data.districtCode,
        districtCode: data.districtCode,
        defaultAddress: data.defaultAddress,
        id: data.id,
      };
      this.dialogType = "edit";
      this.addressDialog = true;
    },
    // 切换默认地址
    handleModifyDefault(data) {
      const postData = {
        customerCode: this.form.customerCode,
        contactName: data.contactName,
        contactPhone: data.contactPhone,
        detailedAddress: data.detailedAddress,
        districtName: data.districtCode,
        districtCode: data.districtCode,
        defaultAddress: true,
        id: data.id,
      };
      const url = mall.EDIT_USER_ADDRESS;
      const method = "patch";
      request[method](url, postData).then((response) => {
        this.$refs.scrollView.getList({ current: 1, page: 1 });
      });
    },
    // 删除收货地址
    handleDelete(data) {
      const _this = this;
      Taro.showModal({
        title: "提示",
        content: "确认删除当前地址？",
        success: function (res) {
          if (res.confirm) {
            request
              .delete(mall.DELETE_USER_ADDRESS + '?ids=' + data.id)
              .then((response) => {
                _this.$store.commit('deleteUsedAddress', data)
                _this.$refs.scrollView.getList({ current: 1, page: 1 });
              });
          }
        },
      });
    },
    getData(data) {
      this.$store.commit('setUserAddressList', data)
    }
  },
};
</script>
