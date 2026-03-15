<template>
  <div>
    <div class="box">
      <!-- 数据盒 -->
      <div class="dataPart-box">
        <!-- 数据 -->
        <view class="data-val">
          <view v-for="(item, index) in allDataValList" :key="index" class="data-val-item"
            @tap="(e) => handleOnClick(item.path, e)">
            <view class="value">{{ item.value }}</view>
            <view class="title">{{ item.title }}</view>
          </view>
        </view>
        <!-- 今日数据标题 -->
        <view class="data-title" v-if="false">今日数据</view>
        <!-- 数据内容 -->
        <view class="data-real-val" v-if="false">>
          <view v-for="(item, index) in realDataValList" :key="index" class="data-real-val-item">
            <view>{{ item.value }}</view>
          </view>
        </view>
      </div>
      <!-- 扫码数据统计 -->
      <div class="statistics-box">
        <!-- 标题 -->
        <view class="title">
          <!-- 左侧文字 -->
          <view class="left-text">
            <view class="icon-box">
              <view class="icon"></view>
            </view>
            <view>扫码数据统计</view>
          </view>
          <!-- 右侧按钮更多 -->
          <view class="right-link" @tap="doPage">
            扫码记录
            <view class="icon-arrow"></view>
          </view>
        </view>
        <!-- 内容 -->
        <view class="content">
          <pie-chart :data="contents[0].scanTarget" :canvasId="contents[0].canvasId"></pie-chart>
          <!-- 演示需要，临时隐藏 <at-tabs :current="current" :tab-list="scanStatsTabList" :on-click="handleClick">
            <at-tabs-pane :current="current" :index="0">
              <view v-show="current === 0">
                <pie-chart
                  :data="contents[0].scanTarget"
                  :canvasId="contents[0].canvasId"
                ></pie-chart>
              </view>
            </at-tabs-pane>
            <at-tabs-pane :current="current" :index="1">
              <view v-show="current === 1">
                <pie-chart
                  :data="contents[0].scanTarget"
                  :canvasId="contents[0].canvasId"
                ></pie-chart>
              </view>
            </at-tabs-pane>
            <at-tabs-pane :current="current" :index="2">
              <view v-show="current === 2">
                <pie-chart
                  :data="contents[0].scanTarget"
                  :canvasId="contents[0].canvasId"
                ></pie-chart>
              </view>
            </at-tabs-pane>
          </at-tabs> -->
        </view>
      </div>
    </div>
  </div>
</template>

<script>
import Taro from "@tarojs/taro";
import request from "@/utils/request";
import PieChart from "../pie-chart/index.vue"
import "./index.scss"
import { getOpenId, isEmpty } from "@/utils/common";
import { home } from "@/api";
// import { setPrecision } from "@/utils/common";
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
          label: "红包"
        },
        {
          title: "剩余积分",
          value: "20000",
          path: "/views/integrals/index",
          label: "积分"
        },
        {
          title: "扫码产品数",
          value: "100盒5箱",
          path: "",
          label: "扫码数"
        }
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
      current: 0,
      scanStatsTabList: [
        { title: "月度", value: "0" },
        { title: "季度", value: "1" },
        { title: "年度", value: "2" },
      ],
      contents: new Array(10).fill(0).map((res, index) => ({
        canvasId: {
          name1: `top-chart${index}`,
          name2: `top-chart-inner${index}`,
        },
      })),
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
  components: {
    "pie-chart": PieChart
  },
  mounted() {
    this.getSummaryData();
    this.getScanData();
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
                // surplusList[inde].value = a.label === "积分" ? value : setPrecision(value);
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
    handleClick(value) {
      console.log(value)
      this.current = value;
    },
    async handleOnClick(path, e) {
      e.stopPropagation();
      if (typeof path !== "undefined" && path !== "") {
        if (path === "/views/wallet/index") {
          getOpenId({ path: "/terminal/wallet" });
          return;
        }
      }
      Taro.navigateTo({
        url: path,
      });
    },
    doPage() {
      this.$store.commit("clearScanResults");
      Taro.navigateTo({
        url: "/views/scan-list/index",
      });
    },
    async getScanData() {
      const userInfo = Taro.getStorageSync("userInfo")
      let res = await request.get(home.TIMELIST_GET, {
        terminalCode: userInfo.participatorCode
      }); // 获取扫码记录

      if (!isEmpty(res)) {
        this.contentData = res;
        this.setData(true);
      } else {
        this.contents = [
          {
            canvasId: {
              name1: `top-chart0`,
              name2: `top-chart-inner0`,
            },
          },
        ];
      }
    },
    setData(init) {
      this.contents = this.contentData.map((v, i) => ({
        title: v.taskName,
        time: init ? 0 : (v.time || 0),
        groupData: v.timeKeyList.map((c, cindex) => ({ label: c, value: cindex })),
        scanTarget: v.map[v.timeKeyList[init ? 0 : (v.time || 0)]],
        canvasId: {
          name1: `top-chart${i}`,
          name2: `top-chart-inner${i}`,
        }
      }));
    },
  }
}
</script>
