<!--
 * @Author: 李洋
 * @Date: 2021-08-02 15:57:14
 * @LastEditors: liyang
 * @LastEditTime: 2021-12-14 17:32:37
 * @Description: 扫码记录
-->
<template>
  <bm-layout class="scanrecord-wrapper" title="扫码记录" :header="true">
    <view class="scanrecord-header">
      <view
        :class="`switch-item ${item.className}`"
        v-for="(item, index) in switchData"
        :key="index"
      >
        <view class="title">{{ item.title }}: </view>
        <view class="label">{{ item.label }}</view>
      </view>
    </view>
    <view class="scanrecord">
      <bm-scroll-view
        :data-source-url="url"
        :default-params="params"
        :filter="filter"
        :onDataSourses="getData"
        :interface-change="true"
      >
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
    <bm-modal
      :visible="editData.visible"
      :height="517"
      :on-cancel="onCancel"
      :footer="false"
      title="查看"
    >
      <view class="edit-box">
        <view>{{editData.data.remark}}</view>
      </view>
    </bm-modal>
  </bm-layout>
</template>
<script>
import Taro from "@tarojs/taro";
import { scan } from "@/api";
import { mapState } from "vuex";
import "./index.scss";
export default {
  name: "Scanrecord",
  components: {},
  data() {
    let date = new Date();
    let year = date.getFullYear();
    let month = date.getMonth() + 1;
    let str = `${year}-${month > 9 ? '' : '0'}${month}`;

    const _this = this;
    return {
      url: scan.SCAN_LIST,
      params: {
        createTime: str,
        participatorType: "c",
        // status: ''
        scanType: "1"
      },
      filter: [
        {
          type: "bm-picker",
          trigger: 'change',
          value: str,
          field: "createTime",
          props: {
            mode: "date",
            fields: "month"
          }
        },
        {
          trigger: 'submit',
          title: '按条件筛选',
          rules: [
            {
              type: "at-input",
              field: "productName",
              label: "产品名称",
              value: '',
              props: {
                placeholder: '请输入产品名称查询'
              }
            },
            {
              type: "at-input",
              field: "enterType",
              label: "码信息",
              value: '',
              props: {
                placeholder: '请输入码信息查询'
              }
            },
            {
              type: "at-input",
              field: "agreementName",
              label: "关联活动名称",
              value: '',
              props: {
                placeholder: '请输入关联活动名称查询'
              }
            },
            {
              type: "bm-radio-button-group",
              field: "policyType",
              label: "关联政策",
              value: '',
              props: {
                size: "small",
                button: true,
                value: '1',
                options: [
                  {
                    label: "扫码政策",
                    value: '1'
                  },{
                    label: "包量政策",
                    value: '2'
                  },{
                    label: "陈列政策",
                    value: '3'
                  }
                ]
              }
            },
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
          ]
        }
      ],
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
        {
          title: "备注", field: "remark", click(item, record, index) {
            _this.onClick(item, record, index);
          },
          render() {
            return "点击查看";
          },
          className() {
            return 'bm-color-red';
          },
        },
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
        data: {}
      },
      switchData: [
        {
          title: "入库",
          className: "",
          label: "0箱0盒",
          field: 'totals'
        },
        {
          title: "合规",
          className: "bm-color-blue",
          label: "0箱0盒",
          field: 'complianceScanResults'
        },
        {
          title: "违规",
          className: "bm-color-red",
          label: "0箱0盒",
          field: 'violationScanResults'
        },
      ],
      pageStatus: true
    };
  },
  computed: mapState(["app"]),
  created() {
    let {
      router: { params },
    } = Taro.getCurrentInstance();
    params.pageStatus ? params.pageStatus === "0" ? this.pageStatus = false : this.pageStatus = true: '';
    // console.log("出库还是入库>>>", this.pageStatus);
    if (!this.pageStatus) {
      // 出库
      this.switchData[0].title = "出库";
      this.params.scanType = "4";
    }
  },
  methods: {
    getData(data) {
      this.$store.commit("setScanResults", data);
    },
    onCancel() {
      this.editData.visible = false;
    },
    onClick(item, record, index) {
      this.editData = {
        visible: true,
        data: {
          remark: record.remark
        }
      };

    }
  }
};
</script>
