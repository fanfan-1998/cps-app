<!--
 * @Author: Tang Hao
 * @Date: 2023-05-23 10:02:36
 * @LastEditors: Tang Hao
 * @LastEditTime: 2024-02-28 10:47:19
 * @Description: 
-->
<template>
  <bm-layout title="填写地址" :header="true" class="box">
    <radio-group>
      <view v-for="(item, index) in addressObj" :key="index">
        <view class="address-box">
          <!-- <view class="circle-button"></view> -->
          <view class="address-item">
            <view>
              <radio class="radio" @tap="handleRadio(item)" :checked="item.selectState"></radio>
            </view>
            <view class="item-info">
              <view class="address-item-right">
                <view class="info" @tap="handleOpenModal(item, 2)">
                  <view class="light">
                    <view class="contact">
                      {{ item.receiveName }} 
                      {{ item.receivePhone }}
                      <span class="defult-span"
                        v-if="item.defaultAddrFlag == 1">默认</span>
                    </view>
                    <view class="detailed">
                      {{ item.provinceName + item.cityName + item.districtName + item.daileAddress}}
                    </view>
                   
                  </view>
                  <view class="right">
                    <image @tap.stop="handleOpenModal(item, 1)" :src="imagesBaseUrl + '/edit-icon-2.png'" class="right-icon"></image>
                  </view>
                </view>
              </view>
              <view class="line"></view>
              <view class="adr-button">
                <view class="button-item">
                  <view class="item-radio">
                    <view v-if="item.defaultAddrFlag != 1" 
                      @tap="radioChange(item.id)" class="simulation"></view>
                    <view 
                      v-if="item.defaultAddrFlag == 1"
                      class="simulation checked"></view>
                    <view class="button-text">设为默认</view>
                  </view>
                </view>
                <view class="button-right">
                  <view class="button-item" @tap="handleDel(item.id)">
                    <image :src="imagesBaseUrl + '/delete@2x.png'" class="icon"></image>
                  </view>
                </view>
              </view>
            </view>
          </view>
        </view>
      </view>
    </radio-group>
    <view class="fixed-circle" @tap="handleOpenModal(item, 0)">+</view>
    <view class="fixed-button">
      <view @tap="handleEnter()">
        <view class="bm-button bm-button-linear">确认</view>
      </view>
    </view>

    <!-- 新增/修改地址 模态框 -->
    <Modal v-if="this.$store.state.gift.isModal" @getAddress="getAddress"></Modal>
  </bm-layout>
</template>

<script>
import Taro from "@tarojs/taro";
import request from "@/utils/request";
import { gift } from "../../../api";
import "./index.scss";
import { mapState } from "vuex";
import { getBaseUrl } from "../../../utils/common";
import Modal from "./component/modal/index.vue";
import { log } from "console";

const { GET_USER_ADDRESS, CHANGE_USER_ADDRESS, SELECT_ADDRESS } = gift; // 资源签收列表
export default {
  name: "resourse_index",
  components: {
    Modal,
  },
  data() {
    return {
      itemOBJ: {},
      imageData: "",
      addressObj: {},
      selected: "",
      imagesBaseUrl: process.env.IMAGES_BASE_URL
    };
  },
  computed: mapState({
    form: (state) => state.form,
  }),
  // 首先从路由参数中获取到current参数，如果存在则赋值给current变量。接下来，调用getData方法加载资源列表数据，并更新tabList数组中对应标签页的标题。
  mounted() { },
  onLoad(option) {
    const item = option;
    this.itemOBJ = item;
    this.getAddress();
  },
  watch: {},
  methods: {
    // 选择地址
    handleRadio(item) {
      this.addressObj.forEach((a) => {
        a.selectState = false;
        item.selectState = true;
      });
      // 找到被选中的地址
      this.selectedItem = this.addressObj.find((a) => a.selectState == true);
      console.log('this.selectedItem :>> ', this.selectedItem);
    },
    // 获取地址list
    async getAddress() {
      let res = await request.get(GET_USER_ADDRESS, { id: this.itemOBJ.id });
      this.addressObj = res.records;
      this.addressObj.forEach((item) => {
        item.selectState = false;
      });
    },
    // 打开模态框
    handleOpenModal(item, type) {
      this.$store.commit("setModalType", type);
      if (item) {
        this.$store.commit("setAddressInfo", item);
      }

      this.$store.commit("openModal");
    },
    // 返回
    handelBack() {
      Taro.navigateTo({
        url: "/views/gift/index",
      });
    },
    // 修改默认地址
    radioChange(selectedItemId) {
      const _this = this;
      // 询问是否修改默认地址，确定修改之后执行下面代码
      Taro.showModal({
        title: "提示",
        content: "是否修改默认地址为选中地址",
        success: function (res) {
          if (res.confirm) {
            _this.addressObj.forEach((item) => {
              if (item.id == selectedItemId) {
                item.defaultAddrFlag = 1;
              } else {
                item.defaultAddrFlag = 0;
              }
            });
            _this.changeAddress(selectedItemId);
          }
        },
      });
    },
    // 修改默认地址
    async changeAddress(selectedItemId) {
      let params = this.addressObj.find((item) => item.id == selectedItemId);
      await request.patch(CHANGE_USER_ADDRESS, params);
    },
    // 删除地址
    handleDel(id) {
      const _this = this;
      Taro.showModal({
        title: "提示",
        content: "是否删除选中地址",
        success: function (res) {
          if (res.confirm) {
            request.delete(CHANGE_USER_ADDRESS + `?idList=${id}`).then(() => {
              _this.getAddress();
            });
          }
        },
      });
    },
    // 确认地址
    handleEnter() {
      let item = this.selectedItem
      if (item) {
        let params = {
          receiveAddressId: item.id,
          giftInfoId: this.itemOBJ.id
        }
        let res = request.post(SELECT_ADDRESS, params)
        if (res) {
          Taro.redirectTo({
            url: "/views/gift/index?current=2",
          });
        }
      }
    }
  },
};
</script>
