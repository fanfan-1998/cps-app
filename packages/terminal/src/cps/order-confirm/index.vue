<template>
  <bm-layout title="订单确认" :header="true">
    <div class="order-confirm_page">
      <div class="user-info_box">
        <div class="user-info_item title"><img src="../../assets/images/iocn6.png" alt="">客户信息</div>
        <div class="user-info_item"><span class="label">终端信息:</span><span>{{ orderInfo.terminalName }}</span></div>
        <div class="user-info_item" v-if="orderInfo.dealerName"><span
          class="label">上级客户:</span><span>{{ orderInfo.dealerName }}</span></div>
        <div class="user-info_item"><span class="label">联系人:</span><span>{{ orderInfo.shopkeeperName || "" }}</span>
        </div>
        <div class="user-info_item"><span class="label">联系电话:</span><span>{{
            orderInfo.shopkeeperPhone || ""
          }}</span></div>
        <div class="user-info_item"><span class="label">收货地址:</span><span>{{
            orderInfo.terminalAddress || ""
          }}</span></div>

        <div class="user-info_item" v-if="orderInfo.orderType === 'free'">
          <span class="label">经销商名称:</span>
          <picker class="at-input-picker" mode="selector" name="country"
                  :value="customers"
                  @change="customersChange($event)"
                  :range="findByTerminalType"
                  range-key="customerName"
                  placeholder="请选择"
          >
            <view class="picker" v-if="customers">{{ customers }}</view>
            <view class="notHave" v-else>请选择经销商</view>
          </picker>
        </div>
        <div class="user-info_item"><span
          class="label">经销商编码:</span><span>{{ customerCode || orderInfo.dealerCode || "" }}</span></div>

        <div class="user-info_item" v-if="orderInfo.orderType === 'free'">
          <span class="label">打印模板:</span>
          <picker class="at-input-picker" mode="selector" name="country"
                  :value="printModelName"
                  @change="printTemplateChange($event)"
                  :range="printTemplateType"
                  range-key="templateName"
                  placeholder="请选择"
          >
            <view class="picker" v-if="printModelName">{{ printModelName }}</view>
            <view class="notHave" v-else>请选择打印模板</view>
          </picker>
        </div>

        <div class="user-info_item" v-if="orderInfo.orderType">
          <span class="label">打印联数:</span>
          <input type="number" placeholder="请输入打印联数" v-model="printCount">
        </div>

        <div class="user-info_item" v-if="orderInfo.orderType">
          <span class="label">是否随货发走:</span>
          <span  @click="isFollowSendCaheng('Y')" style="margin-right: 10rpx">
            <radio color="#FFDD91" :checked="isFollowSend === 'Y'"/>是
          </span>
          <span @click="isFollowSendCaheng('N')">
            <radio  color="#FFDD91" :checked="isFollowSend === 'N'"/>否
          </span>
        </div>

      </div>

      <div class="order-info_box">
        <div class="order-info_title"><img src="../../assets/images/expense.png" alt="">订单信息</div>
        <div class="order_goods_content">
          <div class="goods_box" v-for="i in productList" :key="i.id">
            <img :src="imgBaseUrl + i.picUrl + '.id'" alt="123">
            <div class="goods_box_right">
              <div class="title">{{ i.productName }}</div>
              <div class="goods_code">
                <span>商品编码: </span><span>{{ i.productCode }}</span>
                <span v-if="i.accessoriesFlag === '1'" class="product_code">辅料</span>
              </div>
              <div class="goods_code"><span>规格: </span><span>{{ i.spec }}</span></div>
              <div class="number_box">
                <div><span v-if="orderInfo.orderType === 'standard'" class="number_text">{{
                    i.price
                  }}</span><span>x</span><span class="number_text">{{ i.quantity }}</span><span>{{ i.salesUnit }}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div class="button-box">
        <div class="button-sxg" v-if="orderInfo.orderType" @click="confirmSubmitOrder(0)">
          暂存
        </div>
        <div class="button-sxg" @click="confirmSubmitOrder(1)">
          提交订单
        </div>
      </div>

    </div>
  </bm-layout>
</template>

<script>
import request from '@/utils/request'
import Taro from "@tarojs/taro"
import "./index.scss"
import {getImageBaseUrl} from "util/config";


export default {
  name: "index",
  data() {
    return {
      imgBaseUrl: getImageBaseUrl(),
      productList: [], // 商品列表
      orderInfo: {
        orderTotalQuantity: 0,
        orderSource: "",
        orderType: "",
      },
      printTemplateType: [],//打印模板集合
      findByTerminalType: [],// 经销商
      printModelCode: '',//打印模板编码
      printModelName: '',//打印模板名称
      customerCode: '',// 经销商编码
      customers: '',// 经销商名称
      userCode: '', // 订单创建编码
      fullName: '', // 下单人
      isFollowSend: 'Y', // 是否随货发走
      printCount: 5, // 打印数量
      editInfo: null, // 编辑订单
    }
  },
  async onLoad() {
    const eventChannel = Taro.getCurrentPages()[Taro.getCurrentPages().length - 1].getOpenerEventChannel()
    eventChannel.on("getData", async (data) => {
      console.log(data, 'getData');
      Taro.showLoading({title: "加载中...."})
      const {supplier, orderType} = data
      if(supplier && supplier.orderCode) {
        /**
         * 编辑免费订单(赠品要货)  需要额外接收传递进来的 履约系统,打印联数
         */
        this.editInfo = {
          orderCode: supplier.orderCode,
          id: supplier.id,
        }
        this.orderInfo.orderType = orderType

        const fields = ['printModelCode', 'printModelName', 'printCount', 'isFollowSend',
          'customerCode', 'userCode', 'fullName', 'performanceSystem']
        fields.forEach(item => {
          this[item] = supplier[item]
        })
        this.customers = supplier.dealerName
        this.customerCode = supplier.dealerCode
        this.dealer = supplier.dealerCode

        await this.getTerminalInfo(Taro.getStorageSync("terminalVoItem").terminalCode) // 当前登录人终端
        await this.getSupplierList()
        await this.findByTerminalCode()//经销商
        await this.findTemplateList(this.customerCode)
      } else if(data.orderType === 'free') { // 赠品要货
        this.orderInfo = {
          orderType
        }
        const terminalCode = Taro.getStorageSync("terminalVoItem").terminalCode

        // 当前登录人终端
        await this.getTerminalInfo(terminalCode)
        // 获取销售公司
        await this.getSupplierList()
        // 获取经销商 并获取打印模板列表
        await this.findByTerminalCode()

      }

      if (data.orderType === 'standard') { // 卖品要货 目前卖品要货已经写了单独的页面,不进入这个入口

        this.orderInfo = {
          ...this.orderInfo,
          orderType,
          saleCompany: supplier.saleCompany, // 所属公司编码
          saleCompanyName: supplier.saleCompanyName, // 所属公司名称
          customerCode: supplier.customer.dealerCode, //  供货商编码
          customerName: supplier.customer.dealerName, //  供货商名称
          dealer: supplier.customer.dealerCode, //  供货商编码
        }

        this.orderInfo.performanceSystem = data.supplier.customer.performanceSystem // 履约系统
        await this.getTerminalInfo(Taro.getStorageSync("terminalVoItem").terminalCode) // 当前登录人终端
        await this.findByTerminalCode()//经销商

      }


      if(data.orderType === '1') { // 向经销商请货
        this.orderInfo.dealerCode = data.supplier.customer.customerCode // 供货商编码
        this.orderInfo.customerCode = data.supplier.customer.customerCode // 供货商名称

        this.orderInfo.dealerName = data.supplier.customer.customerName // 供货商名称
        this.orderInfo.customerName = data.supplier.customer.customerName // 供货商名称

        console.log(data.supplier.terminalCode, 'terminalCode222');
        await this.getTerminalInfo(Taro.getStorageSync("terminalVoItem").terminalCode)
        // await this.findByTerminalCode()//经销商
      }

      this.orderInfo.orderTotalQuantity = data.orderTotalQuantity // 商品总数
      this.productListInit(data)  // 商品数据

      Taro.hideLoading()
    })

  },
  methods: {

    /**
     * 商品数据重构
     * data 上个页面传送过来的数据
     */
    productListInit(data) {
      this.productList = data.productList.map(item => {
        const {
          productCode,
          productName,
          quantity,
          price,
          businessCode,
          productType,
          spec,
          companyCode,
          product,
          companyName
        } = item
        const obj = {
          primaryPictureUrl: item.picUrl,
          salesUnit: item.saleUnit,
          productCode,
          productName,
          companyCode: this.orderInfo.saleCompany || companyCode,
          companyName: this.orderInfo.saleCompanyName || companyName,
          productType,
          quantity,
          accessoriesFlag:product && product.accessoriesFlag,
          spec
        }
        if (data.orderType === 'standard' || !data.orderType) { // 卖品要货
          obj.price = price
          obj.businessCode = businessCode // 询价使用
        }
        if (data.orderType === 'free') {
          obj.printingPrice = 0
        }
        return obj
      })
    },

    /**
     * 获取终端信息
     * @param terminalCode
     */
    async getTerminalInfo(terminalCode) {
      const res = await request.get("/crm-mdm/v1/terminal/terminal/findDetailByTerminalCode", {terminalCode})
      const {terminalAddress, terminalName, terminalType, orgList, shopkeeperName, shopkeeperPhone} = res
      const {positionCode, userName, userCode} = Taro.getStorageSync("userPositionInfo") // 当前登录人职位信息
      const {fullName} = Taro.getStorageSync("terminalUserInfo") // 当前登录人信息
      const {account} = Taro.getStorageSync("userInfo") // 当前登录人基本信息
      this.orderInfo = {
        ...this.orderInfo,
        terminalAddress, // 收货地址
        terminalCode, // 终端编码
        terminalName, // 终端名称
        terminalType, // 终端类型
        shopkeeperName, // 联系人
        shopkeeperPhone, // 联系电话
        positionCode, // 职位编码
        orgCode: orgList[0].orgCode, // 组织编码
        orgName: orgList[0].orgName, // 组织名称
        positionName: userName, // 职位名称
        orderCreateCode: userCode, // 订单创建编码
        orderCreateName: fullName, // 下单人
        orderTotalAmount: 0, //  商品总数
        createName: fullName, // 创建人
        createAccount: account, // 创建人
        modifyName: fullName, // 创建人
        modifyAccount: account, // 创建人
      }
      if (!shopkeeperPhone) {
        await this.getTerminalShopAssistant(terminalCode)
      }
    },

    // 查询经销商
    async findByTerminalCode() {
      try {
        const res = await request.get('/crm-mdm/v1/terminal/terminalSupply/findByTerminalCode',
          {
            code: this.orderInfo.terminalCode,
          },
        );
        if (res) {
          this.findByTerminalType = res || []
          if(this.findByTerminalType.length === 1 && !this.editInfo) {
            // 非编辑 默认取第0个
            this.setCustomer(res[0])
            // 新增订单的时候获取默认打印模板(当前终端有历史订单，会查询历史的打印模板)
            !this.editInfo && await this.getTemplateDefault(this.orderInfo.terminalCode)
            // 获取打印模板列表
            await this.findTemplateList(this.customerCode)
          }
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
    },

    /**
     * 获取店员信息
     * @param terminalCode
     * @returns {Promise<void>}
     */
    async getTerminalShopAssistant(terminalCode) {
      const res = await request.get("/crm-mdm/v1/terminalUser/terminalUser/findDetailsByTerminalCode", {terminalCode})
      console.log(res);
      if (res && res.length) {
        const d = res.find(i => i.accountType === '1')
        this.orderInfo.shopkeeperName = d.fullName || res[0].fullName
        this.orderInfo.shopkeeperPhone = d.userPhone || res[0].userPhone
      }
    },

    /**
     * 获取销售公司
     * @returns {Promise<void>}
     */
    async getSupplierList() {
      Taro.showLoading({title: "加载中...."})
      const url = "/crm-mdm/v1/terminal/terminalSupply/findByTerminalCode"
      const res = await request.get(url, {
        page: 1,
        size: 5,
        keyword: '',
        code: Taro.getStorageSync("terminalVoItem").terminalCode
      })
      const isZB =  res.find(i => i.customerCode === '010201')
      this.orderInfo.performanceSystem = isZB ? 'ZB' : 'WMS'
      console.log(res);
    },

    /**
     * 获取默认打印模板（只有新增的时候查询）
     */
    async getTemplateDefault(terminalCode) {
      const res = await request.get("/crm-octm/v1/replaceOrderVo/replaceOrderVo/findLastTemplateByTerminalCode", {terminalCode})
      this.printModelCode = res.templateCode
      this.printModelName = res.templateName
    },

    /**
     * 获取打印模板列表
     * @returns {Promise<void>}
     */
    async findTemplateList(customerCode) {
      Taro.showLoading({title: "加载中...."})
      const res = await request.post("/crm-dms/v1/order/flow/findTemplateList", {
        customerCode: customerCode || this.orderInfo.customerCode || "",
        performanceSystem: this.orderInfo.performanceSystem || "",
        page: 1,
        pageNum: 1,
        pageSize: 30
      })

      if (res && res.length) {
        this.printTemplateType = res
        if(this.printTemplateType.length > 1  && !this.printModelCode) {
          // 有打印模板 且 不是编辑订单 且 没有查询到默认的打印模板
          this.printTemplateChange({detail: {value: 0}})
        }
      }
    },

    // 选择打印模板
    printTemplateChange(e) {
      console.log(e, 'printTemplateChange');
      let index = e.detail.value
      this.printModelCode = this.printTemplateType[index].templateCode
      this.printModelName = this.printTemplateType[index].templateName
    },

    /**
     * 选择是否随单发走
     * @param e
     */
    isFollowSendCaheng(e) {
      this.isFollowSend = e
    },

    /**
     * 选择经销商 并 获取打印模板
     * @param e
     */
    customersChange(e) {
      let index = e.detail.value
      this.setCustomer(this.findByTerminalType[index])
      // 获取打印模板
      this.findTemplateList(this.customerCode)
    },

    /**
     * 设置经销商的值
     * @param customer
     */
    setCustomer(customer) {
      this.customerCode = customer.customerCode || ""
      this.customers = customer.customerName || ""
      this.userCode = customer.userCode || ""
      this.fullName = customer.fullName || ""
      this.printModelCode = "" // 清空打印模板
      this.printModelName = ""
    },

    formVerify() {
      let errMessage = ''
      if (this.orderInfo.orderType === 'free' && !this.printModelCode) {
        errMessage = "请选择打印模板"
      }
      if (this.orderInfo.orderType === 'free' && !this.customerCode) {
        errMessage = "请选择经销商"
      }
      if(this.orderInfo.orderType && !this.printCount) {
        errMessage = "请输入打印联数"
      }
      if(errMessage) {
        wx.showToast({
          title: errMessage,
          icon: "none",
        })
      }
      return !errMessage
    },

    /**
     * 确认提交
     */
    confirmSubmitOrder(submitFlag) {
      if(!this.formVerify()) return;
      Taro.showModal({
        title: "提示",
        content: "确认提交订单?",
        success: async (r) => {
          if (r.confirm) {
            let params, requestURL;
            let method = "post";
            if (this.orderInfo.orderType) {
              params = this.purchaseProductSubmitParams(submitFlag)
              requestURL = "/crm-octm/v1/replaceOrder/replaceOrder" // 新增要货订单, 编辑(要货订单、免费订单)
              if (this.orderInfo.orderType === 'free' && !this.editInfo) {
                requestURL = "/crm-octm/v1/replaceOrder/replaceOrder/createSubmit"
              }
            } else {
              params = this.requestGoodsSubmitParams()
              requestURL = "/crm-sfa/v1/replaceOrder/replaceOrder"
            }

            if(this.editInfo) {
              method = "patch"
            }
            Taro.showLoading({title: "提交中", icon: "none"})
            const res = await request[method](requestURL, params)
            Taro.hideLoading()
            Taro.reLaunch({
              url: `/cps/order-successfully/index?id=${res.id}&orderType=${this.orderInfo.orderType}&orderCode=${res.orderCode}`,
            })
          }
        }
      })
    },

    /**
     * 请货提交参数
     */
    requestGoodsSubmitParams() {
      const submitParams = {...this.orderInfo}
      submitParams.replaceOrderDetailEntityList = this.productList
      return submitParams
    },

    /**
     * 采购（赠品/卖品）提交参数
     */
    purchaseProductSubmitParams(submitFlag) {
      let submitParams = {...this.orderInfo}
      submitParams.replaceOrderDetailEntityList = this.productList
      submitParams.printModelCode = this.printModelCode
      submitParams.printModelName = this.printModelName
      submitParams.printCount = this.printCount
      submitParams.isFollowSend = this.isFollowSend

      submitParams.customerCode = submitParams.dealerCode =  this.customerCode
      submitParams.customers = submitParams.dealerName = this.customers
      submitParams.userCode = this.userCode
      submitParams.fullName = this.fullName
      submitParams.submitFlag = submitFlag
      if(this.editInfo) {
        submitParams = {...submitParams, ...this.editInfo}
      }
      return submitParams
    }
  }
}
</script>


<style scoped>

</style>
