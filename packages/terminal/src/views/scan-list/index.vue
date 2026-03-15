<!--
 * @Author: 李洋
 * @Date: 2021-08-02 15:57:14
 * @LastEditors: yangzhang
 * @LastEditTime: 2023-12-22 16:06:23
 * @Description: 扫码记录
-->
<template>
  <bm-layout class="scanrecord-wrapper" title="扫码记录" :header="true">
    <!-- <bm-drawer
      title="详情"
      :show="show"
      mask
      right
      :width="'300px'"
      @onClose="onClose"
      :onClose="onClose"
    >
      <view> 详情 </view>
      <template slot="footer">
        <view class="drawer-search-btn" @tap="onClose">确定</view>
      </template>
    </bm-drawer> -->

    <!-- <view class="scanrecord-header">
      <view
        :class="`switch-item ${item.className}`"
        v-for="(item, index) in app.switchData"
        :key="index"
      >
        <view class="title">{{ item.title }}: </view>
        <view class="label">{{ item.label }}</view>
      </view>
    </view> -->
    <view class="scanrecord">
      <bm-scroll-view
        :data-source-url="url"
        :default-params="params"
        :filter="filter"
        :onDataSourses="getData"
      >
        <template v-slot="{ data }">
          <bm-detailed-list
            @click="handleView"
            title="productName"
            :data="data"
            :rule="scanrecordRule"
          >
            <!-- <template #headerRight="{ dataItem }">
              <view
                :class="`headerRight-box headerRight-box-${
                  dataItem.scanCodeException == 0 ? 'have' : 'not'
                }`"
              >
                <view class="btn">{{
                  dataItem.scanCodeException == 0 ? "合规" : "违规"
                }}</view>
              </view>
            </template> -->
            <template #rowFooter="{ dataItem }">
              <view class="view-detail">
                <view class="bm-button bm-button-linear" @tap.stop="handleView(dataItem)" type="primary">
                  查看详情
                </view>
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

    <bm-modal
      :visible="show"
      :height="520"
      :on-cancel="onClose"
      :footer="false"
      title="奖励详情"
    >
      <view class="reward-list">
        <view class="no-scan-record" v-if="!rewardList.length">
          <view class="img" />
          暂无奖励
        </view>
        <view
          class="reward-list-item"
          v-for="(item, key) in rewardList"
          :key="key"
        >
          <view class="reward-item-row">
            <view class="left">奖励类型</view>
            <view class="right">{{
              item.rewardType ? rewardEnums[item.rewardType] : item.rewardType
            }}</view>
          </view>
          <view class="reward-item-row">
            <view class="left">具体内容</view>
            <view class="right">
              {{ item.amount }}
              {{ item.rewardType ? rewardUnit[item.rewardType] : '' }}
            </view>
          </view>
          <view class="reward-item-row">
            <view class="left">奖励来源编码</view>
            <view class="right">{{ item.sourceCode || "-" }}</view>
          </view>
          <view class="reward-item-row">
            <view class="left">奖励来源名称</view>
            <view class="right">{{ item.sourceName || "-" }}</view>
          </view>
        </view>
      </view>
    </bm-modal>
  </bm-layout>
</template>
<script>
import Taro from "@tarojs/taro";
import { scan } from "@/api";
import { mapState } from "vuex";
import "./index.scss";
import request from "@/utils/request";

export default {
  name: "Scanrecord",
  components: {},
  data() {
    let date = new Date();
    let year = date.getFullYear();
    let month = date.getMonth() + 1;
    let str = `${year}-${month > 9 ? "" : "0"}${month}`;
    let { router: { params } } = Taro.getCurrentInstance();
    //判断是否查询包量的扫码记录
    let requestUrl = params.businessCode ? scan.SCAN_BUSINESSCODE_RECORD : scan.SCAN_CODE_RECORD;
    const _this = this;
    return {
      url: requestUrl,
      params: {
        yearMonth: str,
        businessCode:params.businessCode
        // status: ''
      },
      filter: [
        {
          type: "bm-picker",
          trigger: "change",
          value: str,
          field: "yearMonth",
          props: {
            mode: "date",
            fields: "month",
          },
        },
        {
          trigger: "submit",
          title: "按条件筛选",
          rules: [
            {
              type: "at-input",
              field: "productName",
              label: "产品名称",
              value: "",
              props: {
                placeholder: "请输入产品名称",
              },
            },
            {
              type: "at-input",
              field: "productCode",
              label: "产品编码",
              value: "",
              props: {
                placeholder: "请输入产品编码",
              },
            },
            // {
            //   type: "at-input",
            //   field: "agreementName",
            //   label: "关联活动名称",
            //   value: "",
            //   props: {
            //     placeholder: "请输入关联活动名称",
            //   },
            // },
            {
              type: "bm-radio-button-group",
              field: "enterType",
              label: "录入类型",
              value: "",
              props: {
                size: "small",
                button: true,
                value: "",
                options: [
                  {
                    label: "手动录入",
                    value: "1",
                  },
                  {
                    label: "扫码录入",
                    value: "2",
                  },
                ],
              },
            },
            // {
            //   type: "bm-radio-button-group",
            //   field: "policyType",
            //   label: "关联政策",
            //   value: "",
            //   props: {
            //     size: "small",
            //     button: true,
            //     value: "1",
            //     options: [
            //       {
            //         label: "扫码政策",
            //         value: "1",
            //       },
            //       {
            //         label: "包量政策",
            //         value: "2",
            //       },
            //       {
            //         label: "陈列政策",
            //         value: "3",
            //       },
            //     ],
            //   },
            // },
            /*{
              type: "bm-radio-button-group",
              field: "barCodeType",
              label: "码类型",
              value: '',
              props: {
                size: "small",
                button: true,
                value: '1',
                options: [
                  {
                    label: "全部",
                    value: ''
                  },
                  {
                    label: "箱码",
                    value: '1'
                  },
                  {
                    label: "盒码",
                    value: '2'
                  },
                  {
                    label: "盖内码",
                    value: '3'
                  }
                ]
              }
            }*/
          ],
        },
      ],
      scanrecordData: [],
      scanrecordRule: [
        // { title: "产品名称", field: "productName" },
        {
          title: "码类型",
          field: "codeTypeName",
        },
        {
          title: "录入类型",
          field: "enterType",
          render(item, record, index) {
            return record.enterType == 1 ? "手动录入" : "扫码录入";
          },
        },
        { title: "产品编码", field: "productCode" },
        { title: "扫码时间", field: "createTime" },

        // {
        //   title: "分利类型",
        //   field: "name",
        //   render(item, record, index) {
        //     return (
        //       record.rewardRelScanCodeItemVos &&
        //       record.rewardRelScanCodeItemVos[0].rewardStatisticsVo.name
        //     );
        //   },
        // },
        // {
        //   title: "分利额度",
        //   field: "amount",
        //   render(item, record, index) {
        //     return (
        //       record.rewardRelScanCodeItemVos &&
        //       record.rewardRelScanCodeItemVos[0].rewardStatisticsVo.amount
        //     );
        //   },
        // },
        // {
        //   type: "line",
        // },
        // {
        //   title: "关联活动",
        //   field: "agreementName",
        //   render(item, record, index) {
        //     return (
        //       record.rewardRelScanCodeItemVos &&
        //       record.rewardRelScanCodeItemVos[0].rewardStatisticsVo
        //         .agreementNames
        //     );
        //   },
        // },
        // {
        //   title: "关联政策",
        //   field: "policyNameStr",
        //   render(item, record, index) {
        //     return (
        //       record.rewardRelScanCodeItemVos &&
        //       record.rewardRelScanCodeItemVos[0].rewardStatisticsVo
        //         .policyNameStr
        //     );
        //   },
        // },
        // { title: "扫码场景", field: "scanType", dictCode: 'scanSceneTypes' },
        // {
        //   title: "扫码结果",
        //   field: "scanCodeException",
        //   className(item, record, index) {
        //     if (record.scanCodeException == 0) {
        //       return 'bm-color-base';
        //     }
        //     return 'bm-color-red';
        //   },
        //   render(item, record, index) {
        //     return record.scanCodeException == 0 ? "合规" : "违规";
        //   },
        // },
        // {
        //   title: "备注", field: "remark", click(item, record, index) {
        //     _this.onClick(item, record, index);
        //   },
        //   render() {
        //     return "点击查看";
        //   },
        //   className() {
        //     return 'bm-color-red';
        //   },
        // },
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
      ],
      editData: {
        visible: false,
        data: {},
      },
      show: false,
      rewardList: [],
      rewardEnums: {
        redpacket: "红包",
        integral: "积分",
        cost: "费用",
        coupon: "卡券",
      },
      rewardUnit: {
        redpacket: "元",
        integral: "积分",
        cost: "元",
        coupon: "张",
      },
      timer: null
    };
  },
  computed: mapState(["app"]),
  methods: {
    getData(data) {
      console.log("返回数据>>>>", data);
      this.$store.commit("setScanResults", data);
    },
    onCancel() {
      this.editData.visible = false;
    },
    onClick(item, record, index) {
      this.editData = {
        visible: true,
        data: {
          remark: record.remark,
        },
      };
    },
    // 查看详情
    handleView(data) {
      this.rewardList = [];
      this.getDetail(data);

    },
    onClose() {
      this.show = false;
    },
    // 获取详情
    async getDetail(item) {
      Taro.showLoading({
        title: "加载中...",
        mask: true,
      });
      // 对付 服务器500 的情况
      this.timer = setTimeout(() => {
        Taro.hideLoading();
        Taro.showToast({
          title: "加载失败，请重试",
          icon: "none",
          duration: 3000,
        })
      }, 10000)
      const data = {
        recordCode: item.recordCode,
      };
      const response = await request.post(scan.SCAN_CODE_RECORD_DETAIL, data);
      Taro.hideLoading();
      clearTimeout(this.timer)
      this.show = true;
      if (response && response.length) {
        this.rewardList = response;
      }
    },
  },
};
</script>
