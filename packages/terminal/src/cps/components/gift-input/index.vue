<!--
 * @Author: liuzifan
 * @Date: 2026-03-06 12:34:45
 * @LastEditors: liuzifan
 * @LastEditTime: 2026-03-09 11:03:03
 * @Description: 创建出货单-赠品扫码界面
 * @FilePath: \crm-cps-h5\packages\terminal\src\cps\components\gift-input\index.vue
-->
<template>
  <bm-layout :title="entryPage.title" :header="true">
    <div class="scan-code-page">
      <!-- <div class="scan-code-top" @click="modalShow = true">
        <span>手动输入</span>
      </div> -->

      <view class="custom-scan-content">
        <view class="camera-box">
          <camera
            mode="scanCode"
            @scanCode="scanCode"
            flash="auto"
            frame-size="large"
            class="scan-view"
          >
            <view class="scan-wrap">
              <view class="scan-line"></view>

            </view>
          </camera>
        </view>
        <div class="scan-code-bottom">
          <view class="camera-box_button" @click="selectPicture">从相册选择</view>
          <span @click="modalShow = true">手动输入</span>
        </div>
      </view>

      <view class="list-box">
        <scroll-view
          :scroll-y="true"
          scroll-with-animation
          :lower-threshold="50"
          style="height: 100%"
          class="scroll"
        >
          <view class="scroll-view-content">
            <view
              v-for="(item, key, index) in listData"
              :key="index"
              class="list-item"
            >
              <div class="list-row head">
                <img :src="baseImageUrl + item.productPicture + '.id'" alt=""/>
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
                  <div class="row_info_quantity"
                       @click="rowInfoQuantity(listData[key], index, listData[key].productBatch, true)">
                    <span>扫码数量 x</span
                    ><span
                    class="value"
                    style="color: #860000; font-weight: 600; margin-left: 6rpx;"
                  >
                      <!-- {{ listData[key].code.length }} -->
                      {{ listData[key].quantity || 0 }}
                      </span>
                  </div>
                </div>
              </div>
              <div class="list-row body price">
                <div class="price-text"><span>批次号：</span>
                  <!-- @click="rowInfoQuantity(listData[key], index, listData[key].productBatch)" -->
                  <input class="at-input-text"
                         :disabled=true
                         :value="listData[key].productBatch || ''"
                         placeholder="请输入批次号"/>
                </div>
                <div class="price-text"><span>库存数量：</span>{{ item.currentNumber }}</div>
              </div>
              <div class="list-row body">
                <div>码信息</div>
                <div>
                  <p class="value" v-for="i in listData[key].code">
                    <span>{{ i.barcode }}</span>
                    <span
                      @click="deleteCode(i.barcode, item.productCode, listData[key].productBatch)"
                      class="icon iconfont bm-a-shanchu1x"
                    ></span>
                  </p>
                </div>
              </div>
            </view>
          </view>

        </scroll-view>

      </view>
      <view class="list-bottom-button">
        <button @tap="beforeSubmit">录入完成</button>
      </view>
    </div>
    <div class="custom-modal" v-if="modalShow">
      <div class="custom-modal-body">
        <div class="custom-modal-body_title">产品串码</div>
        <div>
          <input
            type="text"
            v-model="productCode"
            placeholder="请输入产品串码"
          />
          <div class="button-box">
            <div class="button-sxg default" @click="modalShow = false">
              取消
            </div>
            <div
              class="button-sxg default"
              @click="
                  beforeGetInfo(productCode, '2');
                  modalShow = false;
                "
            >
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
            <picker class="pickerType" mode="selector" name="country" :disabled="quantityDisabled"
                    :value="batchNumberIndex" @change="projectChange($event)" :range="batchnumberList"
                    range-key="batchNo" placeholder="请选择">
              <div class="picker">
                {{ batchnumberList[batchNumberIndex] ? batchnumberList[batchNumberIndex].batchNo : "请选择操作单据类型" }}
              </div>
            </picker>
          </div>
          <div class="customname">
            <div class="custom-modal-body_title">库存数量:</div>
            <input type="text" v-model="currentNumber" placeholder="请输入库存数量" :disabled="true"/>
          </div>
          <div class="customname">
            <div class="custom-modal-body_title">产品数量:</div>
            <input type="text" v-model="quantity" placeholder="请输入产品数量" :disabled="false"/>
          </div>
        </div>
        <div class="button-box">
          <div class="button-sxg default" @click="productQuantity = false">
            取消
          </div>
          <div
            class="button-sxg default"
            @click="barCodeQuantity({quantity, batchNo, currentNumber})">
            确认
          </div>
        </div>
      </div>
    </div>
  </bm-layout>
</template>

<script>
import Taro, {getCurrentPages} from "@tarojs/taro";
import {getScanLocation, getImageBaseUrl} from "@/utils/common";
import request from "@/utils/request";
import bluetoothService from "@/utils/bluetoothService";
import "./index.scss";

const innerAudioContext = wx.createInnerAudioContext({
  useWebAudioImplement: true, // 默认关闭。对于短音频、播放频繁的音频建议开启此选项
}); // 提示音
innerAudioContext.src = require("../../../assets/music/preview.mp3");
import {inputNumberValidation} from "@/utils/common";

export default {
  name: "index",
  data() {
    return {
      isTf: false, // 是否可以扫码
      productCode: "", // 产品串码
      scanCodeEncoding: "",
      quantity: "", // 条形码 产品数量
      productQuantity: false, // 产品数量弹窗
      modalShow: false, // 打开输入弹窗
      baseImageUrl: getImageBaseUrl(),
      historyScanData: [], // 扫码数据集合
      listData: {}, // 列表渲染数据(通过historyScanData解析的数据 1箱 2中盒码 3小盒码 4袋码 { '酒A': {code1: [], code2: [], code3: [], code4 } } )
      entryPage: {
        title: "赠品录入",
        promptMessage: "确认录入?",
        type: "scanGiftInput",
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
          title: "退货关单",
          promptMessage: "确认退货?",
          type: "salesReturn",
          data: {},
        },
        {
          title: "赠品录入",
          promptMessage: "确认录入?",
          type: "scanGiftInput",
          data: {
            terminal: {
              dealerCode: "",
              dealerName: "",
              terminal: {},
            }, // 入库终端
          },
        },
        // {
        // title: "退货出库",
        // promptMessage: "确认录入?",
        // type: "salesReturn",
        // data: {},
        // },
      ],
      modalVisible: false, // 提交弹窗
      dealMoney: "", // 金额
      memberPhone: "", // 会员手机号
      memberName: "", // 会员名称
      historyScanDataValue: [],//卖品扫码数据
      batchnumberList: [],// 批次号数据
      batchNumberIndex: '',//批次号下标
      currentNumber: '', // 库存数量
      batchNo: null, //批次号
      arrindex: 0, // 每条数据的下标
      prdoductGift: {},
      quantityDisabled: false,//修改数量禁用批次号
    };
  },
  created() {
  },
  async onLoad(options) {

    this.entryPage = this.entryMatching.filter(
      (i) => i.type === options.type
    )[0];
    if (options.orderInfo) {
      this.entryPage.data.orderInfo = JSON.parse(options.orderInfo);
    }

    if (this.entryPage.type === "salesReturn") {
      // 扫码退货
      const ter = Taro.getStorageSync("terminalVoItem"); // 当前登录的终端
      this.entryPage.data.terminal = ter;
    }

    // 出库
    if (this.entryPage.type === "scanGiftInput") {
      // 赠品商品销售
      const ter = Taro.getStorageSync("terminalVoItem"); // 当前登录的终端
      this.entryPage.data.terminal = ter;
    }
    // 退货
    console.log("entryPage", this.entryPage);

    await getScanLocation();
    // this.listData = {}
    // this.historyScanData = []
    const page = Taro.getCurrentPages()[Taro.getCurrentPages().length - 2]
    // 商品销售-赠品
    if (page && page.route === 'views/scan-code-outbound/index') { //  请货
      const eventChannel = Taro.getCurrentPages()[Taro.getCurrentPages().length - 1].getOpenerEventChannel()
      await new Promise(resolve => {  // 通过 async/await + promise 确保在查询前数据赋值成功
        eventChannel.on("historyScanDataValue", (data) => {
          this.historyScanDataValue = data.historyScanData
          // 赠品回显数据
          this.historyScanData = data.giftScanData
          this.listData = data.giftData
          resolve()
        })
      })
    }
  },
  async onShow() {

    // 零售退货单-赠品
    // if (page && page.route === 'views/scan-code-outbound-store/document-closure/index') {
    //   const eventChannel = Taro.getCurrentPages()[Taro.getCurrentPages().length - 1].getOpenerEventChannel()
    //   await new Promise(resolve => {  // 通过 async/await + promise 确保在查询前数据赋值成功
    //     eventChannel.on("salesReturnValue", (data) => {
    //       this.historyScanDataValue = data.historyScanData

    //       // 赠品回显数据
    //       this.historyScanData = data.giftScanData
    //       this.listData = data.giftData
    //       resolve()
    //     })
    //   })
    // }
    // 仅监听“数据接收事件”，不做任何连接操作
    this.listenBluetoothData();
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
  methods: {
    /**
     * 从相册选择
     */
    selectPicture() {
      this.openPhotoAlbum = true
      wx.scanCode({
        scanType: ['barCode', 'qrCode', 'wxCode', 'datamatrix', 'pdf417'],
        success: (res) => {
          console.log(res);
          if (res.errMsg === "scanCode:ok") {
            this.beforeGetInfo(res.result);
          }
        },
        complete: (res) => {
          this.openPhotoAlbum = false
        }
      })
    },
    /**
     * 扫码
     * @param {*} event
     */
    scanCode(event) {
      if (this.isTf) return;
      this.isTf = true;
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
            this.buildRenderDataSet(this.historyScanData)
          }
        },
      });
    },

    // 选择批次号
    projectChange(e) {
      console.log('picker发送选择改变，携带下标为', e)
      const value = this.batchnumberList[e.detail.value]
      this.batchNumberIndex = e.detail.value
      this.currentNumber = value.currentNumber || value.number
      this.batchNo = this.batchnumberList[e.detail.value].batchNo
      this.prdoductGift.productBatch = this.batchnumberList[e.detail.value].batchNo
      this.prdoductGift.currentNumber = value.currentNumber || value.number
      this.prdoductGift.batchNumberIndex = e.detail.value

    },

    /**
     * 获取请假类型数据字典
     */
    getLeaveList(terminalCode, productCode) {
      // let historyScanData = []
      // const  recombinationList = [...this.historyScanDataValue, ...this.historyScanData]
      request
        .get("/crm-octm/v1/scanner/productStock/findByConditionsGroupByProductAndBatch", {
          terminalCode,
          productCode,
          pageSize: 20,
        })
        .then((res) => {
          // this.leaveList = res;
          let arr = res.records
          // historyScanData = recombinationList.map(item => item.productBatch);
          // const arrvalue = arr.filter(item => !historyScanData.includes(item.batchNo))
          this.batchnumberList = arr
        });
    },


    /**
     * 获取信息前 - 扫码
     */
    barCodeQuantity(code) {
      let {quantity, batchNo, currentNumber} = code
      const arrindex = this.arrindex
      const pageType = this.entryPage.type;
      const scanCodeEncoding = this.scanCodeEncoding
      const prdoductGift = this.prdoductGift
      let historyScanData = this.historyScanData
      if (!quantity) {
        Taro.showToast({
          title: "请输入商品数量",
          icon: "none",
          duration: 2000,
        })
        return
      }
      if (!batchNo || batchNo == '') {
        Taro.showToast({
          title: "请选择批次号",
          icon: "none",
          duration: 2000,
        })
        return
      }
      // this.quantity = ""
      let quantityCode = inputNumberValidation(quantity) || 1;
      if (quantityCode == '' || quantityCode == 0) {
        // 数量默认1
        quantityCode = '1'
      }
      if (pageType === "productAllotStockOut" || pageType === "productAllotStockEnter") {
        const KEY1 = prdoductGift.productCode + prdoductGift.productBatch
        if (this.listData[KEY1]) {
          this.historyScanData.forEach((i) => {
            const KEY = i.productCode + i.productBatch
            if (KEY == KEY1) {
              i.quantity = this.listData[KEY].quantity + parseInt(quantityCode)
              i.barcodes = this.listData[KEY].code.map(i => i.barcode)
              i.barcodeDtos.productBatch = prdoductGift.productBatch
              i.barcodeDtos.currentNumber = prdoductGift.currentNumber
              i.barcodeDtos.productCode = prdoductGift.productCode
              i.barcodeDtos.barcode = prdoductGift.barcode
            }
          })
        } else {
          prdoductGift.quantity = parseInt(quantityCode)
          prdoductGift.giftFlag = 1
          prdoductGift.actualPrice = 0
          this.historyScanData.unshift(prdoductGift);

        }


        this.buildRenderDataSet(this.historyScanData)
      } else {

        const KEY1 = prdoductGift.productCode + prdoductGift.productBatch
        if (this.listData[KEY1]) {
          this.historyScanData.forEach((i) => {
            const KEY = i.productCode + i.productBatch
            if (KEY == KEY1) {
              i.quantity =  parseInt(quantityCode)
              // i.barcodeDtos.quantity =this.listData[KEY].quantity + parseInt(quantity)
              i.barcodeDtos = {
                quantity:  parseInt(quantityCode),
                productBatch: this.listData[KEY].productBatch,
                currentNumber: this.listData[KEY].currentNumber,
                batchNumberIndex: this.batchNumberIndex,
                productCode: this.listData[KEY].productCode,
                barcode: this.listData[KEY].barcode,
                giftFlag: 1,
                actualPrice: 0
              }

            }
          })

        } else {

          prdoductGift.quantity = parseInt(quantityCode)
          prdoductGift.barcodeDtos = {
            quantity: parseInt(quantityCode),
            productBatch: batchNo,
            currentNumber: currentNumber,
            batchNumberIndex: this.batchNumberIndex,
            productCode: prdoductGift.productCode,
            barcode: prdoductGift.barcode,
            giftFlag: 1,
            actualPrice: 0
          }
          this.historyScanData.unshift(prdoductGift);

        }

        this.buildRenderDataSet(this.historyScanData)
      }
      this.productQuantity = false
    },

    /**
     * 获取信息前 - 扫码
     */
    beforeGetInfo(code) {
      const historyScanData = this.historyScanData;
      this.scanCodeEncoding = code

      this.batchNumberIndex = '';//批次号下标
      this.currentNumber = ''; // 库存数量
      this.batchNo = null; //批次号
      this.quantityDisabled = false;//修改数量禁用批次号

      const giftBarcode = this.historyScanDataValue.filter((i) => !i.barcode.includes("69") && i.barcode === code);

      if (giftBarcode.length > 0) {
        wx.showToast({
          title: `码重复`,
          icon: "none",
        });
        this.repetitionScanCodeTime(2000);
        return false;
      }

      const isHistory = historyScanData.filter((i) => !i.isMatch && i.barcode === code);
      if (isHistory.length > 0) {
        wx.showToast({
          title: `此码已扫描`,
          icon: "none",
        });
        this.repetitionScanCodeTime(2000);
        return false;
      }
      const pageType = this.entryPage.type;
      this.repetitionScanCodeTime(2000);

      // 出库
      if (pageType === "scanGiftInput") {
        this.getscanGiftInput(code);
      }
      if (pageType === "salesReturn") { // 退货关单
        this.getScanCodeOutboundStore(code)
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

        // res[0].discountRatio =  this.numberToChinese(String(res[0].discountRatio))
        await this.getProductPatch(terminal.terminalCode,res[0].productCode)

        if (res[0].isMatch) {
          this.productQuantity = true
          this.prdoductGift = res[0]
        }else{
          this.historyScanData.unshift(res[0]);
          this.buildRenderDataSet(this.historyScanData);
        }
      } finally {
        this.repetitionScanCodeTime(2000);
      }
    },

    /**
     * 商品销售 - 通过code获取二维码信息
     * @param {*} code
     */
    async getscanGiftInput(code) {
      console.log("出库");
      Taro.showLoading({title: "查询中..."});
      const {orderInfo, terminal} = this.entryPage.data;
      try {
        const res = await request.post(
          "/crm-octm/v1/scanner/scanCodeRecord/validateScanNew",
          {
            barcode: code,
            cityCode: "",
            cityName: "",
            districtCode: "",
            districtName: "",
            provinceCode: "",
            provinceName: "",
            participatorType: "terminal",
            participatorName: terminal.terminalName,
            participatorCode: terminal.terminalCode,
            latitude: "",
            longitude: "",
            relateCode: "",
            relateType: 0, // 0不关联单据 1新建单据 2关联sfa单据
            scanAction: "terminal_outbound",
            orderCode: "",
            ...this.$store.state.app.location,
          }
        );
        res.forEach(item => {
          item.barcodeDtos = this.createBarcodeDtos(item)
          const actualPrice = Number((item.retailPrice || 0).toFixed(2));
          Object.assign(item, {
            actualPrice
          });
        })

        Taro.hideLoading();
        const isMatch = res.some(item => item.isMatch) // 条码
        if (isMatch) {
          this.quantityModal = true //输入数量弹窗,做双重验证
          await this.getLeaveList(terminal.terminalCode, res[0].productCode)
          this.handle69Code(res[0], res[0].barcodeDtos)
        } else {
          res.forEach(item => {
            this.handleQRCode(item, item.barcodeDtos)
          })
          this.buildRenderDataSet(this.historyScanData);
        }
      } finally {
        setTimeout(() => { // 防止报错的时候提示马上消失
          Taro.hideLoading();
        }, 1000)
        this.repetitionScanCodeTime(2000);
      }
    },

    // 处理69码
    handle69Code(res, barcodeDtos) {
      console.log("handle69Code");
      res.barcodeDtos = barcodeDtos;
      this.productQuantity = true;
      this.prdoductGift = res
    },


    // 处理二维码
    handleQRCode(res, barcodeDtos) {
      this.handleSingleQRCode(res, barcodeDtos);
    },

    // 处理单个二维码
    handleSingleQRCode(res, barcodeDtos) {
      console.log("处理单个二维码");
      res.barcodeDtos = barcodeDtos;
      this.historyScanData.unshift(res);
    },

    // 创建barcodeDtos的
    createBarcodeDtos(res) {
      return {
        barcode: res.barcode,
        productBatch: res.productBatch,
        productCode: res.productCode,
        quantity: 1,
        giftFlag: 1,
        isMatch: res.isMatch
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
     * 修改扫码数量
     */
    rowInfoQuantity(code, index, productBatch, quantityDisabled) {

      if (code.isMatch) {
        this.batchNumberIndex = code.barcodeDtos.batchNumberIndex
        this.currentNumber = code.barcodeDtos.currentNumber
        this.batchNo = code.barcodeDtos.productBatch

        this.scanCodeEncoding = code.barcode
        this.arrindex = index
        this.quantityDisabled = quantityDisabled
        this.quantityDisabled = quantityDisabled
        this.productQuantity = true

      }
    },

    /**
     * 构建渲染数据结构
     *  { 酒A: {code [] } }
     */
    buildRenderDataSet(data) {
      const listData = {};
      const pageType = this.entryPage.type;
      const scanCodeEncoding = this.scanCodeEncoding
      console.log(data, 'gifthis')

      data.forEach((i) => {

        if (!listData[i.productCode + i.productBatch]) {
          listData[i.productCode + i.productBatch] = {
            ...i,
            code: [],
            code1: [],
            code2: [],
            code3: [],
            code4: [],
          };
          if (pageType !== 'salesReturn') {
            if (!listData[i.codeTypeDesc]) {
              listData[i.productCode + i.productBatch]["code"] = [];
            }
            listData[i.productCode + i.productBatch]["code"].push(i);
          }
        }
        listData[i.productCode + i.productBatch].code.push(i);
        let codes = listData[i.productCode + i.productBatch].code

        const codesObj = {}
        const ARR = []
        codes.map(item => {
          if (!codesObj[item.barcode]) {
            codesObj[item.barcode] = true
            ARR.push(item)
          }
        })
        listData[i.productCode + i.productBatch].code = ARR
        // 赠品-统一零售价设置为0
        // listData[retailPrice] = 0
        if (listData[i.productCode + i.productBatch].isMatch) {
          if (listData[i.productCode + i.productBatch].isMatch && listData[i.productCode + i.productBatch].barcode + i.productBatch == scanCodeEncoding + i.productBatch) {
            this.productQuantity = true
            // this.batchNumberIndex = ''
            // this.batchNo = ''
          }
        } else {
          let code = listData[i.productCode + i.productBatch].code.length
          let barcode = listData[i.productCode + i.productBatch].barcode

          if (pageType === "productAllotStockOut" || pageType === "productAllotStockEnter") {
            listData[i.productCode + i.productBatch].quantity = code
            this.historyScanData = this.historyScanData.map((item) => {
              if (item.barcode == barcode) {
                item.quantity = 1
              }
              return item
            })
          } else {
            listData[i.productCode + i.productBatch].barcodeDtos = {
              ...listData[i.productCode + i.productBatch].barcodeDtos,
              barcode,
              quantity: code
            }
            listData[i.productCode + i.productBatch].quantity = code
            this.historyScanData = this.historyScanData.map((item) => {
              if (item.barcode == barcode) {
                item.barcodeDtos = {
                  ...item.barcodeDtos,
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
      });
    },

    /**
     * 零售退货-构建渲染数据结构
     *  { 酒A: {code1: [], code2: [], code3: [], code4 } }
     */
    outboundStoreDataSet(data) {
      const listData = {};
      const pageType = this.entryPage.type;
      const scanCodeEncoding = this.scanCodeEncoding
      data.forEach((i) => {
        if (!listData[i.productCode + i.productBatch]) {
          listData[i.productCode + i.productBatch] = {
            ...i,
            code: [],
          };
        }
        listData[i.productCode + i.productBatch].code.push(i);
        let codes = listData[i.productCode + i.productBatch].code

        const codesObj = {}
        const ARR = []
        codes.map(item => {
          if (!codesObj[item.barcode]) {
            codesObj[item.barcode] = true
            ARR.push(item)
          }
        })
        listData[i.productCode + i.productBatch].code = ARR

        if (listData[i.productCode + i.productBatch].isMatch) {
          if (listData[i.productCode + i.productBatch].isMatch && listData[i.productCode + i.productBatch].barcode + i.productBatch == scanCodeEncoding + i.productBatch) {
            this.productQuantity = true
          }
        } else {
          let code = listData[i.productCode + i.productBatch].code.length
          let barcode = listData[i.productCode + i.productBatch].barcode

          if (pageType === "productAllotStockOut" || pageType === "productAllotStockEnter") {
            listData[i.productCode + i.productBatch].quantity = code
            this.historyScanData = this.historyScanData.map((item) => {
              if (item.barcode == barcode) {
                item.quantity = code
              }
              return item
            })
          } else {
            listData[i.productCode + i.productBatch].barcodeDtos = {
              barcode,
              quantity: code
            }
            listData[i.productCode + i.productBatch].quantity = code
            this.historyScanData = this.historyScanData.map((item) => {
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
        this.listData = listData;
      });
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
            Taro.showLoading({title: "提交中..."});
            if (this.entryPage.type === "scanGiftInput") {
              await this.sendScanCodeDeliveryStorage();
              // this.modalVisible = true;
            }
            // if (this.entryPage.type === "salesReturn") {
            //   await this.sendScanCodeDeliveryStorage();
            // }
            Taro.hideLoading();
          }
        },
      });
    },
    //  监听输入事件
    handleInput(field, val) {
      this[field] = val;
    },


    /**
     * 商品销售 - 提交
     */
    sendScanCodeDeliveryStorage() {
      const code = {
        listCode: this.listData,
        giftScanCode: this.historyScanData
      }

      Taro.setStorageSync('pageData', code);
      Taro.navigateBack({
        delta: 1,
      })
    },


  },
};
</script>

<style scoped></style>
