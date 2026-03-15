<!--
 * @Author: chenlei
 * @Date: 2021-08-17 14:44:51
 * @LastEditors: chenlei
 * @LastEditTime: 2021-08-27 15:06:16
 * @Description:
-->
<template>
  <bm-layout title="核销明细" :header="true">
    <div class="wallet">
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
    </div>
  </bm-layout>
</template>

<script>
import { cost } from "@/api";
import Taro from '@tarojs/taro';
import WalletList from "./list/index.vue";

import "./index.scss"
const _user = Taro.getStorageSync('userInfo')
export default {
  name: 'CostDetail',
  components: {
    'wallet-list': WalletList
  },
  data() {
    let date = new Date();
    let year = date .getFullYear();
    let month = date.getMonth() + 1;
    let str = `${year}-${month >9 ?'':'0'}${month}`;

    return {
      url: `${cost.VERIFICATION_LIST}`,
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
        reviewStatus: '',
        terminalCode:_user.terminalVoList?_user.terminalVoList[0].terminalCode:''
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
          field: "reviewStatus",
          value: "",
          options: [
            {
              label:"全部",
              value: ""
            },
            {
              label:"已通过",
              value: "2"
            },
            {
              label:"已驳回",
              value: "3"
            }
          ]
        }
      ]
    }
  }
}

</script>
