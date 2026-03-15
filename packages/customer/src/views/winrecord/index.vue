<!--
 * @Author: chenlei
 * @Date: 2021-08-12 17:08:46
 * @LastEditors: liyang
 * @LastEditTime: 2021-12-14 17:12:23
 * @Description:
-->
<template>
  <bm-layout class="winrecord-wrapper" title="中奖记录" :header="true">
    <view class="winrecord-list">
      <bm-title
        class="list-item"
        :title="item.activityName"
        v-for="(item, index) in dataSourse"
        :key="index"
        :onClick="() => goPage(item)"
      >
        <template v-slot:headerRight>
          <view class="record-status">
            <bm-form-text :value="item.shipmentStatus" dictCode="sendStatus" />
          </view>
        </template>
        <view class="content">
          <view class="row" v-for="(i, ind) in rule" :key="ind">
            <view v-if="i.type === 'line'" class="line-box">
              <view class="line-wrap">
                <view class="line bm-line-solid"></view>
                <view class="left-cir"></view>
                <view class="right-cir"></view>
              </view>
            </view>
            <view class="row-item" v-if="i.type !== 'line' && !i.hidden">
              <view class="left">{{ i.title || "-" }} </view>
              <view :class="`right ${i.colorType}`">
                <bm-form-text
                  v-if="i.type === 'select'"
                  :value="item[i.field]"
                  :dictCode="i.dictCode"
                />
                <view v-if="i.type !== 'select'">{{
                  item[i.field] || "-"
                }}</view>
              </view>
            </view>
          </view>
        </view>
        <view class="footer" v-if="item.shipmentStatus == '2'">
          <view class="button" @tap="() => clickSure(item)">点击确认</view>
        </view>
      </bm-title>
    </view>
    <bm-modal
      :height="100"
      width="70%"
      title="提示"
      content="是否确认收货？"
      :visible="visible"
      :closable="false"
      :onCancel="() => onModal('one', 0)"
      :onOk="() => onModal('one', 1)"
      ok-text="确认"
      cancel-text="取消"
    />
  </bm-layout>
</template>

<script>
import Taro from "@tarojs/taro";
import request from "@/utils/request";
import "./index.scss";
import { turntable } from "@/api";
export default {
  name: "Winrecord",
  data() {
    return {
      visible: false,
      submitnum: 1,
      dataSourse: [],
      dataSourseItem: {},
      rule: [
        {
          title: "奖品等级",
          field: "prizeLevelName",
        },
        { title: "奖品名称", field: "productName" },
        { title: "数量", field: "quantity" },
        {
          title: "中奖时间",
          field: "createTime",
        },
        { title: "中奖流水号", field: "code" },
        { type: "line" },
        { title: "收件人", field: "name" },
        { title: "手机号", field: "phone" },
        { title: "收货地址", field: "address" },
      ],
    };
  },
  created() {
    this.getList();
  },
  methods: {
    async getList() {
      const res = await request.get(turntable.RECORD_LIST, {
        page: 1,
        size: 2000,
      });
      if (res && res !== true) {
        const data = res.records || [];
        this.dataSourse = data.map((v) => {
          const province = v.province || "";
          const city = v.city || "";
          const region = v.region || "";
          const address = v.address || "";
          return {
            ...v,
            address: province + city + region + address,
          };
        });
      }
    },
    //确认收获
    async harvest() {
      Taro.navigateTo({ url: "/views/address/index" });
      // const {} = this.dataSourseItem;
      // const res = await request.post(turntable.HARVEST, {});
      // if (res) {
      //   this.getList();
      // }
    },
    onModal(type, i) {
      this.visible = false;
      if (type === "one") {
        if (i) {
          this.submitnum === 1 && this.harvest();
          this.submitnum += 1;
        }
      }
    },
    goPage(item) { },
    clickSure(item) {
      this.visible = true;
      this.submitnum = 1;
      this.dataSourseItem = item;
    },
  },
};
</script>
