<!--
 * @Author: yuanshengsong
 * @Date: 2021-09-14 14:05:28
 * @LastEditTime: 2021-12-04 15:02:18
 * @LastEditors: liyang
 * @Description: 兑换确认
-->
<template>
  <div class="confirm-container">
    <view class="address-container" @tap="toAddress" v-if="isAddress">
      <image class="icon-left" :src="image.location" />
      <div v-if="addressInfo.receiveName" class="content">
        <div class="top">
          <span>{{ addressInfo.receiveName }}</span>
          <span class="phone">{{ addressInfo.receivePhone }}</span>
        </div>
        <div class="bottom">
          <span>{{ addressInfo.detailAddres }}</span>
        </div>
      </div>
      <div v-else class="content">
        <div class="top">请添加您的收货信息</div>
      </div>
      <image class="icon-right" :src="image.right" />
    </view>
    <div class="product-list">
      <div v-for="(item, index) in dataSource" :key="item.id" class="list-item">
        <img :src="item.imagePath" alt="" />
        <div class="content">
          <div class="intro">
            {{ item.name }}
          </div>
          <div class="bottom">
            <div class="input-box">
              <at-input-number
                :width="200"
                :min="1"
                :step="1"
                :value="item.nums"
                :on-change="(val) => handleNumberChange(val, index)"
                :on-blur="(e) => onBlur(e, index)"
              />
            </div>
            <div class="price">{{ item.price }}积分</div>
          </div>
        </div>
      </div>
    </div>
    <div class="bottom-confirm">
      <div class="content">
        <div class="total-left">
          <div>共计 {{ count }} 件</div>
          <div>
            合计<span class="integral"> {{ total }} 积分</span>
          </div>
        </div>
        <view class="button" @tap="clickButton">确认兑换</view>
      </div>
    </div>
    <bm-modal
      :visible="visible"
      :height="120"
      ok-text="确认"
      ok-cancel="取消"
      content="是否确认兑换?"
      :on-cancel="onCancel"
      :on-ok="onOk"
      title="提示"
    />
  </div>
</template>
<script>
import "./index.scss";
import "taro-ui-vue/dist/style/components/input-number.scss";
import "taro-ui-vue/dist/style/components/icon.scss";
import Taro from "@tarojs/taro";
import { order, address } from "@/api";
import request from "@/utils/request";
import { isEmpty } from "@/utils/common";
export default {
  name: "Confirm",
  data() {
    return {
      image: {
        location: require("../../assets/images/address-conversion-confirm.png"),
        right: require("../../assets/images/arrow-right.png"),
      },
      dataSource: [],
      count: 0,
      total: 0,
      currentIndex: "",
      addressInfo: {},
      visible: false,
      submitnum: 1,
      isAddress: false // 是否显示地址
    };
  },
  created() {
    // 设置收获地址
    let {
      router: { params },
    } = Taro.getCurrentInstance();
    if (params.addressItem) {
      const _addressInfo = JSON.parse(params.addressItem);
      this.addressInfo = {
        ..._addressInfo,
        detailAddres: `${_addressInfo.poiPlace} ${_addressInfo.street}`,
      };
    } else {
      this.getAddress();
    }
    this.dataSource = Taro.getStorageSync("settleProductList");
    // type 0-实物，1-虚拟，2-红包，3-费用
    this.isAddress =  this.dataSource[0]?.type == 0;
    if (this.dataSource.length > 0) {
      this.getTotal();
    }
  },
  methods: {
    // 去地址管理
    toAddress() {
      Taro.navigateTo({
        url: "/views/address/index",
      });
    },
    // 点击兑换
    clickButton() {
      if (!this.addressInfo.id) {
        return Taro.showToast({
          title: "收货地址不能为空",
          icon: "none",
          duration: 1000,
        });
      }
      if (this.dataSource.some((a) => a.nums === 0)) {
        return Taro.showToast({
          title: "请确保商品数量大于0",
          icon: "none",
          duration: 1000,
        });
      }
      this.submitnum = 1;
      this.visible = true;
    },
    // 获取地址
    async getAddress() {
      const url = address.ADDRESSLIST;
      const res = await request.get(url);
      let newRes = res && res !== true ? res : [];
      if (!isEmpty(newRes)) {
        let addressInfo = newRes.find((a) => a.isDefault == 1) || {};
        if (isEmpty(addressInfo)) {
          addressInfo = newRes[0];
        }
        this.addressInfo = {
          ...addressInfo,
          detailAddres: `${addressInfo.province} ${addressInfo.city} ${addressInfo.district} ${addressInfo.street}`,
        };
      }
    },
    // 监听输入框变化
    handleNumberChange(val, index) {
      this.dataSource[index].nums = val;
      this.getTotal();
    },
    onBlur(e, index) {
      if (!Number(e.detail.value)) {
        this.dataSource[index].nums = 1;
        this.getTotal();
      }
    },
    // 获取当前点击的元素
    getItem(index) {
      this.currentIndex = index;
    },
    // 计算总数和总价格
    getTotal() {
      let count = 0;
      let total = 0;
      this.dataSource.forEach((a) => {
        count += Number(a.nums);
        total += Number(a.nums) * a.price;
      });
      this.count = count;
      this.total = total;
    },

    // 创建订单
    async createOrder() {
      const url = order.CREATE_ORDER;
      const _parmas = {
        addressId: this.addressInfo.id,
        totalPrice: this.total,
        goodsList: this.dataSource.map((a) => {
          return {
            id: a.id,
            name: a.name,
            number: a.nums,
            pictureForList: a.pictureForCarouselArray,
            goodsType: a.type,
          };
        }),
      };
      const res = await request.post(url, _parmas);
      if (res) {
        this.goPage();
        // 清除购物车
        this.$store.commit("setCarts", []);
      }
    },
    // 去兑换结果页
    goPage() {
      Taro.showToast({
        title: "兑换成功",
        icon: "none",
        duration: 1000,
      });
      setTimeout(() => {
        Taro.navigateTo({
          url: "/views/result/index",
        });
      }, 1500);
    },
    onCancel() {
      this.visible = false;
    },
    onOk() {
      this.visible = false;
      console.log('提交次数1111111111');
      this.submitnum === 1 && this.createOrder();
      this.submitnum += 1;
    },
  },
};
</script>
