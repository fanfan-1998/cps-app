<!--
 * @Author: liyang
 * @Date: 2021-08-17 14:44:51
 * @LastEditors: Tang Hao
 * @LastEditTime: 2024-02-28 10:46:03
 * @Description: 填写地址
-->
<template>
  <bm-layout
    class="turntable-wrapper"
    title="九宫格抽奖"
    :header="true"
    :onBack="onBack"
  >
    <view
      class="turntable"
      :style="{ background: 'url(' + backgroundImg + ')' }"
    >
      <view class="rule" @tap="showDialog = true"> 活动规则 </view>

      <!-- 九宫格抽奖 -->
      <view class="lucky-wheel" v-if="activityType == 'squared'">
        <view class="lucky-footer"></view>

        <LuckyGrid
          ref="myLucky"
          width="640rpx"
          height="640rpx"
          :prizes="prizes"
          :blocks="blocks"
          :buttons="buttons"
          @start="startCallback"
          @end="endCallback"
        ></LuckyGrid>

        <view class="lucky-header"></view>
      </view>

      <!-- 按钮抽奖 -->
      <view
        class="button-activity"
        v-if="activityType == 'button'"
        @tap="startCallback"
      >
        点击抽奖
      </view>

      <view class="dialog-rule" v-if="showDialog">
        <view class="dialog-inner">
          <view class="container">
            <view class="content" v-html="currentRules"></view>
          </view>
          <view class="button" @tap="showDialog = false"> 我知道了 </view>
        </view>
      </view>

      <view class="activity-number" v-if="activityList.length">
        可参与活动 {{ activityList.length }} 个, 当前第
        {{ currentIndex }} 个活动。
      </view>

      <view class="reward-dialog" v-if="showRewardDialog">
        <view class="reward-container">
          <view class="reward-inner">
            <view
              class="reward-header"
              :style="{
                backgroundImage:
                  currentReward.awardType === 'none'
                    ? 'url(' + imagesBaseUrl + '/activity-reward-dialog-header-2.png)'
                    : 'url(' + imagesBaseUrl + '/activity-reward-dialog-header.png)',
              }"
            >
              {{ currentReward.awardLevelName }}
            </view>
            <view class="close-button" @tap="showRewardDialog = false"></view>
            <view class="reward-content">
              <view class="tips">
                {{
                  currentReward.awardType === "none"
                    ? "很遗憾未中奖"
                    : "恭喜获得"
                }}
              </view>
              <view class="main">
                <template
                  v-if="
                    ['redpacket', 'integral'].includes(currentReward.awardType)
                  "
                >
                  {{
                    currentReward.awardContentName +
                    currentReward.awardContentCount + 
                    currentReward.unitName
                  }}
                  <!-- {{ currentReward.awardType === "redpacket" ? "元" : "分" }} -->
                </template>
                <template v-else>
                  {{
                    currentReward.awardContentName ||
                    currentReward.awardTypeName
                  }}
                  <template v-if="currentReward.awardType !== 'none'">
                    {{ currentReward.awardContentCount }}
                    {{ currentReward.unitName }}
                  </template>
                </template>
              </view>
            </view>
            <view class="reward-button">
              <view
                class="left"
                v-if="currentIndex < this.activityList.length"
                @tap="handleNext"
                >继续抽奖</view
              >
              <view class="right" @tap="onBack(currentReward.awardType)">{{
                currentReward.awardType === "none" ? "返回首页" : "查看奖励"
              }}</view>
            </view>
          </view>
        </view>
      </view>
    </view>
  </bm-layout>
</template>

<script>
import Taro from "@tarojs/taro";
import request from "@/utils/request.ts";
import { scan } from "@/api";
import "./index.scss";
import { getUrlPrames } from "@/utils/common";
import { LuckyGrid } from "@lucky-canvas/taro/vue";
import { getBaseUrl } from "util";

export default {
  name: "Address",
  components: {
    LuckyGrid,
  },
  data() {
    return {
      time: 1,
      buttons: [
        {
          x: 1,
          y: 1,
          background: "rgba(0,0,0,0)",
          imgs: [
            {
              src: process.env.IMAGES_BASE_URL + "/activity-reward-button.png",
              width: "100%",
              height: "100%",
            },
          ],
        },
      ],

      blocks: [
        {
          padding: "26px",
          imgs: [
            {
              src: process.env.IMAGES_BASE_URL + "/activity-reward-grid.png",
              width: "100%",
              height: "100%",
            },
          ],
        },
      ],
      prizes: [
        { x: 0, y: 0, background: "#fffbf9", imgs: [] },
        { x: 1, y: 0, background: "#fff1eb", imgs: [] },
        { x: 2, y: 0, background: "#fffbf9", imgs: [] },
        { x: 2, y: 1, background: "#fff1eb", imgs: [] },
        { x: 2, y: 2, background: "#fffbf9", imgs: [] },
        { x: 1, y: 2, background: "#fff1eb", imgs: [] },
        { x: 0, y: 2, background: "#fffbf9", imgs: [] },
        { x: 0, y: 1, background: "#fff1eb", imgs: [] },
      ],

      // 活动列表
      activityList: [],
      // 当前活动 背景图
      backgroundImg: process.env.IMAGES_BASE_URL + "/activity-reward-bg.png",
      // 当前活动 规则
      currentRules: "",
      // 当前活动
      currentIndex: 1,
      // 活动码
      recordCode: "",

      // 规则弹窗
      showDialog: false,
      // 当前活动规则奖励KEY
      currentKey: "",
      // 当前活动规则
      currentRule: [],
      // 当前活动活动编码
      activityCode: "",
      // 奖励弹窗
      showRewardDialog: false,
      // 当前获得的奖励
      currentReward: {},
      // 当前活动类型 九宫格 or 按钮
      activityType: "",
      // 是否正在抽奖
      isOpen: false,
      imagesBaseUrl: process.env.IMAGES_BASE_URL
    };
  },

  onLoad(option) {
    const { recordCode } = option;
    // 抽奖活动
    // const rewardList = this.$store.state.app.rewardActivityList;
    const rewardList = Taro.getStorageSync("storeRewardActivityList");
    console.log(rewardList, "rewardList");
    this.activityList = [...rewardList];
    this.recordCode = recordCode;
    if (rewardList.length) {
      this.currentIndex = 1;
      this.handleInitRuleByActivity();
    }
  },

  mounted() {},
  methods: {
    // 点击抽奖按钮会触发star回调
    async startCallback() {
      if (this.isOpen) {
        return;
      }
      this.isOpen = true;
      console.log(this.currentRule)

      try {
        const response = await request.post(scan.REWARD_ACTIVITY_OPEN, {
          activityCode: this.activityCode,
          itemCode: this.currentKey,
          recordCode: this.recordCode,
        });
        // 调用抽奖组件的play方法开始游戏
        this.activityType === "squared" ? this.$refs.myLucky.play() : "";
        if (response && response.length) {
          const rewardId = response[0].rewardId;
          const getReward = this.currentRule.find((e) => e.id === rewardId);
          const getRewardIndex = this.currentRule.findIndex(
            (e) => e.id === rewardId
          );
          console.log(getRewardIndex, "getRewardIndex");
          if (getReward) {
            // 调用stop停止旋转并传递中奖索引
            this.activityType === "squared"
              ? this.$refs.myLucky.stop(getRewardIndex)
              : "";
            this.currentReward = getReward;
            this.showRewardDialog = this.activityType === "button";
          }
        }
        this.isOpen = false;
        console.log(response);
      } catch (err) {
        console.log(err)
        if (err.data.message == "活动已参与!") {
          Taro.showToast({
            title: "活动已参与!",
            icon: "none",
            duration: 3000,
          });
        } else {
          // 调用抽奖组件的play方法开始游戏
          this.activityType === "squared" ? this.$refs.myLucky.play() : "";
          const getReward = this.currentRule.find((e) => e.awardLevel == "4");
          const getRewardIndex = this.currentRule.findIndex(
            (e) => e.awardLevel == "4"
          );
          // 调用stop停止旋转并传递中奖索引
          this.activityType === "squared"
            ? this.$refs.myLucky.stop(getRewardIndex)
            : "";
          this.currentReward = getReward;
          this.showRewardDialog = this.activityType === "button";
        }
        this.isOpen = false;
      }
    },
    // 抽奖结束会触发end回调
    endCallback(prize) {
      this.showRewardDialog = true;
    },
    // 根据规则生成九宫格奖励
    initRuleData() {
      this.prizes = this.prizes.map((item, index) => {
        const rule = this.currentRule[index];
        const img = {
          src: this.formatImageUrl(rule.iconUrl),
          width: "60%",
          top: "20%",
        };
        item.imgs = [img];
        return item;
      });
      this.$nextTick(() => {
        this.currentIndex === 1 ? "" : this.$refs.myLucky.init();
      });
    },
    // 图片URL地址处理
    formatImageUrl(url) {
      return url.includes("http") ? url : getBaseUrl() + url;
    },
    // 继续抽奖
    handleNext() {
      if (this.currentIndex < this.activityList.length) {
        this.currentIndex++;
        this.showRewardDialog = false;
        this.handleInitRuleByActivity();
      }
    },
    // 根据活动生成奖励信息
    handleInitRuleByActivity() {
      const currentActivity = this.activityList[this.currentIndex - 1];
      if (currentActivity.fileCode) {
        this.backgroundImg = this.formatImageUrl(currentActivity.fileCode);
      }
      this.activityCode = currentActivity.triggerObject;
      this.currentRules = currentActivity.triggerRule;
      this.currentKey = Object.keys(currentActivity.awardMap)[0];
      this.currentRule = currentActivity.awardMap[this.currentKey];
      this.activityType = currentActivity.lotteryType;
      // this.currentReward = this.currentRule[4];
      // this.showRewardDialog = true;
      if (this.activityType === "squared") {
        this.initRuleData();
      }
    },
    onBack(reward) {
      if (reward && reward != "none") {
        let path = ''
        if (reward == 'bottle' || reward == 'bottle_self') {
          path = '/views/gift/index'
        }
        if (reward == 'integral') {
          path = '/views/integrals/index'
        }
        if (reward == 'redpacket') {
          path = '/views/wallet/detail/index'
        }
        if (reward == 'coupon') {
          path = '/views/coupon/index'
        }
        Taro.redirectTo({
          url: path,
        });
      } else {
        Taro.switchTab({
          url: "/pages/index/index",
        });
      }
    },
  },
};
</script>
