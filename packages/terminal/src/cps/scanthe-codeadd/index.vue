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
            <view class="scan-wrap" v-show="showCamera">
              <view class="scan-line"></view>
            </view>
          </camera>
        </view>
        <div class="scan-code-bottom" @click="modalShow = true">
          <span>手动输入</span>
        </div>
      </view>

      <view class="list-box">
        <scroll-view
          scroll-y
          scroll-with-animation
          :lower-threshold="50"
          :style="`height: calc(100vh - 688rpx)`"
          class="scroll"
        >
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

                <div class="row_info_quantity" @click="rowInfoQuantity(listData[key],true)">
                  <div>
                    <span>扫码数量 x</span>
                    <span class="value" style="color: #860000; font-weight: 600">
                    {{ listData[key].quantity || 0 }}
                  </span>
                  </div>
                  <img v-if="item.isMatch" src="../../assets/images/edit.png" style="width: 28rpx; height: 28rpx;" alt="编辑图标"/>
                </div>
              </div>
            </div>
            <div class="list-row body price">
              <div class="price-text"><span>批次号：</span>
                <!-- <input  class="at-input-text"
                :disabled= !item.isMatch
                :value="item.batchNo || ''"
                @input="(event) => batchNumberInput({ index, event, key })"
                placeholder="请输入批次号"/> -->
                  <span class="value" style="color: #860000; font-weight: 600">
                    {{ listData[key].batchNo || 0 }}
                  </span>
              </div>
            </div>
            <div class="list-row body">
              <div>码信息</div>
              <div>
                <p class="value" v-for="(i, index) in listData[key].code" :key="index">
                  <span>{{ i.barcode }}</span>
                  <span
                    @click="deleteCode(i.barcode, key)"
                    class="icon iconfont bm-a-shanchu1x"
                  ></span>
                </p>
              </div>
            </div>
          </view>
        </scroll-view>
        <view class="list-bottom-button">
          <button @tap="beforeSubmit">确认{{ entryPage.title }}</button>
        </view>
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
          <div class="customname" v-if="adjustmentCode == 'BROKEN'">
            <div class="custom-modal-body_title">批次号:</div>
            <picker class="pickerType" mode="selector"  name="country" :disabled= "quantityDisabled"  @change="projectChange($event)" :range="batchnumberList"  placeholder="请选择">
              <div class="picker">
                {{ batchnumberList[batchNumberIndex] ? batchnumberList[batchNumberIndex] : "请选择操作单据类型"}}
              </div>
            </picker>
          </div>
          <div class="customname" v-else>
            <div class="custom-modal-body_title">批次号:</div>
            <input
                type="text"
                v-model="batchNo"
                @input="batchNumberInput"
                placeholder="请输入批次号"
            />
          </div>
          <div class="customname">
            <div class="custom-modal-body_title">产品数量:</div>
            <input
                type="text"
                v-model="quantity"
                @input="inputNumber"
                placeholder="请输入产品数量"
            />
          </div>
        </div>
        <div class="button-box">
          <div class="button-sxg default" @click="productQuantity = false">
            取消
          </div>
          <div
            class="button-sxg default"
            @click="barCodeQuantity(quantity, batchNo)">
            确认
          </div>
        </div>
      </div>
    </div>
  </bm-layout>
</template>

<script>
import Taro from "@tarojs/taro";

import request from "../../utils/request";
import "./index.scss";
import {getImageBaseUrl, getScanLocation, inputNumberValidation, isEmpty} from "@/utils/common";
import { log } from 'console';

const innerAudioContext = wx.createInnerAudioContext({
  useWebAudioImplement: true, // 默认关闭。对于短音频、播放频繁的音频建议开启此选项
}); // 提示音
innerAudioContext.src = require("./assets/playableDemo/preview.mp3");

export default {
  name: "index",
  data() {
    return {
      isTf: false, // 是否可以扫码
      productCode: "", // 产品串码
      scanCodeEncoding: "",
      quantity: 1, // 条形码 产品数量
      productQuantity: false, // 产品数量弹窗
      modalShow: false, // 打开输入弹窗
      baseImageUrl: getImageBaseUrl(),
      historyScanData: [], // 扫码数据集合
      listData: {}, // 列表渲染数据(通过historyScanData解析的数据 1箱 2中盒码 3小盒码 4袋码 { '酒A': {code1: [], code2: [], code3: [], code4 } } )
      entryPage: {
        title: "添加商品",
        promptMessage: "确认添加?",
        type: "scantheCodeadd",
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
          title: "扫码添加",
          promptMessage: "确认添加?",
          type: "scantheCodeadd",
          data: {
            terminal: {}, // 终端
          },
        },
      ],
      modalVisible: false, // 提交弹窗
      dealMoney: "", // 金额
      memberPhone: "", // 会员手机号
      memberName: "", // 会员名称
      showCamera: false, // 默认不展示扫码组件
      batchNo:'',// 批次号
      prdoduct:{},
      batchnumberList:[],// 批次号
      adjustmentCode:'',// 库存调整类型
      batchNumberIndex:0,
      quantityDisabled:false,//修改数量禁用批次号
    };
  },
  created() {
  },
  onLoad(options) {
    this.entryPage = this.entryMatching.find((i) => i.type === options.type);
    // 库存调整类型
    this.adjustmentCode = options ? options.adjustmentCode : "";
    const ter = Taro.getStorageSync("terminalVoItem"); // 当前登录的终端
    this.entryPage.data = ter || {};
    console.log("entryPage", this.entryPage);
  },


  async onShow() {
    await getScanLocation();
    this.historyScanData = []
     this.listData = {}

    const page = Taro.getCurrentPages()[Taro.getCurrentPages().length - 2]
    // 商品销售-赠品
    if (page && page.route === 'cps/inventory-adjustment/index') { //  请货
      const eventChannel = Taro.getCurrentPages()[Taro.getCurrentPages().length - 1].getOpenerEventChannel()
      await new Promise(resolve => {  // 通过 async/await + promise 确保在查询前数据赋值成功
        eventChannel.on("selectedProduct", (data) => {
          // 赠品回显数据
          this.historyScanData = data
          this.buildRenderDataSet(this.historyScanData)
          resolve()
        })
      })
    }

    // this.scanCode({ detail: { result: "2001" } });
  },
  mounted() {
    setTimeout(() => {
      this.showCamera = true
    }, 1000)
  },
  methods: {

    /**
     * 输入数量
     * @param e
     */
    inputNumber(e) {
      this.quantity = inputNumberValidation(e.detail.value);
    },

    // 批次号
    batchNumberInput (e) {
      this.batchNo = e.detail.value
      this.prdoduct.batchNo = e.detail.value

    },

    // 选批次号
    projectChange (e){
      this.batchNumberIndex= e.detail.value
      this.batchNo = this.batchnumberList[e.detail.value];
      this.prdoduct.batchNo = this.batchnumberList[e.detail.value];
    },

    /**
     * 查询批次号
     */
    getLeaveList(terminalCode,code) {
      request
        .get("/crm-octm/v1/scanner/productStock/findBatchList", {
          terminalCode,
          productCode: code.productCode,
          pageSize: 20,
        })
        .then((res) => {
          this.batchnumberList = res
          this.filterBatchNumber(code)
        });
    },

    // 过滤批次号
    filterBatchNumber (code){
      let data = []
      let  recombinationList = [...this.historyScanData].filter(item => item.productCode + item.batchNo !==  code.productCode + code.batchNo)
      data = recombinationList.map(item => item.batchNo);
      const arrvalue = this.batchnumberList.filter(item => !data.includes(item))
      this.batchnumberList =arrvalue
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
      const code = result.indexOf("HTTP") !== -1 ? this.analysisCode(result) : result
      this.beforeGetInfo(code, "1");
    },

    /**
     * 删除码
     * @param barcode
     * @param name
     */
    deleteCode(barcode, name) {
      Taro.showModal({
        title: "提示",
        confirmText: "确认",
        content: "删除码" + barcode + "?",
        cancelText: "取消",
        success: () => {
          this.historyScanData = this.historyScanData.filter(
            (i) => i.barcode !== barcode
          );
          this.listData[name].code = this.listData[name].code.filter(
            (i) => i.barcode !== barcode
          );
          if (this.listData[name].code.length === 0) {
            this.$delete(this.listData, name);
          }
        },
      });
    },

    /**
     * 获取信息前 - 扫码
     */
    barCodeQuantity(quantity,batchNo) {
      const prdoduct = this.prdoduct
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
          title: "请选输入批次号",
          icon: "none",
          duration: 2000,
        })
        return
      }
      this.$nextTick(() => {
        this.productQuantity = false;
      })
      let quantityCode = inputNumberValidation(quantity) || 1;
      const KEY1 = prdoduct.productCode + prdoduct.batchNo
      if (this.listData[KEY1]) {
              this.historyScanData.forEach((i) => {
              const KEY = i.productCode + i.batchNo
                if(KEY == KEY1) {
                    i.quantity = this.listData[KEY].quantity + parseInt(quantityCode)
                }
              })

      }else{
        prdoduct.quantity = parseInt(quantityCode)
        this.historyScanData.unshift(prdoduct);
      }
      this.buildRenderDataSet(this.historyScanData)
    },

    /**
     * 修改扫码数量
     */
    rowInfoQuantity(code,quantityDisabled) {
      const { terminalCode } = this.entryPage.data;
      if (code.isMatch) {
        this.quantity = code.quantity
        this.batchNo = code.batchNo || ""
        this.scanCodeEncoding = code.barcode
        this.productQuantity = true
        this.quantityDisabled = quantityDisabled
        this.getLeaveList(terminalCode,code)
      }
    },

    /**
     * 获取信息前 - 扫码
     */
    beforeGetInfo(code) {
      const historyScanData = this.historyScanData;
      this.scanCodeEncoding = code
      this.quantityDisabled= false;//修改数量禁用批次号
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

      if (pageType === "scantheCodeadd") {
        // 扫码添加
        this.getScanCodeWarehousing(code);
      }
    },


    /**
     * 扫码添加 - 通过code获取二维码信息
     * @param {*} code
     */
    async getScanCodeWarehousing(code) {
      console.log("添加");
      const { terminalCode } = this.entryPage.data;

      Taro.showLoading({title: "加载中..."});
      try {
        const res = await request.get(
          "/crm-octm/v1/barcode/sourceInfoVo/findByBarCode",
          {
            barCode: code,
          }
        );
        res.quantity = res.quantity || 1
        this.productCode = res.productCode || ''; // 产品编码

        if (res.isMatch) {
          this.productQuantity = true
          this.batchNo = ''
          this.prdoduct = res
          this.getLeaveList(terminalCode,res)
        }else{
          res.batchNo = res.productBatch
          this.historyScanData.unshift(res);
          this.buildRenderDataSet(this.historyScanData);
        }
        Taro.hideLoading()
      } catch (error) {
        setTimeout(() => {
          Taro.hideLoading()
        }, 2000)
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
     * 构建渲染数据结构
     *  @param data
     */
    buildRenderDataSet(data) {
      const listData = {};

      data.forEach((i) => {
        if (!listData[i.productCode + i.batchNo]) {
          listData[i.productCode + i.batchNo] = {
            ...i,
            code: [],
          };
        }

        listData[i.productCode + i.batchNo].code.push(i)
        let codes = listData[i.productCode + i.batchNo].code

        const codesObj = {}
        const ARR = []
        codes.map(item => {
          if(!codesObj[item.barcode]) {
            codesObj[item.barcode] = true
            ARR.push(item)
          }
        })
        listData[i.productCode + i.batchNo].code = ARR

        if (listData[i.productCode + i.batchNo].isMatch) { // 69 码
          this.beforeRenderCode69(listData, i.productCode + i.batchNo)
        } else {
          let code = listData[i.productCode + i.batchNo].code.length
          const productData = listData[i.productCode + i.batchNo]
          listData[i.productCode + i.batchNo] = this.setProductCodeOfQuantity(productData,code)
          this.historyQuantity(productData.barcode, code, listData[i.productCode + i.batchNo].batchNo)
        }
        this.listData = listData;
      });
      console.log(this.historyScanData, 'historyScanData');
      console.log(this.listData, 'listData');
    },

    /**
     * 设置默认数量
     * barcode 码
     * productCodeOfQuantity 扫码数量
     */
    historyQuantity(barcode, code, batchNo) {
      this.historyScanData = this.historyScanData.map((item) => {
        if (item.barcode === barcode) {
          item.barcodeDtos = {
            barcode,
            quantity: 1,
            batchNo
          }
          item.quantity =  1
        }
        return item
      })
    },

    /**
     * 商品码数量
     * @param data 渲染商品数据
     * @param code 扫码数量
     */
    setProductCodeOfQuantity(data, code) {
      data.barcodeDtos = {
        barcode: data.barcode,
        quantity: 1
      }
      data.quantity = code
      return data
    },

    /**
     * 69码渲染前
     */
    beforeRenderCode69(listData, code) {
      const scanCodeEncoding = this.scanCodeEncoding
      if (listData[code].barcode + listData.batchNo === scanCodeEncoding + listData.batchNo) {
        this.productQuantity = true
        this.quantity = 1
      }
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

            if (this.entryPage.type === "scantheCodeadd") {
              await this.sendScanCodeWarehousing(); // 扫码添加
            }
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
     * 扫码添加 - 提交
     */
    async sendScanCodeWarehousing(l) {
      console.log(this.historyScanData,'555555555');

      const code = {
        selectedProduct: this.historyScanData || []
      }

      Taro.setStorageSync('selectedProduct',code);
      Taro.navigateBack({
        delta: 1,
      })
    },
  },
};
</script>

<style scoped></style>
