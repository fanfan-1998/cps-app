<template>
  <view>
    <!-- 领取弹窗 -->
    <at-modal
      :isOpened="this.$store.state.modal.isGetOpened"
      title="领取卡券"
      cancelText="取消"
      confirmText="确认"
      :onClose="closeGetModal"
      :onCancel="closeGetModal"
      :onConfirm="getCoupon"
      content="是否确认领取卡券"
    />
    <!-- 查看弹窗 -->
    <at-modal
      :isOpened="this.$store.state.modal.isCheckOpened"
      :onClose="closeCheckModal"
      style="position: relative"
    >
      <at-modal-header>查看</at-modal-header>
      <at-modal-content class="check-modal">
        <view
          v-for="(item, index) in checkCouponObj.couponDetailEntities"
          :key="index"
        >
          <view class="title">
            <view class="title-gray"> 卡券名称： </view>
            <view>
              {{ checkCouponObj.couponName }}
            </view>
          </view>
          <view class="code">
            <view class="title-gray"> 兑换码： </view>
            <view class="code-info">
              <view class="code-text">
                {{ item.redemptionCode }}
              </view>
              <view class="code-button" @tap="copyCDK(item.redemptionCode)"
                >复制</view
              >
            </view>
          </view>
          <view class="indate">
            <view class="title-gray"> 有效期至： </view>
            <view>
              {{ checkCouponObj.endTime }}
            </view>
          </view>
          <view class="explain">
            <view> 使用说明： </view>
            <view> 该兑换券可用于兑换 {{ checkCouponObj.couponName }} </view>
          </view>
          <view class="jump">
            <view class="jump-button" @tap="jump(checkCouponObj.skipLink)"
              >去兑换</view
            >
          </view>
        </view>
      </at-modal-content>
      <at-modal-action>
        <Button @tap="closeCheckModal">确定</Button>
      </at-modal-action>
    </at-modal>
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
  props: {},
  emits: ["getData"],
  components: {},
  watch: {},
  data() {
    return {
      getUrl: Claim_Card_Coupon,
      checkUrl: Check_Coupon,
      status: this.approveStatus,
      data: [],
      receiveState: [
        { title: "待领取", value: "0" },
        { title: "已完成", value: "1" },
        { title: "已过期", value: "2" },
      ],
      confirmTimer: false,
    };
  },
  computed: {
    checkCouponObj() {
      return this.$store.state.modal.checkCouponObj;
    },
  },
  mounted() {},
  methods: {
    // 关闭领取模态框
    closeGetModal() {
      // this.isGetOpened = false;
      this.$store.commit("closeGetOpened");
    },
    // 关闭查看模态框
    closeCheckModal() {
      this.$store.commit("closeCheckOpened");
    },

    // 领取卡券
    async getCoupon() {
      if (this.confirmTimer) {
        return;
      }
      this.confirmTimer = true;
      let item = this.$store.state.modal.getCoupon;
      console.log(item, "领取卡券");
      const params = {
        id: item.id,
        tenantCode: item.tenantCode,
        couponAwardCode: item.couponAwardCode,
        couponManageCode: item.couponManageCode,
      };
      try {
        // // 请求获取数据
        const res = await request.patch(this.getUrl, params);
        this.confirmTimer = false;
        //领取卡券之后 重新获取数据
        this.$emit("getData", this.$store.state.modal.serial);
        // 调用父组件中的getData方法
        Taro.hideLoading();
        Taro.showToast({
          title: "领取成功",
          icon: "success",
          duration: 3000,
        });
        this.$store.commit("closeGetOpened");
      } catch (err) {
        const { message } = err.data;
        Taro.hideLoading();
        Taro.hideToast();
        this.$store.commit("closeGetOpened");
        if (message.indexOf("未找到卡券奖励编码") !== -1) {
          Taro.showModal({
            title: "提示",
            content: "很遗憾，当前卡券已发放完毕，感谢您的参与！",
            showCancel: false,
          });
        }
        console.log(err, "on err");
      }
    },

    // 复制兑换码
    copyCDK() {
      console.log("复制兑换码");
      Taro.setClipboardData({
        data: this.checkCouponObj.couponDetailEntities[0]
          ? this.checkCouponObj.couponDetailEntities[0].redemptionCode
          : "",
        success: function (res) {
          Taro.getClipboardData({
            success: function (res) {
              // 提示用户已成功
              Taro.hideLoading();
              Taro.showToast({
                title: "复制成功",
                icon: "success",
                duration: 3000,
              });
            },
          });
        },
      });
    },
    // 跳转页面到兑换页面
    jump(jumpUrl) {
      // 询问是否跳转页面
      Taro.showModal({
        title: "提示",
        content: "是否跳转到兑换页面",
        success: function (res) {
          if (res.confirm) {
            // Taro.navigateTo({
            //   url: jumpUrl,
            // });

            if (Taro.getEnv() === "WEAPP") {
              // 如果是微信小程序环境，则使用 wx.navigateTo 跳转页面
              console.log("是小程序", jumpUrl);
              Taro.navigateTo({
                url:
                  `/views/outPage/index?src=` +
                  encodeURIComponent(`https://${jumpUrl}`),
              });
            } else {
              // 如果是 H5 环境，则使用 window.location.replace 跳转页面
              window.location.replace(`http://${jumpUrl}`);
            }
          }
        },
      });
    },
  },
};
</script>
