<!--
 * @Author: liuzifan
 * @Date: 2026-03-06 12:38:14
 * @LastEditors: liuzifan
 * @LastEditTime: 2026-03-09 11:03:10
 * @Description: 零售退货单-赠品（扫码枪功能）
 * @FilePath: \crm-cps-h5\packages\terminal\src\cps\gift-order\document-closure\index.vue
-->
<template>
  <bm-layout :title="entryPage.title" :header="true">
    <div class="scan-code-page">
      <!-- <div class="scan-code-top" @click="modalShow = true">
        <span>手动输入</span>
      </div> -->

      <view class="custom-scan-content">
        <div class="scan-code-inputType" >
          <div class="manual-input-type" v-show="!this.isTf" @click="modalShow = true">
            <span>手动输入</span>
          </div>
          <div class="gift-input-type"
               v-show="!this.isTf"
            @click="gifTinput">
            <span>赠品录入</span>
          </div>
        </div>
        <view class="camera-box">
          <camera mode="scanCode" v-show="!this.isTf" @scanCode="scanCode" flash="auto" frame-size="large" class="scan-view">
            <view class="scan-wrap">
              <view class="scan-line"></view>
              <view class="camera-box_button" @click="selectPicture">从相册选择</view>
            </view>
          </camera>
        </view>
      </view>

      <view class="list-box">
        <at-tabs :tab-list="tabList" :current="current" :on-click="handleClick">
          <at-tabs-pane :index="0" :current="current" >
            <view class="scroll-container">
              <scroll-view :scroll-y="true" scroll-with-animation :lower-threshold="50" style="height: 100%"
               v-if="current === 0">
                <view style="padding-bottom: 200rpx">

                  <view v-for="(item, key, index) in listData" :key="index" class="list-item">
                    <div class="list-row head">
                      <img :src="baseImageUrl + item.productPicture + '.id' || ''" alt="" />
                      <div class="row_info">
                        <div>
                          <p>
                            <span class="value code">{{ item.productCode }}</span>
                          </p>
                          <p>
                            <span class="value">{{ item.productName }}</span>
                          </p>
                        </div>
                        <div class="product_specifications">
                          <span>规格：</span><span>{{ item.productSpec || "" }}</span>
                        </div>
                        <div class="row_info_quantity" @click="rowInfoQuantity(listData[key], index, current, true)">
                          <span>扫码数量 x</span><span class="value" style="color: #860000; font-weight: 600;margin-left: 6rpx;">
                        <!-- {{ listData[key].code.length }} -->
                        {{ listData[key].quantity || 0 }}
                      </span>
                        </div>
                      </div>
                    </div>
                    <div class="list-row body price">
                      <div class="price-text"><span>批次号：</span>
                        <text class="at-input-text">{{ item.productBatch || 0 }}</text>
                      </div>
                      <div class="price-text"><span>商品总数量：</span>{{ item.number}}</div>
                      <div class="price-text" v-if="entryPage.type !== 'write-off'"><span class="label">商品总价</span>
                        <text>{{ item.totalPrice || 0 }}</text>
                      </div>
                      <div class="price-text"><span>建议零售价：</span><text>{{ item.retailPrice || 0}}</text></div>
                      <div class="price-text"><span>实际零售价：</span>
                        <text class="at-input-text">{{ item.actualPrice || 0 }}</text>
                      </div>

                      <div class="price-text"><span>计算折扣：</span>{{ item.discountRatio }}</div>
                    </div>
                    <div class="list-row body">
                      <div>码信息</div>
                      <div>
                        <p class="value" v-for="i in listData[key].code">
                          <span>{{ i.barcode }}</span>
                          <span @click="deleteCode(i.barcode, item.productCode, listData[key].productBatch)" class="icon iconfont bm-a-shanchu1x"></span>
                        </p>
                      </div>
                    </div>
                  </view>
                </view>
              </scroll-view>
            </view>
          </at-tabs-pane>
          <at-tabs-pane :index="1" :current="current">
            <view class="scroll-container">
              <scroll-view :scroll-y="true" scroll-with-animation :lower-threshold="50" style="height: 100%"
                v-if="current === 1">
                <view style="padding-bottom: 200rpx">
                  <view v-for="(item, key, index) in giftData" :key="index" class="list-item">
                    <div class="list-row head">
                      <img :src="baseImageUrl + item.productPicture + '.id'" alt="" />
                      <div class="row_info">
                        <div>
                          <p>
                            <span class="value code">{{ item.productCode }}</span>
                          </p>
                          <p>
                            <span class="value">{{ item.productName }}</span>
                          </p>
                        </div>
                        <div class="product_specifications">
                          <span>规格：</span><span>{{ item.productSpec || "" }}</span>
                        </div>
                        <!--                <p><span>扫码数量</span><span class="value">{{ `${item.code1.length}箱${item.code2.length}中盒${item.code3.length}小盒${item.code4.length}袋` }}</span></p>-->
                        <div class="row_info_quantity" @click="rowInfoQuantity(giftData[key], index, current, true)">
                          <span>扫码数量 x</span><span class="value" style="color: #860000; font-weight: 600; margin-left: 6rpx;">
                          <!-- {{ listData[key].code.length }} -->
                          {{ giftData[key].quantity || 0 }}
                        </span>
                        </div>
                      </div>
                    </div>
                    <div class="list-row body price">
                      <div class="price-text"><span>批次号：</span>
                        <input  class="at-input-text"
                                :disabled= true
                                :value="giftData[key].productBatch || ''"
                                placeholder="请输入批次号"/>
                      </div>
                      <div class="price-text"><span>商品总数量：</span>{{ item.number}}</div>
                    </div>
                    <div class="list-row body">
                      <div>码信息</div>
                      <div>
                        <p class="value" v-for="i in giftData[key].code">
                          <span>{{ i.barcode }}</span>
                          <span @click="giftdeleteCode(i.barcode, item.productCode, giftData[key].productBatch)" class="icon iconfont bm-a-shanchu1x"></span>
                        </p>
                      </div>
                    </div>
                  </view>
                </view>

              </scroll-view>
            </view>
          </at-tabs-pane>
        </at-tabs>
        <view class="list-bottom-button">
          <button @tap="beforeSubmit">确认{{ entryPage.title }}</button>
        </view>
      </view>
    </div>
    <div class="custom-modal" v-if="modalShow">
      <div class="custom-modal-body">
        <div class="custom-modal-body_title">产品串码</div>
        <div>
          <input type="text" v-model="productCode" placeholder="请输入产品串码" />
          <div class="button-box">
            <div class="button-sxg default" @click="modalShow = false">
              取消
            </div>
            <div class="button-sxg default" @click="
              beforeGetInfo(productCode, '2');
            modalShow = false;
            ">
              确认
            </div>
          </div>
        </div>
      </div>
    </div>
    <div class="custom-modal" v-if="productQuantity">
      <div class="custom-modal-body">
        <div class="body-information">
          <div class="customname">
            <div class="custom-modal-body_title">批次号:</div>
            <picker class="pickerType" mode="selector"  name="country" :disabled= "quantityDisabled" :value="batchNumberIndex" @change="projectChange($event)" :range="batchnumberList" range-key="productBatch"  placeholder="请选择">
              <div class="picker">
                {{ batchnumberList[batchNumberIndex] ? batchnumberList[batchNumberIndex].productBatch : "请选择操作单据类型"}}
              </div>
            </picker>
          </div>
          <div class="customname">
            <div class="custom-modal-body_title">商品总数量:</div>
            <input type="text" v-model="number" placeholder="请输入库存数量" :disabled= "true"/>
          </div>
          <div class="customname">
            <div class="custom-modal-body_title">产品数量</div>
            <input type="text" v-model="quantity" placeholder="请输入产品数量" />
          </div>
        </div>
        <div class="button-box">
          <div class="button-sxg default" @click="productQuantity = false">
            取消
          </div>
          <div class="button-sxg default" @click="barCodeQuantity({quantity,batchNo,number},current)">
            确认
          </div>
        </div>
      </div>
    </div>
  </bm-layout>
</template>

<script>
import Taro,{getCurrentInstance} from "@tarojs/taro";
import { getScanLocation, getImageBaseUrl } from "../../../utils/common";
import request from "../../../utils/request";
import bluetoothService from "@/utils/bluetoothService";
import "./index.scss";
import { inputNumberValidation } from "@/utils/common";

const innerAudioContext = wx.createInnerAudioContext({
  useWebAudioImplement: true, // 默认关闭。对于短音频、播放频繁的音频建议开启此选项
}); // 提示音
innerAudioContext.src = require("../../../assets/music/preview.mp3");

export default {
  name: "index",
  data() {
    return {
      isTf: false, // 是否可以扫码
      current: 0,
      tabList: [
        { title: "卖品" },
        { title: "赠品" },
      ],
      productCode: "", // 产品串码
      scanCodeEncoding: "",
      quantity: "", // 条形码 产品数量
      productQuantity: false, // 产品数量弹窗
      modalShow: false, // 打开输入弹窗
      baseImageUrl: getImageBaseUrl(),
      historyScanData: [], // 扫码数据集合
      giftScanData:[],//赠品扫码数据集合
      listData: {}, // 列表渲染数据(通过historyScanData解析的数据 1箱 2中盒码 3小盒码 4袋码 { '酒A': {code1: [], code2: [], code3: [], code4 } } )
      giftData:{},//赠品数据
      entryPage: {
        title: "零售退货",
        promptMessage: "确认退货?",
        type: "salesReturn",
        data: {},
      }, // 入口页面
      /**
       * 入口页面匹配列表(多个功能使用到了扫码)
       * title: 页面标题
       * promptMessage:提交提示
       * type:入口类型用于判断那个页面进入
       * data: 外部传入的数据
       */
      entryMatching: [
        {
          title: "零售退货",
          promptMessage: "确认退货?",
          type: "salesReturn",
          data: {},
        },
      ],
      dealMoney: "", // 金额
      batchnumberList:[],// 批次号数据
      batchNumberIndex:'',//批次号下标
      number:'', // 商品总数量
      batchNo:null, //批次号
      arrindex: 0, // 每条数据的下标
      prdoduct: {},//本品扫码数据
      prdoductGift:{},//赠品
      quantityDisabled:false,//修改数量禁用批次号
    };
  },
  created() {


   },
  onLoad(options) {
      Taro.removeStorageSync("pageData");
    this.entryPage = this.entryMatching.filter(
      (i) => i.type === options.type
    )[0];

    if (options) {
      this.entryPage.data.orderInfo = JSON.parse(options.orderInfo);
    }
    if (this.entryPage.type === "salesReturn") {
      // 扫码退货
      const ter = Taro.getStorageSync("terminalVoItem"); // 当前登录的终端
      this.entryPage.data.terminal = ter;
    }
    console.log("entryPage", this.entryPage);
  },
  async onShow() {
    let pageData = Taro.getStorageSync("pageData");
    console.log("pageData", pageData);

    // 仅监听“数据接收事件”，不做任何连接操作
    this.listenBluetoothData();

     if (pageData){
       let {listCode, giftScanCode} = pageData
       let giftData = this.giftData
       let matchedItems = [...this.giftScanData]
       for (const key in listCode){
         if (giftData.hasOwnProperty(key) && giftData[key].barcode + giftData[key].productBatch == listCode[key].barcode + giftData[key].productBatch) {
           giftData[key] = giftData[key]
         }else{
           giftData[key] = listCode[key]
         }
       }

       giftScanCode.forEach(item1 => {
         if (!matchedItems.length) {
           matchedItems.push(item1)
         }else{
           const matchendItme = matchedItems.find((item2) => {
           return item2.barcode + item2.productBatch == item1.barcode + item1.productBatch
           })
           if (!matchendItme) {
             matchedItems.push(item1)
           }
         }
       });
       this.current= 1
       this.giftScanData = matchedItems
       this.giftData = giftData
       this.handleClick(this.current);
     }
    this.handleClick(this.current);
  },
  
  // 页面隐藏时调用（包括跳转离开）
  onHide() {
    // 页面隐藏时，移除蓝牙数据接收的监听
    if (this.handleReceivedData) {
      bluetoothService.off("dataReceived", this.handleReceivedData);
      // 可选：清空引用，帮助垃圾回收
      this.handleReceivedData = null;
    }
  },

  /**
   * 卸载
   */
  onUnload() {
    // 页面销毁时，移除蓝牙数据接收的监听（彻底清理）
    if (this.handleReceivedData) {
      bluetoothService.off("dataReceived", this.handleReceivedData);
      // 可选：清空引用，帮助垃圾回收
      this.handleReceivedData = null;
    }
  },
  beforeDestroy() {
      Taro.removeStorageSync("pageData");
  },
  methods: {

    /**
     * 从相册选择
     */
    selectPicture() {
      wx.scanCode({
        scanType: ['barCode', 'qrCode', 'wxCode', 'datamatrix', 'pdf417'],
        success: (res) => {
          console.log(res);
          if (res.errMsg === "scanCode:ok") {
            this.beforeGetInfo(res.result);
          }
        },
        complete: (res) => {
        }
      })
    },

    /**
     * 扫码
     * @param {*} event
     */
    scanCode(event) {
      if (this.isTf) return;

      wx.vibrateShort(); // 触发手机振动
      innerAudioContext.play(); // 提示音
      const result = event.detail.result; // 获取校验扫描结果
      // const code = this.analysisCode(result)
      this.beforeGetInfo(result, "1");
    },

    // 监听蓝牙数据，接收后更新页面
    listenBluetoothData() {
      if (this.handleReceivedData) {
        bluetoothService.off("dataReceived", this.handleReceivedData);
      }
      // 保存回调引用，方便后续移除
      this.handleReceivedData = (data) => {
        if (this.isTf) return;
        this.current = 0;
        wx.vibrateShort(); // 触发手机振动
        const result = data; // 获取校验扫描结果
        const code =
          result.indexOf("HTTP") !== -1 ? this.analysisCode(result) : result;
        this.beforeGetInfo(code);
      };
      // 订阅单例的“数据接收事件”
      bluetoothService.on("dataReceived", this.handleReceivedData);
    },

    // tab切换
    handleClick(value) {
      this.current = value;
      this.resetPagination(this.giftData)
    },

    resetPagination(giftData) {
      this.giftData = {}
      this.giftData = giftData
    },

    // 选择批次号
    projectChange (e) {
      console.log('picker发送选择改变，携带下标为', e)
      this.batchNumberIndex= e.detail.value
      this.number = this.batchnumberList[e.detail.value].number
      this.batchNo = this.batchnumberList[e.detail.value].productBatch
      if (this.current == 0) {
        this.prdoduct.productBatch = this.batchnumberList[e.detail.value].productBatch;
        this.prdoduct.number = this.batchnumberList[e.detail.value].number;
      }else{
        this.prdoductGift.productBatch = this.batchnumberList[e.detail.value].productBatch;
        this.prdoductGift.number = this.batchnumberList[e.detail.value].number;
      }
    },

    /**
     * 获取批次号类型数据字典
     */
    getLeaveList(terminalCode,productCode) {
      const { orderInfo, terminal } = this.entryPage.data;

      request
        .get("/crm-octm/v1/retailReturn/findDetail", {
          batchNo: orderInfo.batchNo,
          productCode,
        })
        .then((res) => {
          let list = (res || []).filter(item => item.giftFlag == 0)
          list.forEach(item => {
            item.discountRatio = Number((item.actualPrice / item.retailPrice).toFixed(2)) * 100
          })
          this.batchnumberList = list
        });
    },


    gifTinput() {
     let orderInfo = this.entryPage.data.orderInfo
     let code = {
      historyScanData : this.historyScanData,//卖品
      giftScanData: this.giftScanData,//赠品
      giftData: this.giftData // 赠品
     }
      Taro.navigateTo({
        url:`/views/scan-code-outbound-store/component/gift-input/index?type=salesReturn&orderInfo=${JSON.stringify(orderInfo)}`,
        success: (res) => {
            res.eventChannel.emit("salesReturnValue", code)
        }
      });
    },

    /**
     * 修改扫码数量
     */
     rowInfoQuantity(code,index,current, quantityDisabled){
      const { orderInfo, terminal } = this.entryPage.data;

      if (code.isMatch) {
        if (current == 0) {
          this.scanCodeEncoding = code.barcode
          this.arrindex= index

          this.quantityDisabled = quantityDisabled
          this.productQuantity = true
        }else{
          this.scanCodeEncoding = code.barcode
          this.prdoductGift =code
          this.arrindex= index
          this.batchNumberIndex = code.batchNumberIndex
          this.number = code.number
          this.batchNo = code.productBatch

          this.quantityDisabled = quantityDisabled
          this.productQuantity = true
          this.getLeaveList(terminal.terminalCode,code.productCode)
        }
      }
    },

    /**
     * 删除码
     * @param barcode
     * @param name
     */
    deleteCode(barcode, name, productBatch) {
      Taro.showModal({
        title: "提示",
        confirmText: "确认",
        content: "删除码" + barcode + "?",
        cancelText: "取消",
        success: (res) => {
          if (res.confirm) {
            this.historyScanData = this.historyScanData.filter(
              (i) => i.barcode + i.productCode + i.productBatch !== barcode + name + productBatch
            );
            this.listData[name + productBatch].code = this.listData[name + productBatch].code.filter(
              (i) => i.barcode + i.productCode + i.productBatch !== barcode + name + productBatch
            );
            this.listData[name + productBatch].quantity = this.listData[name + productBatch].code.length
            if (this.listData[name + productBatch].code.length === 0) {
              this.$delete(this.listData, name + productBatch);
            }
          }
        },
      });
    },

    /**
     * 赠品-删除码
     * @param barcode
     * @param name
     */
    giftdeleteCode (barcode, name, productBatch){
      Taro.showModal({
        title: "提示",
        confirmText: "确认",
        content: "删除码" + barcode + "?",
        cancelText: "取消",
        success: (res) => {
          if (res.confirm) {
            this.giftScanData = this.giftScanData.filter(
              (i) => i.barcode + i.productCode + i.productBatch !== barcode + name + productBatch
            );
            this.giftData[name + productBatch].code = this.giftData[name + productBatch].code.filter(
              (i) => i.barcode + i.productCode + i.productBatch !== barcode + name + productBatch
            );
            if (this.giftData[name + productBatch].code.length === 0) {
              this.$delete(this.giftData, name + productBatch);
            }
          }
        },
      });
    },

    /**
     * 获取信息前 - 扫码
     */
    barCodeQuantity(arr,current) {
      let {quantity, batchNo,number} = arr
      const pageType = this.entryPage.type;
      const prdoduct = this.prdoduct
      const prdoductGift = this.prdoductGift
      if (!quantity) {
        Taro.showToast({
          title: "请输入商品数量",
          icon: "none",
          duration: 2000,
        })
        return
      }
      if (!batchNo) {
        Taro.showToast({
          title: "请输入批次号",
          icon: "none",
          duration: 2000,
        })
        return
      }
      // this.quantity = ""
      // 本品
      let quantityCode = inputNumberValidation(quantity) || 1;
      if (quantityCode == '' || quantityCode == 0) {
        // 数量默认1
        quantityCode = '1'
      }
      if (current == 0) {

        if (pageType === "productAllotStockOut" || pageType === "productAllotStockEnter" || pageType === "salesReturn") {
          const KEY1 = prdoduct.productCode + prdoduct.productBatch
          if (this.listData[KEY1]) {
            this.historyScanData.forEach((i) => {
            const KEY = i.productCode + i.productBatch
            if(KEY == KEY1) {
                i.quantity =  parseInt(quantityCode)
            }
            })
          }else{

            prdoduct.quantity = parseInt(quantityCode)
            this.historyScanData.unshift(prdoduct);
          }
          this.buildRenderDataSet(this.historyScanData)

        } else {
          console.log(prdoduct.productCode , prdoduct.productBatch,'0000000000');

          const KEY1 = prdoduct.productCode + prdoduct.productBatch

          if (this.listData[KEY1]) {
                 this.historyScanData.forEach((i) => {
                  const KEY = i.productCode + i.productBatch
                  if(KEY == KEY1) {
                      i.quantity = parseInt(quantityCode)
                      i.number= prdoduct.number
                      i.giftFlag = 0
                  }
                 })

          }else{

            prdoduct.quantity = parseInt(quantityCode)
            prdoduct.number= prdoduct.number
            prdoduct.giftFlag = 0
            this.historyScanData.unshift(prdoduct);


          }
          this.buildRenderDataSet(this.historyScanData)
        }
      }
      // 赠品
      else {
        if (pageType === "productAllotStockOut" || pageType === "productAllotStockEnter" || pageType === "salesReturn") {
          const KEY1 = prdoductGift.productCode + prdoductGift.productBatch
          if (this.giftData[KEY1]) {
                this.giftScanData.forEach((i) => {
                  const KEY = i.productCode + i.productBatch
                  if(KEY == KEY1) {
                      i.quantity =  parseInt(quantityCode)
                      i.barcodes = this.giftData[KEY].code.map(i => i.barcode)
                  }
                })
          }else{
            prdoductGift.quantity = parseInt(quantityCode)
            prdoductGift.giftFlag= 1,
            prdoductGift.actualPrice= 0
            this.giftScanData.unshift(prdoductGift);

          }


         this.giftRenderDataSet(this.giftScanData)

        }else {
        const KEY1 = prdoductGift.productCode + prdoductGift.productBatch
            if (this.giftData[KEY1]) {
                  this.giftScanData.forEach((i) => {
                    const KEY = i.productCode + i.productBatch
                    if(KEY == KEY1) {
                        i.quantity =  parseInt(quantityCode)
                        // i.productBatch= prdoductGift.productBatch
                        i.number= prdoductGift.number
                        // i.productCode = prdoductGift.productCode
                        i.giftFlag = 0
                    }
                  })

            }else{
              prdoductGift.quantity = parseInt(quantityCode)
              prdoductGift.barcodeDtos.number= prdoductGift.number
              prdoductGift.giftFlag = 0

              this.giftScanData.unshift(prdoductGift);

            }
            this.giftRenderDataSet(this.giftScanData)
        }
      }
        this.productQuantity = false
    },

    /**
     * 获取信息前 - 扫码
     */
    beforeGetInfo(code) {
      this.isTf = true;
      const historyScanData = this.historyScanData;
      this.scanCodeEncoding = code
      this.current = 0

      this.batchNumberIndex= '';//批次号下标
      this.number= ''; // 库存数量
      this.batchNo= null; //批次号
      this.quantityDisabled= false//修改数量禁用批次号

      const isHistory = historyScanData.filter((i) =>  !i.isMatch  && i.barcode === code);
      if (isHistory.length > 0) {
        wx.showToast({
          title: `此码已扫描`,
          icon: "none",
        });
        this.repetitionScanCodeTime(2000);
        return false;
      }

      this.repetitionScanCodeTime(2000);
      const pageType = this.entryPage.type;
      if (pageType === "salesReturn") {
        // 扫码退货
        this.getScanCodeOutboundStore(code);
      }
    },


    /**
     * 扫码退货 - 通过code获取二维码信息
     * @param {*} code
     */
    async getScanCodeOutboundStore(code) {
      console.log("零售退货");
      const { orderInfo, terminal } = this.entryPage.data;
      try {
        const res = await request.get(
          "/crm-octm/v1/retailReturn/scanBarCode",
          {
            barCode: code,
            batchNo: orderInfo.batchNo,
            giftFlag: 1
          }
        );
         res[0].barcode = res[0].barCodes[0]
        console.log(res[0],'扫码退货');

        res[0].discountRatio =  this.numberToChinese(String(res[0].discountRatio))
        await this.getLeaveList(terminal.terminalCode,res[0].productCode)

        if (res[0].isMatch) {
          this.productQuantity = true
          this.prdoduct = res[0]
        }else{
          this.historyScanData.unshift(res[0]);

          this.buildRenderDataSet(this.historyScanData);
        }
      } finally {
        this.repetitionScanCodeTime(2000);
      }
    },

    /**
     * 扫码 - 间隔
     * @param {*} time
     */
    repetitionScanCodeTime(time) {
      setTimeout(() => {
        this.isTf = false;
      }, time);
    },

    /**
     * 本品-构建渲染数据结构
     *  { 酒A: {code1: [], code2: [], code3: [], code4 } }
     */
    buildRenderDataSet(data) {
      const listData = {};
      const pageType = this.entryPage.type;
      const scanCodeEncoding = this.scanCodeEncoding

      data.forEach((i) => {
        console.log(data,'55555555555');

        if (!listData[i.productCode + i.productBatch]) {
          listData[i.productCode + i.productBatch] = {
            ...i,
            actualPrice:i.actualPrice || "0",
            // quantity:i.number || "",
            code: [],
          };
        }
        listData[i.productCode + i.productBatch].code.push(i)
        let codes = listData[i.productCode + i.productBatch].code

        const codesObj = {}
        const ARR = []
        codes.map(item => {
          if(!codesObj[item.barcode]) {
            codesObj[item.barcode] = true
            ARR.push(item)
          }
        })
        listData[i.productCode + i.productBatch].code = ARR

        if (listData[i.productCode + i.productBatch].isMatch) {
          if (listData[i.productCode + i.productBatch].barcode + i.productBatch == scanCodeEncoding + i.productBatch) {
            this.productQuantity = true
          }
        }else{
         let code = listData[i.productCode + i.productBatch].code.length
         let barcode = listData[i.productCode + i.productBatch].barcode

          if (pageType === "productAllotStockOut" || pageType === "productAllotStockEnter" || pageType === "salesReturn") {
            listData[i.productCode + i.productBatch].quantity = code
            this.historyScanData = this.historyScanData.map((item) =>{
              if (item.barcode == barcode) {
                item.quantity = 1
                // 零售退货 商品退货码合集
                item.barcodes = listData[i.productCode + i.productBatch].code.map(i => i.barcode)
              }
              return item
            })
          }else{
            listData[i.productCode + i.productBatch].barcodeDtos = {
              barcode,
              quantity: code
            }
            listData[i.productCode + i.productBatch].quantity = code
            this.historyScanData = this.historyScanData.map((item) =>{
              if (item.barcode == barcode) {
                item.barcodeDtos = {
                  barcode,
                  quantity: 1
                }
                item.quantity = 1
              }
              return item
            })
          }
        }
        this.listData = listData;
        for(let i in this.listData) {
          this.calculateTotalProductPrice(i)
        }
      });
    },


    /**
     * 赠品-构建渲染数据结构
     *  { 酒A: {code1: [], code2: [], code3: [], code4 } }
     */
    giftRenderDataSet (data){
      const giftData = {};
      const pageType = this.entryPage.type;
      const scanCodeEncoding = this.scanCodeEncoding

      data.forEach((i) => {

        if (!giftData[i.productCode + i.productBatch]) {
          giftData[i.productCode + i.productBatch] = {
            ...i,
            actualPrice:i.actualPrice || "",
            code: [],
          };
        }
        giftData[i.productCode + i.productBatch].code.push(i);

        let codes = giftData[i.productCode + i.productBatch].code

        const codesObj = {}
        const ARR = []
        codes.map(item => {
          if(!codesObj[item.barcode]) {
            codesObj[item.barcode] = true
            ARR.push(item)
          }
        })
        giftData[i.productCode + i.productBatch].code = ARR

        if (giftData[i.productCode + i.productBatch].isMatch) {
        }else{
         let code = giftData[i.productCode + i.productBatch].code.length
         let barcode = giftData[i.productCode + i.productBatch].barcode

          if (pageType === "productAllotStockOut" || pageType === "productAllotStockEnter" || pageType === "salesReturn") {
            giftData[i.productCode + i.productBatch].quantity = code
            this.historyScanData = this.historyScanData.map((item) =>{
              if (item.barcode == barcode) {
                item.quantity = code
                // 零售退货 商品退货码合集
                item.barcodes = giftData[i.productCode + i.productBatch].code.map(i => i.barcode)
              }
              return item
            })
          }else{
            giftData[i.productCode + i.productBatch].barcodeDtos = {
              barcode,
              quantity: code
            }
            giftData[i.productCode + i.productBatch].quantity = code
            this.historyScanData = this.historyScanData.map((item) =>{
              if (item.barcode == barcode) {
                item.barcodeDtos = {
                  barcode,
                  quantity: code
                }
                item.quantity = code
              }
              return item
            })
          }
        }
        this.giftData = giftData;
      });
    },

    /**
     * 计算总金额
     * @param key
     */
    calculateTotalProductPrice(key) {
      this.listData[key].totalPrice = this.listData[key].quantity * this.listData[key].actualPrice;
    },

    /**
     * 解析二维码
     * 测试用码路径 HTTP://m.xj315.cn/M/M*VEA20230535010
     */
    analysisCode(url) {
      const index = url.lastIndexOf("/");
      return url.slice(index + 1, url.length);
    },

    /**
     * 提交前
     */
    beforeSubmit() {
      if (!this.historyScanData.length) {
        Taro.showToast({
          title: "请先扫码",
          icon: "none",
        });
        return;
      }
      Taro.showModal({
        title: "提示",
        confirmText: "确认",
        cancelText: "继续扫码",
        content: this.entryPage.promptMessage,
        success: async (res) => {
          if (res.confirm) {
            Taro.showLoading({ title: "提交中..." });
            this.sendScanCodeDeliveryStorage();
            Taro.hideLoading();
          }
        },
      });
    },

        // 小数点计算
    decimalPointCalculation (discount){

      let discountname = discount.trim()

      // 1. 先过滤非法字符（保留数字和单个小数点）
      discountname = discountname.replace(/[^\d.]/g, '').replace(/\.{2,}/g, '.'); // 确保discountname只有数字和一个小数点

      // 2. 处理空值或纯小数点的情况（避免转为0）
      if (discountname === '.') {
        discountname = '1'; // 初始值设为1，允许输入1.XX
      }

      // 3. 实时限制小数点后最多两位（此时value已纯净）
      if (discountname.includes('.')) {
        const [integerPart, decimalPart] = discountname.split('.');
        // 整数部分为空时默认1（如输入.5 → 1.5）
        const integer = integerPart || '1';
        // 截断小数部分到两位
        const truncatedDecimal = decimalPart.slice(0, 2);
        discountname = `${integer}.${truncatedDecimal}`;
      }

      // 4. 处理整数部分为0的情况（禁止0）
      if (discountname.startsWith('0.')) { // 如输入0.1 → 转为1.01？根据需求调整
        discountname = discountname.replace('0.', '1.'); // 强制整数部分为1
      } else if (discountname === '0') {
        discountname = '1';
      }
      return discountname
    },

    numberToChinese(num) {
      // 处理非数字、负数或NaN的情况
      if (isNaN(num) || num < 0) return '无折扣';

      // 四舍五入保留两位小数
      const roundedNum = Math.round(num * 100) / 100;
      const [integerPart, decimalPart] = roundedNum.toFixed(2).split('.'); // 转为字符串确保两位小数

      // 处理整数部分≥1的情况（如1.00→十折）
      if (parseInt(integerPart) >= 1) return '无折扣';

      // 处理两位小数情况（如0.75→七五折）
      if (decimalPart === '00') return '无折扣'; // 0.00→无折扣

      const tens = parseInt(decimalPart[0]); // 十位数字（第一位小数）
      const units = parseInt(decimalPart[1]); // 个位数字（第二位小数）

      // 特殊处理半折（仅当两位均为5时？原需求0.5→半折，现两位小数场景可能需调整，此处按示例0.75→七五折处理）
      const discountNums = ['零', '一', '二', '三', '四', '五', '六', '七', '八', '九'];
      return `${discountNums[tens]}${discountNums[units] || "零"}折`;
    },




    /**
     * 扫码退货 - 提交
     */
    async sendScanCodeDeliveryStorage(l) {
      const { orderInfo, terminal } = this.entryPage.data;
      let dataVlaue = [...this.giftScanData,...this.historyScanData]
      let code = {
          ...this.$store.state.app.location,
          detailList: dataVlaue,
          relateCode: orderInfo.batchNo,
          terminalName: terminal.terminalName,
          terminalCode: terminal.terminalCode,
          // enterType: "2", // 1手动输入 2扫码输入
          // participatorName: terminal.terminalName,
          // participatorCode: terminal.terminalCode,
          // participatorType: "terminal",
          // sourceType: "c",
          // relateType: 0, // 0不关联单据 1新建单据 2关联sfa单据
          // scanAction: "terminal_outbound",
          // barcodes: dataVlaue.map((i) => i.barcode),
          // barcodeDtos:dataVlaue.map((i) => i.barcodeDtos),
          // dealAmount: this.dealMoney,
          // relateCode: orderInfo.batchNo,

        }
      const res = await request.post(
        "/crm-octm/v1/retailReturn/create",code);
      wx.showToast({
        icon: "none",
        title: "退货成功",
      });
      wx.setStorageSync("scanCodeInfo", res);
      setTimeout(() => {
        Taro.redirectTo({
          url:'/views/scan-code-outbound-store/list/index',
        });
      }, 1000);
    },
  },
};
</script>

<style scoped></style>
