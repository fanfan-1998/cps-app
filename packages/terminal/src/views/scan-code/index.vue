<!--
 * @Author: liuzifan
 * @Date: 2026-03-06 12:39:35
 * @LastEditors: liuzifan
 * @LastEditTime: 2026-03-09 11:03:21
 * @Description: 公共扫码组件页面（支持扫码枪功能）
 * @FilePath: \crm-cps-h5\packages\terminal\src\views\scan-code\index.vue
-->
<template>
  <bm-layout
    :title="entryPage.title"
    :header="true"
  >
    <div class="scan-code-page">
      <view class="custom-scan-content">
        <view
          v-if="thereIsLocationInfo"
          class="camera-box"
        >
          <camera
            v-if="!isTf"
            mode="scanCode"
            flash="auto"
            frame-size="large"
            class="scan-view"
            @scanCode="scanCode"
          >
            <view class="scan-wrap">
              <view class="scan-line" />
              <view
                class="camera-box_button"
                @click="selectPicture"
              >
                从相册选择
              </view>
            </view>
          </camera>
        </view>

        <div
          v-if="thereIsLocationInfo"
          class="scan-code-bottom"
        >
          <span @click="modalShow = true">手动输入</span>
          <p @click="setScanCodeMode">
            连续扫码 <checkbox
              class="custom-checkbox"
              :checked="continuous"
            />
          </p>
        </div>
        <div
          v-if="!thereIsLocationInfo"
          class="camera-box"
          @click="getLocation"
        >
          <p>未获取到地理位置信息</p>
          <p style="color: #b10000;margin-top: 20rpx">
            点击获取
          </p>
        </div>
      </view>

      <view class="list-box">
        <scroll-view
          style="height: 100%;"
          class="scroll"
          :scroll-y="true"
          scroll-with-animation
          :lower-threshold="50"
        >
          <div style="padding-bottom: 120rpx">
            <view
              v-for="(item, key, index) in listData"
              :key="index"
              class="list-item"
            >
              <div class="list-row head">
                <img
                  :src="baseImageUrl + item.productPicture + '.id'"
                  alt=""
                >
                <div class="row_info">
                  <div>
                    <p><span class="value code">{{ item.productCode }}</span></p>
                    <p><span class="value">{{ item.productName }}</span></p>
                  </div>

                  <div
                    class="row_info_quantity"
                    @click="rowInfoQuantity(index, item, true)"
                  >
                    <div>
                      <span>扫码数量 x</span>
                      <span
                        class="value"
                        style="color: #860000; font-weight: 600"
                      >{{
                        listData[key].quantity || 0
                      }}</span>
                    </div>
                    <img
                      v-if="item.isMatch"
                      src="../../assets/images/edit.png"
                      style="width: 28rpx; height: 28rpx;"
                      alt="编辑图标"
                    >
                  </div>
                </div>
              </div>
              <div
                v-if="entryPage.type !== 'write-off'"
                class="list-row body price"
                @click="rowInfoQuantity(index, item, true)"
              >
                <div class="price-text">
                  <span>批次号：</span>
                  <span
                    class="value"
                    style="color: #860000; font-weight: 600"
                  >
                    {{ listData[key].productBatch || 0 }}
                  </span>
                </div>
              </div>
              <div class="list-row body">
                <div>码信息</div>
                <div>
                  <p
                    v-for="(i, index) in listData[key].code"
                    :key="index"
                    class="value"
                  >
                    <span>{{ i.barcode }}</span>
                    <span
                      class="icon iconfont bm-a-shanchu1x"
                      @click="deleteCode(i.barcode, key, listData[key].productBatch)"
                    />
                  </p>
                </div>
              </div>
            </view>
          </div>
        </scroll-view>
        <view class="list-bottom-button">
          <button @tap="beforeSubmit">
            确认{{ entryPage.title }}
          </button>
        </view>
      </view>
    </div>
    <div
      v-if="modalShow"
      class="custom-modal"
    >
      <div class="custom-modal-body">
        <div class="custom-modal-body_title">
          产品串码
        </div>
        <div>
          <input
            v-model="barCode"
            type="text"
            placeholder="请输入产品串码"
          >
          <div class="button-box">
            <div
              class="button-sxg default"
              @click="modalShow = false"
            >
              取消
            </div>
            <div
              class="button-sxg default"
              @click="beforeGetInfo()"
            >
              确认
            </div>
          </div>
        </div>
      </div>
    </div>

    <div
      v-if="productQuantity"
      class="custom-modal"
    >
      <div class="custom-modal-body">
        <div class="body-information">
          <div
            v-if="entryPage.type !== 'write-off'"
            class="customname"
          >
            <div class="custom-modal-body_title">
              批次号:
            </div>
            <picker
              v-if=" ['productAllotStockOut'].includes(entryPage.type)"
              class="at-input-picker input-box"
              :class="{'disabled': editing}"
              mode="selector"
              :disabled="editing"
              :value="batchNo"
              range-key="batchNo"
              :range="batchNoList"
              placeholder="请选择"
              @change="batchNumberChange($event)"
            >
              <div class="picker-table">
                <div class="picker">
                  {{ batchNo || "请选择批次号" }}
                </div>
                <img
                  src="../../assets/images/箭头右@3x.png"
                  style="width: 20rpx; height: 32rpx;"
                  alt="编辑图标"
                >
              </div>
            </picker>
            <input
              v-else
              v-model="batchNo"
              type="text"
              placeholder="请输入批次号"
              @input="batchNumberInput"
            >
          </div>

          <div class="customname">
            <div class="custom-modal-body_title">
              产品数量:
            </div>
            <input
              v-model="quantity"
              type="text"
              placeholder="请输入产品数量"
              @input="inputNumber"
            >
          </div>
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
            @click="barCodeQuantity(batchNo)"
          >
            确认
          </div>
        </div>
      </div>
    </div>
    <Notification
      ref="notification"
      :message="Tooltip"
    />
  </bm-layout>
</template>

<script>
import Taro from "@tarojs/taro";
import request from "@/utils/request";
import bluetoothService from "@/utils/bluetoothService";
import "./index.scss";
import {getImageBaseUrl, getScanLocation, inputNumberValidation,} from "@/utils/common";
import Notification from './component/notification.vue';

const innerAudioContext = wx.createInnerAudioContext({
  useWebAudioImplement: true, // 默认关闭。对于短音频、播放频繁的音频建议开启此选项
}); // 提示音
innerAudioContext.src = require("./assets/playableDemo/preview.mp3");

export default {
  name: "ScanCode",
  components: {
    Notification
  },
  data() {
    return {
      baseImageUrl: getImageBaseUrl(),
      isTf: false, // 是否可以扫码
      continuous: true, // 是否连续扫码
      thereIsLocationInfo: false, // 存在地理位置信息
      productQuantity: false, // 产品数量弹窗
      modalShow: false, // 打开输入弹窗
      quantity: 1, // 条形码 产品数量
      historyScanData: [], // 扫码数据集合
      listData: {}, // 列表渲染数据
      editListDataIndex: 0, // 记录当前编辑的数据 下标
      entryPage:  {}, // 入口页面
      /**
       * 入口页面匹配列表(多个功能使用到了扫码)
       * title: 页面标题
       * promptMessage:提交提示
       * type:入口类型用于判断那个页面进入
       * data: 外部传入的数据
       */
      entryMatching: [
        {
          title: "调拨出库",
          promptMessage: "确认出库?",
          type: "productAllotStockOut",
          data: {
            terminal: {
              dealerCode: "",
              dealerName: "",
              terminal: {},
            }, // 入库终端
          },
        },
        {
          title: "调拨入库",
          promptMessage: "确认入库?",
          type: "productAllotStockEnter",
          data: {
            allocationCode: "", // 入库单号
            terminal: {}, // 入库终端
          },
        },
        {
          title: "商品入库",
          promptMessage: "确认入库?",
          type: "scanCodeWarehousing",
          data: {
            terminal: {}, // 入库终端
          },
        },
        {
          title: "商品销售",
          promptMessage: "商品销售?",
          type: "scanCodeOutboundStore",
          data: {},
        },
        {
          title: "退货出库",
          promptMessage: "确认退货?",
          type: "salesReturn",
          data: {
          },
        }, {
          title: "核销出库",
          promptMessage: "确认出库?",
          type: "write-off",
          data: {},
        }, {
          title: "部分盘点",
          promptMessage: "确认盘点?",
          type: "part_check",
          data: {},
        }, {
          title: "整体盘点",
          promptMessage: "确认盘点?",
          type: "all_check",
          data: {},
        },
      ],
      dealMoney: "", // 金额
      memberPhone: "", // 会员手机号
      memberName: "", // 会员名称
      shippingList: null, // 发货单信息 源货退单,商品入库 使用
      batchNo: '',// 批次号
      barCode: '', // 码
      customerCode: '',// 经销商编码
      customerName: '',// 经销商名称
      Tooltip: '',// 提示文本
      openSubmit: true,
      frontId: "", // 当次扫码的id
      currentProductInfo: {}, // 当前扫码的信息
      batchNoList: [], // 可选批次号
      editing: false, // 标识 当前动作为编辑
    };
  },
  created() {
  },
  async onLoad(options) {
    console.log(options, 'options');
    const eventChannel = Taro.getCurrentPages()[Taro.getCurrentPages().length - 1].getOpenerEventChannel()

    if(options.type) {
      this.entryPage = this.entryMatching.find((i) => i.type === options.type);
    }

    this.frontId = new Date().getTime();
    let {type, data} = this.entryPage;

    const tp = ["productAllotStockEnter", "productAllotStockOut"]
    if (tp.includes(type)) { // 调拨出入库
      eventChannel.on("getDataAllot", data => {
        console.log(data, 'getDataAllot')
        this.entryPage.data.terminal = data.terminal;
        this.entryPage.data.allocationType = data.allocationType;
        if(data.historyScanData) {
          this.historyScanData = data.historyScanData;
          this.buildRenderDataSet(this.historyScanData);
        }
      });
    }

    // 库存盘点编辑
    if(["part_check", "all_check"].includes(type)) {
      this.entryPage.data.id = options.id;
      this.entryPage.data.inventoryCode = options.inventoryCode;
    }


    // 核销
    if (type === "write-off") {
      this.entryPage.data = {
        ...options,
        terminal: Taro.getStorageSync("terminalVoItem"),
      }
    }

    // 商品销售(出库)
    if (type === "scanCodeOutboundStore") {
      // 当前登录的终端
      this.entryPage.data.terminal = Taro.getStorageSync("terminalVoItem");
    }

    // 退货
    if (type === "salesReturn") {
      this.sourceType = options.sourceType;

      await new Promise(resolve => { // 向经销商 退货
        eventChannel.on("getDataSalesReturn", (params) => {
          if (params.type === "dealer") {
            this.entryPage.title = "向经销商退货"
            if (options.sourceType === '1') {
              this.customerCode = params.data.customer.customerCode
              this.customerName = params.data.customer.customerName
            }
            this.entryPage.data.orderInfo = {}
            this.supplier = params.data;
          }

          if (params.type === "source") {
            this.entryPage.title = "源单退货出库"
            console.log(params);
            this.entryPage.data.orderInfo = params.data
            this.shippingList = params.data
          }

          if(params.type === "noOrder") {
            this.entryPage.title = "无源单退货"
            this.entryPage.data.productType = params.productType
            this.entryPage.data.noOrder = true
          }
          resolve()
        })
      })
    }

    if (type === 'scanCodeWarehousing') { // 入库
      await new Promise(resolve => {
        eventChannel.on("getDataWarehousing", (params) => {
          if (params.type === "default") {
            this.entryPage.data.orderInfo = params.data
            this.shippingList = params.data
          }
          resolve()
        })
      })
    }

    console.log(this.entryPage, 'entryPage');
  },


  async onShow() {
    await this.getLocation()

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
  mounted() {

  },
  methods: {

    /**
     * 设置扫码模式
     */
    setScanCodeMode() {
      this.continuous = !this.continuous
      console.log(this.continuous);
      if(this.continuous) {
        this.isTf = false;
      }
    },
    /**
     * 从相册选择
     */
    selectPicture() {
      wx.scanCode({
        scanType: ['barCode', 'qrCode', 'wxCode', 'datamatrix', 'pdf417'],
        success: (res) => {
          if (res.errMsg === "scanCode:ok") {
            this.scanCode({detail: {result: res.result}});
          }
        },
        complete: (res) => {
        }
      })
    },
    /**
     * 获取地理位置信息
     */
    async getLocation() {
      await getScanLocation();
      // 由于有门店特殊  在省交界处 可能获取不到省编码 这里不校验省编码，处理逻辑改为  如果有省名称且为浙江省，由后端自动填充省编码字段provinceCode
      const keys = ['longitude', 'latitude', 'provinceName', 'districtName', 'districtCode', 'cityCode', 'cityName', 'address']
      this.thereIsLocationInfo = keys.every(item => this.$store.state.app.location[item])
    },

    /**
     * 输入数量
     * @param e
     */
    inputNumber(e) {
      this.quantity = inputNumberValidation(e.detail.value);
    },

    /**
     * 输入批次号
     * @param e
     */
    batchNumberInput(e) {
      this.batchNo = e.detail.value
    },

    /**
     * 选择批次号
     * @param e
     */
    batchNumberChange(e) {
      this.batchNo = this.batchNoList[e.detail.value].batchNo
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
      this.barCode = result.indexOf("HTTP") !== -1 ? this.analysisCode(result) : result
      this.beforeGetInfo();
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
        // this.beforeGetInfo(code);
        this.barCode = code;
        this.beforeGetInfo();
      };
      // 订阅单例的“数据接收事件”
      bluetoothService.on("dataReceived", this.handleReceivedData);
    },

    /**
     * 获取信息前 - 扫码
     */
    beforeGetInfo(code = this.barCode) {
      this.isTf = true;
      this.modalShow = false;
      this.editing = false
      this.editListDataIndex = 0
      this.quantity = 1
      this.batchNo = ""
      this.currentProductInfo = {}

      const historyScanData = this.historyScanData;

      const isHistory = historyScanData.filter((i) => !i.isMatch && i.barcode === code); // 是否二维码（条码）

      if (isHistory.length > 0) {
        wx.showToast({
          title: `此码已扫描`,
          icon: "none",
        });
        this.repetitionScanCodeTime(1000);
        return false;
      }

      const {type: pageType, data } = this.entryPage;

      // 退货
      if (pageType === "salesReturn") {
        !data.noOrder && this.getCodeInfoSalesReturn(code);
        data.noOrder && this.scanBarCodeBySalesReturn(code, 'getCodeInfoButNoOrderNumber');
      }

      // 调拨 出入库
      const allot = ["productAllotStockOut", "productAllotStockEnter"]
      console.log(pageType);
      if (allot.includes(pageType)) {
        this.getCodeInfoProductAllot(code);
      }

      // 商品入库
      if (["scanCodeWarehousing"].includes(pageType)) {
        this.getScanCodeWarehousing(code);
      }

      // 库存盘点
      if (["part_check", "all_check"].includes(pageType)) {
        this.getScanCodeStockTaking(code);
      }

      // 商品销售(目前未走该页面)
      if (pageType === "scanCodeOutboundStore") {
        this.getScanCodeOutboundStore(code);
      }

      // 积分核销
      if (pageType === "write-off") {
        this.getCodeInfoByWriteOff(code);
      }
    },

    /**
     * 删除码
     * @param barcode
     * @param name
     * @param productBatch
     */
    deleteCode(barcode, name, productBatch) {
      Taro.showModal({
        title: "提示",
        confirmText: "确认",
        content: "删除码" + barcode + "?",
        cancelText: "取消",
        success: (res) => {
          if(res.confirm) {

            /**
             * 1. 核销出库 不需要批次号  直接通过 码删除
             * 2. 二维码每个码都不同 直接通过 码删除即可
             * 3. 69码 存在 码相同但是批次号不同的数据 需要通过 码+批次号进行删除
             */
            this.historyScanData = this.historyScanData.filter(
              (i) => (!i.isMatch || this.entryPage.type === 'write-off') ? i.barcode !== barcode : (i.barcode + i.productBatch) !== (barcode + this.listData[name].productBatch)
            );
            this.listData[name].code = this.listData[name].code.filter(
              (i) => i.barcode !== barcode
            );
            this.listData[name].quantity = this.listData[name].code.length
            if (this.listData[name].code.length === 0) {
              this.$delete(this.listData, name);
            }
            console.log(this.historyScanData);
          }

        },
      });
    },

    /**
     * 确认输入数量
     */
    async barCodeQuantity(batchNo) {
      const {type, data} = this.entryPage;
      if (!this.quantity) {
        Taro.showToast({
          title: "请输入商品数量",
          icon: "none",
          duration: 2000,
        })
        return
      }

      if (!batchNo && type !== "write-off") {
        Taro.showToast({
          title: "请输入批次号",
          icon: "none",
          duration: 2000,
        })
        return
      }

      if (['scanCodeWarehousing', 'salesReturn'].includes(type) && data.orderInfo) { // 商品入库、退货 校验 批次号(非源单退货没有 orderInfo)
        await this.strongVerification()
      } else {
        this.currentProductInfo.productBatch = this.batchNo;
        console.log(this.currentProductInfo, 'currentProductInfo');
        const exist = this.dataDetection(this.currentProductInfo);

        if(typeof exist !== "number") {
          this.historyScanData.unshift(this.currentProductInfo);
        }

        this.buildBarCodeDtos(this.barCode, this.quantity, this.batchNo)
      }
      this.$nextTick(() => {
        this.productQuantity = false;
      })
    },

    /**
     * 检测数据是否存在
     * @param data 检测的数据
     */
    dataDetection(data) {
      let exist = false;
      let existIndex;
      console.log(this.historyScanData);
      this.historyScanData.forEach((item, index) => {
        const key = item.productCode + item.productBatch;
        const key1 = data.productCode + data.productBatch;
        if(key === key1) {
          exist = true;
          existIndex = index
        }
      })
      return exist ? Number(existIndex) : false;
    },

    /**
     * 入库，退货，输入数量后构建数据
     */
    barCodeQuantityRender() {
      const codes = ["productAllotStockOut", "productAllotStockEnter", "salesReturn", "scanCodeWarehousing"]
      const pageType = this.entryPage.type;
      if (!codes.includes(pageType)) return;
      const editListDataIndex = this.editListDataIndex
      this.historyScanData.forEach((i, index) => {
        if (index === editListDataIndex) {
          i.quantity = Math.max(1, parseInt(this.quantity));
          i.productBatch = this.batchNo;
        }
      })
      this.buildRenderDataSet(this.historyScanData)
    },

    /**
     * 输入数量批次号后进行强校验
     * @returns {Promise<boolean>}
     */
    async strongVerification() {
      let {orderInfo} = this.entryPage.data;
      const params = {
        productCode: this.historyScanData[0].productCode,
        productBatch: this.batchNo,
        productNum: this.quantity,
        deliveryCode: orderInfo.deliveryCode, // 向寿仙谷要货需要
      }
      try {
        console.log(this.historyScanData);
        await request.get("/crm-octm/v1/scanner/scanCodeRecord/checkBatchNo", params);
        this.buildBarCodeDtos(this.barCode, this.quantity, this.batchNo)
        Taro.hideLoading()
        return true
      } catch (error) {
        this.historyScanData.splice(0, 1);
        setTimeout(() => {
          Taro.hideLoading()
        }, 2000)
        return false
      }
    },

    /**
     * 修改扫码数量
     * @param index 索引
     * @param data
     */
    rowInfoQuantity(index, data) {
      if (data.isMatch) {
        this.currentProductInfo = data
        this.quantity = data.quantity
        this.batchNo = data.productBatch || ""
        this.editListDataIndex = index
        this.editing = true
        this.productQuantity = true
      }
    },

    /**
     * 退货请求 - 源单退货
     * @param {*} code
     */
    async getCodeInfoSalesReturn(code) {
      Taro.showLoading({title: "查询中..."})
      try {
        const res = await request.get(
          "/crm-octm/v1/octm/product/return/scanBarCode",
          {
            barCode: code,
            frontId: this.frontId,
            deliveryCode: this.shippingList ? this.shippingList.deliveryCode : "",
            terminalCode: Taro.getStorageSync("terminalVoItem").terminalCode,
          }
        );
        if (!res.isMatch) {  // 二维码
          res.quantity = 1
          this.historyScanData.unshift(res);
          this.buildBarCodeDtos(code, res.quantity, res.productBatch)
        } else { // 条码
          this.historyScanData.unshift(res);
          this.productQuantity = true
        }
        Taro.hideLoading()
      } catch (error) {
        setTimeout(() => {
          Taro.hideLoading()
        }, 1000)
      } finally {
        this.repetitionScanCodeTime(1000);
      }
    },

    /**
     * 退货请求 - 无源单退货
     * @param code
     * @returns {Promise<void>}
     */
    async getCodeInfoButNoOrderNumber(code) {
      let {productType} = this.entryPage.data;
      return await request.get(
        "/crm-octm/v1/octm/product/nonSourceReturn/scanBarCode",
        {
          returnType: productType,
          barCode: code,
          frontId: this.frontId,
          terminalCode: Taro.getStorageSync("terminalVoItem").terminalCode,
        }
      );
    },

    /**
     *  无源单退货 - 获取商品码信息
     * @param code
     * @param requestFn
     * @returns {Promise<void>}
     */
    async scanBarCodeBySalesReturn(code, requestFn) {
      Taro.showLoading({title: "查询中..."})
      try {
        const res = await this[requestFn](code)
        if (!res.isMatch) {
          // 二维码
          res.quantity = 1
          this.historyScanData.unshift(res);
          this.buildBarCodeDtos(code, res.quantity, res.productBatch)
        } else {
          // 条码
          this.currentProductInfo = res;
          this.productQuantity = true
          console.log('scanBarCodeBySalesReturn', res, this.historyScanData);
        }
        Taro.hideLoading()
      } catch (e) {
        setTimeout(() => {
          Taro.hideLoading()
        }, 1000)
      } finally {
        this.repetitionScanCodeTime(1000);
      }
    },

    /**
     * 调拨出入库 - 获取商品码信息
     * @param {*} code
     */
    async getCodeInfoProductAllot(code) {
      const {type, data} = this.entryPage;
      wx.showLoading({title: "加载中..."})
      try {
        const params = {
          barcode: code,
          scanType: type === "productAllotStockOut" ? "2" : "1",
          allocationType: data.allocationType,
          inTerminalCode: data.terminal.inTerminalCode,
          inTerminalName: data.terminal.inTerminalName,
          outTerminalName: data.terminal.outTerminalName,
          outTerminalCode: data.terminal.outTerminalCode,
        };
        if (params.scanType === "1") {
          params.allocationCode = data.terminal.allocationCode;
        }
        const res = await request.get(
          "/crm-octm/v1/octm/product/allocation/scanBarCode",
          {...params}
        );

        if (!res.isMatch) {  // 二维码
          this.historyScanData.unshift(res);
          this.buildBarCodeDtos(code, res.quantity, res.productBatch)
        } else { // 条码 69码
          this.currentProductInfo = res
          await this.getLeaveList(data.terminal.outTerminalCode, res.productCode);
          this.productQuantity = true
        }
        wx.hideLoading()
      } catch (e) {
        console.log(e);
        setTimeout(() => {
          wx.hideLoading()
        }, 2000)
      }finally {

        this.repetitionScanCodeTime(1000);
      }
    },

    /**
     * 获取批次号类型数据字典
     */
    async getLeaveList(terminalCode, productCode) {
      const res = await request
        .get("/crm-octm/v1/scanner/productStock/findByConditionsGroupByProductAndBatch", {
          terminalCode,
          productCode,
          pageSize: 20,
        })
      this.batchNoList = res.records
    },

    /**
     * 积分核销 - 获取商品码信息
     * @returns {Promise<void>}
     */
    async getCodeInfoByWriteOff(code) {
      Taro.showLoading({title: "加载中..."})
      const {terminal} = this.entryPage.data;
      const params = {
        barcode: code,
        participatorType: "terminal",
        participatorName: terminal.terminalName,
        participatorCode: terminal.terminalCode,
        relateType: 0, // 0不关联单据 1新建单据 2关联sfa单据
        scanAction: "terminal_outbound",
        ...this.$store.state.app.location,
      }
      try {
        const res = await request.post("/crm-octm/v1/scanner/scanCodeRecord/validateScan", params)
        if (!res.isMatch) {  // 二维码
          this.historyScanData.unshift(res);
          this.buildBarCodeDtos(code, res.quantity, res.productBatch)
        } else { // 条码
          this.currentProductInfo = res;
          this.productQuantity = true
        }
        Taro.hideLoading()
      } catch (error) {
        setTimeout(() => {
          Taro.hideLoading()
        }, 1000)
      }
    },

    /**
     * 商品销售 - 获取商品码信息
     * @param {*} code
     */
    async getScanCodeOutboundStore(code) {
      console.log("出库");
      const {terminal} = this.entryPage.data;
      const params = {
        barcode: code,
        participatorType: "terminal",
        participatorName: terminal.terminalName,
        participatorCode: terminal.terminalCode,
        relateType: 0, // 0不关联单据 1新建单据 2关联sfa单据
        scanAction: "terminal_outbound",
        orderCode: "",
        ...this.$store.state.app.location,
      }
      try {
        const res = await request.post("", params);
        this.historyScanData.unshift(res);
        this.buildRenderDataSet(this.historyScanData);
      } finally {
        this.repetitionScanCodeTime(1000);
      }
    },

    /**
     * 库存盘点 - 获取商品码信息
     * @param {*} code
     */
    async getScanCodeStockTaking(code) {
      Taro.showLoading({title: "加载中..."});
      try {
        let terminalVoItem = Taro.getStorageSync("terminalVoItem");
        const url = '/crm-octm/v1/inventoryCheck/inventoryCheck/scanBarCode'
        const res = await request.get(url, {
          barcode: code,
          frontId: this.frontId,
          terminalCode: terminalVoItem.terminalCode,
          terminalName: terminalVoItem.terminalName,
        });
        const isMatch = res.some(item => item.isMatch)
        if(isMatch) { // 条码
          this.currentProductInfo = res[0]
          this.productQuantity = true
          console.log(this.historyScanData);
        } else {
          this.barCodeDtosByCasecode(res)
          this.buildRenderDataSet(this.historyScanData);
        }
        Taro.hideLoading()
      } catch (error) {
        setTimeout(() => {
          Taro.hideLoading()
        }, 2000)
      } finally {
        this.repetitionScanCodeTime(1000);
      }
    },

    /**
     * 商品入库 - 获取商品信息
     * @param params
     */
    async sendGetProductInfoByBarCode(params) {
      Taro.showLoading({title: "加载中..."});
      try {
        // isCasecode 箱码
        const url = '/crm-octm/v1/scanner/scanCodeRecord/validateScanNew'
        const res = await request.post(url, params);
        const isMatch = res.some(item => item.isMatch)
        if(isMatch) { // 条码
          this.historyScanData.unshift(res[0]);
          this.productQuantity = true
        } else {
          this.barCodeDtosByCasecode(res)
          this.buildRenderDataSet(this.historyScanData);
        }
        Taro.hideLoading()
      } catch (error) {
        setTimeout(() => {
          Taro.hideLoading()
        }, 2000)
      } finally {
        this.repetitionScanCodeTime(1000);
      }
    },

    /**
     * 商品入库 - 获取商品码信息
     * @param {*} code
     */
    async getScanCodeWarehousing(code) {
      let {orderInfo} = this.entryPage.data;
      let terminalVoItem = Taro.getStorageSync("terminalVoItem");
      let params = {
        barcode: code,
        participatorType: "terminal",
        participatorName: terminalVoItem.terminalName,
        participatorCode: terminalVoItem.terminalCode,
        relateCode: orderInfo.orderCode,
        relateType: 2, // 0不关联单据 1新建单据 2关联sfa单据
        scanAction: "terminal_in_store",
        orderCode: orderInfo.orderCode,
        deliveryCode: orderInfo.deliveryCode, // 向寿仙谷要货需要
        frontId: this.frontId,
        ...this.$store.state.app.location,
      }
      await this.sendGetProductInfoByBarCode(params)
    },



    /**
     * 扫描二维码 判断是否为同一个发货批次的商品
     * @param codeData 扫码数据
     */
    batchNumberValidateQrCode(codeData) {
      const QRCodeData = this.historyScanData.find(i => !i.isMatch)
      if (!QRCodeData || codeData.sourceCode === QRCodeData.sourceCode) {
        return codeData
      }
      Taro.showToast({title: "不同发货批次的产品需要分批入库", icon: 'none', duration: 2000});
      return false
    },

    /**
     * 扫码 - 间隔
     * @param {*} time
     */
    repetitionScanCodeTime(time) {
      if(!this.continuous) return;
      setTimeout(() => {
        this.isTf = false;
      }, time);
    },

    /**
     * 构建渲染数据结构
     *  @param data
     */
    buildRenderDataSet(data) {
      const listData = {};
      data.forEach((i) => {
        if (!listData[i.productCode + i.productBatch]) {
          listData[i.productCode + i.productBatch] = {
            ...i,
            code: [],
          };
        }
        listData[i.productCode + i.productBatch].code.push(i)
        if (!listData[i.productCode + i.productBatch].isMatch) { // 二维码
          const productData = listData[i.productCode + i.productBatch]
          productData.quantity = productData.code.length
        }
      });
      this.listData = listData;
      this.currentProductInfo = {}; // 渲染完成后 删除当前扫码数据
    },

    /**
     * 构建 barCodeDtos 提交到后端的 "码" 相关信息
     * barcode 码
     * quantity 数量
     * productBatch 批次号
     * newIndex
     */
    buildBarCodeDtos(barcode, quantity, productBatch, newIndex) {
      const Idx = typeof newIndex === "number" ? newIndex : this.editListDataIndex;
      this.historyScanData = this.historyScanData.map((item, index) => {
        if (Idx === index) {
          item.barcodeDtos = {
            barcode,
            productBatch,
            quantity: Math.max(1, parseInt(quantity)),
            realQuantity: Math.max(1, parseInt(quantity)),
            productCode: item.productCode,
            retailPrice: item.retailPrice || item.supplyPrice, // supplyPrice 兼容无源单退货的价格需求 禅道1080770
            isMatch: item.isMatch,
          }
          item.quantity = Math.max(1, parseInt(quantity || 0))
          item.retailPrice = item.retailPrice || item.supplyPrice // supplyPrice 兼容无源单退货的价格需求 禅道1080770
          item.realQuantity = Math.max(1, parseInt(quantity))
          item.productBatch = productBatch
        }
        return item
      })
      this.buildRenderDataSet(this.historyScanData);
    },

    /**
     * 多码 -  构建 barCodeDtos 提交到后端的 "码" 相关信息
     */
    barCodeDtosByCasecode(data) {
      data.forEach((item) => {
        const quantity = typeof item.quantity === "number" ? item.quantity : 1
        const realQuantity = typeof item.realQuantity === "number" ? item.realQuantity : 1
        item.barcodeDtos = {
          barcode: item.barcode,
          productBatch: item.productBatch,
          retailPrice: item.retailPrice || item.supplyPrice, // supplyPrice 兼容无源单退货的价格需求 禅道1080770
          quantity,
          realQuantity,
          productCode: item.productCode,
          isMatch: item.isMatch,
        }
        item.quantity = quantity
        item.realQuantity = realQuantity
        item.retailPrice = item.retailPrice || item.supplyPrice  // supplyPrice 兼容无源单退货的价格需求 禅道1080770
        this.historyScanData.unshift(item);
      })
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
    beforeSubmit: async function () {

      if(!this.openSubmit) {
        return;
      }

      if (!this.historyScanData.length) {
        Taro.showToast({
          title: "请先扫码",
          icon: "none",
        });
        return;
      }

      let {orderInfo, noOrder} = this.entryPage.data;
      // 经销商入库 校验批次号和数量
      if (this.entryPage.type === "scanCodeWarehousing") {
        let {orderSourceType, terminalVo} = orderInfo
        const isDealer = terminalVo && terminalVo.shipFlag === '1'
        if (isDealer && orderSourceType === 'dealer' && !this.checkStore()) return false
      }
      Taro.showModal({
        title: "提示",
        confirmText: "确认",
        cancelText: "继续扫码",
        content: this.entryPage.promptMessage,
        success: async (res) => {
          console.log(this.openSubmit, 'this.openSubmit');
          if (res.confirm) {
            this.openSubmit = false
            Taro.showLoading({title: "提交中..."});
            try {
              if (this.entryPage.type === "salesReturn") {
                !noOrder && await this.sendSalesReturn("salesReturnByOrder");  // 源单退货 - 提交
                noOrder && await this.sendSalesReturn("returnWithoutUsingTheOrder");  // 无源单退货 - 提交
              } else if (this.entryPage.type === "productAllotStockOut") {
                await this.sendProductAllotStockOut(); // 调拨出库 - 提交
              } else if (this.entryPage.type === "productAllotStockEnter") {
                await this.sendProductAllotStockEnter(); // 调拨入库
              } else if (this.entryPage.type === "scanCodeWarehousing") {
                await this.sendScanCodeWarehousing(); // 商品入库
              } else if (this.entryPage.type === "scanCodeOutboundStore") {
                await this.sendScanCodeDeliveryStorage(); // 商品销售
              } else if (this.entryPage.type === "write-off") {
                await this.sendWittOffData(); // 核销出库
              } else if(["part_check", "all_check"].includes(this.entryPage.type)) {
                // 库存盘点
                await this.sendStockTaking(this.entryPage.type)
              }
            } finally {
              setTimeout(() => {
                this.openSubmit = true;
              }, 1000)
              Taro.hideLoading();
            }

          }
        },
      });
    },

    /**
     * 监听输入事件
     * @param field
     * @param val
     */
    handleInput(field, val) {
      this[field] = val;
    },

    /**
     * 商品入库 批次号、数量校验
     * @returns {boolean}
     */
    checkStore() {

      let inspectionLot = []
      let inspectionquantity = []
      let {orderInfo} = this.entryPage.data;
      this.Tooltip = ''
      let barcodeDtos = this.historyScanData.map((i) => i.barcodeDtos)
      let arrvaluess = barcodeDtos

      // 校验批次号
      let VoList = orderInfo.replaceOrderDetailVoList || this.shippingList.replaceOrderDetailVoList;

      console.log(this.historyScanData, VoList, arrvaluess);

      if (orderInfo.orderSourceType === 'dealer') {
        VoList.forEach((item1) => {
          arrvaluess.forEach((item2) => {
            if (item2.isMatch && item2.productCode + item2.productBatch !== item1.productCode + item1.productBatch) {
              inspectionLot.push(item2)
            }
            if (item2.isMatch && item2.productCode + item2.productBatch === item1.productCode + item1.productBatch) {
              if (item2.quantity !== (item1.quantity - item1.doneDealQty)) {
                inspectionquantity.push(item2)
              }
            }
          })
        })

        if (inspectionLot.length) {
          this.Tooltip = `该发货单没有${inspectionLot[0].productBatch}批次的${inspectionLot[0].productCode}的商品`
          this.$refs.notification.show();
          return false
        }
        if (inspectionquantity.length) {
          this.Tooltip = `${inspectionquantity[0].productBatch}批次的${inspectionquantity[0].productCode}的商品收货数量与发货单数量不一致`
          this.$refs.notification.show();
          return false
        }
      }
      return true
    },

    /**
     *  调拨出库 - 提交
     */
    async sendProductAllotStockOut() {
      const eventChannel = Taro.getCurrentPages()[Taro.getCurrentPages().length - 1].getOpenerEventChannel()
      eventChannel.emit("getScanData", {
        historyScanData: this.historyScanData,
        listData: this.listData
      })
      Taro.navigateBack()

      // const {data} = this.entryPage;
      // const ter = Taro.getStorageSync("terminalVoItem"); // 当前登录的终端
      // await request.post(
      //   "/crm-octm/v1/octm/product/allocation/createOut",
      //   {
      //     ...this.$store.state.app.location,
      //     inTerminalCode: data.terminal.terminalCode,
      //     inTerminalName: data.terminal.terminalName,
      //     // outTerminalName: ter.terminalName,
      //     // outTerminalCode: ter.terminalCode,
      //     detailList: this.historyScanData,
      //     dealerCode: data.dealerCode,
      //     dealerName: data.dealerName,
      //   }
      // ).then((res) => {
      //   Taro.hideLoading();
      //   wx.showToast({
      //     icon: "none",
      //     title: "出库成功",
      //   });
      //   setTimeout(() => {
      //     Taro.reLaunch({
      //       url:
      //         "/views/productAllot/finish/index?type=out&data=" +
      //         JSON.stringify(res),
      //     });
      //   }, 1000);
      // }).catch((err) => {
      //   this.Tooltip = err.data.message
      //   this.$refs.notification.show();
      // })
    },

    /**
     *  调拨入库 - 提交
     */
    async sendProductAllotStockEnter() {
      const {data} = this.entryPage;
      console.log(this.historyScanData, 'sendProductAllotStockEnter');
      await request.post(
        "/crm-octm/v1/octm/product/allocation/scanIn",
        {
          ...this.$store.state.app.location,
          inTerminalName: data.terminal.inTerminalName,
          inTerminalCode: data.terminal.inTerminalCode,
          allocationCode: data.terminal.allocationCode,
          detailList: this.historyScanData,
        }
      ).then((res) => {
        wx.showToast({
          icon: "none",
          title: "入库成功",
        });
        setTimeout(() => {
          Taro.reLaunch({
            url:
              "/views/productAllot/finish/index?type=enter&data=" +
              JSON.stringify(res),
          });
        }, 1000);
      }).catch((err) => {
        this.Tooltip = err.data.message
        this.$refs.notification.show();
      })
    },

    /**
     *  商品退货出库 - 提交
     */
    async sendSalesReturn(fn) {
      await this[fn]().then((res) => {
        wx.showToast({
          icon: "none",
          title: "退货成功",
        });
        res.type = "out";
        setTimeout(() => {
          Taro.reLaunch({
            url: `/views/sales-return/finish/index?id=${Array.isArray(res) ? '' : res.id }`,
          });
        }, 1000);
      }).catch((err) => {
        this.Tooltip = err.data.message
        this.$refs.notification.show();
      })
    },

    /**
     * 源单退货 提交
     * @returns {Promise<any>}
     */
    async salesReturnByOrder() {
      const orderInfo = this.sendDeliveryShippingListParams() || {}

      let historyScanData = (this.historyScanData || []).map((item) => {
        // 商品退货出库批次号 batchNumber
        item.batchNumber = item.productBatch
        return item
      })
      return request.post(
        "/crm-octm/v1/octm/product/return/create",
        {
          ...this.$store.state.app.location,
          ...orderInfo,
          relateCode: orderInfo.orderCode,
          sourceType: this.sourceType,
          detailList: historyScanData,
          lastDealerCode: this.customerCode,
          lastDealerName: this.customerName
        }
      )
    },

    /**
     * 无源单退货 - 提交
     */
    returnWithoutUsingTheOrder() {
      let {productType} = this.entryPage.data;
      let historyScanData = (this.historyScanData || []).map((item) => {
        // 商品退货出库批次号 batchNumber
        item.batchNumber = item.productBatch
        return item
      })
      return request.post(
        "/crm-octm/v1/octm/product/nonSourceReturn/create",
        {
          ...this.$store.state.app.location,
          sourceType: this.sourceType,
          detailList: historyScanData,
          returnType: productType,
          lastDealerCode: this.customerCode,
          lastDealerName: this.customerName
        }
      )
    },

    /**
     *  创建退货单 - 订单相关参数 + 发货单相关参数
     */
    sendDeliveryShippingListParams() {
      console.log(this.shippingList, "sendDeliveryShippingListParams");
      let orderParams = {
        shopkeeperName: "", // 店主联系人
        shopkeeperPhone: "", // 店主电话
        terminalType: "", // 终端类型
        orgCode: "", // 门店的组织编码
        orgName: "", // 门店的组织名称
        positionCode: "", // 下单人职位编码
        positionName: "", // 下单人职位名称
        userCode: "", // 订单业务员编码
        fullName: "", // 订单业务员名称
        orderCreateCode: "", // 下单人编码
        orderCreateName: "", // 下单人名称
        frontId: this.frontId,
      }
      if (this.shippingList) {
        let {
          deliveryCode,
          orderCode,
          salesOrganizationCode,
          salesOrganizationName,
          salesDepartmentCode,
          salesDepartmentName,
          salespersonCode,
          salespersonName,
          deliveryPartyCode,
          deliveryPartyName,
          payerCode,
          payerName,
          invoicePartyCode,
          invoicePartyName
        } = this.shippingList

        let shippingListParams = {
          sourceDeliveryCode: deliveryCode, // 源单(发货单)
          sourceOrderCode: orderCode, // 源单(订单)
          salesOrganizationCode, // oa回传销售组织编码
          salesOrganizationName, // oa回传销售组织名称
          salesDepartmentCode, // oa回传销售部门编码
          salesDepartmentName, // oa回传销售部门名称
          salespersonCode, // oa回传专管业务员编码
          salespersonName, // oa回传专管业务员名称
          deliveryPartyCode, // oa回传送达方
          deliveryPartyName, // oa回传送达方名称
          payerCode, // oa回传付款方编码
          payerName, // oa回传付款方名称
          invoicePartyCode, // oa回传发票方编码
          invoicePartyName, // oa回传发票方名称
        }
        return {
          ...orderParams,
          ...shippingListParams
        }
      } else {
        return {
          ...orderParams
        }
      }

    },

    /**
     * 商品销售 - 提交
     */
    async sendScanCodeDeliveryStorage(l) {
      const {orderInfo, terminal} = this.entryPage.data;
      await request.post(
        "/crm-octm/v1/scanner/scanCodeRecord/creatBatch",
        {
          ...this.$store.state.app.location,
          enterType: "2", // 1手动输入 2扫码输入
          participatorName: terminal.terminalName,
          participatorCode: terminal.terminalCode,
          participatorType: "terminal",
          sourceType: "c",
          relateType: 0, // 0不关联单据 1新建单据 2关联sfa单据
          scanAction: "terminal_outbound",
          barcodes: this.historyScanData.map((i) => i.barcode),
          barcodeDtos: this.historyScanData.map((i) => i.barcodeDtos),
          dealAmount: this.dealMoney,
          memberPhone: this.memberPhone,
          memberName: this.memberName,
          frontId: this.frontId,
        }
      ).then((res) => {
        wx.showToast({
          icon: "none",
          title: "出库成功",
        });
        wx.setStorageSync("scanCodeInfo", res);
        setTimeout(() => {
          wx.reLaunch({
            url: "/views/scan-code-outbound-store/finish/index",
          });
        }, 1000);
      }).catch((err) => {
        this.Tooltip = err && err.data.message
        this.$refs.notification.show();
      })
    },

    /**
     * 积分订单 - 核销出库
     * @returns {Promise<void>}
     */
    async sendWittOffData() {
      const {writeOffCode, terminal} = this.entryPage.data;
      const params = {
        ...this.$store.state.app.location,
        enterType: "2", // 1手动输入 2扫码输入
        participatorName: terminal.terminalName,
        participatorCode: terminal.terminalCode,
        participatorType: "terminal",
        sourceType: "c",
        relateType: 0, // 0不关联单据 1新建单据 2关联sfa单据
        scanAction: "terminal_outbound",
        barcodes: this.historyScanData.map((i) => i.barcode),
        barcodeDtos: this.historyScanData.map((i) => i.barcodeDtos),
        dealAmount: this.dealMoney,
        code: this.verificationinput,
        memberPhone: this.memberPhone,
        memberName: this.memberName,

        storeCode: terminal.terminalCode,
        storeName: terminal.terminalName,
        writeOffCode: writeOffCode,
        orderWriteOffFlag: "Y",
      }
      await request.post("/crm-octm/v1/scanner/scanCodeRecord/terminalCreatBatch", params)
    },

    /**
     * 商品入库 - 提交
     */
    async sendScanCodeWarehousing() {
      let terminalVoItem = Taro.getStorageSync("terminalVoItem");
      let {orderInfo} = this.entryPage.data;
      if (this.shippingList) orderInfo = this.shippingList; // 向寿仙谷要货 需要选供应商
      const params = {
        ...this.$store.state.app.location,
        enterType: "2", // 1手动输入 2扫码输入
        relateType: 2, // 0不关联单据 1新建单据 2关联sfa单据 9卖品要货(向寿仙谷) 8赠品要货(寿仙谷)
        relateCode: orderInfo.orderCode,
        participatorName: terminalVoItem.terminalName,
        participatorCode: terminalVoItem.terminalCode,
        participatorType: "terminal",
        sourceType: "c", // c 经销商 terminal终端
        scanAction: "terminal_in_store",
        sourceCode: orderInfo.dealerCode,
        sourceName: orderInfo.dealerName,
        // productBatch:this.historyScanData.productBatch,
        barcodeDtos: this.historyScanData.map((i) => i.barcodeDtos),
        orgCode: orderInfo.orgCode,
        orgName: orderInfo.orgName,
        barcodes: this.historyScanData.map((i) => i.barcode),
        frontId: this.frontId,
        deliveryCode: "",
      }

      if (orderInfo.orderSourceType === 'factory') { // 向寿仙谷要货(卖品、赠品)
        params.relateType = orderInfo.orderType === 'standard' ? 9 : 8
      }

      if (orderInfo.orderSourceType === 'dealer') { // 向经销商要货
        params.relateType = 0;
      }
      console.log(this.historyScanData, "historyScanData");
      const isMatchData = this.historyScanData.find(i => !i.isMatch)

      if (isMatchData) {
        params.deliveryCode = isMatchData.sourceCode;
      }


      if (this.shippingList) { // 向寿仙谷要货取发货单列表 传递过来的编码
        params.deliveryCode = this.shippingList.deliveryCode
      }

      await request.post("/crm-octm/v1/scanner/scanCodeRecord/creatBatch", params).then((res) => {
        wx.showToast({
          icon: "none",
          title: "入库成功",
        });
        wx.setStorageSync("scanCodeInfo", res);
        setTimeout(() => {
          wx.reLaunch({
            url: "/views/scan-code-warehousing/finish/index?orderInfo=" + JSON.stringify(orderInfo),
          });
        }, 1000);
      }).catch((err) => {
        this.Tooltip = err.data.message
        this.$refs.notification.show();
      })
    },

    /**
     * 暂存盘点
     */
    async sendStockTaking(stockTakingType) {
      const {data} = this.entryPage;
      const params = {
        ...this.$store.state.app.location,
        sourceType: this.sourceType || '',
        detailList: this.historyScanData,
        inventoryType: stockTakingType || '',
        ...data
      }
      const res = await request.post("/crm-octm/v1/inventoryCheck/inventoryCheck/tempSave", params)
      Taro.reLaunch({
        url: `/cps/stock-taking/product-stock-taking-list/index?id=${res.id}&inventoryCode=${res.inventoryCode}&inventoryType=${res.inventoryType}`,
      })
    },
  },
};
</script>

<style scoped></style>
