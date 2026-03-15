<template>
  <view class="whjawkha111">
    <view class="resources-list">
      <view
        class="scanrecord-item"
        v-for="(item, index) in dataSourse"
        :key="index"
      >
        <view class="content">
          <!-- 遍历字段信息 -->
          <template v-for="(field, key) in fields">
            <view
              :key="key"
              v-if="['1', '5'].includes(item.auditState) && field.name == 'trackingNumber' && item[field.name]"
              class="content-item"
            >
              <view class="field-title">{{ field.title }}</view>
              <view class="field-info">
                {{ item[field.name] }}
                <span class="copy" @tap="copy(item[field.name])">复制</span>
              </view>
            </view>
            <view
              :key="key"
              v-else-if="item.auditState !== 2 && field.name !== 'auditTime'"
              class="content-item"
            >
              <template v-if="field.name != 'trackingNumber'">
                <view class="field-title">{{ field.title }}</view>
                <view class="field-info">
                  <template>
                    {{
                      field.filter
                        ? field.filter(item[field.name])
                        : item[field.name]
                    }}
                  </template>
                </view>
              </template>
            </view>
          </template>
        </view>
        <view class="button-box" v-if="item.auditState == 0">
          <view
            class="bm-button"
            @tap="() => handleButtonClick(item, 0)"
            v-show="['0', '2'].includes(item.cashType)"
          >
            线上邮寄
          </view>
          <view
            class="bm-button"
            @tap="() => handleButtonClick(item, 1)"
            v-show="['1', '2'].includes(item.cashType)"
          >
            查看附近门店
          </view>
          <view
            v-show="['1', '2'].includes(item.cashType)"
            class="bm-button"
            @tap="() => handleButtonClick(item, 2)"
          >
            出示核销码
          </view>
          <view v-if="item.auditState == '5'" class="bm-button"> 签收 </view>
        </view>
        <view class="button-box flex-end" v-if="item.auditState == '5'">
          <view class="bm-button" @tap="handleReciveGoods(item)">
            确认收货
          </view>
        </view>
        <!-- <view class="button-box" v-if="item.auditState == 2">
          <view class="bm-button" @tap="() => handleButtonClick(item, 2)">
            {{ buttonState[2] }}
          </view>
        </view> -->
      </view>
    </view>
    <view class="no-scan-record" v-if="!dataSourse.length">
      <view class="img" />
    </view>
  </view>
</template>

<script>
import Taro from "@tarojs/taro";
import "./index.scss";
import request from "@/utils/request";
import { coupon, gift } from "../../../../api";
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
      couponObj: {},
      fields: [
        { title: "活动名称", name: "activityName", show: true },
        { title: "奖品名称", name: "materialName", show: true },
        { title: "奖品数量", name: "unitName", show: true },
        // { title: "奖品照片", name: "materialPicture" },
        {
          title: "状态",
          name: "auditState",
          filter: (value) => this.receiveState[value].title || "",
          show: true,
        },
        { title: "有效期至", name: "indate", show: true },
        { title: "中奖时间", name: "rewardTime", show: true },
        { title: "核销时间", name: "auditTime", show: true },
        { title: "物流单号", name: "trackingNumber", show: true },
      ],
      receiveState: [
        { title: "待核销", value: "0" },
        { title: "已完成", value: "1" },
        { title: "", value: "2" },
        { title: "已过期", value: "3" },
        { title: "待发货", value: "4" },
        { title: "待收货", value: "5" },
      ],
      buttonState: ["查看附近门店", "出示核销码"],
    };
  },

  mounted() {
    this.$store.commit("setSerial", this.serial);
  },
  methods: {
    // listItem点击事件
    handleButtonClick(item, buttonIndex) {
      // 线上邮寄
      if (buttonIndex === 0) {
        Taro.navigateTo({
          url: `/views/gift/mailing/index?id=${item.id}`,
        });
      }
      // 查看附近门店
      if (buttonIndex === 1) {
        Taro.navigateTo({
          url: `/views/accessorystores/index`,
        });
      }
      // 出示核销码
      if (buttonIndex === 2) {
        // 跳转到核销码页面
        Taro.navigateTo({
          url: `/views/gift/checkCode/index?materialName=${item.materialName}&amount=${item.unitName}&startTime=${item.activityStartTime}&endTime=${item.cashEndDate}&id=${item.id}`,
        });
      }
    },
    // 复制单号
    copy(data) {
      Taro.setClipboardData({
        data: data,
        success: function (res) {
          Taro.getClipboardData({
            success: function (res) {
              // 提示用户已成功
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
    // 签收
    handleReciveGoods(item) {
      const _this = this
      Taro.showModal({
        title: "提示",
        content: "确认收货前 请确认是否收到赠品",
        success: function (res) {
          if (res.confirm) {
            request
              .get(gift.GIFT_MAILING_CONFIRM, {
                id: item.id,
              })
              .then((response) => {
                Taro.showToast({
                  title: "签收成功",
                  icon: "success",
                  duration: 3000,
                });
                _this.$emit('refresh', 4)
              });
          } else if (res.cancel) {
            console.log("用户点击取消");
          }
        },
      });
    },
  },
};
</script>
