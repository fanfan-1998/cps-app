<template>
  <div class="showcase-box-container">
    <view class="showcase-box" v-for="(item, index) in options" :key="index">
      <!-- 日常任务 -->
      <view
        class="title"
      >
        <view class="title-text">{{ item.title }}</view>
        <view
          class="title-more"
          v-if="item.name === 'integral'"
          @tap="() => goPage(1)"
        >
          更多<bm-icon type="bm-right-line" />
        </view>
      </view>
      <view class="link-list" v-if="item.name === 'task'">
        <view
          class="link-item"
          v-for="(icons, i) in item.actions"
          :key="i"
          @tap="(e) => handleOnClick(icons.path)"
        >
          <view :class="icons.className"></view>
          <view class="link-text">{{ icons.label }}</view>
          <!-- <view
            class="badge-num"
            v-if="icons.label === '我的协议' && app.agreements.badgeNum"
          >{{ app.agreements.badgeNum }}</view>
          <view
            class="badge-num"
            v-if="icons.label === '资源签收' && app.agreements.resourNum"
          >{{ app.agreements.resourNum }}</view> -->
        </view>
      </view>
      <view class="exchange-list" v-if="item.name === 'integral'">
        <view
          class="exchange-list-item"
          v-for="(goods, index) in item.data"
          :key="index"
        >
          <view>
            <view @tap="() => goPage(3, goods)" class="img">
              <img :src="goods.imagePath" mode="aspectFit" alt="" />
            </view>
            <view class="title">{{ goods.title }}</view>
            <view class="line">
              <span class="line-dashed"></span>
              <span class="line-circle line-circle-left"></span>
              <span class="line-circle line-circle-right"></span>
            </view>
            <view class="info">
              <view class="text">
                <span class="icon-integral"></span>
                {{ goods.integral }}积分
              </view>
              <view class="add-btn" @tap="() => addCart(goods)"></view>
            </view>
            <!-- 热销标识 -->
            <!-- <view class="hot-label">
              <view class="text">热销</view>
            </view> -->
          </view>
        </view>
      </view>
       <!-- 收益管理 -->
       <view class="link-list" v-if="item.name === 'earnings'">
        <view class="link-item-earnings" v-for="(icons, i) in item.earnings" :key="i"
          @tap="(e) => handleOnClick(icons.path, e)">
          <view :class="icons.className"></view>
          <view class="earnings-number" v-if="icons.value || icons.value == 0">{{ icons.value }}</view>
          <view class="link-text">{{ icons.label }}</view>
          <view class="badge-num" v-if="icons.label === '我的协议' && app.agreements.badgeNum">{{ app.agreements.badgeNum }}
          </view>
          <view class="badge-num" v-if="icons.label === '资源签收' && app.agreements.resourNum">{{ app.agreements.resourNum }}
          </view>
        </view>
      </view>
      <!-- 购物车 -->
      <view
        v-if="item.name === 'integral'"
        class="shopping-cat-btn"
        @tap="() => goPage(2)"
      >
        <view class="shopping-cat-num">{{ getAllNum }}</view>
      </view>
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
import { home, agreement } from "@/api";
import { mapState } from "vuex";
import "./index.scss";
import { getOpenId } from "@/utils/common";
export default {
  name: "showcase-list",
  data() {
    return {
      options: [
        {
          name: "task",
          title: "日常任务",
          actions: [
            // {
            //   className: "scan",
            //   label: "扫码分利",
            //   path: "/views/scan/index",
            // },
            {
              className: "scan",
              label: "邀请码",
              path: "/views/invitationcode/index",
            },
            {
              className: "activity",
              label: "活动管理",
              path: "/views/activity/index",
            },
            {
              className: "deal",
              label: "我的协议",
              path: "/views/agreement/index",
            },
            // {
            //   className: "checkWork",
            //   label: "考勤管理",
            //   path: "",
            // },
            {
              className: "customer",
              label: "客户管理",
              path: "/views/customermanagement/index",
            },
          ],
        },
        // {
        //   name: "earnings",
        //   title: "收益管理",
        //   earnings: [
        //     {
        //       className: 'red-packet',
        //       key: "redpacket",
        //       label: "红包",
        //       value: '0',
        //       path: "/views/wallet/index",
        //     },
        //   ]
        // },
        // {
        //   name: "integral",
        //   title: "积分兑换专区",
        //   data: [],
        // },
      ],
      visible: false,
    };
  },
  computed: mapState({
    cart: (state) => state.cart,
    getAllNum() {
      return this.$store.getters.allNum;
    },
    userInfo: (state) => state.userInfo,
    app: (state) => state.app,
  }),
  mounted: function () {
    // this.getGoodList();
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
      this.options[1].data = data;
    },
    getUrl() {
      if (process.env.NODE_ENV === "development") {
        return "http://192.168.0.123:8081/mall/blank/";
      }
      return "https://cpsdev.biz-united.com.cn/mall/blank/";
    },
    goPage(type, item) {
      let path = "/pages/index/index";
      // 购物车
      if (type === 2) {
        path = "/views/car/index";
      }
      // 商品详情
      if (type === 3) {
        path = `/views/details/index?id=${item.id}`;
      }

      const params = { path, type: "dealer" };
      const navtitle = "积分商城";
      Taro.navigateTo({
        // 跳转到webview页面
        url: `/views/webview/index?nav=${navtitle}&url=${this.getUrl()}&params=${JSON.stringify(
          params
        )}`,
      });
    },
    addCart(item) {
      Taro.hideLoading()
      Taro.showToast({
        title: "添加成功",
        icon: "none",
        duration: 3000,
      });
      setTimeout(() => {
        this.$store.commit("addCart", item);
      }, 1000);
    },
    async handleOnClick(path) {
      this.$store.commit("clearScanResults");
      if (typeof path !== "undefined" && path !== "") {
        if (path === "/views/scan/index") {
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
                window.location.href = `${window.location.origin}/guide/scan`;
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
        if (path === "/views/wallet/index") {
          getOpenId({ path: "/guide/wallet" });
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
  },
};
</script>
