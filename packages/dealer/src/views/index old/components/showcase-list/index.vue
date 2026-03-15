<!--
 * @Author: chenlei
 * @Date: 2021-08-10 10:22:32
 * @LastEditors: Tang Hao
 * @LastEditTime: 2023-07-28 10:47:14
 * @Description:
-->
<template>
  <div class="showcase-list">
    <div class="title-line">
      <div class="showcase-list-title">
        <span class="sp1" />
        <span class="sp2">{{ config.title }}</span>
        <span class="sp3" />
      </div>
      <view class="record" @tap="() => goPage(1)">
        <div v-if="config.name === 'integral'">
          更多<bm-icon type="bm-right-line" />
        </div>
      </view>
    </div>

    <div
      v-if="config.name === 'profit' || config.name === 'task'"
      class="showcase-list-box"
    >
      <div
        v-for="action in config.actions"
        :key="action.label"
        class="showcase-list-action"
      >
        <view
          v-if="typeof action.value !== 'undefined'"
          class="p1"
          @tap="() => handleOnClick(action.path)"
        >
          <!-- <bm-form-text :value="action.value" :money="true" v-if="action.label !== '积分'"></bm-form-text> -->
          <span>{{ action.value }}</span>
        </view>
        <view
          v-if="typeof action.className !== 'undefined'"
          :class="action.className"
          @tap="() => handleOnClick(action.path)"
        />
        <div class="p2">
          {{ action.label }}
        </div>
      </div>
    </div>

    <div v-if="config.name === 'integral'" class="showcase-list-integral">
      <div v-for="item in config.data" :key="item.id" class="wrap">
        <view @tap="() => goPage(3, item)">
          <view class="p1-box">
            <img class="p1" :src="item.imagePath" mode="aspectFit" />
          </view>
          <div class="p2">
            {{item.title}}
          </div>
          <div class="label-box">
            <div class="label">
              <!-- {{ item.typeName + "商品" }} -->
              <bm-form-text :value="item.type" dictCode="goodsTypes" />
            </div>
          </div>
        </view>
        <div class="p3">
          <div class="sp1">
            {{ item.integral }}
            <span>积分</span>
          </div>
          <image class="sp2" :src="addCartImg" @tap="() => addCart(item)" />
        </div>
      </div>
    </div>
    <view
      v-if="config.name === 'integral'"
      class="package-box"
      @tap="() => goPage(2)"
    >
      <view class="number">
        {{ getAllNum }}
      </view>
      <image class="package" :src="packageImg" />
    </view>
    <bm-modal
      :visible="visible"
      ok-text="去签署"
      :on-cancel="onCancel"
      :on-ok="onOk"
      title="提示"
      :closable="false"
      content="您还未签署分利协议，不能进行商品扫码"
    />
  </div>
</template>
<script>
import Taro from "@tarojs/taro";
import request from "@/utils/request";
import { agreement } from "@/api";
import { mapState } from "vuex";
import "./index.scss";
import { getOpenId } from "@/utils/common";

export default {
  props: {
    config: {
      type: Object,
      default: () => {
        return {
          name: "",
          title: "",
          actions: [],
        };
      },
    },
  },
  data() {
    return {
      addCartImg: require("../../../../assets/images/index/add-cart@2x.png"),
      packageImg: require("../../../../assets/images/index/package.png"),
      visible: false
    };
  },
  computed: mapState({
    getAllNum() {
      return this.$store.getters.allNum;
    },
  }),
  methods: {
    async handleOnClick(path) {
      this.$store.commit("clearScanResults");
      if (typeof path !== "undefined" && path !== "") {
        if (path === "/views/scan/index" || path === "/views/channel/index") {
          // 判断是否签署协议
          const isSign = await request.get(agreement.SIGN_SING);
          if (isSign) {
            this.$store.commit("clearScanResults");
            // Taro.navigateTo({
            //   url: path,
            // });
            Taro.setStorageSync("isEndScan", true);
            if (process.env.TARO_ENV === "weapp") {
              Taro.navigateTo({
                url: path,
              });
            } else {
              if (path === "/views/scan/index") {
                window.location.href = `${window.location.origin}/dealer/scan`
              } else {
                Taro.navigateTo({
                  url: path,
                });
              }
            }
            this.visible = false;
          } else {
            this.visible = true;
          }
          return;
        }
        // if (path === "/views/wallet/index") {
        //   getOpenId({ path: "/dealer/wallet" });
        //   return;
        // }
        Taro.navigateTo({
          url: path,
        });
      }
    },
    onOk() {
      Taro.navigateTo({
        url: "/views/agreement/index",
      });
    },
    onCancel() {
      this.visible = false;
    },
    addCart(item) {
      Taro.showToast({
        title: "添加成功",
        icon: "none",
        duration: 3000,
      });
      setTimeout(() => {
        this.$store.commit("addCart", item);
      }, 1000);
    },
    getUrl() {
      if (process.env.NODE_ENV === "development") {
        return "http://192.168.0.123:8081/mall/blank/";
      }
      return "https://cpsdev.biz-united.com.cn/mall/blank/";
    },
    goPage(type, item) {
      let path = "/views/index/index";
      // 购物车
      if (type === 2) {
        path = "/views/car/index";
      }
      // 商品详情
      if (type === 3) {
        path = `/views/details/index?id=${item.id}`;
      }

      const params = { path, type: 'dealer' };
      const navtitle = "积分商城";
      Taro.navigateTo({
        // 跳转到webview页面
        url: `/views/webview/index?nav=${navtitle}&url=${this.getUrl()}&params=${JSON.stringify(
          params
        )}`,
      });
    },
  },
};
</script>
