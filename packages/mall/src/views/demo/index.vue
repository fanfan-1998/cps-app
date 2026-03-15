<!--
 * @Author: chenlei
 * @Date: 2021-08-17 14:44:51
 * @LastEditors: Please set LastEditors
 * @LastEditTime: 2021-11-12 10:35:50
 * @Description:
-->
<template>
  <view>
    <view @tap="click"> 点击 </view>
    <bm-modal
      :visible="visible"
      ok-text="去签署"
      :on-cancel="onCancel"
      :on-ok="onOk"
      title="提示"
      :closable="false"
      content="您还未签署分利协议，不能进行商品扫码"
    />
  </view>
</template>

<script>
import "./index.scss";

export default {
  name: "Demo",
  data() {
    return {
      visible: false,
      num: 11111111111,
    };
  },
  methods: {
    click() {
      this.visible = true;
    },
    onCancel(e) {
      this.visible = false;
    },
    onOk() {
      this.visible = false;
    },
  },
};
</script>
