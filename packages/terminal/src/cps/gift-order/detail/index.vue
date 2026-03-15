<template>
  <bm-layout
    title="订单详情"
    :header="true"
  >
    <div class="scan-code-warehousing-detail-page">
      <div class="scan-code-warehousing-detail-body">
<!--        <div class="scan-code-warehousing-detail-top">-->
<!--          <span>{{ orderStatus[infoData.orderStatus] ? orderStatus[infoData.orderStatus].dictValue : "" }}</span>-->
<!--        </div>-->
        <div class="scan-code-warehousing-detail-card">
          <div class="scan-code-warehousing-detail-card_title">
            基本信息
          </div>
          <div class="scan-code-warehousing-detail-card_row">
            <span class="label ordercode">订单编号</span>
            <div class="copy_order">
              <span class="value">{{ infoData.batchNo }}</span><span class="divider">|</span><span
                class="copy-btn"
                :data-ordernum="infoData.batchNo"
                @tap="copyCDK"
              >复制</span>
            </div>
          </div>

          <div class="blackblock">
            <div class="scan-code-warehousing-detail-card_row row_div">
              <span class="label">终端</span><span
                class="value"
              >{{ infoData.terminalName }}</span>
            </div>

            <div class="scan-code-warehousing-detail-card_row row_div">
              <span class="label">订单类型</span><span
                class="value"
              >客情订单</span>
            </div>
            <div class="scan-code-warehousing-detail-card_row row_div">
              <span class="label">下单人</span><span
                class="value"
              >{{ infoData.createName }}</span>
            </div>
            <div class="scan-code-warehousing-detail-card_row row_div">
              <span class="label">下单时间</span><span
                class="value"
              >{{ infoData.createTime }}</span>
            </div>
          </div>
        </div>
        <div
          v-for="(i, index) in infoData.products"
          :key="index"
          class="scan-code-warehousing-detail-card"
        >
          <div class="scan-code-warehousing-detail-card_title">
            产品信息{{ i.index }}
          </div>
          <div class="card_info_box">
            <img
              :src="baseImageUrl + i.primaryPictureUrl + '.id'"
              alt=""
            >
            <div>
              <div class="">
                <span class="label" /><span class="value">{{ i.productName }}</span>
              </div>
              <div class="flex flex-center">
                <span class="value code_txt2">{{ i.productCode }}</span>
              </div>

              <div class="flex flex-center">
                <span class="label">规格：</span><span class="value">{{ i.productSpec }}</span>
              </div>
              <div class="flex flex-center">
                <span class="label">数量：</span><span class="value">{{ i.number }}</span>
              </div>
              <div class="flex flex-center">
                <span class="label">产品价格：</span><span class="value">{{ i.retailPrice }}</span>
              </div>
            </div>
          </div>
          <div class="row_div mt16">
            <span class="label">批次号:</span><span class="value">{{ i.productBatch }}</span>
          </div>
          <div class="row_div">
            <span class="label">码信息</span>
            <div class="code_box">
              <p
                v-for="(code, codeIndex) in i.barCodes"
                :key="codeIndex"
                class="value"
              >
                {{ code }}
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  </bm-layout>
</template>

<script>
import Taro from "@tarojs/taro"
import './index.scss'
import request from "../../../utils/request";
import {getBaseUrl} from "util";

export default {
  name: "ScanCodeWarehousingDetail",
  data() {
    return {
      infoData: {},
      baseImageUrl: getBaseUrl() + '/crm-venus/v1/venus/images/',
      showScanButton: false,
      orderStatus: {},
      accessoriesOrder: '', // 辅料订单
    }
  },

  async onLoad(options) {
    const eventChannel = Taro.getCurrentPages()[ Taro.getCurrentPages().length - 1].getOpenerEventChannel()
    if(options.orderCode) {
      await this.getData(options.orderCode)
    } else {
      eventChannel.on("getDetailData", data => {
        this.infoData = data
      })
    }

    console.log(options);
    // 获取数据字典
    let dictFields = ['dms_order_state']
    const dictFieldsToString = '?dictTypeCodeList=' + dictFields.join('&dictTypeCodeList=')
    const res = await request.get("/crm-mdm/v1/dictionary/dictdata/findByDictTypeCodeList" + dictFieldsToString)
    let orderStatus = {}
    if (res.dms_order_state) {
      res.dms_order_state.forEach((i) => {
        if (!orderStatus[i.dictCode]) {
          orderStatus[i.dictCode] = {
            ...i,
          };
        }
      })
    }
    this.orderStatus = orderStatus
  },
  methods: {

    async getData(batchNo) {
      Taro.showLoading({title: '查询中....'})

      try {
        const res = await request.get('/crm-octm/v1/delivery/findByBatchNo', {batchNo})

        res.products.forEach((i, index) => {
          i.index = this.numberToChinese(index + 1)
        })
        this.infoData = res
        Taro.hideLoading()
      } catch (error) {
        setTimeout(() => {
          Taro.hideLoading()
        }, 1000)
      }
    },


    numberToChinese(number) {
      const units = ['', '十', '百', '千', '万', '十', '百', '千', '亿', '十', '百', '千', '万'];
      const chars = ['', '一', '二', '三', '四', '五', '六', '七', '八', '九'];
      const nums = number.toString().split('').reverse();
      let chinese = '';

      for (let i = 0; i < nums.length; i++) {
        const num = Number(nums[i]);

        if (i === 0 && num === 0) {
          continue;
        }

        if (i > 0 && num === 1 && chinese === '') {
          chinese = units[i];
          continue;
        }

        chinese = chars[num] + units[i] + chinese;
      }

      return chinese;
    },

    // 一键复制事件
    copyCDK(e) {
      console.log("复制兑换码");

      Taro.setClipboardData({
        data: e.currentTarget.dataset.ordernum,
        success(res) {
          Taro.showToast({title: "复制成功", icon: "none", duration: 2000})
        },
        fail(res) {
          Taro.showToast({title: "复制失败", icon: "none", duration: 2000})
        }
      })
    },
  }
}
</script>

<style scoped>

</style>
