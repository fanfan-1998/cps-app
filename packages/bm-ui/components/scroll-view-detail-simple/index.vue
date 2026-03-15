<!--
 * @Author: chenlei
 * @Date: 2021-08-17 14:44:51
 * @LastEditors: Tang Hao
 * @LastEditTime: 2023-11-22 09:46:15
 * @Description: 适用于红包、费用、积分明细
-->
<template>
  <view class="red-packet-detail">
    <view v-if="showSum" class="sum">
      累计收入金额：{{sumData.totalAmount || '0'}}元 &nbsp;&nbsp;
      实际上账金额：{{sumData.amount || '0'}}元
    </view>

    <view v-for="(item, key) in data" :key="key" class="red-packet-detail-item">
      <view class="icon">
        <img
          :src="
            typeof rule.icon == 'function' ? rule.icon(item, key) : rule.icon
          "
          alt=""
        />
      </view>
      <view class="content">
        <view class="title-row">
          <view>
            {{
              typeof rule.title == "function"
                ? rule.title(item, key)
                : item[rule.title]
            }}
          </view>
          <view
            :class="
              item.type == '1' || (rule.type && rule.type(item) == '1')
                ? 'add'
                : 'reduce'
            "
          >
            {{
              typeof rule.amount == "function"
                ? rule.amount(item, key)
                : item[rule.amount]
            }}
          </view>
          <!-- <view v-else class="reduce">
            {{
              typeof rule.change == "function"
                ? rule.change(item, key)
                : item[rule.change]
            }}
          </view> -->
        </view>
        <view class="info-row">
          <view>
            {{
              typeof rule.time == "function"
                ? rule.time(item, key)
                : item[rule.time]
            }}
          </view>
          <view>
            {{
              typeof rule.balance == "function"
                ? rule.balance(item, key)
                : item[rule.balance]
            }}
          </view>
        </view>
        <view class="action-row" v-if="typeof rule.button == 'function' ? rule.button(item, key) : rule.button">
          <view class="button" @tap="rule.buttonConfig.event(item, rule)">{{ rule.buttonConfig.name }}</view>
        </view>
      </view>
    </view>
    <view class="no-scan-record" v-if="!data.length">
      <view class="img" />
      暂无数据
    </view>
  </view>
</template>

<script>
import "./index.scss";

export default {
  name: "ScrollViewDetailSimple",
  props: {
    data: {
      type: Array,
      default: () => [],
    },
    rule: {
      type: Object,
      default: () => {
        changeClass: "add";
      },
    },
    showSum: {
      type: Boolean,
      default: false
    },
    sumData: {
      type: Object,
      default: () => {}
    }
  },
};
</script>
