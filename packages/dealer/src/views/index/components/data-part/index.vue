<template>
  <div>
    <div class="box">
      <!-- 数据盒 -->
      <div class="dataPart-box">
        <!-- 数据 -->
        <view class="data-val">
          <view v-for="(item, index) in allDataValList" :key="index" class="data-val-item"
            @tap="(e) => handleOnClick(item.path, e)">
            <view class="value">{{ item.key === 'redpacket' ? '¥' + item.value : item.value }}</view>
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
          <at-tabs :current="current" :tab-list="scanStatsTabList" :on-click="handleClick">
            <at-tabs-pane :current="current" :index="0">
              <view v-if="current === 0">
                <scan-data :depot-data="depotDataList[current]"></scan-data>
              </view>
            </at-tabs-pane>
            <at-tabs-pane :current="current" :index="1">
              <view v-if="current === 1">
                <scan-data :depot-data="depotDataList[current]"></scan-data>
              </view>
            </at-tabs-pane>
            <at-tabs-pane :current="current" :index="2">
              <view v-if="current === 2">
                <scan-data :depot-data="depotDataList[current]"></scan-data>
              </view>
            </at-tabs-pane>
          </at-tabs>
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
import { getOpenId, isEmpty } from "@/utils/common";
import { setPrecision } from "@/utils/common";
import ScanData from "../scan-data/index.vue"
import { mapState } from "vuex";
import { log } from "console";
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
          value: "0.00",
          path: "/views/wallet/index",
          label: "红包",
          key: 'redpacket'
        },
        {
          title: "剩余积分",
          value: "0",
          path: "/views/integrals/index",
          label: "积分",
          key: 'integral'
        },
        {
          title: "扫码产品数",
          value: "0盒0箱",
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
        { title: "月度", value: "0", parame: "month" },
        { title: "季度", value: "1", parame: "quarter" },
        { title: "年度", value: "2", parame: "year" },
      ],
      depotDataList: [
        {
          depotIn: {
            title: "合规商品入库数",
            value: "0箱0盒"
          },
          depotOut: {
            title: "合规商品出库数",
            value: "0箱0盒"
          }
        },
        {
          depotIn: {
            title: "合规商品入库数",
            value: "0箱0盒"
          },
          depotOut: {
            title: "合规商品出库数",
            value: "0箱0盒"
          }
        },
        {
          depotIn: {
            title: "合规商品入库数",
            value: "0箱0盒"
          },
          depotOut: {
            title: "合规商品出库数",
            value: "0箱0盒"
          }
        }
      ]
    }
  },
  watch: {
    isRequest(val) {
      this.getSummaryData();
    },
    isRefresh(val, old) {
      this.getSummaryData();
    },
    indexSummaryData: {
      immediate: true,
      handler(_newV, _oldV) {
        this.formatSummaryData(_newV)
      },
      deep: true
    }
  },
  computed: mapState({
    indexSummaryData: (state) => state.app.indexSummaryData
  }),
  components: {
    "scan-data": ScanData
  },
  async mounted() {
    // this.getSummaryData();
    const res_unit = await request.get(home.SUMMARY_UNIT);//获取单位
    if (Object.keys(res_unit).length !== 0) {
      let result = this.unitRegular(res_unit)
      // 获取产品数
      this.getProductNum(result)
    }
    // 获取扫码统计
    this.getScanData()
  },
  methods: {
    // 获取汇总数据
    // 更新首页统计数据
    formatSummaryData(data) {
      this.allDataValList.forEach(e => {
        if (e.key) {
          e.value = data[e.key]
        }
      })
    },
    // 获取首页扫码信息 入参：dateType  日期类型：月-month，季度-quarter，年-year
    async getScanData() {
      let res = await request.get(home.SCAN_DATA, { dateType: this.scanStatsTabList[this.current].parame })
      if (Object.keys(res).length !== 0) {
        for (let key in res) {
          let result = this.unitRegular(res[key])
          res[key] = result
        }
        for (let key in res) {
          let tempUnit = ''
          let data = res[key]
          for (let value of data) {
            tempUnit += value
          }
          res[key] = tempUnit
        }
        this.depotDataList[this.current].depotIn.value = res.dealer_in_store
        this.depotDataList[this.current].depotOut.value = res.dealer_outbound
      }

    },
    // 首页扫描产品数
    getProductNum(result) {
      let tempUnit = ''
      if (result) {
        let data = result;
        // for (let value of data) {
        //   tempUnit += value
        // }
        if (data.length >= 2) {
          tempUnit = data[0] + data[1]
        } else {
          tempUnit = data[0]
        }
        this.allDataValList.forEach((item) => {
          if (item.title == "扫码产品数") {
            item.value = tempUnit;
          }
        })
      }
    },

    handleClick(value) {
      this.current = value;
      this.getScanData()
    },
    async handleOnClick(path, e) {
      e.stopPropagation();
      // if (typeof path !== "undefined" && path !== "") {
      //   if (path === "/views/wallet/index") {
      //     getOpenId({ path: "/terminal/wallet" });
      //     return;
      //   }
      // }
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
    // 正则匹配产品数
    unitRegular(res_unit) {
      let _this = this
      // 定义正则表达式，匹配“码”之前的文字
      let regex = /(.+)(码)/;
      // 遍历 data 中的每一项
      let result = Object.keys(res_unit).map(key => {
        // 匹配“码”之前的文字
        let value = res_unit[key];
        let unitName = key.match(regex)[1];
        return `${value}${unitName}`;
      })
      return result
    },
    deepClone(obj) {
      if (obj === null || typeof obj !== 'object') {
        return obj;
      }
      const newObj = Array.isArray(obj) ? [] : {};
      for (const key in obj) {
        if (Object.prototype.hasOwnProperty.call(obj, key)) {
          // 递归调用深拷贝函数
          newObj[key] = this.deepClone(obj[key]);
        }
      }
      return newObj;
    }

  }
}
</script>
