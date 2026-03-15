<!--
 * @Author: 李洋
 * @Date: 2021-08-02 15:57:14
 * @LastEditors: liyang
 * @LastEditTime: 2021-12-14 17:32:17
 * @Description: 扫码记录
-->
<template>
  <bm-layout class="scanrecord-wrapper" title="本次扫码结果" :header="true">
    <view class="scanrecord-header">
      <view
        :class="`switch-item ${item.className}`"
        v-for="(item, index) in app.switchData"
        :key="index"
      >
        <view class="title">{{ item.title }}: </view>
        <view class="label">{{ item.label }}</view>
      </view>
    </view>
    <view class="scanrecord">
      <bm-scroll-view :data-source-url="getUrl()" :default-params="params">
        <template v-slot="{ data }">
          <bm-detailed-list
            title="title"
            :data="data"
            :rule="scanrecordRule"
            :contentHeight="265"
          >
            <template #headerRight="{ dataItem }">
              <view
                :class="`headerRight-box headerRight-box-${
                  dataItem.scanCodeException == 0 ? 'have' : 'not'
                }`"
              >
                <view class="btn">{{
                  dataItem.scanCodeException == 0 ? "合规" : "违规"
                }}</view>
              </view>
            </template>
          </bm-detailed-list>
          <view class="no-scan-record" v-if="!data.length">
            <view class="img" />
            暂无扫码结果
          </view>
        </template>
      </bm-scroll-view>
    </view>
    <view class="bm-footer-button-fixed">
      <view class="bm-button" @tap="() => goPage(1)"> 结束本次扫码 </view>
      <view class="bm-button bm-button-linear" @tap="() => goPage(2)">
        继续扫码
      </view>
    </view>
  </bm-layout>
</template>
<script>
import Taro from "@tarojs/taro";
import { stringify, isEmpty } from "@/utils/common";
import { scan } from "@/api";
import { mapState } from "vuex";
import "./index.scss";

export default {
  name: "Scanrecord",
  components: {},
  data() {
    // const recordCodes = stringify(
    //   this.app.scanResults.map((v) => v.recordCode),
    //   "recordCodes"
    // );
    // console.log('zzzzzz>>>', )`${scan.SCAN_LIST}?${recordCodes}`
    return {
      // url: `${scan.SCAN_LIST}?${recordCodes}`,
      url: scan.SCAN_LIST,
      params: {
        // shareType: "", // 分利类型
        // barCodeType: "", // 码类型：1-箱码，2-盒码，3-盖内码
        enterType: "", // 录入类型：1-手动，2-扫码
        scanType: "4", // 扫码类型：1-商品商品入库，2-开单，3-抽奖，4-出库
        // participatorType: "terminal", // 参与者类型：(c-经销商，terminal-终端用户，consumer-消费者)
      },
      scanrecordData: [],
      scanrecordRule: [
        { title: "产品名称", field: "productName" },
        { title: "产品编码", field: "productCode" },
        {
          title: "码类型",
          field: "barCodeType",
          dictCode: "barCodeTypes",
        },
        { title: "码信息", field: "enterType", dictCode: "enterTypes" },
        {
          title: "分利类型",
          field: "name",
          render(item, record, index) {
            return (
              record.rewardRelScanCodeItemVos &&
              record.rewardRelScanCodeItemVos[0].rewardStatisticsVo.name
            );
          },
        },
        {
          title: "分利额度",
          field: "amount",
          render(item, record, index) {
            return (
              record.rewardRelScanCodeItemVos &&
              record.rewardRelScanCodeItemVos[0].rewardStatisticsVo.amount
            );
          },
        },
        {
          type: "line",
        },
        {
          title: "关联活动",
          field: "agreementName",
          render(item, record, index) {
            return (
              record.rewardRelScanCodeItemVos &&
              record.rewardRelScanCodeItemVos[0].rewardStatisticsVo
                .agreementNames
            );
          },
        },
        {
          title: "关联政策",
          field: "policyNameStr",
          render(item, record, index) {
            return (
              record.rewardRelScanCodeItemVos &&
              record.rewardRelScanCodeItemVos[0].rewardStatisticsVo
                .policyNameStr
            );
          },
        },
        { title: "扫码场景", field: "scanType", dictCode: 'scanSceneTypes' },
        { title: "扫码时间", field: "createTime" },
        {
          title: "扫码结果",
          field: "scanCodeException",
          className(item, record, index) {
            if (record.scanCodeException == 0) {
              return 'bm-color-base';
            }
            return 'bm-color-red';
          },
          render(item, record, index) {
            return record.scanCodeException == 0 ? "合规" : "违规";
          },
        },
        { title: "备注", field: "remark" },
        /*{
          title: "扣除分利类型",
          field: "xx",
          show(item, record, index) {
            return record.scanCodeException != 0;
          },
        },
        {
          title: "扣除分利额度",
          field: "xx",
          show(item, record, index) {
            return record.scanCodeException != 0;
          },
        },*/
      ]
    };
  },
  computed: mapState(["app"]),
  methods: {
    getUrl() {
      const recordCodes = stringify(
        this.app.scanResults.map((v) => v.recordCode),
        "recordCodes"
      );
      return isEmpty(recordCodes) ? '' : `${scan.SCAN_LIST}?${recordCodes}`;
    },
    goPage(type) {
      if (type === 1) {
        this.$store.commit("clearScanResults");
        if (process.env.TARO_ENV === "weapp") {
          Taro.redirectTo({
            url: "/pages/index/index",
          });
        } else {
          window.location.replace(`${window.location.origin}/terminal/index`);
        }
      }
      if (type === 2) {
        if (process.env.TARO_ENV === "weapp") {
          Taro.redirectTo({
            url: "/views/scan/index",
          });
        } else {
          window.location.replace(`${window.location.origin}/terminal/scan`);
        }
      }
    },
  },
};
</script>
