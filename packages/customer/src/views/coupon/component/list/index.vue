<template>
  <view class="whjawkha111">
    <view class="resources-list">
      <view
        class="scanrecord-item"
        v-for="(item, index) in dataSourse"
        :key="index"
      >
        <view class="content">
          <view class="header">
            <view class="title">
              {{ item.couponManager.couponName }}
            </view>
            <view class="number">
              {{ receiveState[item.receiveState].title }}
              <view> x{{ item.couponNumber }} </view>
            </view>
          </view>

          <view class="time-box">
            <view v-if="item.receiveTime" class="title">
              <view> 领取时间： </view>
              <view>
                {{ item.receiveTime }}
              </view>
            </view>
            <view class="info">
              <view> 有效期至： </view>
              <view>
                {{ item.couponManager.endTime }}
              </view>
            </view>
          </view>
          <view class="button-box">
            <!-- 待领取显示领取按钮 如果是已完成显示查看兑换码信息按钮 -->
            <view v-if="item.receiveState == 0">
              <view class="bm-button" @tap="() => openGetModal(item, index)">
                领取
              </view>
            </view>
            <view v-if="item.receiveState == 1">
              <view class="bm-button" @tap="() => openCheckModal(item)">
                查看兑换码
              </view>
            </view>
          </view>
        </view>
      </view>
    </view>
  </view>
</template>

<script>
import Taro from "@tarojs/taro";
import "./index.scss";
import { AtButton } from "taro-ui-vue";
import request from "@/utils/request";
import { coupon } from "../../../../api";
const { Claim_Card_Coupon, Check_Coupon } = coupon; // 资源签收列表
import { mapState } from "vuex";

export default {
  name: "resourcesList",
  emits: ["getData"],
  props: {
    dataSourse: {
      type: Array,
      default: [],
    },
    serial: {
      type: Number,
      default: "",
    },
  },
  components: {},
  watch: {},
  data() {
    return {
      getUrl: Claim_Card_Coupon,
      checkUrl: Check_Coupon,
      status: this.approveStatus,
      data: [],
      CDK: "123123",
      couponObj: {},
      receiveState: [
        { title: "待领取", value: "0" },
        { title: "已完成", value: "1" },
        { title: "已过期", value: "2" },
      ],
      isGetOpened: false, //领取时是否显示弹窗
      isCheckOpened: false, //查看时是否显示弹窗
      selectGetItem: {}, //选中的领取数据
      selectCheckItem: {}, //选中的查看数据
    };
  },

  mounted() {
    this.$store.commit("setSerial", this.serial);
  },
  methods: {
    // 打开 领取卡券
    openGetModal(item) {
      console.log(this.isGetOpened, "打开领取卡券模态框");
      this.$store.commit("openGetOpened");
      this.$store.commit("setGetCoupon", item);

      // this.selectGetItem = item;
    },

    // 打开 查看卡券
    async openCheckModal(item) {
      this.$store.commit("openCheckOpened");
      this.selectCheckItem = item;
      const params = {
        id: item.id,
        tenantCode: item.tenantCode,
        couponAwardCode: item.couponAwardCode,
        couponManageCode: item.couponManageCode,
      };
      // // 请求获取数据
      const res = await request.get(this.checkUrl, params);
      this.$store.commit("setCheckCouponObj", res);
    },

    // 领取卡券
    async getCoupon() {
      console.log(11);
      let item = this.selectGetItem;
      console.log(item, "领取卡券");
      this.isGetOpened = false;

      const params = {
        id: item.id,
        tenantCode: item.tenantCode,
        couponAwardCode: item.couponAwardCode,
        couponManageCode: item.couponManageCode,
      };
      try {
        // 请求获取数据
        const res = await request.patch(this.getUrl, params);
        console.log("领取", res);
        //领取卡券之后 重新获取数据
        this.$emit("getData", this.serial);
        // 调用父组件中的getData方法
        Taro.hideLoading();
        Taro.showToast({
          title: "领取成功",
          icon: "success",
          duration: 3000,
        });
      } catch (err) {

      }
    },
  },
};
</script>
