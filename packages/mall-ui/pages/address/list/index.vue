<!--
 * @Author: Tang Hao
 * @Date: 2023-12-01 14:16:49
 * @LastEditors: Tang Hao
 * @LastEditTime: 2024-01-12 17:37:19
 * @Description: 兑换成功
-->
<template>
  <view class="address">
    <view
      @tap="handleSetDefault(address)"
      class="address-item"
      v-for="(address, index) in addressData"
      :key="index"
    >
      <view class="user">
        <view class="name">{{ address.contactName }}</view>
        <view class="phone">{{ address.contactPhone }}</view>
      </view>
      <view class="address-info"
        >{{ address.districtCode }}{{ address.detailedAddress }}</view
      >
      <view class="option">
        <view class="option-item" @tap.stop="handleDefault(address)">
          <view
            :class="
              address.defaultAddress
                ? 'default-address default'
                : 'default-address'
            "
          ></view>
          默认地址
        </view>
        <view class="option-item">
          <view class="option-item" @tap.stop="handleEdit(address)">
            <view class="icon eidt"></view>
            编辑
          </view>
          &nbsp;&nbsp;&nbsp;&nbsp;
          <view class="option-item" @tap.stop="handleDelete(address)">
            <view class="icon del"></view>
            删除
          </view>
        </view>
      </view>
    </view>

    <view 
      v-if="!addressData.length && customerType == 'consumer'" 
      class="no-scan-record-red">
      <view class="img" />
    </view>

    <view 
      v-if="!addressData.length && customerType != 'consumer'" 
      class="no-scan-record">
      <view class="img" />
      暂无数据
    </view>
  </view>
</template>

<script>
import Taro from "@tarojs/taro";
import "./index.scss";

export default {
  name: "product-success",
  components: {},
  props: {
    addressData: {
      type: Array,
      default: () => [],
    },
    customerType: {
      type: String,
      default: "terminal",
    }
  },
  data() {
    return {};
  },
  created() {},
  methods: {
    // 编辑
    handleEdit(data) {
      this.$emit("edit", data);
    },
    // 修改默认地址
    handleDefault(data) {
      this.$emit("modifyDefault", data);
    },
    // 删除
    handleDelete(data) {
      this.$emit("delete", data);
    },
    // 选择一个收货地址作为常用地址
    handleSetDefault(data) {
      this.$store.commit('selectAddress', data)
      Taro.navigateBack()
    }
  },
};
</script>
