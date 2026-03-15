<template>
  <bm-layout
    title="兑奖记录"
    :header="true"
    :is-bg-color="true"
    :visible="true"

    class-name="index-page"
  >
    <div class="redeem-prizes-record">
      <div class="page-head">
        <div>
          <span class="value_box">{{countAllData.auditCount + countAllData.notAuditCount}}</span>
          <span class="label_box">已兑奖</span>
        </div>
        <div>
          <span class="value_box">{{countAllData.auditCount}}</span>
          <span class="label_box">已核销</span>
        </div>
        <div>
          <span class="value_box">{{countAllData.notAuditCount}}</span>
          <span class="label_box">待核销</span>
        </div>
      </div>
      <div class="search-box">
        <input type="text" v-model="searchParams.materialName"  @confirm="resetPagination" placeholder="请输入产品名称">
        <div class="search-button" @click="resetPagination">
          <bm-icon type="at-icon-search" />
          <span>查询</span>
        </div>
      </div>
      <div class="tabs">
        <div @click="tabChange(0)" :class="{'item-tab': true, 'checked': searchParams.auditState === 0}">待核销</div>
        <div @click="tabChange(1)" :class="{'item-tab': true, 'checked': searchParams.auditState === 1}">已核销</div>
      </div>
      <div class="page-content">
        <scroll-view     :scroll-y="true"
                         @scrolltolower="onScroll"
                         scroll-with-animation
                         style="height: 60vh"
                         :scroll-top="0"
                         :lower-threshold="50"
                         :upper-threshold="50">
          <div class="item-data-box" v-for="(i, index) in listData" :key="index">
            <div class="row"><span class="flex">兑奖时间：<span class="value">{{ i.cashTime }}</span></span></div>
            <div class="row-title pl10"><span class="sign">兑奖</span><span class="value ml12">{{ i.cashDetailCode }}</span></div>
            <div class="blackblock">
              <div class="row"><span>兑奖产品信息</span></div>
              <div class="row"><span>{{ i.cashGoodName }}</span><span class="value"> {{ i.codeTypeDesc }}</span></div>
            </div>
            <div class="button-box" v-if="searchParams.auditState === 0">
              <div class="button-sxg btn1" @click="supplementalGoods(i.cashDetailCode)">确认补货</div>
            </div>
          </div>
        </scroll-view>
      </div>
      <div class="page-button-box">
        <div  class="button-sxg btn2" @click="goPage">扫码兑奖</div>
      </div>
    </div>
  </bm-layout>
</template>

<script>
import './index.scss'
import request from "../../../utils/request";
import Taro from "@tarojs/taro";
export default {
  name: "index",
  data() {
    return {
      countAllData: {
        auditCount: 0, // 已核销
        notAuditCount: 0, // 待核销
        waitAuditCount: 0, // 代发货
        takeAuditCount: 0 // 代收货数量
      },
      searchParams: {  // 查询参数
        auditState: 0,
        materialName: '',
      }, // 查询参数
      listData: [], // 列表数据
      pagination: {
        page: 1,
        size: 5,
        totalPage: 0
      }, // 分页

    }
  },
  onShow(){
    // this.getListData()
    this.resetPagination()
    this.getCountAllData()
  },
  methods: {

    goPage() {
      Taro.navigateTo({
        url: '/views/redeem-prizes/scan-code/index'
      })
    },

    /**
     * 补货
     */
    async supplementalGoods(cashDetailCode) {
      let _this = this
      wx.showModal({
        title: '提示',
        content: '确认补货？',
        async success (res) {
          if (res.confirm) {
            await request.post('/crm-cps-mobile/v1/gift/rewardGiftCashDetail/terminalConfirm', {cashDetailCode})
            Taro.showToast({
              title: '补货成功',
              icon: 'none'
            })
            setTimeout(() => {
              _this.resetPagination()
              _this.getCountAllData()
            }, 2000)
          } else if (res.cancel) {
          }
        }
      })

    },

    /**
     * 下拉到底
     */
    onScroll() {
      this.pagination.page = this.pagination.page + 1
      this.getListData()
    },

    /**
     * 切换tab
     */
    tabChange(auditState) {
      this.searchParams.auditState = auditState
      this.resetPagination()
    },

    /**
     * 重置分页
     */
    resetPagination() {
      this.pagination.page = 1
      this.listData = []
      this.getListData()
    },

    /**
     * 获取列表数据
     */
    async getListData() {
      const {totalPage, page} = this.pagination
      if(totalPage && totalPage < page ) {
        return
      }
      console.log(Taro.getStorageSync('terminalVoItem').terminalCode);
      const res = await request.get('/crm-cps-mobile/v1/gift/rewardGiftCashDetail/findByConditionsExt', {
        ...this.searchParams,
        ...this.pagination,
        executorCode: Taro.getStorageSync('terminalVoItem').terminalCode
      })
      console.log(res);
      this.pagination.totalPage = res.pages
      this.listData = [...res.records, ...this.listData]
      console.log(res);
    },

    /**
     * 获取总数量数据
     */
    async getCountAllData() {
      this.countAllData = await request.get('/crm-cps-mobile/v1/gift/rewardGiftParticipatorVo/findTerminalStateCount', null)
    }
  }
}
</script>

<style scoped>

</style>
