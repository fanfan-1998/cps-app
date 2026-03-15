<!--
 * @Author: chenlei
 * @Date: 2021-08-17 14:44:51
 * @LastEditors: Tang Hao
 * @LastEditTime: 2024-01-19 11:23:02
 * @Description:
-->
<template>
  <bm-layout title="费用审核" :header="true">
    <div class="wallet">
      <bm-scroll-view
        ref="scrollView"
        :data-source-url="url"
        :default-params="params"
      >
        <template v-slot="{ data }">
          <at-tabs
            :current="current"
            :tab-list="tabList"
            :on-click="handleClick"
          >
            <at-tabs-pane :current="current" :index="0">
              <bm-scroll-view v-if="current === 0">
                <wallet-list
                  :data="data"
                  @change="changeData"
                  :isAll="isAll"
                  :current="current"
                />
              </bm-scroll-view>
            </at-tabs-pane>
            <at-tabs-pane :current="current" :index="1">
              <bm-scroll-view v-if="current === 1">
                <wallet-list
                  :data="data"
                  @change="changeData"
                  :isAll="isAll"
                  :current="current"
                />
              </bm-scroll-view>
            </at-tabs-pane>
            <at-tabs-pane :current="current" :index="2">
              <bm-scroll-view v-if="current === 2">
                <wallet-list
                  :data="data"
                  @change="changeData"
                  :isAll="isAll"
                  :current="current"
                />
              </bm-scroll-view>
            </at-tabs-pane>
          </at-tabs>
        </template>
      </bm-scroll-view>
      <div class="bottom" v-if="current === 0">
        <view class="bottom-content">
          <div class="radio-box">
            <view
              :class="ischeckedAll ? 'radio-checked radio' : 'radio-none radio'"
              @tap="changAllStatus()"
            ></view>
            <span>全选</span>
          </div>
          <div class="button-box">
            <view class="button back" @tap="clickButton('back')">驳回</view>
            <view class="button pass" @tap="clickButton('pass')">通过</view>
          </div>
        </view>
      </div>
    </div>
    <bm-modal
      :visible="visible"
      :height="150"
      ok-text="确认"
      ok-cancel="取消"
      :content="`确认 ${type} 所选中的 ${count} 条待审核费用记录吗?`"
      :on-cancel="onCancel"
      :on-ok="onOk"
      title="提示"
    >
    </bm-modal>
    <bm-toast
      :isOpened="isSuccess"
      :text="text"
      status="success"
      :duration="2000"
      :image="image"
      hasMask
      :onClose="onCloseToast"
    />
  </bm-layout>
</template>

<script>
import { cost } from "@/api";
import Taro from "@tarojs/taro";
import WalletList from "./list/index.vue";
import request from "@/utils/request";
import "./index.scss";

export default {
  name: "CostDetail",
  components: {
    "wallet-list": WalletList,
  },
  data() {
    let date = new Date();
    let year = date.getFullYear();
    let month = date.getMonth() + 1;
    let str = `${year}-${month > 9 ? "" : "0"}${month}`;

    return {
      url: `${cost.VERIFY_LIST}`,
      current: 0,
      dataList: [], //子组件往上传的值
      tabList: [{ title: "待审核" }, { title: "已通过" }, { title: "已驳回" }],
      params: {
        reviewStatus: "1",
        dealerCode: Taro.getStorageSync("userInfo").participatorCode,
      },
      isAll: true,
      ischeckedAll: true,
      type: "",
      count: "",
      visible: false,
      checkList: [],
      isSuccess: false,
      image: require("../../../assets/images/submit-success.png"),
      text: "",
    };
  },
  created() {
    console.log(Taro.getStorageSync("userInfo"));
  },
  methods: {
    handleClick(value) {
      this.current = value;
      this.params.reviewStatus = `${value + 1}`;
      this.$refs.scrollView.reload(this.params);
    },
    // 接受子组件改变值
    changeData(val) {
      const list = val.filter((a) => a.ischecked === true);
      this.dataList = val;
      this.ischeckedAll = val.every((a) => a.ischecked === true);
      this.checkList = list;
      this.count = list.length;
      if (this.ischeckedAll) {
        this.isAll = true;
      }
    },
    // 点击全选
    changAllStatus() {
      this.isAll = !this.isAll;
    },
    // 点击按钮
    clickButton(type) {
      if (this.checkList.length === 0) {
        return Taro.showToast({
          title: "请至少勾选一条数据",
          icon: "none",
          duration: 3000,
        });
      }
      if (type === "back") {
        this.type = "驳回";
      } else {
        this.type = "通过";
      }
      this.visible = !this.visible;
      this.count = this.checkList.length;
    },
    // 弹框点击确认
    async onOk() {
      this.visible = !this.visible;
      let _params = {
        ...this.params,
        ids: this.checkList.map((a) => a.id),
      };
      if (this.type === "通过") {
        _params = {
          ..._params,
          reviewStatus: 2,
        };
        const res = await request.post(cost.VERIFY_APPROVAL, _params);
        if (res) {
          this.isSuccess = true;
          this.text = "已通过";
          this.handleClick(1);
        }
        this.$refs.scrollView.reload(this.params);
      }
      if (this.type === "驳回") {
        _params = {
          ..._params,
          reviewStatus: 3,
        };
        const res = await request.post(cost.VERIFY_APPROVAL, _params);
        if (res) {
          this.isSuccess = true;
          this.text = "已驳回";
          this.handleClick(2);
        }
        this.$refs.scrollView.reload(this.params);
      }
    },
    // 弹框取消
    onCancel() {
      this.visible = !this.visible;
    },
    // 提交成功弹框关闭事件
    onCloseToast() {
      this.isSuccess = false;
    },
  },
};
</script>
