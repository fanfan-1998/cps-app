<!--
 * @Author: chenlei
 * @Date: 2021-08-17 14:44:51
 * @LastEditors: chenlei
 * @LastEditTime: 2021-09-10 11:34:56
 * @Description:
-->
<template>
  <bm-layout
    title="扫码记录"
    :header="true"
  >
    <div class="scan">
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
import { scan } from "@/api";
import WalletList from "./list/index.vue";

import "./index.scss"

export default {
  name: 'Integrals',
  components: {
    'wallet-list': WalletList
  },
  data() {
    let date = new Date();
    let year = date .getFullYear();
    let month = date.getMonth() + 1;
    let str = `${year}-${month > 9?'':'0'}${month}`;

    return {
      url: scan.SCAN_LIST,
      params: {
        yearAndMonth: str,
        status: ''
      },
      filter: [
        {
          type: "bm-picker",
          trigger: 'change',
          value: str,
          field: "createTime",
          props: {
            mode: "date",
            fields: "month"
          }
        },
        {
          trigger: "search",
          placeholder: "输入商品串码或商品名称查询",
          field: "barCodeAndProductName"
        },
        {
          trigger: 'submit',
          title: '按条件筛选',
          rules: [
            {
              type: "bm-radio-button-group",
              field: "barCodeType",
              label: "码类型",
              value: '',
              props: {
                size: "small",
                button: true,
                value: '1',
                options: [
                  {
                    label: "全部",
                    value: ''
                  },
                  {
                    label: "箱码",
                    value: '1'
                  },
                  {
                    label: "盒码",
                    value: '2'
                  }
                ]
              }
            },
            {
              type: "bm-radio-button-group",
              field: "enterType",
              label: "录入类型",
              value: '',
              props: {
                size: "small",
                button: true,
                options: [
                  {
                    label: "全部",
                    value: ''
                  },
                  {
                    label: "手动录入",
                    value: '1'
                  },
                  {
                    label: "扫码录入",
                    value: '2'
                  }
                ]
              }
            },
            // {
            //   type: "bm-radio-button-group",
            //   field: "profitType",
            //   label: "分利类型",
            //   value: '',
            //   props: {
            //     size: "small",
            //     button: true,
            //     options: [
            //       {
            //         label: "全部",
            //         value: ''
            //       },
            //       {
            //         label: "现金",
            //         value: '1'
            //       },
            //       {
            //         label: "红包",
            //         value: '2'
            //       },
            //       {
            //         label: "费用",
            //         value: '3'
            //       },
            //       {
            //         label: "积分",
            //         value: '4'
            //       }
            //     ]
            //   }
            // },
            {
              type: "at-input",
              field: "agreementName",
              label: "所属协议",
              value: '',
              props: {
                placeholder: '请输入所属协议名称点击确认查询'
              }
            }
          ]
        }
      ]
    }
  }
}

</script>
