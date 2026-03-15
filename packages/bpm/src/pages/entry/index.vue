<!--
 * @Author: yangzhang
 * @Date: 2022-09-30 18:05:43
 * @LastEditors: kasuie
 * @LastEditTime: 2022-10-13 09:53:13
 * @Descripttion:
-->
<template>
  <div class="entry-wrap">
    <at-button
      :on-click="() =>goUrl('views/sfa-leave/index')"
      style="width:200px"
      size="small"
    >
      请假申请
    </at-button>
    <at-button
      :on-click="() =>goUrl('views/travelReimbursement/index')"
      style="width:200px;margin-top: 20px;"
      size="small"
    >
      出差申请
    </at-button>
    <at-button
      :on-click="() =>goUrl('views/repair-clock-in/index')"
      style="width:200px;margin-top: 20px;"
      size="small"
    >
      补打卡申请
    </at-button>
    <at-button
      :on-click="() =>goUrl('views/sfa-overtime/index')"
      style="width:200px;margin-top: 20px;"
      size="small"
    >
      加班申请
    </at-button>
    <at-button
      :on-click="() =>goUrl('views/dealer/index')"
      style="width:200px;margin-top: 20px;"
      size="small"
    >
      经销商审批
    </at-button>
    <at-button
      :on-click="() =>goUrl('pages/index/index')"
      style="width:200px;margin-top: 20px;"
      size="small"
    >
      待办页面
    </at-button>
    <at-button
      :on-click="() =>goUrl('views/mdm-terminal/index')"
      style="width:200px;margin-top: 20px;"
      size="small"
    >
      新增终端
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
