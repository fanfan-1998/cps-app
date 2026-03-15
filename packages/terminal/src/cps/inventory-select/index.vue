<template>
  <bm-layout title="选择商品" :header="true">
    <div class="selected-page_product">
      <div class="search-box">
        <search-input placeholder="请输入商品价格" @confirm="confirmInputSearch"></search-input>
      </div>
      <div class="content_product">


        <!--        商品列表-->
        <div class="content-right_product">
          <scroll-view style="height: 100%" @scrolltolower="scrollToLower" :scroll-y="true"
            v-if="productListData && productListData.length">
            <div class="item_product" v-for="(i, index) in productListData" :key="index" @click="checkData(i)">
              <div class="product-left">
                <img :src="imgBaseUrl + i.picUrl + '.id'" alt="">
                <div class="item_product_right">
                  <div class="top">
                    <div class="product_title">{{ i.productName }}</div>
                    <div class="product_code">{{ i.productCode }}</div>
                    <div>
                      <text>规格:</text>
                      {{ i.specification }}
                    </div>
                  </div>
                </div>
              </div>
              <div class="product-right">
                <div class="cancel" v-if="i.isSelected"><text>✔</text></div>
                <div class="cancel_delete" v-else></div>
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
                购物车
              </div>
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
                          <div>
                            <text>规格:</text>
                            {{ i.specification }}
                          </div>
                        </div>
                      </div>
                    </div>
                  </movable-view>
                  <div class="icon-box" @click="deleteCartProduct(index,i)">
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
            <span><label for="">商品总数</label> {{ selectedProduct.length }}</span>
          </div>
          <div @click="goPage" class="confirm-button">确认</div>
        </div>
      </div>

    </div>
  </bm-layout>
</template>

<script>
import { getImageBaseUrl } from "util/config"
import Taro from "@tarojs/taro"
import request from "@/utils/request";
import "./index.scss"

export default {
  name: "index",
  data() {
    return {

      imgBaseUrl: getImageBaseUrl(),
      searchParams: {
        page: 1,
        size: 8,
      }, // 商品查询条件

      totalPages: 0, // 总页数

      productListData: [], // 商品
      selectedProduct: [], // 加入购物车的商品
      showCart: false, // 显示购物车
      showNoDataImage: false, // 显示无数据图片
      terminalCode: '', //终端编码
      checkedData: [],//选中的数据
    }
  },

  async onLoad(options) {
  this.terminalCode = options ? options.terminalCode : ""

  await this.orderTypeController()
},
 async onShow() {
      const page = Taro.getCurrentPages()[Taro.getCurrentPages().length - 2]
      if (page && page.route === 'cps/inventory-adjustment/index') { //  选择商品
        const eventChannel = Taro.getCurrentPages()[Taro.getCurrentPages().length - 1].getOpenerEventChannel()
        await new Promise(resolve => {  // 通过 async/await + promise 确保在查询前数据赋值成功
          eventChannel.on("selectedProduct", (data) => {
            this.selectedProduct = data
            resolve()
          })
        })
      }
  },
  methods: {

    /**
     * 通过不同的订单类型调用不同的查询接口
     */
    orderTypeController() {
      this.getSupplierProductListData()
    },

    /**
     * 跳转页面
     */
    goPage() {
      if(!this.selectedProduct.length) {
        Taro.showToast({title: "至少选择一个商品！", icon: "none", duration: 2000})
        return
      }
        const code = {
          selectedProduct: this.selectedProduct || []
        }

        Taro.setStorageSync('selectedProduct',code);
        Taro.navigateBack({
          delta: 1,
        })
    },

    /**
     * 根据供货商获取商品列表 - 请货逻辑
     * @returns {Promise<void>}
     */
    async getSupplierProductListData() {
      Taro.showLoading({ title: "加载中..." })
      try {
        const res = await request.get("/crm-octm/v1/scanner/productStock/findByConditionsGroupByProductAndBatch", { terminalCode: this.terminalCode })
        this.setCount(res.records || []);
      } finally {
        Taro.hideLoading()
      }
    },

    // 选中的数据
    checkData(e) {
      if(e.isSelected){
        e.isSelected= false;
        this.selectedProduct.some((li,idx)=>{
          if(li.productCode===e.productCode){
            this.selectedProduct.splice(idx,1)
          }
        })
      }else{
        e.isSelected= true;
         this.selectedProduct.push(e)
      } 
    },

    // 回显数据
    markObjects (productListData, dataLiat){
      console.log(productListData, dataLiat,'00000000');
      
      for (let itemA of productListData) {
        for(let itemB of dataLiat) {
          console.log(itemA.productCode === itemB.productCode,'44444444444');
          
          if (itemA.productCode === itemB.productCode) {
            itemA.isSelected = true
            break
          }
        }           
      }
      return productListData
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
     * 购物车数量 回显到商品列表上
     * @param listData 商品数据
     */
    setCount(listData) {
     this.productListData = this.markObjects(listData,this.selectedProduct || []) || []

     console.log(this.productListData,'555555555');
     
    },

    /**
     * 下拉到底部
     */
    scrollToLower() {
      if (this.searchParams.page < this.totalPages) {
        this.searchParams.page = this.searchParams.page + 1;
        this.orderTypeController()
      }
    },

    /**
     * 输入框查询
     * @param e
     */
    confirmInputSearch(e) {
      this.searchParams.retailPrice = e.detail.value;
      this.refreshPagination()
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
    },

    /**
     * 删除购物车商品 同步更新商品列表的商品数量
     * @param data
     * @param index
     */
    deleteCartProduct(index, data) {

      const productIndex = this.productListData.findIndex(i => i.productCode === data.productCode)
      if (productIndex !== -1) {
        this.productListData[productIndex].quantity = 0
        this.productListData[productIndex].isSelected = false
      }
      this.selectedProduct.splice(index, 1)
      this.selectedProduct = [...this.selectedProduct]
    },
  }
}
</script>

<style scoped></style>
