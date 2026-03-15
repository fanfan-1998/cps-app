<template>
  <div>
    <div class="box">

      <!-- 扫码数据统计 -->
      <div class="statistics-box">
        <view class="title">
          <view class="left-text">
            <view>扫码数据统计</view>
          </view>
        </view>

        <view class="right-link" @tap="() =>doPage('businessCode')">
          扫码记录
          <text style="font-size: 40rpx;"> > </text>
        </view>
        <!-- 内容 -->
        <view class="content">
          <pie-chart
            :data="{saleActual: 0, saleTarget: 0}"
            :canvasId="{
          name1: `top-chart0`,
          name2: `top-chart-inner0`,
        }"
          ></pie-chart>
        </view>
      </div>


    <!--   红包   -->
      <div class="dataPart-box">
        <view class="data-val" @click="redPacketPage">
          <view class="data-val-item">
            <view class="value">{{ redPacket }}</view>
            <view class="title"><img style="width: 30px;height: 30px" src="../../../../assets/images/index/red-packet.png">红包</view>
          </view>
        </view>
      </div>
    </div>
  </div>
</template>

<script>
import Taro from "@tarojs/taro";
import { wallet } from "@/api";
import request from "@/utils/request";
import PieChart from "../pie-chart/index.vue";
import "./index.scss";
import { getOpenId, isEmpty } from "@/utils/common";
import { home } from "@/api";
import { mapState } from "vuex";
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
    },
  },
  data() {
    return {
      redPacket: 0, // 红包
      allDataValList: [
        // {
        //   title: "剩余红包",
        //   value: "0.00",
        //   path: "/views/wallet/index",
        //   label: "红包",
        //   key: "redpacket",
        // },
        // {
        //   title: "剩余积分",
        //   value: "0",
        //   path: "/views/integrals/index",
        //   label: "积分",
        //   key: "integral",
        // },
        {
          title: "扫码产品数",
          value: "0",
          path: "",
          label: "扫码数",
        },
      ],
      realDataValList: [
        {
          value: "¥0.00",
        },
        {
          value: "0",
        },
        {
          value: "0箱0盒",
        },
      ],
      current: 0,
      scanStatsTabList: [
        { title: "月度", value: "0" },
        { title: "季度", value: "1" },
        { title: "年度", value: "2" },
      ],
      contents: new Array(100).fill(0).map((res, index) => ({
        canvasId: {
          name1: `top-chart${index}`,
          name2: `top-chart-inner${index}`,
        },
      })),
    };
  },
  computed: mapState({
    indexSummaryData: (state) => state.app.indexSummaryData,
  }),
  watch: {
    isRequest(val) {
      this.getSummaryData();
    },
    isRefresh(val, old) {
      // this.getSummaryData();
    },
    indexSummaryData: {
      immediate: true,
      handler(_newV, _oldV) {
        this.formatSummaryData(_newV);
      },
      deep: true,
    },
  },
  components: {
    "pie-chart": PieChart,
  },
  mounted() {
    // this.getSummaryData();
    this.getScanData();
    this.handleGetredPacket()
  },
  methods: {
    /**
     * 红包页
     */
    redPacketPage() {
      Taro.navigateTo({
        url: "/views/wallet/index"
      })
    },
    handleGetredPacket() {
      request
        .get(wallet.SUM_DATA, {
          rewardMethodFlag: "redpacket",
        })
        .then((res) => {
          const { balance } = res;
          this.redPacket = balance
        });
    },
    // 更新首页统计数据
    formatSummaryData(data) {
      const summary = this.allDataValList;
      summary.forEach((e) => {
        if (e.key) {
          e.value = data[e.key];
        }
      });
    },
    // 获取汇总数据
    async getSummaryData() {
      const _this = this;
      if (this.isRequest) {
        const res_unit = await request.get(home.SUMMARY_UNIT); //获取单位
        if (Object.keys(res_unit).length !== 0) {
          let result = this.unitRegular(res_unit);
          // 获取产品数
          this.getProductNum(result);
        }
      }
    },
    handleClick(value) {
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
    doPage(businessCode) {

      this.$store.commit("clearScanResults");
      if(!businessCode){
        return
      }
      Taro.navigateTo({
        url: `/views/scan-list/index?businessCode=${businessCode}`,
      });
    },
    async getScanData() {
      const userInfo =  Taro.getStorageSync("userInfo")
      let res = await request.get(home.TIMELIST_GET,{
        terminalCode:userInfo.participatorCode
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
      // this.contents = this.contentData.map((v, i) => ({
      //   businessCode:v.businessCode,
      //   title: v.taskName,
      //   time: init ? 0 : v.time || 0,
      //   groupData: v.timeKeyList.map((c, cindex) => ({
      //     label: c,
      //     value: cindex,
      //   })),
      //   scanTarget: v.map[v.timeKeyList[init ? 0 : v.time || 0]],
      //   canvasId: {
      //     name1: `top-chart${i}`,
      //     name2: `top-chart-inner${i}`,
      //   },
      // }));
      const contents = this.contentData.reduce((prev,cur) => {
        const mapValues = Object.values(cur.map || {});
        return [...prev,...mapValues]
      },[]).map((elem,index) => ({
        businessCode:elem.businessCode,
        scanTarget: elem,
        canvasId: {
          name1: `top-chart${index}`,
          name2: `top-chart-inner${index}`,
        },
      }))
      this.contents = contents
    },
    // 首页扫描产品数
    getProductNum(result) {
      let tempUnit = "";
      if (result) {
        let data = result;
        for (let value of data) {
          tempUnit += value + ' '
        }
        // if (data.length >= 2) {
        //   tempUnit = data[0] + data[1];
        // } else {
        //   tempUnit = data[0];
        // }
        this.allDataValList.forEach((item) => {
          if (item.title == "扫码产品数") {
            item.value = tempUnit;
          }
        });
      }
    },

    // 正则匹配产品数
    unitRegular(res_unit) {
      let _this = this;
      // 定义正则表达式，匹配“码”之前的文字
      let regex = /(.+)(码)/;
      // 遍历 data 中的每一项
      let result = Object.keys(res_unit).map((key) => {
        // 匹配“码”之前的文字
        let value = res_unit[key];
        let unitName = key.match(regex)[1];
        return `${value}${unitName}`;
      });
      return result;
    },
  },
};
</script>
