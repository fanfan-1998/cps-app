<script>
import Taro from "@tarojs/taro";
import request from "@/utils/request";
import "./index.scss"
export default {
  name: "CouponList",
  // components: {modal},
  data() {
    return {
      listData: [],
      allowRequest: true, // 允许请求
      totalPages: 0,
      searchParams: {
        page: 1,
        size: 10,
        keyword: ""
      }
    }
  },
  async onLoad() {
    await this.getDictCode();
    this.beforeSearch()
  },
  methods: {
    goDetailPage(orderCode) {
      Taro.navigateTo({
        url: `/cps/voucher-redemption/coupon-detail/index?orderCode=${orderCode}`,
      })
    },

    /**
     * 获取数据字典
     * @returns {Promise<void>}
     */
    async getDictCode() {
      this.dictCodeObj = await request.get(`/crm-mdm/v1/dictionary/dictdata/findByDictTypeCodeList?dictTypeCodeList=mallCardProperty`);
    },

    beforeSearch() {
      this.searchParams.page = 1;
      this.listData = []
      this.getListData()
    },

    async getListData() {
      Taro.showLoading({title: "加载中..."});
      if(!this.allowRequest) return;
      this.allowRequest = false;
      try {
        const res = await request.post("/crm-octm/v1/card/order/findByConditions", this.searchParams)
        res.records.forEach((item) => {
          item.cardPropertyName = this.dictCodeObj['mallCardProperty'].find(c => item.cardProperty === c.dictCode).dictValue
        })
        this.listData = [...res.records, ...this.listData]
      } finally {
        this.allowRequest = true;
        Taro.hideLoading();
      }
    },

    scrollToLower() {
      if(this.searchParams.page < this.totalPages) {
        this.searchParams.page += this.searchParams.page;
        this.getListData()
      }
    },

    /**
     * 扫码
     * @param type 业务类型
     */
    goScancode(type) {

      Taro.scanCode({
        success: async (e) => {

          // let barCode = e.result.split("c=")[1];
          let barCode = encodeURIComponent(e.result);
          console.log(e, barCode);
          Taro.navigateTo({
            url: "/cps/voucher-redemption/coupon-detail/index?barCode=" + barCode,
          })
        },
      });
    },
  }
}
</script>

<template>
  <bm-layout
    title="卡券订单"
    :header="true"
  >
    <div class="coupon-list">
      <movable-area style="width: 100%;height: 100%;">
        <div class="search-content">
          <div class="search-row-input">
            <input
              v-model="searchParams.keyword"
              placeholder="请输入订单编码"
              type="text"
            >
            <div @click="beforeSearch">
              <i class="iconfont bm-search" />
              <span>查询</span>
            </div>
          </div>
        </div>
        <scroll-view
          :scroll-y="true"
          scroll-with-animation
          :upper-threshold="50"
          style="height: 73vh; margin-top: 10px"
          :scroll-top="0"
          :lower-threshold="50"
          @scrolltolower="scrollToLower"
        >
          <div class="page-center" >
            <template v-if="listData && listData.length">
              <div
                v-for="(i, index) in listData"
                :key="index"
                class="page-center-card"
                @click="goDetailPage(i.orderCode)"
              >
                <div>
                  <div class="card-title">
                    <span class="weight">订单编码</span><span>{{ i.orderCode }}</span>
                  </div>
                  <p class="page-center-row">
                    <span class="label">会员名称</span><span class="value">{{ i.memberName }}</span>
                  </p>
                  <p class="page-center-row">
                    <span class="label">手机号</span><span class="value">{{ i.memberPhone }}</span>
                  </p>
                  <p class="page-center-row">
                    <span class="label">会员编码</span><span class="value">{{ i.memberCode }}</span>
                  </p>
                  <p class="page-center-row">
                    <span class="label">卡券属性</span><span class="value">{{ i.cardPropertyName }}</span>
                  </p>
                </div>
              </div>
            </template>

            <div
              v-else
              class="placeholder-box"
            >
              <img src="../../../assets/images/not-order.png" alt="暂无订单">
              <span>暂无数据!!!</span>
            </div>
          </div>
        </scroll-view>

        <div class="page-button">
          <div
            class="button-sxg"
            @click="goScancode"
          >
            创建核销订单
          </div>
        </div>
<!--        <movable-view direction='all' inertia    class="float-button">-->
<!--          <div  id="touchmove-button" @click="modalShow = true">筛</div>-->
<!--        </movable-view>-->
      </movable-area>
<!--      <modal :show.sync="modalShow" :options="searchFormOptions" @confirm="beforeSearch"></modal>-->
    </div>
  </bm-layout>
</template>

<style scoped>

</style>
