<template>
  <bm-layout
    title="退货记录"
    :header="true"
  >
    <div class="sales-return-page">
      <div class="sales-return-top">
        <img
          v-if="infoData.approveStatus === '1'"
          src="../../../assets/images/status_icon_sxg/audit_pending.png"
          alt=""
        >
        <img
          v-if="infoData.approveStatus === '2'"
          src="../../../assets/images/status_icon_sxg/audit_pass.png"
          alt=""
        >
        <img
          v-if="infoData.approveStatus === '3'"
          src="../../../assets/images/status_icon_sxg/audit_rejection.png"
          alt=""
        >
        <span>{{ infoData.approveStatus === "1" ? '待审批' : infoData.approveStatus === "2" ? "审批通过" : "审批驳回" }}</span>
      </div>

      <div class="sales-return-card_title">
        基本信息
      </div>

      <div class="sales-return-card">
        <div class="sales-return-card_row">
          <span class="label fz28">退货时间</span><span class="value fz28">{{ infoData.returnDate }}</span>
        </div>
        <div class="sales-return-card_row">
          <span class="label fz26 tag">退货单编号</span><span class="value fz30">{{ infoData.returnCode }}</span>
        </div>
        <div class="sales-return-card_box">
          <div><span class="label">退货终端</span><span class="value">{{ infoData.returnTerminalName }}</span></div>
          <div><span class="label">供货商</span><span class="value">{{ infoData.lastDealerName }}</span></div>
          <div v-if="sourceType === '2'">
            <span class="label">关联发货单号</span><span class="value">{{ infoData.sourceDeliveryCode }}</span>
          </div>
          <div><span class="label">下单人</span><span class="value">{{ infoData.returnTerminalName }}</span></div>
          <div><span class="label">退货单类型</span><span class="value">{{ infoData.returnType === 'free' ? '赠品退货' : '卖品退货' }}</span></div>
        </div>
      </div>


      <div
        v-for="(i, index) in infoData.detailList"
        :key="index"
      >
        <div class="sales-return-card_title">
          <span>产品信息</span><span>{{ i.index }}</span>
        </div>
        <div class="sales-return-card">
          <div class="flex">
            <img
              :src="baseImageURL + i.productPicture + '.id'"
              alt=""
            >
            <div class="card_info_box">
              <div>
                <div>
                  <span
                    class="value fz30"
                    style="color:#333333;"
                  >{{ i.productName }}</span>
                </div>
                <div class="flex">
                  <span
                    class="label fz28"
                    style="color:#A0640E;"
                  >产品编码</span><span class="rounded_corner_tag fz26">{{ i.productCode }}</span>
                </div>
              </div>
              <div class="flex">
                <span class="label">规格</span><span class="value">{{ i.spec }}</span>
              </div>
              <div class="flex">
                <span class="label">退货数量</span><span class="value">x{{ i.quantity }}</span>
              </div>
              <div class="flex">
                <span class="label">批次号</span><span class="value">{{ i.batchNumber }}</span>
              </div>
            </div>
          </div>
          <div class="code_list">
            <span>码信息</span>
            <div
              v-for="code in i.barcodes"
              :key="code"
            >
              <p>{{ code }}</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  </bm-layout>
</template>

<script>
import './index.scss'
import request from "../../../utils/request";
import {getImageBaseUrl} from "../../../utils/common";
export default {
  name: "Index",
  data() {
    return {
      infoData: {},
      baseImageURL: getImageBaseUrl(),
      sourceType:''
    }
  },

  onLoad(options) {
    console.log(options);
    this.sourceType = options ? options.sourceType : ''
    this.getData(options.id)
  },
  methods: {
    async getData(id) {
      const res = await request.get('/crm-octm/v1/octm/product/return/' + id)
      console.log(res);
     res.detailList.forEach((i,index) => {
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
