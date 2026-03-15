<template>
  <bm-layout
    title="订单详情"
    :header="true"
  >
    <div class="product-allot-page">
      <div class="product-allot-body">
        <div class="product-allot-top">
          <span>{{ infoData.approveStatusName }}</span>
        </div>
        <div class="product-allot-card">
          <div class="product-allot-card_title">
            调拨单信息
          </div>
          <div class="product-allot-card_row">
            <span class="label">调拨单编号</span><span class="value">{{ infoData.allocationCode }}</span>
          </div>
          <div class="product-allot-card_row">
            <span class="label">调出终端</span><span class="value">{{ infoData.outTerminalName }}</span>
          </div>
          <div class="product-allot-card_row">
            <span class="label">调入终端</span><span class="value">{{ infoData.inTerminalName }}</span>
          </div>
          <div class="product-allot-card_row">
            <span class="label">下单人</span><span class="value">{{ infoData.outTerminalName }}</span>
          </div>
          <div class="product-allot-card_row">
            <span class="label">出库时间</span><span class="value">{{ infoData.outDate }}</span>
          </div>
          <div class="product-allot-card_row">
            <span class="label">完成入库时间</span><span class="value">{{ infoData.inDate }}</span>
          </div>
        </div>
        <div
          v-for="(i, index) in infoData.mergeList"
          class="product-allot-card"
        >
          <div class="product-allot-card_title">
            产品信息{{ i.index }}
          </div>
          <div class="card_info_box">
            <img
              :src="getImageBaseUrl() + i.productPicture + '.id'"
              alt="暂无图片"
            >
            <div>
              <div class="product-allot-card_row">
                <span class="label">产品编码</span><span class="value">{{ i.productCode }}</span>
              </div>
              <div class="product-allot-card_row">
                <span class="label">产品名称</span><span class="value">{{ i.productName }}</span>
              </div>
              <div class="product-allot-card_row">
                <span class="label">产品系列</span><span class="value" />
              </div>
            </div>
          </div>
          <div class="product-allot-card_row">
            <span class="label">订单数量</span><span class="value">{{ i.allQuantityDesc }}</span>
          </div>
          <div class="product-allot-card_row">
            <span class="label">已入库数量</span><span class="value">{{ i.stockAllQuantity }}</span>
          </div>
          <div class="product-allot-card_row">
            <span class="label">待入库数量</span><span class="value">{{ i.waitInQuantity }}</span>
          </div>
        </div>
      </div>
      <div
        v-if="['1', '2'].includes(infoData.approveStatus) && infoData.inTerminalCode === terminal.terminalCode"
        class="page-button"
      >
        <div
          class="button-sxg"
          @click="goPage('/views/scan-code/index?type=productAllotStockEnter', infoData)"
        >
          去入库
        </div>
      </div>
    </div>
  </bm-layout>
</template>

<script>
import Taro from "@tarojs/taro"
import './index.scss'
import request from "../../../utils/request";
import { getImageBaseUrl} from "../../../utils/common";

export default {
  name: "Index",
  data() {
    return {
      getImageBaseUrl,
      status: '',
      infoData: {},
      terminal: {}
    }
  },

  async onLoad(options) {
    console.log(options);
    this.status = options.status
    await this.getDictList()
    await this.getData(options.allocationCode)
  },
  onShow() {
   this.terminal = Taro.getStorageSync("terminalVoItem"); // 当前登录的终端
  },
  methods: {

    async getDictList() {
      const str = 'dictTypeCodeList=allocation_approve_status&dictTypeCodeList=allocation_product_type'
      this.dictData = await request.get(`/crm-mdm/v1/dictionary/dictdata/findByDictTypeCodeList?${str}`)
      console.log(this.dictData);
    },

    /**
     * 跳转页面
     */
    goPage(url,data) {
      Taro.navigateTo({
        url,
        success: res => {
          res.eventChannel.emit('getDataAllot', {terminal: data})
        }
      })
    },

    async getData(allocationCode) {
      const res = await request.get('/crm-octm/v1/octm/product/allocation/findByAllocationCode', {allocationCode})
      console.log(res);
      res.approveStatusName = this.dictData['allocation_approve_status'].find(i => i.dictCode === res.approveStatus).dictValue
      res.mergeList.forEach((i,index) => {
        i.index = this.numberToChinese(index + 1)
      })
      this.infoData = res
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
  }
}
</script>

<style scoped>

</style>
