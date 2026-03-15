<!--
 * @Author: chenlei
 * @Date: 2021-08-17 16:10:14
 * @LastEditors: chenlei
 * @LastEditTime: 2021-09-07 16:24:23
 * @Description:
-->
<template>
  <div class="scan-list">
    <div
      v-for="item in data"
      :key="item.id"
      class="scan-list-item"
    >
      <div class="title">{{item.materialName}}</div>
      <div class="p1">
        <label>码类型</label>
        <span>
          <span><bm-form-text
            :value="item.barCodeType"
            dict-code="barCodeTypes"
          /></span>
        </span>
      </div>
      <div class="p1">
        <label>录入类型</label>
        <span><bm-form-text
          :value="item.enterType"
          dict-code="enterTypes"
        /></span>
      </div>
      <div class="" v-for="(i,index) in item.rewardRelScanCodeItemVos" :key="index">
        <div class="p1">
          <label>分利类型</label>
          <span>{{i.rewardStatisticsVo.name||''}}</span>
        </div>
        <div class="p1">
          <label>分利总计</label>
          <span>{{ i.rewardStatisticsVo.amount||''}}</span>
        </div>
        <div class="p1">
          <label>所属协议</label>
          <span>{{ i.agreementNames||'' }}</span>
        </div>
        <div class="p1 split-line">
          <label>分利政策</label>
          <span>{{ i.policyNameStr||''}}</span>
        </div>        
      </div>
      <div class="" v-if="!item.rewardRelScanCodeItemVos">
        <div class="p1">
          <label>分利类型</label>
          <span></span>
        </div>
        <div class="p1 split-line">
          <label>分利总计</label>
          <span></span>
        </div>
        <div class="p1">
          <label>所属协议</label>
          <span></span>
        </div>
        <div class="p1">
          <label>分利政策</label>
          <span></span>
        </div>
      </div>
      <div class="p1">
        <label>商品串码</label>
        <span>{{ item.barCode }}</span>
      </div>
      <div class="p1">
        <label>扫码时间</label>
        <span>{{ item.createTime}}</span>
      </div>
    </div>
  </div>
</template>

<script>

import "./index.scss"
import { ymdTime } from "@/utils/common";
export default {
  name: 'WalletList',
  props: {
    data: {
        type: Array,
        default: () => []
    }
  },
  data(){
    return{
      rewardRelScanCodeItemVos:[
        {
          agreementNames:'测试协议',
          policyNameStr:'测试政策',
          rewardStatisticsVo:[
            {
              amount:10,
              balance:0,
              flag:0,
              key:0,
              name:'红包',
            },
            {
              amount:10,
              balance:1,
              flag:0,
              key:0,
              name:'积分',
            },
            

          ]
        }
      ]
    }
  },

  methods:{
    ymdTime,
  }
  
}

</script>
