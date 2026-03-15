<template>
  <bm-layout title="选择商品" :header="true">
    <div class="selected-page_product">
      <div class="search-box">
        <search-input placeholder="请输入商品价格/名称/编码" @confirm="confirmInputSearch"></search-input>
      </div>
      <div class="content_product">
        <div class="content-left_product">
          <!--          商品系列-->
          <template v-for="(i, index) in productTypeListData">
            <div :class="{ 'product_active': i.productLevelCode === selectedProductType.productLevelCode }"
              @click="checkProductType(i)">
              <span>{{ i.productLevelName }} </span>
              <img v-if="i.productLevelCode === selectedProductType.productLevelCode"
                src="../../assets/images/uniF5057.png" alt="">
            </div>
          </template>
        </div>

        <!--        商品列表-->
        <div class="content-right_product">
          <scroll-view style="height: 100%" @scrolltolower="scrollToLower" :scroll-y="true"
            v-if="productListData && productListData.length">
            <div class="item_product" v-for="(i, index) in productListData">
              <img :src="imgBaseUrl + i.picUrl + '.id'" alt="">
              <div class="item_product_right">
                <div class="top">
                  <div class="product_title">{{ i.productName }}</div>
                  <div style="display: flex;">
                    <div class="product_code">{{ i.productCode }}</div>
                    <div v-if="i.product && i.product.accessoriesFlag === '1'" class="product_code" style="background-color: #357752; margin-left: 8px;">辅料</div>
                  </div>

                  <div>
                    <text>规格:</text>
                    {{ i.spec }}
                  </div>
                </div>

                <div class="product_info_price">
                  <text>价格:</text>
                  <text class="price">{{ i.retailPrice }}</text>
                  <text> /{{ i.saleUnit }}</text>
                </div>
                <div class="number-content">
                  <text>数量:</text>
                  <div class="number-box">
                    <span @click="subtractCount(i, index)">-</span>
                    <input min="0" @focus="() => {
                      productListData[index].quantity = i.quantity
                    }" @change="e => inputCount(e, i, index)" v-model="i.quantity" type="number">
                    <span @click="e => addCount(e, i, index)">+</span>
                  </div>
                </div>
              </div>
            </div>
          </scroll-view>
          <div v-else-if="showNoDataImage" class="placeholder">
            <img src="../../assets/images/not-data.png" alt="" />
            <span>暂无商品</span>
          </div>
        </div>
      </div>

      <!--      购物车-->
      <div class="cart-box">
        <div class="shopping-cart-box" @click="showCart = false" v-show="showCart">
          <div class="shopping-cart-content" @click.stop="">
            <div class="shopping-cart-box-title">
              <div>
                <!--                              <radio :checked="true" color="#facd68"/>-->
                购物车
              </div>
              <!--              <span style="color:#a51010;">删除</span>-->
            </div>
            <div class="shopping-cart-list">
              <template v-for="(i, index) in selectedProduct">
                <movable-area class="moveArea">
                  <movable-view class="movableView" direction="horizontal" inertia="true" out-of-bounds="true">
                    <div class="item_product">
                      <img :src="imgBaseUrl + i.picUrl + '.id'" alt="">
                      <div class="item_product_right">
                        <div class="top">
                          <div class="product_title">{{ i.productName }}</div>
                          <div class="product_code">{{ i.productCode }}</div>
                          <div v-if="orderType !== 'standard'">
                            <text>单位:</text>
                            {{ i.saleUnit }}
                          </div>
                        </div>
                        <div class="product_info_price" v-if="orderType === 'standard'">
                          <text>价格:</text>
                          <text class="price">{{ i.price }}</text>
                          <text> /{{ i.saleUnit }}</text>
                        </div>
                        <div class="number-content">
                          <text>数量:</text>
                          <div class="number-box">
                            <span @click="subtractCartCount(i, index)">-</span>
                            <input min="0" @change="e => inputCartCount(e, index)" v-model="i.quantity" type="number">
                            <span @click="addCartCount(i, index)">+</span>
                          </div>
                        </div>
                      </div>
                    </div>
                  </movable-view>
                  <div class="icon-box" @click="deleteCartProduct(i, index)">
                    <div>
                      删除
                    </div>
                  </div>
                </movable-area>
              </template>
            </div>
          </div>
        </div>
        <div class="cart-content">
          <img @click="showCart = !showCart" id="cartTarget" src="../../assets/images/cart.png" alt="">
          <div class="cart-info-box">
            <span><label for="">商品总数</label> {{ orderTotalQuantity }}</span>
            <span v-if="orderType === 'standard'"><label for="">总金额</label> {{ orderTotalPrice }}</span>
          </div>
          <div @click="goPage" class="confirm-button">确认</div>
        </div>
      </div>

    </div>
  </bm-layout>
</template>

<script>
import Decimal from "decimal.js"
import { getImageBaseUrl } from "util/config"
import { inputNumberValidation } from "../../utils/common"
import Taro from "@tarojs/taro"
import request from "@/utils/request";
import searchInput from "../../components/search-input";
import "./index.scss"

const MAX_BALLS = 5;
const ballPool = [];
export default {
  name: "index",
  components: {
    searchInput
  },
  data() {
    return {

      imgBaseUrl: getImageBaseUrl(),

      defaultImageURL: "../../assets/images/icon6.png",

      supplier: {}, // 供货商 请货过来是需要选择供货商的

      searchParams: {
        page: 1,
        size: 8,
      }, // 商品查询条件

      totalPages: 0, // 总页数

      selectedProductType: {
        productLevelCode: ''
      },// 选中的 商品系列

      productTypeListData: [], // 商品系列

      productListData: [], // 商品

      selectedProduct: [], // 加入购物车的商品

      orderTotalQuantity: 0, // 商品总数

      orderTotalPrice: 0, // 商品总金额

      showCart: false, // 显示购物车

      showNoDataImage: false, // 显示无数据图片

      orderType: '', // 订单来源 1：请货商品 0：可购商品 2:赠品

      balls: [],

      openRequestProduct: true, // 防止快速切换系列 导致数据加载不正确
    }
  },

  onShow() {
  },

  async onLoad(options) {
    const eventChannel = Taro.getCurrentPages()[Taro.getCurrentPages().length - 1].getOpenerEventChannel()
    if (options.orderType === '1') { // 经销商订单
      await new Promise(resolve => {  // 通过 async/await + promise 确保在查询前数据赋值成功
        eventChannel.on("getSupplier", (data) => {
          this.searchParams.customerCode = data.customerCode
          this.searchParams.terminalCode = Taro.getStorageSync("terminalVoItem").terminalCode
          this.supplier = data;
          resolve()
        })
      })
    } else {
      this.supplier = null
    }
    if(options.edit) {
      await new Promise(resolve => {  // 通过 async/await + promise 确保在查询前数据赋值成功
        eventChannel.on("getSupplier", (data) => {
          this.selectedProduct = data.replaceOrderDetailVoList
          this.supplier = data;
          this.totalize()
          resolve()
        })
      })
    }
    this.orderType = options.orderType
    await this.getProductTypeListData()
    await this.orderTypeController()
  },
  methods: {

    /**
     * 通过不同的订单类型调用不同的查询接口
     */
    orderTypeController() {
      if (this.orderType === "free") { // 赠品、所有商品
        this.getProductListGiftData()
      }
      if (this.orderType === "standard") { // 卖品、可购清单
        this.getProductListData()
      }
      if (this.orderType === '1') { // 请货、供货商商品
        this.getSupplierProductListData()
      }
    },

    /**
     * 跳转页面
     */
    goPage() {
      if (!this.selectedProduct.length) {
        Taro.showToast({ title: "至少选择一个商品！", icon: "none", duration: 2000 })
        return
      }
      Taro.navigateTo({
        url: "/cps/order-confirm/index",
        success: (res) => {
          res.eventChannel.emit("getData", {
            supplier: this.supplier,
            productList: this.selectedProduct,
            orderTotalQuantity: this.orderTotalQuantity,
            orderType: this.orderType
          })
        }
      })
    },

    /**
     * 根据供货商获取商品列表 - 请货逻辑
     * @returns {Promise<void>}
     */
    async getSupplierProductListData() {
      Taro.showLoading({ title: "加载中..." })
      try {
        const res = await request.get("/crm-sfa/v1/replaceOrder/replaceOrder/findProduct", {...this.searchParams,...this.selectedProductType})
        this.totalPages = res.pages
        this.setCount(res.records || []);
      } finally {
        Taro.hideLoading()
      }
    },

    /**
     * 获取 赠品商品 列表
     * @returns {Promise<void>}
     */
    async getProductListGiftData() {
      Taro.showLoading({ title: "加载中..." })
      this.searchParams = { ...this.searchParams, ...this.selectedProductType }
      this.openRequestProduct = false
      try {
        const res = await request.get("/crm-octm/v1/replaceOrderVo/replaceOrderVo/findAllProduct", this.searchParams)
        let data = []
        if (res) {
          data = res.records
          data.forEach(item => {
            item.picUrl = item.product.picUrl
          })
          this.totalPages = res.pages
        }
        this.setCount(data);
      } finally {
        this.openRequestProduct = true
        Taro.hideLoading()
      }
    },

    /**
     * 获取 卖品商品 列表
     * @returns {Promise<void>}
     */
    async getProductListData() {
      Taro.showLoading({ title: "加载中..." })
      const searchParams = {
        ...this.searchParams,
        ...this.selectedProductType,
        priceFlag: true,
        businessCode: Taro.getStorageSync("terminalVoItem").terminalCode,
        productImageFlag: true,
        productType: "", // standard 普通商品 customizedProducts 定制商品
      }
      this.openRequestProduct = false
      try {
        const res = await request.get("/crm-octm/v1/replaceOrderVo/replaceOrderVo/findTerminalByConditions", searchParams)
        let data = []
        if (res) {
          data = res.records
          data.forEach(item => {
            item.picUrl = item.product.picUrl
          })
          this.totalPages = res.pages
        }
        this.setCount(data);
      } finally {
        this.openRequestProduct = true
        Taro.hideLoading()
      }
    },

    /**
     *  重置分页数据
     */
    refreshPagination() {
      this.totalPages = 0
      this.productListData = []
      this.searchParams.page = 1
      this.orderTypeController()
    },

    /**
     * 获取商品系列
     * @returns {Promise<void>}
     */
    async getProductTypeListData() {
      this.productTypeListData = await request.get("/crm-mdm/v1/productLevel/productLevel/findAll", this.searchParams)
      this.productTypeListData.unshift({
        productLevelName: "全部",
        productLevelCode: "",
      })
    },

    /**
     * 购物车数量 回显到商品列表上
     * @param listData 商品数据
     */
    setCount(listData) {
      listData.forEach((item) => {
        if (!item.hasOwnProperty('quantity')) {
          this.$set(item, "quantity", item.quantity || 0)
        }
        const oldData = this.selectedProduct.find(i => i.productCode === item.productCode);
        if (oldData) {
          item.quantity = oldData.quantity
        }
      })
      if (this.searchParams.page === 1) {
        this.productListData = listData;
      } else {
        this.productListData = [...this.productListData, ...listData]
      }

      if (!this.productListData || !this.productListData.length) {
        this.showNoDataImage = true
      }
    },

    /**
     * 下拉到底部
     */
    scrollToLower() {
      console.log(this.searchParams.page, this.totalPages, '55555555');

      if (this.searchParams.page < this.totalPages && this.openRequestProduct) {
        this.searchParams.page = this.searchParams.page + 1;
        this.orderTypeController()
      }
    },

    /**
     * 输入框查询
     * @param e
     */
    confirmInputSearch(e) {
      this.searchParams.keyword = e.detail.value;
      this.refreshPagination()
    },

    /**
     * 切换 商品 系列
     * @param val
     */
    checkProductType(val) {
      if (!this.openRequestProduct) return;
      this.selectedProductType = { productLevelCode: val.productLevelCode, productLevelName: val.productLevelName }
      this.refreshPagination()
    },

    /**
     * 输入数量
     * @param e
     * @param data
     * @param index 下标
     */
    inputCount(e, data, index) {
      console.log(e.detail.value);
      let quantity = inputNumberValidation(e.detail.value || 0);
      this.productListData[index].quantity = quantity
      const oldIndex = this.selectedProduct.findIndex(i => i.productCode === data.productCode)
      if (quantity === 0) {
        oldIndex !== -1 && this.selectedProduct.splice(oldIndex, 1)
      } else {
        oldIndex !== -1 ? this.selectedProduct[oldIndex].quantity = quantity : this.selectedProduct.push(data)
      }
      this.totalize()
    },
    /**
     * 购物车 输入数量
     * @param e
     * @param index 下标
     */
    inputCartCount(e, index) {
      this.productListData[index].quantity = inputNumberValidation(e.detail.value || 0)
      this.setCount(this.productListData)
      this.totalize()
    },


    /**
     * 计算总金额
     */
    calculateTotalPrice() {
      this.orderTotalPrice = 0;
      this.selectedProduct.forEach((item) => {
        const productTotalPrice = Number(Decimal(item.price || 0).times(item.quantity || 0).toString())
        this.orderTotalPrice = Number(Decimal(this.orderTotalPrice).add(productTotalPrice).toString())
      })
    },

    /**
     * 数量增加
     * @param e dom
     * @param data 数据源
     * @param index 数据下标
     */
    addCount(e, data, index) {
      data.quantity = (data.quantity || 0) + 1
      this.productListData[index] = data
      const oldIndex = this.selectedProduct.findIndex(i => i.productCode === data.productCode)
      if (oldIndex !== -1) {
        this.selectedProduct[oldIndex] = data
      } else {
        this.selectedProduct.push(data)
      }
      this.totalize()
    },

    /**
     * 数量减少
     * @param data 数据源
     * @param index 数据下标
     */
    subtractCount(data, index) {
      console.log(data);
      if (data.quantity === 0) {
        return
      }
      data.quantity = Number(data.quantity) - 1
      this.productListData[index] = data
      const oldIndex = this.selectedProduct.findIndex(i => i.productCode === data.productCode)
      if (data.quantity === 0) {
        this.selectedProduct.splice(oldIndex, 1)
      } else {
        this.selectedProduct[oldIndex].quantity = data.quantity
      }
      this.totalize()
    },

    /**
     * 购物车数量减少 同步更新在商品列表上
     * @param data 购物车商品数据
     * @param index 购物车下标
     */
    subtractCartCount(data, index) {
      if (data.quantity === 0) {
        return
      }
      data.quantity = Number(data.quantity) - 1

      const productIndex = this.productListData.findIndex(i => i.productCode === data.productCode)
      if (productIndex !== -1) {
        this.productListData[productIndex] = JSON.parse(JSON.stringify(data))
      }

      data.quantity === 0 ? this.selectedProduct.splice(index, 1) : this.selectedProduct[index] = data
      this.totalize()
    },

    /**
     * 购物车商品增加 同步更新在列表
     * @param data
     * @param index
     */
    addCartCount(data, index) {
      data.quantity = Number(data.quantity) + 1
      this.selectedProduct[index] = data
      const productIndex = this.productListData.findIndex(i => i.productCode === data.productCode)
      if (productIndex !== -1) {
        this.productListData[productIndex] = JSON.parse(JSON.stringify(data))
      }
      this.totalize()
    },

    /**
     * 删除购物车商品 同步更新商品列表的商品数量
     * @param data
     * @param index
     */
    deleteCartProduct(data, index) {
      this.selectedProduct.splice(index, 1)
      const productIndex = this.productListData.findIndex(i => i.productCode === data.productCode)
      if (productIndex !== -1) {
        this.productListData[productIndex].quantity = 0
      }
      this.totalize()
    },

    /**
     * 计算总数
     */
    totalize() {
      this.orderTotalQuantity = this.selectedProduct.reduce((currentValue, item) => {
        return currentValue + item.quantity
      }, 0)
      if (this.orderType === "standard") {
        this.calculateTotalPrice()
      }
    },
  }
}
</script>

<style scoped></style>
