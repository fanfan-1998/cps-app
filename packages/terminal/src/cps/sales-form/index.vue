<template>
  <bm-layout title="订单确认" :header="true">
    <div class="order-confirm_page">
      <div class="user-info_box">
        <div class="user-info_item title"><img src="../../assets/images/iocn6.png" alt="">客户信息</div>
        <!-- <div class="user-info_item"><span class="label">终端信息:</span><span>{{ orderInfo.terminalName }}</span></div> -->
<!--        <div class="user-item">-->
<!--          <span class="label">订单类型:</span>-->
<!--          <picker class="at-input-picker input-box" mode="selector" name="country"-->
<!--                  :value="orderTypeval"-->
<!--                  @change="purchaseOrderChange($event)"-->
<!--                  :disabled="true"-->
<!--                  :range="purchaseOrderType"-->
<!--                  range-key="dictValue"-->
<!--                  placeholder="请选择"-->
<!--          >-->
<!--            <div class="picker-table">-->
<!--              <div class="picker">{{ orderTypeval || "请选择订单类型" }}</div>-->
<!--              <img src="../../assets/images/箭头右@3x.png" style="width: 20rpx; height: 32rpx;" alt="编辑图标"/>-->
<!--            </div>-->

<!--          </picker>-->

<!--        </div>-->
        <div class="user-item">
          <span class="label">经销商名称:</span>
          <picker class="at-input-picker input-box" mode="selector" name="country"
                  :value="dealerName"
                  @change="findByTerminalChange($event)"
                  :range="findByTerminalType"
                  range-key="customerName"
                  placeholder="请选择"
          >
            <div class="picker-table">
              <div class="picker">{{ dealerName || "请选择经销商" }}</div>
              <img src="../../assets/images/箭头右@3x.png" style="width: 20rpx; height: 32rpx;" alt="编辑图标"/>
            </div>
          </picker>

        </div>
        <div class="user-item"><span class="label">经销商编码:</span><span class="input-box">{{
            dealerCode || ""
          }}</span></div>
        <div class="user-item" v-if="orderTypevalCode == 'free'">
          <span class="label">所属公司:</span>
          <picker class="at-input-picker input-box" mode="selector" name="country"
                  :value="salesCompanyName"
                  @change="companyChange($event)"
                  :range="companyType"
                  range-key="salesCompanyName"
                  placeholder="请选择"
          >
            <div class="picker-table">
              <div class="picker">{{ salesCompanyName || "请选择所属公司" }}</div>
              <img src="../../assets/images/箭头右@3x.png" style="width: 20rpx; height: 32rpx;" alt="编辑图标"/>
            </div>
          </picker>
        </div>
        <div class="user-item"><span class="label">履约系统:</span><span>{{ performanceSystem }}</span></div>
      </div>
      <div class="user-info_box">
        <div class="user-info_item title"><img src="../../assets/images/require-goods/iocn地址.png" alt="">地址信息
        </div>
        <div class="order-address">
          <div class="left"><img src="../../assets/images/register/location@2x.png" alt=""></div>
          <div class="right">
            <div class="address">{{ orderInfo.terminalAddress || "" }}</div>
            <div class="name">
              <div class="default">默认</div>
              <div class="user">
                <text>{{ orderInfo.shopkeeperName || "" }}</text>
                <text>{{ orderInfo.shopkeeperPhone || "" }}</text>
              </div>
            </div>
          </div>
        </div>
        <div class="user-item arrivalDate"><span class="print">期望到货日期:</span><span>{{
            expectedArrivalTime
          }}</span></div>
      </div>
      <div class="order-info_syg">
        <div class="order-info_title"><img src="../../assets/images/expense.png" alt="">订单信息</div>
        <div class="cell-add" @click="goodsAdd">
          <span>商品列表</span>
          <img src="../../assets/images/箭头右@3x.png" style="width: 20rpx; height: 32rpx;" alt="编辑图标"/>
        </div>
        <div class="order_goods_content">
          <scroll-view class="goods_box"
                       :show-scrollbar="false"
                       scroll-x
                       v-for="(i, index) in productList"
                       :key="i.id"
          >
            <movable-area class="order_goods_list">
              <movable-view class="toBule" direction="horizontal" inertia="true" out-of-bounds="true">
                <img :src="imgBaseUrl + i.picUrl + '.id'" alt="123">
                <div class="goods_box_right">
                  <div class="title">{{ i.productName }}</div>
                  <div class="goods_code"><span>商品编码: </span><span>{{ i.productCode }}</span></div>
                  <div class="goods_code"><span>规格: </span><span>{{ i.spec }}</span></div>
                  <div class="goods_code"><span>零售价: </span><span>{{ i.retailPrice }}</span></div>
                  <div class="number_box">
                    <!-- <div>
                      <span v-if="orderInfo.orderType === 'standard'" class="number_text">{{ i.price }}</span>
                      <span>x</span><span class="number_text">{{ i.quantity }}</span><span>{{ i.salesUnit }}</span>
                    </div> -->
                    <div class="number-content">
                      <text>数量:</text>
                      <div class="number-box">
                        <span @click="subtractCount(i, index)">-</span>
                        <input min="0" @focus="() => {
                        productList[index].quantity = i.quantity
                      }" @change="e => inputCount(e, i, index)" v-model="i.quantity" type="number">
                        <span @click="addCount(i, index)">+</span></div>
                    </div>
                  </div>
                </div>
              </movable-view>
              <div class="delete" :data-index="index" @click="deleteInfo(i,index)"><span>刪除</span></div>
            </movable-area>
          </scroll-view>
        </div>
      </div>
      <div class="user-info_box">
        <div class="user-info_item title"><img src="../../assets/images/require-goods/iocn结算管理.png" alt="">结算信息
        </div>
        <div class="user-item">
          <span class="label">订单总金额:</span>
          <span class="input-box">{{ orderInfo.orderTotalPrice || "" }}</span>
        </div>
        <div class="user-item">
        </div>
      </div>
      <div class="user-info_box bottom-margin">
        <div class="user-info_item title"><img src="../../assets/images/require-goods/iocn打印.png" alt="">打印模板选择
        </div>
        <div class="user-item">
          <span class="print">打印模板名称:</span>
          <picker class="at-input-picker input-box" mode="selector" name="country"
                  :value="printModelName"
                  @change="selectPrintTempalte($event)"
                  :range="findTemplateList"
                  range-key="templateName"
                  placeholder="请选择"
          >
            <div class="picker">{{ printModelName || "请选择打印模板" }}</div>
          </picker>
          <img src="../../assets/images/箭头右@3x.png" style="width: 20rpx; height: 32rpx;" alt="编辑图标"/>
        </div>
        <div class="user-item"><span class="print">打印模板编码:</span><span class="input-box">{{
            printModelCode || ""
          }}</span></div>
        <div class="user-item">
          <span class="print">是否随货发走:</span>
          <div class="input-box" style="display: flex;">
            <div class="correct" @click="isFollowSendChange('Y')">
              <div :class=" isFollowSend == 'Y' ? 'tick reset-correct' : 'tick'"></div>
              <span>是</span>
            </div>
            <div class="deny" @click="isFollowSendChange('N')">
              <div :class=" isFollowSend == 'N' ? 'tick reset-correct' : 'tick'"></div>
              <span>否</span>
            </div>
          </div>
        </div>
        <div class="user-item">
          <span class="print">打印联数:</span>
          <div class="number-box">
            <span @click="printCountMinus(printCount)">-</span>
            <input min="0" @change="e => printCountInput(e)" v-model="printCount" type="number">
            <span @click="printCountAdd(printCount)">+</span>
          </div>
        </div>
      </div>
      <div class="custom-class" >
        <div class="price-wrap">
          <span>数量合计{{ orderInfo.orderTotalQuantity || 0 }}件</span>
          <span>合计应付：<text class="price-wrap-text">￥{{ orderInfo.orderTotalPrice || 0 }}</text></span>
        </div>
        <div class="button">
           <div class="button-zc" @click="confirmSubmitOrder(0)">暂存订单</div>
          <div class="button-tj" @click="confirmSubmitOrder(1)">提交订单</div>
        </div>
      </div>
    </div>
  </bm-layout>
</template>

<script>
import request from '@/utils/request'
// import { Uploader } from '@tarojs/components'
import Taro from "@tarojs/taro"
import "./index.scss"
import Decimal from "decimal.js"
import {getImageBaseUrl} from "util/config";
import {inputNumberValidation} from "../../utils/common"


export default {
  name: "index",
  components: {
    // Uploader
  },
  data() {
    return {
      imgBaseUrl: getImageBaseUrl(),
      productList: [], // 商品列表
      orderInfo: {
        orderTotalQuantity: 0,
        orderSource: "terminal"
      },
      orderTypeval: '标准订单',
      orderTypevalCode: 'standard',//订单类型
      purchaseOrderType: [],//订单类型数据字典
      findByTerminalType: [],//经销商
      findTemplateList: [],//打印模板
      companyType: [],//所属公司数据
      dealerCode: '',// 经销商编码
      dealerName: '',// 经销商名称
      orderType: '',//订单来源
      terminalCode: '',//终端编码
      performanceSystem: '',//履约系统
      printModelCode: '',//打印模板编码
      printModelName: '',//打印模板名称
      isFollowSend: 'Y',//是否随货发走
      expectedArrivalTime: '',// 送达时间
      salesCompanyName: '',// 所属公司名称
      salesCompanyCode: '',// 所属公司编码
      fullName: '',
      userCode: '',
      printCount: 5,// 打印联数
    }
  },
  async onLoad(options) {
    Taro.showLoading({title: '加载中...'})
    console.log(options, 'options');
    Taro.removeStorageSync("getStandardData");
    await this.getDictCode()
    this.orderInfo.orderType = options ? options.orderType : "";
    let terminalCode = Taro.getStorageSync("terminalVoItem").terminalCode
    this.terminalCode = terminalCode

    !options.edit && await this.getTerminalInfo(this.terminalCode)
    await this.findByTerminalCode()//经销商
    await this.companyInfo()//所属公司

    if(options.edit) {
      // 编辑
      const eventChannel = Taro.getCurrentPages()[Taro.getCurrentPages().length - 1].getOpenerEventChannel()
      eventChannel.on("getOrderInfo", async (data) => {
        console.log(data, 'getOrderInfo');
        await this.getTerminalInfo(data.terminalCode)
        this.productList = data.replaceOrderDetailVoList.map(item => {
          item.performanceSystem = data.performanceSystem
          return item
        }) // 商品详情
        this.editDataOfFactoryOrder(data)
        this.productListInit( this.productList)  // 商品数据
        await this.findTemplate()//打印模板
      })
    }

    Taro.hideLoading()
  },

  /**
   * 生命周期函数--监听页面卸载
   */
  onUnload: function () {
  },

  async onShow(res) {
    let getStandardData = Taro.getStorageSync("getStandardData");
    // 选择商品 返回 订单确认页面
    if (getStandardData) {
      let {productList, orderType, orderTotalPrice, orderTotalQuantity} = getStandardData
      console.log(productList, 'productList');

      this.orderInfo.orderTotalQuantity = orderTotalQuantity // 商品总数
      this.orderInfo.orderTotalPrice = orderTotalPrice // 商品总金额
      if (productList) {
        this.performanceSystem = productList[0].performanceSystem
      }
      this.productListInit(productList)  // 商品数据
      this.calculateTotalPrice()
      !this.printModelCode && await this.getTemplateDefault(this.dealerCode)
      await this.findTemplate()//打印模板
    } else {
      // this.productList = []
    }


  },

  beforeDestroy() {
    Taro.removeStorageSync("getStandardData");
  },

  methods: {

    /**
     * 编辑数据
     * @param data
     */
    editDataOfFactoryOrder(data) {
      console.log(data)
      const orderGlobalFiled = [ 'dealerCode', 'dealerName', 'terminalCode', 'printCount',
        'performanceSystem', 'printModelCode', 'printModelName', 'isFollowSend','expectedArrivalTime', 'userCode', 'fullName']
      orderGlobalFiled.forEach(filed => {
        this[filed] = data[filed]
      })

      const orderInfoFiled = ['orderTotalQuantity', 'shopkeeperName', 'shopkeeperPhone', 'terminalAddress', 'orderCode', 'id']
      orderInfoFiled.forEach(filed => {
        this.orderInfo[filed] = data[filed]
      })

      this.orderInfo.orderTotalPrice = data.orderTotalAmount
      this.orderTypevalCode = data.orderType
      this.orderTypeval = this.purchaseOrderType.find(item=> item.dictCode === data.orderType).dictValue

    },
    /**
     * 商品数据重构
     * data 上个页面传送过来的数据
     */
    productListInit(productList) {
      console.log(productList, 'bbbbbbbbbbbbb');

      this.productList = productList.map(item => {
        const {
          productCode,
          productName,
          printingPrice,
          quantity,
          picUrl,
          retailPrice,
          productType,
          spec,
          performanceSystem,
          businessCode,
          businessName,
          fpCompanyCode,
          fpCompanyName,
          companyCode,
          companyName
        } = item
        const obj = {
          picUrl,
          primaryPictureUrl: item.picUrl,
          salesUnit: item.saleUnit,
          productCode,
          productName,
          companyCode: fpCompanyCode || companyCode,
          companyName: fpCompanyName || companyName,
          productType,
          quantity,
          retailPrice,
          spec,
          businessCode,
          printingPrice,
          businessName,
          performanceSystem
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
      const {terminalAddress, terminalName, terminalType, orgList, shopkeeperName, shopkeeperPhone, provinceName} = res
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
      this.setDeliveryTime(provinceName)
      if (!shopkeeperPhone) {
        await this.getTerminalShopAssistant(terminalCode)
      }
    },

    /**
     * 设置送达时间
     * @param {*} provinceName 省市名称
     */
    setDeliveryTime(provinceName) {
      const provinces = ["江苏省", "浙江省", "上海市"];
      if (provinces.includes(provinceName)) {
        this.expectedArrivalTime = '2~3天送达'
      } else {
        this.expectedArrivalTime = '3天后送达'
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


    // 所属公司
    async companyInfo() {
      const res = await request.get("/crm-mdm/v1/salesCompany/salesCompany/findByDto", {
        customerCode: this.dealerCode || "",
        performanceSystem: this.performanceSystem || "",
        size: 30,
        pageNum: 1,
        pageSize: 30
      })
      console.log(res);
      if (res && res.length) {
        this.companyType = res || []

      }
    },


    /**
     * 获取默认打印模板（只有新增的时候查询）
     * @param terminalCode 经销商编码
     */
    async getTemplateDefault(terminalCode) {
      const res = await request.get("/crm-octm/v1/replaceOrderVo/replaceOrderVo/findLastTemplateByTerminalCode", {terminalCode})
      this.printModelCode = res.templateCode
      this.printModelName = res.templateName
    },


    // 打印模板
    async findTemplate() {
      const res = await request.post("/crm-dms/v1/order/flow/findTemplateList", {
        customerCode: this.dealerCode || "",
        performanceSystem: this.performanceSystem || "",
        page: 1,
        pageNum: 1,
        pageSize: 30
      })
      console.log(res);
      if (res && res.length) {
        this.findTemplateList = res || []
        if(res.length && !this.printModelCode) {
          this.selectPrintTempalte({detail:{value: 0}})
        }
      }
    },


    // 选择订单类型
    purchaseOrderChange(e) {
      let index = e.detail.value
      this.orderTypevalCode = this.purchaseOrderType[index].dictCode
      this.orderTypeval = this.purchaseOrderType[index].dictValue
      this.salesCompanyName = ""
      this.salesCompanyCode = ""
      // this.dealerCode = ""
      // this.dealerName = ""
      this.performanceSystem = ""
      this.orderInfo.orderTotalQuantity = 0
      this.orderInfo.orderTotalPrice = 0
      this.productList = []

    },

    // 选择经销商
    findByTerminalChange(e) {
      let index = e ? e.detail.value : 0
      this.dealerCode = this.findByTerminalType[index].customerCode
      this.dealerName = this.findByTerminalType[index].customerName
      this.fullName = this.findByTerminalType[index].fullName
      this.userCode = this.findByTerminalType[index].userCode

      this.productList = []
      this.orderInfo.orderTotalQuantity = 0
      this.orderInfo.orderTotalPrice = 0
    },

    // 选择所属公司
    companyChange(e) {
      let index = e.detail.value
      this.salesCompanyCode = this.companyType[index].salesCompanyCode
      this.salesCompanyName = this.companyType[index].salesCompanyName
    },

    // 是否随货发走
    isFollowSendChange(val) {
      this.isFollowSend = val || ""
    },


    // 选择打印模板
    selectPrintTempalte(e) {
      let index = e.detail.value
      this.printModelCode = this.findTemplateList[index].templateCode
      this.printModelName = this.findTemplateList[index].templateName
    },

    // 查询经销商
    async findByTerminalCode() {
      try {
        const res = await request.get('/crm-mdm/v1/terminal/terminalSupply/findByTerminalCode',
          {
            code: this.terminalCode,
          },
        );
        if (res) {
          this.findByTerminalType = res || []
          this.findByTerminalType.length && this.findByTerminalChange()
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

    // 删除
    deleteInfo(data, index) {
      const productIndex = this.productList.findIndex(i => i.productCode === data.productCode)
      if (productIndex !== -1) {
        this.productList[productIndex].quantity = 0
        this.productList.splice(index, 1)
        this.totalize()
        this.calculateTotalPrice()
      }
    },

    /**
     * 计算总数
     */
    totalize() {
      this.orderInfo.orderTotalQuantity = this.productList.reduce((currentValue, item) => {
        return currentValue + item.quantity
      }, 0)
    },

    /**
     * 输入数量
     * @param e
     * @param data
     * @param index 下标
     */
    inputCount(e, data, index) {
      this.productList[index].quantity = inputNumberValidation(e.detail.value || 0)
      this.calculateTotalPrice()
      this.totalize()
    },


    /**
     * 数量增加
     * @param e dom
     * @param data 数据源
     * @param index 数据下标
     */
    addCount(data, index) {
      data.quantity = Number(data.quantity) + 1
      this.productList[index] = data
      this.calculateTotalPrice()
      this.totalize()
    },


    /**
     * 数量减少
     * @param data 数据源
     * @param index 数据下标
     */
    subtractCount(data, index) {
      if (data.quantity === 0) {
        return
      }
      data.quantity = Number(data.quantity) - 1
      this.productList[index] = data
      this.calculateTotalPrice()
      this.totalize()
    },


    // 打印联数 - 数量减少
    printCountMinus(printCount) {
      if (printCount === 0) {
        return
      }
      this.printCount = printCount - 1
    },

    // 打印联数 - 数量增加
    printCountAdd(printCount) {
      this.printCount = printCount + 1
    },

    // 打印联数 - 输入数量
    printCountInput(e) {
      this.printCount = inputNumberValidation(e.detail.value || 0)
    },


    /**
     * 计算总金额
     */
    calculateTotalPrice() {
      this.orderInfo.orderTotalPrice = 0;
      this.productList.forEach((item) => {
        const productTotalPrice = Number(Decimal(item.retailPrice || 0).times(item.quantity || 0).toString())
        this.orderInfo.orderTotalPrice = Number(Decimal(this.orderInfo.orderTotalPrice).add(productTotalPrice).toString())
      })
    },

    // 数据字典
    async getDictCode(dictFields = ['purchase_order_type']) {
      const dictFieldsToString = '?dictTypeCodeList=' + dictFields.join('&dictTypeCodeList=')
      const res = await request.get("/crm-mdm/v1/dictionary/dictdata/findByDictTypeCodeList" + dictFieldsToString)
      this.purchaseOrderType = res.purchase_order_type.filter((item) => {
        // 过滤免费订单
        return item.dictCode != 'free'
      })
    },

    // 添加商品
    goodsAdd() {
      if (!this.orderTypevalCode) {
        Taro.showToast({
          title: "请选择订单类型",
          icon: "none",
        });
        return;
      }
      if (!this.dealerCode) {
        Taro.showToast({
          title: "请选择经销商",
          icon: "none",
        });
        return;
      }
      const arr = {
        productList: this.productList,//商品数据
        orderTotalQuantity: this.orderInfo.orderTotalQuantity || 0,// 商品总数
        orderTotalPrice: this.orderInfo.orderTotalPrice || 0, // 商品总金额
      }
      const val = {
        orderType: this.orderInfo.orderType || "",
        dealerCode: this.dealerCode || "",
        productType: this.orderTypevalCode || "",
        terminalCode: this.orderInfo.terminalCode || "",
        orderTotalQuantity: this.orderTotalQuantity || ""
      }
      Taro.navigateTo({
        url: `/cps/sales-form/components/goods-list/index?val=${JSON.stringify(val)}`,
        success: (res) => {
          res.eventChannel.emit("productDataDisplay", arr)

        }
      })
    },


    // 提交前校验
    checkForm() {
      if (!this.orderTypevalCode) {
        Taro.showToast({
          title: "请选择订单类型",
          icon: "none",
        });
        return false;
      }
      if (!this.dealerCode) {
        Taro.showToast({
          title: "请选择经销商",
          icon: "none",
        });
        return false;
      }
      if (this.orderTypevalCode == "free" && !this.salesCompanyCode) {
        Taro.showToast({
          title: "请选择所属公司",
          icon: "none",
        });
        return false;
      }
      if (!this.performanceSystem) {
        Taro.showToast({
          title: "请选择履约系统",
          icon: "none",
        });
        return false;
      }
      if (!this.orderInfo.terminalAddress) {
        Taro.showToast({
          title: "地址不能为空",
          icon: "none",
        });
        return false;
      }
      if (!this.productList.length) {
        Taro.showToast({
          title: "请添加商品",
          icon: "none",
        });
        return false;
      }
      if (!this.printModelCode) {
        Taro.showToast({
          title: "请选择打印模板",
          icon: "none",
        });
        return false;
      }
      if (this.printCount == 0) {
        Taro.showToast({
          title: "请输入打印联数",
          icon: "none",
        });
        return false;
      }
      return true
    },


    /**
     * 确认提交
     */
    confirmSubmitOrder(submitFlag) {
      Taro.showModal({
        title: "提示",
        content: "确认提交订单?",
        success: async (r) => {
          if (r.confirm) {
            let params, requestURL;
            let method = "post";
            console.log(this.orderInfo);
            if (this.orderInfo.orderType) {
              if (submitFlag === 1 && !this.checkForm()) return false;
              requestURL = "/crm-octm/v1/replaceOrder/replaceOrder/createSubmit"
              params = this.purchaseProductSubmitParams(submitFlag)
              console.log(params, 'params');
              if(params.orderCode) { // 编辑
                requestURL = "/crm-octm/v1/replaceOrder/replaceOrder"
                method = 'patch'
              }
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
     * 采购提交参数
     */
    purchaseProductSubmitParams(submitFlag) {
      let terminalUserInfo = Taro.getStorageSync("terminalUserInfo")
      let productData = this.productList.filter(
        (v) => v.quantity
      ); // （数量为空）的商品
      const submitParams = {
        ...this.orderInfo,
        replaceOrderDetailEntityList: productData,
        // expectedArrivalTime:this.expectedArrivalTime,
        isFollowSend: this.isFollowSend,
        salesCompanyCode: this.salesCompanyCode,
        salesCompanyName: this.salesCompanyName,
        printModelName: this.printModelName,
        printModelCode: this.printModelCode,
        performanceSystem: this.performanceSystem,
        dealerName: this.dealerName,
        dealerCode: this.dealerCode,
        orderType: this.orderTypevalCode,
        fullName: terminalUserInfo && terminalUserInfo.fullName,
        userCode: this.userCode,
        printCount: this.printCount,
        submitFlag
      }
      return submitParams
    }
  }
}
</script>


<style scoped>

</style>
