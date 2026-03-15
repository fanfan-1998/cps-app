<template>
  <bm-layout title="附近门店" :header="true">
    <div class="shop-nearby">
      <div class="search-content">
        <div class="search-row-input">
          <input
            v-model="keyWord"
            placeholder="请输入终端编码、名称"
            type="text"
            @confirm="beforeSearch"
          >
          <div @click="beforeSearch">
            <i class="iconfont bm-search" />
            <span>查询</span>
          </div>
        </div>
      </div>
      <div class="shop-nearby-box">
        <div class="shop-nearby-card" v-for="(i, index) in shopList" :key="index">
          <div class="shop-nearby-card_title flex">
            <span class="flex">
              <image
                class="iocn6"
                src="../../../assets/images/iocn6.png"
                lazy-load="false"
                binderror=""
                bindload=""
              />
              {{ i.terminalName }}</span
            ><span class="title_label">距离{{ i.distanceBetween }}米</span>
          </div>
          <div class="shop-nearby-card_row">{{ i.terminalAddress }}</div>
          <div class="shop-nearby-card_row black">
            <p>
              <span class="label">
                <image
                  class="icon7"
                  src="../../../assets/images/icon7.png"
                  binderror=""
                  bindload=""
                />
                联系人:</span
              ><span>{{ i.shopkeeperName }}</span>
            </p>
            <p>
              <span class="label">
                <image
                  class="icon7"
                  src="../../../assets/images/icon8.png"
                  binderror=""
                  bindload=""
                />
                联系电话:</span
              ><span>{{ i.shopkeeperPhone }}</span>
            </p>
          </div>
          <div class="item-card-button flex">
            <div
              v-if="type === 'view'"
              class="button-sxg"
              @click="makePhoneCall(i.shopkeeperPhone)"
            >
              联系门店
            </div>
            <div
              v-else
              class="button-sxg"
              @click="
                goPage(
                  '/views/productAllot/puts-in-storage-confirm/index?operationType=add', i
                )
              "
            >
              调入
            </div>
          </div>
        </div>
      </div>
    </div>
  </bm-layout>
</template>

<script>
import request from "../../../utils/request";
import Taro from "@tarojs/taro";
import "./index.scss";
import { getScanLocation } from "../../../utils/common";
export default {
  name: "index",
  data() {
    return {
      keyWord: "",
      shopList: [{}],
      addressInfo: {},
      type: "",
      allowRequest: true
    };
  },
  onLoad(options) {
    this.type = options.type;
  },
  async onShow() {
    await getScanLocation();
    this.addressInfo = this.$store.state.app.location;
    await this.getShopListData();
  },
  methods: {
    beforeSearch() {
      this.getShopListData();
    },
    makePhoneCall(phone) {
      Taro.makePhoneCall({
        phoneNumber: phone,
        complete: (res) => {
          console.log(res);
        },
      });
    },

    async getShopListData() {
      if(!this.allowRequest) return;
      this.allowRequest = false;
      Taro.showLoading({title: "加载中...."});
      const res = await request.get(
        "/crm-mdm/v1/terminal/terminal/findTerminalByLngAndLat",
        {
          currentLat: this.addressInfo.latitude,
          currentLng: this.addressInfo.longitude,
          terminalCode: Taro.getStorageSync("terminalVoItem").terminalCode,
          distance: 5,
          keyWord: this.keyWord,
        }
      );
      this.allowRequest = true;
      this.shopList = res;
      Taro.hideLoading();
      console.log(res);
    },

    /**
     * 跳转页面
     */
    goPage(url, data) {
      Taro.navigateTo({
        url,
        success: (res) => {
          res.eventChannel.emit("getTerminalData", data)
        }
      });
    },
  },
};
</script>

<style scoped></style>
