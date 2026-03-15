<script>
import Taro from "@tarojs/taro"
 export default {
   data() {
     return {
       id: "", // 订单id
       orderType: "", // 订单类型
       orderCode: "",
     }
   },
   onLoad(options) {
    this.id = options.id
    this.orderType = options.orderType
    this.orderCode = options.orderCode
   },

   methods: {
     goPage(page) {
       if(page === 'detail') {
         Taro.reLaunch({
           url: `/views/scan-code-warehousing/detail/index?orderCode=${this.orderCode}`,
         })
       } else  {
         Taro.reLaunch({
           url: `/pages/index/index`,
         })
       }

     }
   }
 }
</script>

<template>
  <bm-layout title="订单确认" :header="true">
    <div class="order-successfully-page">
      <span class="describe">下单成功</span>
      <img src="../../assets/images/order-placed-successfully.png" alt="下单成功">


      <div class="button-box">
        <div class="button-sxg" @click="goPage('detail')">查看详情</div>
        <div class="button-sxg" @click="goPage">返回首页</div>
      </div>
    </div>
  </bm-layout>

</template>

<style lang="scss">

.order-successfully-page{
  width: 100vw;
  height: 100%;
  padding: 8vh 20px 20px;
  display: flex;
  flex-direction: column;
  align-items: center;
  box-sizing: border-box;
  .describe{
    margin-top: 50px;
    font-size: 50px;
    font-weight: 600;
    color: #fab72d;
  }
  .button-box{
    width: 80vw;
    display: flex;
    align-items: center;
    justify-content: space-between;
    margin-top: 50px;
    div{
      width: 48%;
    }
  }
}
</style>
