<!--
 * @Author: 冯杰
 * @Date: 2021-08-17 14:44:51
 * @LastEditors: chenlei
 * @LastEditTime: 2021-09-29 23:11:14
 * @Description:
-->
<template>
  <bm-layout
    title="查看收货信息"
    :header="true"
  >
    <at-card>
      <view class="title">
        <span>收货信息</span>
      </view>
      <at-list>
        <at-list-item
          title="联系人"
          :extra-text="result.receiveName"
        />
        <at-list-item
          title="联系方式"
          :extra-text="result.receivePhone"
        />
        <at-list-item
          title="所在地区"
          :extra-text="result.chengshi"
        />
        <at-list-item
          title="详细地址"
          :extra-text="result.street"
        />
      </at-list>
    </at-card>
    <at-card v-if="status === 1 || status === 2">
      <view class="title">
        <span>快递信息</span>
      </view>
      <at-list>
        <at-list-item
          title="快递公司"
          :extra-text="result.companyName"
        />
        <at-list-item
          title="快递单号"
          :extra-text="result.deliverCode"
        />
      </at-list>
    </at-card>
    <at-card v-if="status === 2">
      <view class="title">
        <span>物流信息</span>
      </view>
      <view class="timeLine">
        <span>
          08-06 <br>
          15:00
        </span>
        <view class="rounline">
          <view class="round" />
          <view class="line" />
        </view>
        <span>
          您的订单已提交成功
        </span>
      </view>
      <view class="timeLine">
        <span>
          08-06 <br>
          15:00
        </span>
        <view class="rounline">
          <view class="round" />
          <view class="line" />
        </view>
        <span>
          您的订单已提交成功
        </span>
      </view>
      <view class="timeLine">
        <span>
          08-06 <br>
          15:00
        </span>
        <view class="rounline">
          <view class="round" />
          <view class="line" />
        </view>
        <span>
          您的订单已提交成功
        </span>
      </view>
    </at-card>
  </bm-layout>
</template>

<script>
import Taro from "@tarojs/taro";
import request from '@/utils/request.ts'
import deliveryinfo from '@/api/deliveryinfo.ts'
import "./index.scss"

export default {
  name: 'Address',
  data(){
    return {
      checkedList: [],
      checkboxOption: [{
        value: 'default',
        label: '设为默认',
      }],
      result:{},
      status: 0
    }
  },
  created() {
    let { router: { params } } = Taro.getCurrentInstance();
    this.status = Number(params.status);
  },
  mounted() {
    let { router: { params } } = Taro.getCurrentInstance();
    this.getDeliveryinfoList(params.id)
  },
  methods:{
    handleChange (value) {
      this.checkedList = value
    },
    async getDeliveryinfoList(id){
      const result =  await request.get(deliveryinfo.GET_DELIVERYINFO+id)
      this.result = {
        ...result,
        chengshi:result.province+''+result.city+''+result.district
      }
    }
  }
}

</script>
