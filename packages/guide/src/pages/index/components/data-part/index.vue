<template>
  <div>
    <div class="box">
      <!-- 数据盒 -->
      <div class="dataPart-box">
        <!-- 数据 -->
        <view class="data-val">
          <view
            v-for="(item, index) in allDataValList"
            :key="index"
            class="data-val-item"
            @tap="(e) => handleOnClick(item.path, e)"
          >
            <view class="title">{{item.title}}</view>  
            <view class="value">{{item.value}}</view>
            <view class="footer">
              {{item.footer}} 
              {{ item.footerNumber }}
            </view> 
          </view>
        </view>
        <!-- 今日数据标题 -->
        <view class="data-title" v-if="false">今日数据</view>
        <!-- 数据内容 -->
        <view class="data-real-val" v-if="false">
          <view v-for="(item, index) in realDataValList" :key="index" class="data-real-val-item">
            <view>{{item.value}}</view>
          </view>
        </view>
      </div>
      <!-- 扫码数据统计 -->
      <div class="statistics-box" v-if="false">
        <!-- 标题 -->
        <view class="title">
          <!-- 左侧文字 -->
          <view class="left-text">
            <view class="icon-box">
              <view class="icon"></view>
            </view>
            <view>今日排班</view>
          </view>  
          <!-- 右侧按钮更多 -->
          <view class="right-link" @tap="doPage">
            排班管理
            <view class="icon-arrow"></view>
          </view>
        </view>
        <!-- 内容 -->
        <view class="content">
          <view class="scheduling-box">
            <!-- 日期 -->
            <view class="box-left">
              <view class="data">01/11</view>
              <view class="week">星期二</view>
            </view>
            <!-- 有无排班 -->
            <view class="box-right">
              <!-- 有排班 -->
              <view class="have-scheduling" v-if="scheduling">
                <view class="text">
                  <span class="text-title">早班</span>
                  <span class="text-info">09:00:00 - 18:00:00-</span>
                </view>
                <view class="line"></view>
                <view class="text">
                  <span class="text-title">博智夜店一号</span>
                  <span class="text-info">所在终端门店</span>
                </view>
              </view>
              <view class="no-scheduling" v-else>
                <!-- 无排班 -->
                <view class="text">暂无排班计划</view>
                <view class="apply-btn">
                  申请
                  <span class="icon-apply"></span>
                </view>  
              </view>
            </view>  
          </view>
        </view>
      </div>
    </div>
  </div>
</template>

<script>
import Taro from "@tarojs/taro";
import request from "@/utils/request";
import "./index.scss"
import { home } from "@/api";
import { getOpenId,isEmpty } from "@/utils/common";
import { setPrecision } from "@/utils/common";
export default {
  name: "data-part",
  props: {
    isRequest: {
      type: Boolean,
      default: false,
    },
    isRefresh: {
      type: Boolean,
      default: false,
    }
  },
  data() {
    return {
      allDataValList: [
        {
          title: "剩余红包",
          value: "¥100.00",
          path: "/views/wallet/index",
          label: "红包",
          footer: '今日收益 ',
          footerNumber: '0.00'
        },
        // {
        //   title: "剩余积分",
        //   value: "20000",
        //   path: "/views/integrals/index",
        //   label: "积分",
        //   footer: '今日收益 ',
        //   footerNumber: '0.00'
        // },
        // {
        //   title: "扫码产品数",
        //   value: "10盒5箱",
        //   path: "",
        //   label: "扫码数"
        // }
      ],
      realDataValList: [
        {
          value: "¥0.00"
        },
        {
          value: "0"
        },
        {
          value: "0箱0盒"
        }
      ],
      scheduling: true // true:有排班 false 无排班
    }
  },
  watch: {
    isRequest(val) {
      this.getSummaryData();
    },
    isRefresh(val, old) {
      this.getSummaryData();
    }
  },
  components: {},
  mounted() {
    this.getSummaryData();
  },
  methods: {
    // 获取汇总数据
    async getSummaryData() {
      const _this = this;
      if (this.isRequest) {
        const res = await request.get(home.SUMMARY);//获取收益
        if (res && res !== true) {
          const data = res.rewardTypeStatisticsVos;
          let surplusList = this.allDataValList;
          surplusList.forEach((a, inde) => {
            data.forEach((b) => {
              if (b.name === a.label) {
                const value = b.balance || 0;
                surplusList[inde].value = a.label === "积分" ? value : setPrecision(value);
                a.label === "积分" &&
                  _this.$store.commit("setMallInfos", {
                    integrals: { num: value },
                  });
              }
            })
          })
        }
      }
    },
    async handleOnClick(path, e) {
      e.stopPropagation();
      if (typeof path !== "undefined" && path !== "") {
        if (path === "/views/wallet/index") {
          getOpenId({ path: "/guide/wallet" });
          return;
        }
      }
      Taro.navigateTo({
          url: path,
        });
    },
    doPage() {
      this.$store.commit("clearScanResults");
      // 排班管理
      Taro.navigateTo({
        url: "/views/scheduling/index",
      });
    },
  }
}
</script>