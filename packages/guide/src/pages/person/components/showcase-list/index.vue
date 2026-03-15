<template>
  <div>
    <view class="showcase-box">
      <view class="link-list">
        <view
          class="link-item-earnings"
          @tap="(e) => handleOnClick('/views/wallet/index', e)"
        >
          <view class="red-packet"></view>
          <view class="earnings-number"><span>¥</span> {{ balance }}</view>
          <view class="link-text">红包</view>
        </view>
        <view class="link-item-earnings" @tap="(e) => handleOnClick('/views/wallet/detail/index', e)">
          <view class="integral"></view>
          <view class="earnings-number"><span>¥</span> {{ incoming }}</view>
          <view class="link-text">今日收益</view>
        </view>
      </view>
    </view>
  </div>
</template>

<script>
import Taro from "@tarojs/taro";
import request from "@/utils/request";
import { home, agreement, person, gift, scan } from "@/api";
import { mapState } from "vuex";
import "./index.scss";
import { getOpenId, setPrecision } from "@/utils/common";
export default {
  name: "showcase-list",
  data() {
    return {
      balance: "0.00",
      incoming: "0.00",
      visible: false,
    };
  },
  mounted: async function () {
    // this.getGoodList()
  },
  methods: {
    async getData() {
      // 获取卡券/红包/积分数据
      let result = await request.get(scan.SCAN_CODE_REWARD);
      let incoming = await request.get(scan.TODAT_REWARD);
      if (result) {
        const redpacket = result.find((item) => item.rewardType == "redpacket");
        this.balance = setPrecision(redpacket.number || 0);
      }
      if (incoming) {
        const redpacket = incoming.find((item) => item.rewardType == "redpacket");
        this.incoming = redpacket ? setPrecision(redpacket.number || 0) : '0.00';
      }
    },
    async getGoodList() {
      const res = await request.get(home.GOOODS_LIST, { page: 1, size: 4 });
      const data =
        res && res !== true
          ? res.records.map((v) => {
              return {
                ...v,
                title: v.name,
                imagePath: v.pictureForList || img1,
                integral: v.price || 0,
              };
            })
          : [];
      this.options[1].data = data;
    },
    getUrl() {
      if (process.env.NODE_ENV === "development") {
        return "http://192.168.0.123:8081/mall/blank/";
      }
      return "https://cpsdev.biz-united.com.cn/mall/blank/";
    },
    goPage(type, item) {
      debugger;
      let path = "/pages/index/index";
      // 购物车
      if (type === 2) {
        path = "/views/car/index";
      }
      // 商品详情
      if (type === 3) {
        path = `/views/details/index?id=${item.id}`;
      }
      const { loginUserToken, userPhone } = this.userInfo;
      const { mallInfos } = this.app;
      const params = {
        path,
        type: "terminal",
        userInfo: {
          loginUserToken,
          userPhone,
          userType: "weapp",
        },
        mallInfos: {
          integrals: {
            num: mallInfos?.integrals?.num || 0,
          },
        },
        carts: [],
      };
      const navtitle = "积分商城";
      Taro.navigateTo({
        // 跳转到webview页面
        url: `/views/webview/index?nav=${navtitle}&url=${this.getUrl()}&params=${JSON.stringify(
          params
        )}`,
      });
    },
    // 兑换按钮
    addCart(item) {
      // Taro.showToast({
      //   title: "添加成功",
      //   icon: "none",
      //   duration: 1000,
      // });
      // setTimeout(() => {
      //   this.$store.commit("addCart", item);
      // }, 1000);
    },
    async handleOnClick(path, e) {
      e.stopPropagation();
      Taro.navigateTo({
        url: path,
      });
    },
    onOk() {
      Taro.navigateTo({
        url: "/views/agreement/index",
      });
    },
    onCancel() {
      this.visible = false;
    },
  },
};
</script>
