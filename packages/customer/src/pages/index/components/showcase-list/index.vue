<template>
  <div>
    <view class="showcase-box" v-for="(item, index) in options" :key="index">
      <!-- 商品推荐 -->
      <view class="title" v-if="item.name != 'earnings'">
        <view class="title-pic">
        </view>
        <!-- <view class="title-text">{{ item.title }}</view> -->
        <!-- <view class="title-more" v-if="item.name === 'integral'" @tap="() => goPage(1)">
          更多<bm-icon type="bm-right-line" />
        </view> -->
      </view>

      <!-- 主选项 -->
      <view class="link-list" v-if="item.name === 'earnings'">
        <view class="link-item-earnings" v-for="(icons, i) in item.earnings" :key="i"
          @tap="(e) => handleOnClick(icons.path, e)">
          <view :class="icons.className"></view>
          <view class="link-text">{{ icons.label }}</view>
        </view>
      </view>
      <!-- 积分兑换 -->
      <view class="exchange-list" v-if="item.name === 'integral'">
        <view class="exchange-list-item" v-for="(goods, index) in item.data" :key="index">
          <view>
            <view @tap="() => goPage(3, goods)" class="img">
              <view class="img-pic">
                <img :src="goods.imagePath" mode="aspectFit" alt="">
              </view>
              <view class="img-info">
                <view class="title">{{ goods.title }}</view>
                <view class="converted">已兑换 {{ goods.converted ? goods.converted : 0 }}</view>
              </view>

            </view>

            <view class="line">
              <span class="line-dashed"></span>
              <span class="line-circle line-circle-left"></span>
              <span class="line-circle line-circle-right"></span>
            </view>
            <view class="info">
              <view class="text">
                <span class="icon-integral"></span>
                {{ goods.integral }} 积分
              </view>
              <view class="add-btn" @tap="() => addCart(goods)">立即兑换</view>
            </view>
          </view>
        </view>
      </view>
      <!-- 购物车 -->
      <!-- <view v-if="item.name === 'integral'" class="shopping-cat-btn" @tap="() => goPage(2)">
        <view class="shopping-cat-num">{{ getAllNum }}</view>
      </view> -->
    </view>
    <bm-modal :visible="visible" ok-text="去签署" :on-cancel="onCancel" :on-ok="onOk" title="提示" :closable="false"
      content="您还未签署分利协议，不能进行商品扫码" />
  </div>
</template>

<script>
import Taro from "@tarojs/taro";
import request from "@/utils/request";
import { home, agreement } from "@/api";
import { mapState } from "vuex";
import "./index.scss"
import { getOpenId } from "@/utils/common";
export default {
  name: 'showcase-list',
  data() {
    return {
      options: [
        {
          name: "earnings",
          title: "",
          earnings: [
            {
              className: 'integral  ',
              label: "商品分类",

              // path: "/views/integrals/index",
            },
            {
              className: 'red-packet',
              label: "兑换排行",

              // path: "/views/wallet/index",
            },
            {
              className: 'cost',
              label: "我能兑换",

              // path: "/views/cost/index",
            },
            {
              className: 'coupon',
              label: "我的收藏",

              path: "/views/coupon/index",
            },

          ]
        },
        {
          name: "integral",
          title: "商品推荐",
          data: [{
            title: "42度125ml今世缘典藏mini小酒（2瓶…",
            integral: 100,
            label: "商品分类",
            converted: 12,

            // path: "/views/integrals/index",
          },
          {
            title: "5L今世缘牛势冲天珍藏纪念酒",
            integral: 100,
            label: "兑换排行",
            converted: "",

            // path: "/views/wallet/index",
          },
          {
            title: "5L今世缘牛势冲天珍藏纪念酒",
            integral: 100,
            label: "我能兑换",
            converted: 12,

            // path: "/views/cost/index",
          },
          {
            title: "5L今世缘牛势冲天珍藏纪念酒",
            integral: 100,
            label: "我的收藏",
            converted: 12,

            path: "/views/coupon/index",
          },]
        }
      ],
      visible: false
    }
  },
  computed: mapState({
    cart: (state) => state.cart,
    getAllNum() {
      return this.$store.getters.allNum;
    },
    userInfo: (state) => state.userInfo,
    app: (state) => state.app
  }),
  mounted: function () {
    // this.getGoodList()
  },
  methods: {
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
      this.options[1].data = data
    },
    getUrl() {
      if (process.env.NODE_ENV === "development") {
        return "http://192.168.0.123:8081/mall/blank/";
      }
      return "https://cpsdev.biz-united.com.cn/mall/blank/";
    },
    goPage(type, item) {
      debugger;
      let path = "/views/index/index";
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
        type: 'terminal',
        userInfo: {
          loginUserToken,
          userPhone,
          userType: "weapp"
        },
        mallInfos: {
          integrals: {
            num: mallInfos?.integrals?.num || 0
          }
        },
        carts: []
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
      if (typeof path !== "undefined" && path !== "") {
        if (path === "/views/scan/index") {
          // 判断是否签署协议
          const isSign = await request.get(agreement.SIGN_SING);
          if (isSign) {
            Taro.setStorageSync("isEndScan", true); // 结束扫码弹窗状态
            this.$store.commit("clearScanResults");
            if (process.env.TARO_ENV === "weapp") {
              Taro.navigateTo({
                url: path,
              });
            } else {
              window.location.href = `${window.location.origin}/terminal/scan`;
            }

            this.visible = false;
          } else {
            this.visible = true;
          }
          return;
        }
        if (path === "/views/wallet/index") {
          getOpenId({ path: "/terminal/wallet" });
          return;
        }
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
  }
}
</script>
