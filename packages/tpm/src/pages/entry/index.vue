<!--
 * @Author: yangzhang
 * @Date: 2022-09-30 18:05:43
 * @LastEditors: FengJie
 * @LastEditTime: 2022-11-23 15:11:15
 * @Descripttion:
-->
<template>
  <div class="entry-wrap">
    <at-button
      :on-click="() =>goUrl('views/implement/index')"
      style="width:200px"
      size="small"
    >
      活动执行
    </at-button>
    <at-button
      :on-click="() =>goUrl('views/sig_agreement/index')"
      style="width:200px;margin: 20px 0;"
      size="small"
    >
      陈列协议
    </at-button>
    <at-button
      :on-click="() =>goUrl('views/data_collection/index')"
      style="width:200px"
      size="small"
    >
      数据采集
    </at-button>
  </div>
</template>

<script>
  import Taro from "@tarojs/taro";
  import "./index.scss";
  export default {
    data(){
      return {

      }
    },
    methods:{
        goUrl(url){
          Taro.navigateTo({
            url,
          });
        }
    }
  }
</script>
