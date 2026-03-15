<!--
 * @Author: chenlei
 * @Date: 2021-08-17 16:10:14
 * @LastEditors: Tang Hao
 * @LastEditTime: 2024-01-19 11:24:09
 * @Description:
-->
<template>
  <div class="wallet-list">
    <div
      v-for="item in dataList"
      :key="item.id"
      class="wallet-list-item"
    >
      <div class="radio-box" v-if="current === 0">
          <view :class="item.ischecked? 
          'radio-checked radio':'radio-none radio' " @tap="changeCheckStatus(item)"></view>
      </div>
      <div class="content">
        <!-- <div class="title">{{item.terminalName || item.createAccount}}</div> -->
        <div class="title">{{item.terminal && item.terminal.terminalName}}</div>
        <div class="p1">
          <label>终端编码</label>
          <span>{{ item.terminal && item.terminal.terminalCode }}</span>
        </div>
        <div class="p1">
          <label>审核金额</label>
          <span>{{ item.amount }} 元</span>
        </div>
        <div class="p1">
          <label>提交时间</label>
          <span>{{ item.submitTime }}</span>
        </div>
        <div class="p1" v-if="item.auditTime">
          <label>通过时间</label>
          <span>{{ item.auditTime }}</span>
        </div>
        <div class="p1" v-if="item.rejectTime">
          <label>驳回时间</label>
          <span>{{ item.rejectTime }}</span>
        </div>
        <div class="p1">
          <label>核销编码</label>
          <span>{{ item.sourceCode }}</span>
        </div>        
      </div>

    </div>
  </div>
</template>

<script>

import "./index.scss"

export default {
  name: 'WalletList',
  props: {
    data: {
        type: Array,
        default: () => []
    },
    isAll:{
      type:Boolean,
      default:()=>false
    },
    current:{
      type:Number,
      default:()=>0
    }
  },
  data(){
    return{
      dataList:[],
      dataSource: [
        {
          name: "博智年度分利协议",
          code: "HBMX202010210004",
          amount: "100",
          time: "2021-8.25",
          templatePolicyNames: ['扫码政策']
        },{
          name: "博智年度分利协议2",
          code: "HBMX202010210005",
          amount: "100",
          time: "2021-8.30",
          templatePolicyNames: ['扫码政策']
        }
      ],
    }
  },
  watch:{
    data(val){
      if(val){
        this.dataList = val.map(a=>{
          return{
            ...a,
            ischecked:true
          }
        })        
        console.log('this.dataList==',this.dataList)
        this.$emit('change',this.dataList)
      }
    },
    isAll(val){
      console.log('传进来的值',val)
      this.dataList = this.dataList.map(a=>{
        return{
          ...a,
          ischecked:val
        }
      })
      this.$emit('change',this.dataList)
    }
  },
  mounted(){
    console.log(this.dataList)
    // this.initData()
    // console.log('this.dataList===',this.dataList)
  },
  methods:{ 
    initData(){
      this.dataList = this.dataSource.map(a=>{
        return{
          ...a,
          ischecked:true
        }
      })
    },
    // 改变选中状态
    changeCheckStatus(item){
      const index = this.dataList.findIndex(a=>a.id === item.id)
      console.log('当前点击的索引===',index)
      this.dataList[index].ischecked = !item.ischecked
      this.$emit('change',this.dataList)
    }
  }
}

</script>
