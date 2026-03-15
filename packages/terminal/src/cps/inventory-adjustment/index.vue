<template>
  <bm-layout title="库存调整" :header="true">
    <div class="order-confirm_page">
      <div class="user-info_box">
        <div class="user-info_item title"><img src="../../assets/images/iocn6.png" alt="">库存调整信息</div>
        <div class="user-info_item"><span class="label">终端名称:</span>
            <input :disabled="true"  class="at-input-text" v-model="terminal.terminalName" placeholder="请输入终端名称"/>
        </div>
        <div class="user-info_item"><span class="label">调整类型:</span>
        <picker class="at-input-picker" mode="selector" name="country" 
        :value="adjustmentValu"
         @change="adjustmentChange($event)" 
         :range="adjustmentList" 
         range-key="dictValue"
         placeholder="请选择" 
         >
          <view class="picker">{{ adjustmentValu || "请选择调整类型"  }}</view>
        </picker>
        </div>
        <div class="notes_textarea">
          <span class="label">说明原因:</span>
          <textarea
              class="form_textarea"
              :value="remark"
              placeholder="请输入原因说明"
              maxlength="100"
              :auto-height="true"
              @input="onRemark"
            />
        </div>
      </div>

      <div class="order-info-box box_delete">
        <div class="order-info_title box_add"><img src="../../assets/images/expense.png" alt="">商品信息</div>
        <div class="order-info-add-btn box_add">
            <!-- <span class="order-add" @click="addSelect">添加</span> -->
            <span class="order-add" @click="scanTheadd">扫码添加</span>
        </div>
        <div class="order_goods_content">
        <scroll-view scroll-y="true" scroll-with-animation :lower-threshold="50" :style="`height: 100%`">
          <scroll-view class="order_goods_box" 
          :show-scrollbar="false" 
          scroll-x
          v-for="(i, index) in productList"
          :key="index"
          >
            <movable-area class="order_goods_list">
              <movable-view class="toBule" direction="horizontal" inertia="true" out-of-bounds="true">        
                <div class="goods_box">
                    <img :src="(i.picUrl || i.productPicture) ? imgBaseUrl + (i.picUrl || i.productPicture) + '.id': '../../assets/images/scan-code/product-default.png'" alt="123">
                    <div class="goods_box_right">
                      <div class="title">{{ i.productName }}</div>
                      <div class="goods_code"><span>商品编码: </span><span>{{ i.productCode }}</span></div>
                      <div class="goods_code"><span>规格: </span><span>{{ i.specification }}</span></div>
                      <div class="goods_code"><span>数量:</span>
                        <div class="number-box">
                            <span @click="subtractCount(i, index)">-</span>
                            <input 
                            min="0"
                            :value="i.quantity || 0" 
                            @focus="() => {
                              productList[index].quantity = i.quantity
                            }" 
                            :disabled="i.isMatch"
                           @change="e => inputCount(e, i, index)" 
                            type="number"
                            >
                            <span @click="e => addCount(e, i, index)">+</span>
                        </div>
                      </div>
                    </div>
                </div>
                <div class="goods_box_input" v-if="adjustmentCode == 'BROKEN'"><span class="label">批次号:</span>
                    <input class="goods_box_picker" :disabled="true" :value="i.batchNo || ''" placeholder="请输入批次号" type="text"/>
                </div>
                <div class="goods_box_input" v-else><span class="label">批次号:</span>
                    <input class="goods_box_picker" :disabled="!i.isMatch" :value="i.batchNo || ''" @input="(e) => inputNumber(i.productCode, index, e)"   placeholder="请输入批次号" type="text"/>
                </div>
              </movable-view>
              <div class="delete" :data-index="index" @click="deleteInfo(i,index)"><span>刪除</span></div>
            </movable-area>
          </scroll-view>

      </scroll-view>

        </div>

      </div>

      <div class="button-sxg" @click="beforeSubmit"><div class="button">提交订单</div></div>
    </div>
  </bm-layout>
</template>

<script>
import request from '@/utils/request'
import Taro from "@tarojs/taro"
import { inputNumberValidation } from "../../utils/common"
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
        orderSource: "terminal"
      },
      adjustmentList:[], //调整类型数据字典
      adjustmentCode:'',
      adjustmentValu:'',
      terminal:{},// 当前登录人终端信息
      remark:'',// 说明原因
    }
  },
  onLoad() {
    Taro.removeStorageSync("selectedProduct");
    const ter = Taro.getStorageSync("terminalVoItem"); // 当前登录的终端
    this.terminal = ter || {};
    this.getDictCode()
  },
 onShow() {
     let arr = Taro.getStorageSync("selectedProduct");
     if (arr) {
      this.productList = arr.selectedProduct
     }
  },
    beforeDestroy() {
      Taro.removeStorageSync("selectedProduct");
  },
  methods: {
    // 添加商品
    
    addSelect (){
      Taro.navigateTo({
        url:`/cps/inventory-select/index?terminalCode=${this.terminal.terminalCode || ''}`,
        success: (res) => {
            res.eventChannel.emit("selectedProduct", this.productList)
        }
      });
    },

    // 扫码添加
    scanTheadd (){
      if (!this.adjustmentCode) {
        Taro.showToast({
          title: "请选择调整类型",
          icon: "none",
        });
        return;
      }
      Taro.navigateTo({
        url:`/cps/scanthe-codeadd/index?type=scantheCodeadd&adjustmentCode=${this.adjustmentCode}`,
        success: (res) => {
          res.eventChannel.emit("selectedProduct", this.productList)
        }
      });
    },

    /**
     * 获取数据字典
     * @param dictFields 数据字典code
     */
    async getDictCode(dictFields = ['octm_product_stock_operation_type']) {
      const dictFieldsToString = '?dictTypeCodeList=' + dictFields.join('&dictTypeCodeList=')
      const res = await request.get("/crm-mdm/v1/dictionary/dictdata/findByDictTypeCodeList" + dictFieldsToString)
      this.adjustmentList = res.octm_product_stock_operation_type
    },

    // 选择调整类型
    adjustmentChange (e){
      let index = e.detail.value
      this.adjustmentCode = this.adjustmentList[index].dictCode
      this.adjustmentValu = this.adjustmentList[index].dictValue
      this.productList = []
    },

    // 说明原因
    onRemark (e) {
      let value = e.detail.value.trim() || ""
      this.remark = value
    },

    /**
     * 数量减少
     * @param data 数据源
     * @param index 数据下标
     */
    subtractCount(data, index) {
      if (data.isMatch) {   
        let productList = this.productList
        if(data.quantity === 0) {
          return
        }
        data.quantity = inputNumberValidation(data.quantity || 0) - 1      
        productList[index] = data
        this.productList = [...productList]
      }

    },

   /**
     * 数量增加
     * @param e dom
     * @param data 数据源
     * @param index 数据下标
     */
    addCount(e, data, index) {
      if (data.isMatch) { 
        let productList = this.productList
        data.quantity = inputNumberValidation(data.quantity || 0) + 1
        productList[index] = data
        this.productList = [...productList]
      }
    },

    // 输入数量
    inputCount (e, data, index){
      console.log(e.detail.value);
      if (data.isMatch) {      
        let quantity = inputNumberValidation(e.detail.value || 0);
        this.productList[index].quantity = quantity
      }
    },

    // 输入批次号
    inputNumber (productCode, index, e) {
      let value = e.detail.value || ""
      this.productList[index].batchNo = value      
    },

    /**
     * 删除购物车商品 同步更新商品列表的商品数量
     * @param data
     * @param index
     */
    deleteInfo (data, index){
      const productIndex = this.productList.findIndex(i => i.productCode === data.productCode)
      if (productIndex !== -1) {
        this.productList[productIndex].quantity = 0
        this.productList.splice(index, 1)
      }

    },

    // 提交前
    beforeSubmit() {
        if (!this.adjustmentCode) {
          Taro.showToast({
            title: "请选择调整类型",
            icon: "none",
          });
          return;
        }
        if (!this.remark) {
          Taro.showToast({
            title: "请填写说明原因",
            icon: "none",
          });
          return;
        }
        if (!this.productList.length) {
          Taro.showToast({
            title: "请添加商品",
            icon: "none",
          });
          return;
        }
        Taro.showModal({
          title: "提示",
          confirmText: "确认",
          cancelText: "继续添加",
          content: "确认提交？",
          success: async (res) => {
            if (res.confirm) {
              Taro.showLoading({ title: "提交中..." });
              await this.submitInventory()
              Taro.hideLoading();
            }
          },
        });
      },


    // 提交
    async submitInventory (){
      let StockChangeDto = (this.productList || []).map((item) => {
        item.terminalCode = this.terminal.terminalCode
        item.terminalName = this.terminal.terminalName
        item.changeType = this.adjustmentCode
        item.changeNum = item.quantity
        item.remark = this.remark
        return item
      })

      const res = await request.post(
        "/crm-octm/v1/scanner/productStock/operateStock",StockChangeDto);
      wx.showToast({
        icon: "none",
        title: "提交成功",
      });
      wx.setStorageSync("scanCodeInfo", res);
      setTimeout(() => {
        Taro.switchTab({
          url: `/pages/index/index`,
        });
      }, 1000);
    },

  }
}
</script>


<style scoped>

</style>
