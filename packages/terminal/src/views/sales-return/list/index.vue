<template>
  <bm-layout
    title="退货记录"
    :header="true"
  >
    <div class="scan-code-salesReturn">
      <div class="search-content">
        <div class="search-row-input">
          <input
            v-model="searchParams.returnCode"
            placeholder="请输入退货单号"
            type="text"
            @confirm="beforeSearch"
          >
          <div @click="beforeSearch">
            <i class="iconfont bm-search" />
            <span>查询</span>
          </div>
        </div>
      </div>
      <div class="tabs" v-if="sourceType === '2'">
        <div
          v-for="(i, index) in tabs"
          :key="index"
          class="tab"
          :class="{ 'active': searchParams.returnSourceType === i.dictCode}"
          @click="changeReturnSourceType(i.dictCode)"
        >
          {{ i.dictValue }}
        </div>
      </div>
      <div class="list-container">
        <scroll-view
          :scroll-y="true"
          scroll-with-animation
          style="height: 100%;margin-top: 10px;"
          :scroll-top="0"
          :lower-threshold="50"
          :upper-threshold="50"
          @scrolltolower="listScroll"
        >
          <div class="page-center">
            <div
              v-for="(i,index) in listData"
              :key="index"
              class="page-center-card"
              @click="goDetailPage(i.id)"
            >
              <div class="card-title">
                <div>
                  <span class="toCircle">退</span><span>{{ i.returnCode }}</span>
                </div>
                <div>
                  {{ i.approveStatus === "1" ? '待审批' : i.approveStatus === "2" ? "审批通过" : "审批驳回" }}
                </div>
              </div>
              <!--            <p class="value">{{ i.codeTypeId }}</p>-->
              <p class="page-center-row">
                <span class="label">退货终端</span><span class="value">{{ i.returnTerminalName }}</span>
              </p>
              <p class="page-center-row">
                <span class="label">供货商</span><span class="value">{{ i.lastDealerName }}</span>
              </p>
              <p class="page-center-row">
                <span class="label">退货时间</span><span class="value">{{ i.returnDate }}</span>
              </p>
              <p class="page-center-row">
                <span class="label">建单人</span><span class="value">{{ i.createName }}</span>
              </p>
              <p class="page-center-row">
                <span class="label">下单人</span><span class="value">{{ i.salespersonName }}</span>
              </p>
              <p
                v-if="sourceType == '2'"
                class="page-center-row"
              >
                <span class="label">关联发货单号</span><span class="value">{{ i.sourceDeliveryCode }}</span>
              </p>

              <div
                v-if="sourceType == '2' && i.approveStatus == '2'"
                class="confirm-return"
              >
                <span
                  class="return-btn"
                  @click="confirmReturn($event,i)"
                >确认退回</span>
              </div>
            </div>
          </div>
        </scroll-view>
      </div>
      <div class="page-button">
        <div
          class="button-sxg"
          @click="openModal(true)"
        >
          创建退货单
        </div>
      </div>
    </div>
    <div
      v-if="productQuantity"
      class="confirm-modal"
      @touchmove.prevent
    >
      <div class="custom-modal-body">
        <div class="customname">
          <div class="custom-modal-body_title">
            发货方式:
          </div>
          <picker
            class="pickerType"
            mode="selector"
            name="country"
            :value="deliveryIndex"
            :range="deliveryMethodList"
            range-key="dictValue"
            placeholder="请选择"
            @change="deliveryChange($event)"
          >
            <div class="picker">
              {{ deliveryMethodList[deliveryIndex] ? deliveryMethodList[deliveryIndex].dictValue : "请选择发货方式" }}
            </div>
          </picker>
        </div>
        <div
          v-if="deliveryMethod == 'buildoneself'"
          class="customname"
        >
          <div class="custom-modal-body_title">
            配送人员:
          </div>
          <input
            v-model="deliveryPersonnel"
            type="text"
            placeholder="请输入配送人员"
          >
        </div>
<!--        <div-->
<!--          v-if="deliveryMethod == 'buildoneself'"-->
<!--          class="customname"-->
<!--        >-->
<!--          <div class="custom-modal-body_title">-->
<!--            联系方式:-->
<!--          </div>-->
<!--          <input-->
<!--            v-model="deliveryPersonnelPhone"-->
<!--            type="text"-->
<!--            placeholder="请输入联系方式"-->
<!--          >-->
<!--        </div>-->
<!--        <div-->
<!--          v-if="deliveryMethod == 'buildoneself'"-->
<!--          class="customname"-->
<!--        >-->
<!--          <div class="custom-modal-body_title">-->
<!--            车牌号:-->
<!--          </div>-->
<!--          <input-->
<!--            v-model="carNumber"-->
<!--            type="text"-->
<!--            placeholder="请输入配送车辆车牌号"-->
<!--          >-->
<!--        </div>-->
        <div
          v-if="deliveryMethod == 'express'"
          class="customname"
        >
          <div class="custom-modal-body_title">
            快递公司:
          </div>
          <input
            v-model="expressCompanyName"
            type="text"
            placeholder="请输入快递公司"
          >
        </div>
        <div
          v-if="deliveryMethod == 'express'"
          class="customname"
        >
          <div class="custom-modal-body_title">
            物流单号:
          </div>
          <input
            v-model="materialsBillNumber"
            type="text"
            placeholder="请输入物流单号"
          >
        </div>
        <div class="button-box">
          <div
            class="button-sxg default"
            @click="productQuantity = false"
          >
            取消
          </div>
          <div
            class="button-sxg default"
            @click="submitReturn()"
          >
            确认
          </div>
        </div>
      </div>
    </div>
    <div
      v-if="showButtonModal"
      class="confirm-modal"
      @click="openModal(false)"
    >
      <div
        class="custom-modal-body"
        style="margin-top: 40vh"
      >
        <template v-for="i in buttons">
          <div
            v-if="!i.hiddenByTerminalType || !i.hiddenByTerminalType.includes(entryPage.terminal.terminalType)"
            :key="i.type"
            class="button-sxg"
            @click.stop="goCreatePage(i)"
          >
            {{ i.name }}
          </div>
        </template>
      </div>
    </div>
  </bm-layout>
</template>

<script>
import  Taro from "@tarojs/taro"
import request from "../../../utils/request";
import "./index.scss"
export default {
  name: "Index",
  data() {
    return {
      listData: [],
      pagination: {
        page: 1,
        size: 10,
        totalPage:0
      },
      searchParams: {
        returnCode: '',
        returnSourceType: "",
      },
      modalShow: false,
      sourceType: '', // 退货源
      entryPage:{
        terminal:{},
      },
      productQuantity:false,
      quantity:'',
      currentData:{},// 退回当前数据
      deliveryIndex:-1,
      deliveryMethodList:[],//发货方式数据字典
      deliveryMethod:'',// 发货方式
      deliveryPersonnel:'',// 配送人员
      deliveryPersonnelPhone:'',//联系方式
      carNumber:'',//配送车辆车牌号
      expressCompanyName:'',//快递公司
      materialsBillNumber:'',// 物流单号
      tabs: [
        {
          dictCode: "",
          dictValue: "全部",
        },
        {
          dictCode: "NON_SOURCE_ORDER",
          dictValue: "无源单",
        },{
          dictCode: "SOURCE_ORDER",
          dictValue: "源单",
        },
      ],
      showButtonModal: false,
      buttons: [
        {
          name: '无源单退货-赠品退货',
          type:'free',
          pageUrl: "/views/scan-code/index",
        },{
          name: '无源单退货-商品退货',
          type: 'normal',
          pageUrl: "/views/scan-code/index",
          hiddenByTerminalType: ['1'],
        },{
          name: '源单退货',
          type:'order',
          pageUrl: "/cps/shipping-list/index"
        },
      ]
    }
  },

  onLoad(option) {
    console.log(option);
    this.sourceType = option.sourceType;
    const ter = Taro.getStorageSync("terminalVoItem"); // 当前登录的终端
    this.entryPage.terminal = ter;
    this.getDictCode()
  },
  onShow() {
    this.getData()
  },
  methods: {

    openModal(show) {
      if (this.sourceType !== '2') {
        this.goCreatePage()
      } else {
        this.showButtonModal = show;
      }

    },

    /**
     * 类型切换
     * @param value
     */
    changeReturnSourceType(value) {
      console.log(value);
      this.searchParams.returnSourceType = value;
      this.beforeSearch();
    },

    /**
     * 退货
     * @param button
     */
    goCreatePage(button) {
      if (this.sourceType === '2') { // 向寿仙谷退货
        Taro.navigateTo({
          url: `${button.pageUrl}?sourceType=${this.sourceType}&type=salesReturn`,
          success: res => {
            res.eventChannel.emit("getDataSalesReturn", {
              type: "noOrder",
              productType: button.type
            })
          }
        })
      } else { // 向经销商退货
        Taro.navigateTo({
          url: "/cps/supplier/index?orderType=salesReturn&sourceType=" + this.sourceType,
        })
        // Taro.navigateTo({
        //   url: "/views/scan-code/index?type=salesReturn&sourceType=" + this.sourceType,
        // })
      }

    },

    // 确认退回弹窗
    confirmReturn (event,i){

      event.stopPropagation();
      this.currentData= {}
      this.productQuantity = true
      // 当前弹窗数据
      this.currentData = i
    },


    // 选择发货方式
    deliveryChange (e) {
      console.log('picker发送选择改变，携带下标为', e)
      this.deliveryIndex= e.detail.value
      this.deliveryMethod = this.deliveryMethodList[e.detail.value].dictCode
    },

        // 提交前校验
    checkForm () {
      if (!this.deliveryMethod) {
        Taro.showToast({
          title: "请选择发货方式",
          icon: "none",
        });
        return false;
      }
      if (this.deliveryMethod == "buildoneself" && !this.deliveryPersonnel) {
        Taro.showToast({
          title: "请填写配送人员",
          icon: "none",
        });
        return false;
      }
      // if (this.deliveryMethod == "buildoneself" && !this.deliveryPersonnelPhone) {
      //   Taro.showToast({
      //     title: "请填写联系方式",
      //     icon: "none",
      //   });
      //   return false;
      // }
      // if (this.deliveryMethod == "buildoneself" && !this.carNumber) {
      //   Taro.showToast({
      //     title: "请填写配送车辆车牌号",
      //     icon: "none",
      //   });
      //   return false;
      // }
      if (this.deliveryMethod == "express" && !this.expressCompanyName) {
        Taro.showToast({
          title: "请填写快递公司",
          icon: "none",
        });
        return false;
      }
      if (this.deliveryMethod == "express" && !this.materialsBillNumber) {
        Taro.showToast({
          title: "请填写物流单号",
          icon: "none",
        });
        return false;
      }
      return true
    },

    // 提交退回
   async submitReturn () {
      let {returnCode,id} = this.currentData
      if (!this.checkForm()) return false;
      try {
        const res = await request.post('/crm-octm/v1/octm/product/return/returnConfirm',
          {
            returnCode,
            id,
            deliveryMethod:this.deliveryMethod,
            deliveryPersonnel:this.deliveryPersonnel,
            deliveryPersonnelPhone:this.deliveryPersonnelPhone,
            carNumber:this.carNumber,
            expressCompanyName:this.expressCompanyName,
            materialsBillNumber:this.materialsBillNumber,
          },
        );
        if (res) {
          this.findByTerminalType = res || []
        }
      } catch (e) {
        Taro.hideLoading();
        console.log('接口报错了')
        Taro.showToast({
          title: e.data.message || "error",
          icon: "none",
          duration: 3000,
        });
      }
      this.productQuantity = false
      this.getData()
    },

    // 数据字典
    async getDictCode(dictFields = ['dms-delivery-method']) {
      const dictFieldsToString = '?dictTypeCodeList=' + dictFields.join('&dictTypeCodeList=')
      const res = await request.get("/crm-mdm/v1/dictionary/dictdata/findByDictTypeCodeList" + dictFieldsToString)
      if (res['dms-delivery-method']) {
        this.deliveryMethodList = res['dms-delivery-method']
      }
    },

    goDetailPage(id) {
      Taro.navigateTo({
        url: "../detail/index?id=" + id + '&sourceType=' + this.sourceType
      })
    },

    beforeSearch() {
      this.listData = []
      this.pagination.page = 1
      this.getData()
    },


    /**
     * 获取数据
     * @returns {Promise<void>}
     */
    async getData() {
      const { terminal } = this.entryPage;
      Taro.showLoading({title: '加载中...'})
      const res = await request.get("/crm-octm/v1/octm/product/return/findByConditions", {
        ...this.pagination,
        ...this.searchParams,
        terminalCode: terminal.terminalCode,
        sourceType:this.sourceType,
      })
      console.log(res);
      if(this.pagination.page === 1) {
        this.listData = res.records;
      } else {
        this.listData = [...this.listData, ...res.records]
      }
      this.pagination.totalPage = res.pages
      Taro.hideLoading()
      console.log( this.listData);
    },

    /**
     * 下拉
     */
    listScroll() {
      const {page, totalPage} = this.pagination
      if(page < totalPage) {
        this.pagination.page = this.pagination.page + 1
        this.getData()
      }
    },
  }
}
</script>

<style scoped>

</style>
