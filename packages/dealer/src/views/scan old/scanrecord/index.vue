<!--
 * @Author: 李洋
 * @Date: 2021-08-02 15:57:14
 * @LastEditors: Tang Hao
 * @LastEditTime: 2023-05-17 14:12:45
 * @Description: 扫码记录
-->
<template>
  <bm-layout class="scan-scanrecord-wrapper" title="扫码记录" :header="true">
    <view class="scanrecord-header">
      <view
        class="header-item"
        v-for="(item, index) in headerData"
        :key="index"
      >
        <view :class="item.className" @tap="() => onClickOne(item, index)">
          {{ item.title }}
          <bm-icon :type="item.icon" />
        </view>
        <view class="content-item" v-if="item.show">
          <view class="row">
            <view
              :class="`row-item ${cont.className}`"
              v-for="(cont, i) in item.data"
              :key="i"
              @tap="() => onClickTwo(cont, index, i)"
            >
              {{ cont.label }}
            </view>
          </view>
          <view class="mask" @tap="onMask"></view>
        </view>
      </view>
    </view>
    <view class="scanrecord">
      <view class="scanrecord-history" @tap="() => () => goPage(3)">
        <view> 历史扫码记录 </view>
        <at-icon value="chevron-right" size="30" color="#B9B9B9" />
      </view>
      <view class="scanrecord-body">
        <!-- <bm-scroll-view :data-source-url="url">
          <template v-slot="{ data }">
            
          </template>
        </bm-scroll-view> -->
        <bm-title
          class="scanrecord-item"
          :title="item.title"
          v-for="(item, index) in scanrecordData"
          :key="index"
        >
          <view class="content">
            <view class="row" v-for="(i, ind) in item.content" :key="ind">
              <view v-if="i.type === 'line'" class="line-box">
                <view class="line-wrap">
                  <view class="line bm-line-solid"></view>
                  <view class="left-cir"></view>
                  <view class="right-cir"></view>
                </view>
              </view>
              <view class="row-item" v-else>
                <view class="left">{{ i.title }} </view>
                <view class="right">{{ i.value }} </view>
              </view>
            </view>
          </view>
        </bm-title>
      </view>
    </view>
    <view class="scanrecord-footer">
      <view class="bm-button left" @tap="() => goPage(1)">结束本次扫码</view>
      <view class="bm-button bm-button-linear" @tap="() => goPage(2)"
        >继续扫码</view
      >
    </view>
    <bm-modal
      :visible="visible"
      :height="250"
      ok-text="完成录入"
      :on-cancel="onCancel"
      :on-ok="onOk"
      title="手动录入码"
      :closable="false"
    >
      <view class="bm-form">
        <view v-for="(item, index) in rule" :key="index">
          <view class="form-item">
            <view class="form-item-control">
              <view class="form-item-control-row">
                <view class="form-item-control-input">
                  <view class="form-item-control-flex">
                    <input
                      type="text"
                      :maxlength="item.props.maxlength"
                      :placeholder="item.props.placeholder"
                      :value="item.value"
                      @input="(e) => handleChange(item.field, e)"
                    />
                  </view>
                </view>
              </view>
              <view
                class="form-item-explain"
                v-show="item.validate && item.validate[0].required"
              >
                <view class="form-item-explain-error"
                  >*{{ item.validate && item.validate[0].message }}</view
                >
              </view>
            </view>
          </view>
        </view>
      </view>
    </bm-modal>
  </bm-layout>
</template>
<script lang="ts">
import Taro from "@tarojs/taro";
import request from "@/utils/request";
import { stringify, isEmpty } from "@/utils/common";
import { scan } from "@/api";
import { mapState } from "vuex";
import "./index.scss";
const { SCAN_LIST } = scan;
const content = [
  // { title: "码类型", value: "箱码", field: "barCodeType" },
  // { title: "录入类型", value: "扫码录入", field: "enterType" },
  // { title: "分利类型", value: "红包", field: "name" },
  { title: "码类型", value: "-", field: "barCodeType" },
  { title: "录入类型", value: "-", field: "enterType" },
  { title: "分利类型", value: "-", field: "name" },
  { title: "分利总计", value: "-", field: "amount" },
  {
    type: "line",
  },
  { title: "所属协议", value: "-", field: "agreementName" },
  { title: "分利政策", value: "-", field: "policyNameStr" },
  {
    title: "商品串码",
    value: "-",
    field: "barCode",
  },
  {
    title: "扫码时间",
    value: "-",
    field: "createTime",
  },
];

const ruleItem = {
  type: "text",
  field: "value",
  value: undefined,
  validate: [{ required: false, message: "请手动输入商品条码" }],
  props: {
    placeholder: "请手动输入商品条码",
    maxlength: 20,
    clear: true,
  },
};
export default {
  name: "ScanScanrecord",
  components: {},
  data() {
    return {
      url: SCAN_LIST,
      headerData: [
        {
          title: "分利类型",
          field: "shareType",
          value: "",
          className: "share-type",
          show: false,
          icon: "bm-down",
          data: [
            { label: "分利类型", value: "", className: "high" },
            { label: "红包", value: "1", className: "" },
            { label: "费用", value: "2", className: "" },
            { label: "积分", value: "3", className: "" },
          ],
        },
        {
          title: "录入类型",
          field: "enterType",
          value: "",
          className: "input-type",
          show: false,
          icon: "bm-down",
          data: [
            { label: "录入类型", value: "", className: "high" },
            { label: "手动录入", value: "1" },
            { label: "扫码录入", value: "2", className: "" },
          ],
        },
        {
          title: "手动录入",
          field: "barCode",
          className: "manual-type",
          show: false,
          icon: "bm-a-shoudongluruma1x",
          data: [
            { label: "手动录入", value: "1", className: "high" },
            { label: "扫码录入", value: "2" },
          ],
        },
      ],
      shareTypes: [], // 分利类型 （红包、费用、积分、现金）
      barCodeTypes: [],
      enterTypes: [],
      scanTypes: [],
      scanPrames: {
        // shareType: "", // 分利类型
        // barCodeType: "", // 码类型：1-箱码，2-盒码，3-盖内码
        enterType: "", // 录入类型：1-手动，2-扫码
        scanType: "4", // 扫码类型：1-商品扫码入库，2-开单，3-抽奖，4-出库
        // participatorType: "terminal", // 参与者类型：(c-经销商，terminal-终端用户，consumer-消费者)
      },
      scanrecordData: [],
      visible: false,
      // 手动录入码
      rule: [ruleItem],
    };
  },
  computed: mapState(["app"]),
  created() {
    const dictData = this.$store.state.dict.dicts;
    this.barCodeTypes = dictData["barCodeTypes"];
    this.enterTypes = dictData["enterTypes"];
    this.scanTypes = dictData["scanTypes"];
    this.getList();
  },
  methods: {
    async getList(prames = {}) {
      const recordCodes = stringify(
        this.app.scanResults.map((v) => v.recordCode),
        "recordCodes"
      );
      const par = {
        page: 0,
        size: 2000,
        ...this.scanPrames,
        ...prames,
      };

      console.log("扫码recordCodes集合", recordCodes);
      if (!isEmpty(recordCodes)) {
        const res = await request.get(`${scan.SCAN_LIST}?${recordCodes}`, par);
        if (res) {
          this.onCancel();
          if (prames.barCode) {
            this.headerData.forEach((element) => {
              if (element.field === "enterType") {
                element.title = "手动";
                element.value = "1";
                element.data = [
                  { label: "录入类型", value: "", className: "" },
                  { label: "手动录入", value: "1", className: "high" },
                  { label: "扫码录入", value: "2", className: "" },
                ];
              }
              return element;
            });
          }
          this.scanrecordData = res.records.map((v) => {
            return {
              title: v.materialName || "-",
              content: JSON.parse(JSON.stringify(content)).map((item: any) => {
                item.value = v[item.field] || "-";
                if (item.field === "barCodeType") {
                  item.value = this.barCodeTypes.find(
                    (cont) => cont.value == v[item.field]
                  )?.label;
                }
                if (item.field === "enterType") {
                  item.value = this.enterTypes.find(
                    (cont) => cont.value == v[item.field]
                  )?.label;
                }
                if (item.field === "name") {
                  item.value = v.rewardRelScanCodeItemVos
                    ? v.rewardRelScanCodeItemVos[0].rewardStatisticsVo.name
                    : "";
                }
                if (item.field === "amount") {
                  item.value = v.rewardRelScanCodeItemVos
                    ? v.rewardRelScanCodeItemVos[0].rewardStatisticsVo.amount
                    : "";
                }
                if (item.field === "agreementName") {
                  item.value = v.rewardRelScanCodeItemVos
                    ? v.rewardRelScanCodeItemVos[0].agreementNames
                    : "";
                }
                if (item.field === "policyNameStr") {
                  item.value = v.rewardRelScanCodeItemVos
                    ? v.rewardRelScanCodeItemVos[0].policyNameStr
                    : "";
                }
                return item;
              }),
            };
          });
        }
      }
    },
    onClickOne(_item, index) {
      if (index === 2) {
        this.onMask(2);
      } else {
        this.headerData.forEach((element, i) => {
          if (i === index) {
            element.show = !element.show;
            element.icon = element.show ? "bm-upper" : "bm-down";
          } else {
            if (element.field !== "barCode") {
              element.show = false;
              element.icon = "bm-down";
            }
          }
          return element;
        });
      }
    },
    onClickTwo(cont, index, i) {
      this.headerData.forEach((element, eIndex) => {
        element.icon = "bm-down";
        if (eIndex === index) {
          element.title = cont.label;
          element.value = cont.value;
          element.data.forEach((item, inde) => {
            if (inde === i) {
              item.className = "high";
              this.scanPrames[element.field] = cont.value;
            } else {
              item.className = "";
            }
          });
        } else {
        }
        return element;
      });
      this.onMask();
      this.getList();
    },
    onMask(value) {
      if (value == 2) {
        this.visible = true;
        this.rule = this.rule.map((v) => {
          v.validate[0].required = false;
          return { ...v, value: undefined };
        });
      }
      this.headerData.forEach((element) => {
        if (element.field !== "barCode") {
          element.show = false;
          element.icon = "bm-down";
        }
        return element;
      });
    },
    // 手动录入码表单
    handleChange(field, e) {
      this.rule = this.rule.map((v) => {
        if (v.field === field) {
          v.value = e.target.value;
          if (v.value && v.value !== "") {
            v.validate[0].required = false;
          } else {
            v.validate[0].required = true;
          }
        }
        return { ...v };
      });
    },
    onOk() {
      const barCode = this.rule.filter((v) => v.value)[0]?.value;
      if (barCode && barCode !== "") {
        this.getList({ barCode, enterType: "1" });
      } else {
        this.rule = this.rule.map((v) => {
          if (!v.value || v.value === "") v.validate[0].required = true;
          return { ...v };
        });
      }
    },
    onCancel() {
      this.visible = false;
    },
    goPage(type) {
      if (type === 1) {
        // Taro.redirectTo({
        //   url: "/pages/index/index",
        // });
        if (process.env.TARO_ENV === "weapp") {
          Taro.redirectTo({
            url: "/views/index/index",
          });
        } else {
          window.location.replace(`${window.location.origin}/dealer/index`);
        }
      }
      if (type === 2) {
        // Taro.redirectTo({
        //   url: "/views/scan/index?",
        // });
        if (process.env.TARO_ENV === "weapp") {
          Taro.redirectTo({
            url: "/views/scan/index?",
          });
        } else {
          window.location.href = `${window.location.origin}/dealer/scan`;
        }
      }
      if (type === 3) {
        Taro.navigateTo({
          url: "/views/scan-list/index",
        });
      }
    },
  },
};
</script>
