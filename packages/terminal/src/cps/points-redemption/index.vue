<script>
import Taro from "@tarojs/taro";
import request from "@/utils/request";
import "./index.scss"
import {getImageBaseUrl} from "util/config";

const innerAudioContext = wx.createInnerAudioContext({
  useWebAudioImplement: true, // 默认关闭。对于短音频、播放频繁的音频建议开启此选项
}); // 提示音
innerAudioContext.src = require("./assets/playableDemo/preview.mp3");
export default {
   data() {
     return {
       imageBaseURL: getImageBaseUrl(),
       dictObj: {}, // 数据字典
       orderInfo: null,
       isLoading: true,
     }
   },
   created(){
   },

   async onLoad(options) {
     await this.getDictCodeList(['mall_order_type', 'mall_order_source']);
     this.writeOffCode =  options.barCode
     this.writeOffCode && await this.getPointsOrderInfoByCode(options.barCode);
   },

   methods: {
     /**
      * 获取详情
      * @param barCode
      * @returns {Promise<void>}
      */
     async getPointsOrderInfoByCode(barCode){
       Taro.showLoading({title: '加载中...'});
       try {
         this.orderInfo = await request.post("/crm-octm/v1/scanner/orderWriteOff/findByDeliveryCode", {deliveryCode: barCode});
         this.orderInfo.orderTypeName = this.dictObj['mall_order_type'].find(i => i.dictCode === this.orderInfo.orderType).dictValue;
         this.orderInfo.orderSourceName = this.dictObj['mall_order_source'].find(i => i.dictCode === this.orderInfo.orderSource).dictValue;
         Taro.hideLoading();
       } catch (err) {
         setTimeout(()=>{
           Taro.hideLoading();
         })
       } finally {
         this.isLoading = false;
       }
     },

     /**
      * 扫码
      */
     scanCode() {
       Taro.scanCode({
         success: async (e) => {
           let barCode = e.result;
           await this.getPointsOrderInfoByCode(barCode)
         },
       });
     },

     /**
      * 获取数据字典
      * @param dictTypeCodeList
      * @returns {Promise<void>}
      */
     async getDictCodeList(dictTypeCodeList) {
       const dictFieldsToString = '?dictTypeCodeList=' + dictTypeCodeList.join('&dictTypeCodeList=')
       const res = await request.get(`/crm-mdm/v1/dictionary/dictdata/findByDictTypeCodeList` + dictFieldsToString);
       console.log(res);
       this.dictObj = res
     },

     /**
      * 跳转扫码页
      */
     goPage() {
       Taro.navigateTo({
         url: `/views/scan-code-outbound/index?writeOffCode=${this.writeOffCode}&type=write-off`
       })
     },
   }
 }
</script>

<template>
  <bm-layout title="扫码核销" :header="true" style="height: 100vh">
    <div class="points-redemption-page" v-if="orderInfo">
      <div class="card">
        <div class="card-title"><span>会员信息</span> <img @click="scanCode" class="card-title-icon" src="../../assets/images/scan.png" alt=""> </div>
        <div class="row"><span class="label">会员名称</span><span class="value">{{ orderInfo.memberName }}</span></div>
        <div class="row"><span class="label">会员编码</span><span class="value">{{ orderInfo.memberCode }}</span></div>
        <div class="row"><span class="label">手机号</span><span class="value">{{ orderInfo.memberPhone }}</span></div>
      </div>
      <div class="card">
        <div class="card-title">订单详情</div>
        <div class="row"><span class="label">订单编码</span><span class="value">{{ orderInfo.orderCode }}</span></div>
        <div class="row"><span class="label">订单类型</span><span class="value">{{ orderInfo.orderTypeName }}</span></div>
        <div class="row"><span class="label">订单来源</span><span class="value">{{ orderInfo.orderSourceName }}</span></div>
        <div class="row"><span class="label">下单时间</span><span class="value">{{ orderInfo.createTime }}</span></div>
        <div class="row"><span class="label">核销状态</span><span class="value" :class="[orderInfo.orderStatus === 'end' ? 'toYellow' : 'toGreen']">{{ orderInfo.orderStatus === 'end' ? '已核销' : '待核销' }}</span></div>
      </div>
      <div class="card product-card">
        <div class="row" v-for="i in orderInfo.detailList" :key="i.materialCode">
          <img class="product-img" :src="imageBaseURL + i.image + '.id'" alt="">
          <div class="product-info">
            <span class="product_name">{{ i.materialName }}</span>
            <span class="product_code">{{  i.materialCode }}</span>
            <span class="product_specification">{{ i.specification }}</span>
            <span class="product_quantity">x {{ i.quantity }}</span>
          </div>
        </div>
      </div>
      <div class="button" @click="goPage" v-if="orderInfo.orderStatus !== 'end'">确认核销</div>
    </div>

    <div class="scan-box" v-if="!orderInfo & !isLoading">
      <div style="margin-bottom: 50px;font-weight: 600;font-size: 20px;">未获取到码信息</div>
      <div class="button" @click="scanCode">重新扫码  <img class="scan-icon" src="../../assets/images/scan.png" alt=""></div>
    </div>

  </bm-layout>
</template>
