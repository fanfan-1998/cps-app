<template>
  <bm-layout
    title="退货记录"
    :header="true"
  >
    <div class="sales-return-detail">
      <div class="sales-return_box">
        <div class="title">
          您已完成退货单创建！<span v-if="info">详情：</span>
        </div>
        <div
          v-if="info"
          class="sales-return-detail_card"
        >
          <div><span>商品名称</span><span>数量</span></div>
          <div
            v-for="(i, key) in info.detailList"
            :key="key"
          >
            <span>{{ i.productName }}</span><span>X{{ i.quantity + i.codeType }}</span>
          </div>
        </div>
      </div>
      <div
        v-if="info"
        class="sales-return_box"
      >
        <div class="title">
          其它信息：
        </div>
        <div class="sales-return-detail_card">
          <div>
            <span>单号</span><span>{{ info.returnCode }}</span>
          </div>
          <div>
            <span>出库时间</span><span>{{ info.returnDate }}</span>
          </div>
          <div>
            <span>操作人</span><span>{{ info.createName }}</span>
          </div>
        </div>
      </div>
      <div
        class="page-button-box"
        @click="backHome"
      >
        <div class="button-sxg">
          返回首页
        </div>
      </div>
    </div>
  </bm-layout>
</template>

<script>
import Taro from "@tarojs/taro";
import "./index.scss";
import request from "../../../utils/request";

export default {
  name: "Index",
  data() {
    return {
      info: null,
    };
  },
  onLoad(options) {
    this.getData(options.id);
  },
  methods: {
    async getData(id) {
      console.log(id);
      if(!id) return
      const res = await request.get("/crm-octm/v1/octm/product/return/" + id);

      this.info = {
        ...res,
      };
    },
    backHome() {
      Taro.reLaunch({
        url: "/pages/index/index",
      });
    },
  },
};
</script>

<style scoped></style>
