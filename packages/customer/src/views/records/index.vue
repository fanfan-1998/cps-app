<!--
 * @Author: chenlei
 * @Date: 2021-08-17 14:44:51
 * @LastEditors: Please set LastEditors
 * @LastEditTime: 2021-10-13 16:48:02
 * @Description:
-->
<template>
  <bm-layout
    title="中奖记录"
    :header="true"
  >
    <view class="records">
      <bm-scroll-view
        :data-source-url="url"
        :default-params="params"
        :filter="filter"
      >
        <template v-slot="{ data }">
          <wallet-list
            :data="data"
          />
        </template>
      </bm-scroll-view>
    </view>
  </bm-layout>
</template>

<script>
import { scan } from "@/api";
import "./index.scss"
import WalletList from "./list/index.vue";

export default {
  name: 'RECORDS',
  components: {
    'wallet-list': WalletList
  },
  data() {

    let date = new Date();
    let year = date .getFullYear();
    let month = date.getMonth() + 1;
    let str = `${year}-${month > 9?'':'0'}${month}`;

    return {
      url: scan.WIN_RECORD,
      dataSource: [
        {
          name: "博智年度分利协议",
          code: "HBMX202010210004",
          amount: "100",
          time: "2021-8.25",
          templatePolicyNames: ['扫码政策']
        }
      ],
      params: {
        yearAndMonth: str,
        type: '',
        page: 1,
        size: 10
      },
      filter: [
        {
          type: "bm-picker",
          trigger: 'change',
          value: str,
          field: "yearAndMonth",
          props: {
            mode: "date",
            fields: "month"
          }
        },
        {
          trigger: "tag",
          field: "type",
          value: "",
          options: [
            {
              label:"全部",
              value: ""
            },
            {
              label:"收入",
              value: "add"
            },
            {
              label:"支出",
              value: "reduce"
            }
          ]
        }
      ]
    }
  },
  mounted(){

  }
}

</script>
