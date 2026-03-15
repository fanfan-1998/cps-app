<script>
import request from '@/utils/request'
import Taro from "@tarojs/taro"
import {getImageBaseUrl} from "@/utils/common";
import "./index.scss"

export default {
  name: "PutsInStorageConfirm",
  data() {
    return {
      baseImageUrl: getImageBaseUrl(),
      formData: {
        inTerminalCode: "",
        inTerminalName: "",
        outTerminalCode: "",
        outTerminalName: "",
        allocationType: "",
        allocationTypeName: ""
      },
      allocationTypes: [
        {
          label: "赠品调拨",
          value: "1",
        }, {
          label: "卖品调拨",
          value: "2",
        }
      ],
      historyScanData: [], // 扫码数据
      productList: {}, // 商品渲染列表
      showButton: false,
    }
  },
  async onLoad(options) {
    await this.getDictList()
    console.log(options, 'options');
    const eventChannel = Taro.getCurrentPages()[Taro.getCurrentPages().length - 1].getOpenerEventChannel()
    if (options.operationType === "edit") {
      eventChannel.on("getDetailData", async (params) => {
        await this.getData(params.allocationCode)
        this.showButton = true
      })
    }
    if (options.operationType === "add") {
      eventChannel.on("getTerminalData", (params) => {
        const outTerminal = Taro.getStorageSync("terminalVoItem")
        this.formData.inTerminalCode = params.terminalCode
        this.formData.inTerminalName = params.terminalName
        this.formData.outTerminalName = outTerminal.terminalName
        this.formData.outTerminalCode = outTerminal.terminalCode
        console.log(this.formData, params);
        this.showButton = true
      })
    }

  },
  onShow: function () {
  },
  methods: {

    allocationChange(event) {
      const allocationType = this.allocationTypes[event.detail.value].value;
      if(allocationType !== this.formData.allocationType) {
        this.formData.allocationType = allocationType
        this.formData.allocationTypeName = this.allocationTypes[event.detail.value].label;
        this.historyScanData = []
        this.productList = {}
      }
    },

    /**
     * 去扫码
     * @param terminal
     */
    goScan(terminal) {
      const allocationType = this.formData.allocationType
      if (!allocationType) {
        Taro.showToast({
          icon: "none",
          title: "请选择调拨类型",
        })
        return;
      }
      Taro.navigateTo({
        url: "/views/scan-code/index?type=productAllotStockOut",
        success: (res) => {
          console.log(this.historyScanData, 'getDataAllot');
          res.eventChannel.emit("getDataAllot", {
            terminal: terminal,
            allocationType,
            historyScanData: this.historyScanData,
            listData: this.listData
          })
          res.eventChannel.on("getScanData", (params) => {
            this.productList = params.listData;
            this.historyScanData = params.historyScanData;
            console.log(this.productList, 'getScanData');
          })
        }
      })
    },

    /**
     * 获取详情
     * @param allocationCode
     * @returns {Promise<void>}
     */
    async getData(allocationCode) {
      Taro.showLoading({title: "加载中..."})
      const res = await request.get('/crm-octm/v1/octm/product/allocation/findByAllocationCode', {allocationCode})
      for (let i in res) {
        this.formData[i] = res[i]
      }
      this.formData.allocationTypeName = this.dictData['allocation_product_type'].find(item => item.dictCode === res.allocationType).dictValue
      this.historyScanData = res.detailList
      this.buildRenderDataSet(this.historyScanData)
      Taro.hideLoading()
    },

    async getDictList() {
      const str = 'dictTypeCodeList=allocation_product_type'
      this.dictData = await request.get(`/crm-mdm/v1/dictionary/dictdata/findByDictTypeCodeList?${str}`)
      console.log(this.dictData);
    },


    /**
     *  调拨出库 - 提交
     */
    async sendProductAllotStockOut() {
      const params = this.createSubmitParams()
      if (!this.verifyParams(params)) return;
      Taro.showLoading({title: "提交中..."})
      await request.post(
          "/crm-octm/v1/octm/product/allocation/createOut",
          params
      ).then((res) => {
        wx.showToast({
          icon: "none",
          title: "出库成功",
        });
        setTimeout(() => {
          Taro.navigateBack()
        }, 1000);
      }).catch((err) => {
        console.log(err)
        Taro.showToast({
          icon: "none",
          title: "出库失败",
        })
      }).finally(() => {
        setTimeout(() => {
          Taro.hideLoading();
        }, 1000);
      })
    },

    /**
     * 调拨出库 - 暂存
     * @returns {Promise<void>}
     */
    async sendProductAllotStockTS() {
      const params = this.createSubmitParams()
      if (!this.verifyParams(params)) return;
      Taro.showLoading({title: "提交中..."})
      await request.post(
          "/crm-octm/v1/octm/product/allocation/tempSaveCreateOut",
          params
      ).then((res) => {
        Taro.hideLoading();
        wx.showToast({
          icon: "none",
          title: "暂存成功",
        });
        setTimeout(() => {
          Taro.navigateBack()
        }, 1000)
      }).catch((err) => {
        this.Tooltip = err.data.message
        this.$refs.notification.show();
      })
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
      this.productList = listData;
    },

    /**
     * 删除数据
     * @param data
     * @param index
     */
    deleteData(data) {
      const key = data.productCode + data.productBatch;
      console.log(this.historyScanData, 'deleteData');
      this.historyScanData = this.historyScanData.filter(item => (item.productCode + item.productBatch) !== key)
      this.$delete(this.productList, key)
      console.log(this.historyScanData, 'deleteData');
    },

    /**
     * 提交校验
     * @param params
     */
    verifyParams(params) {
      let errorMsg;
      if (!params.allocationType) {
        errorMsg = "请选择调拨类型";
      }
      if (!params.detailList || !params.detailList.length) {
        errorMsg = "请先扫码";
      }

      if (errorMsg) {
        Taro.showToast({
          icon: "none",
          title: "请选择调拨类型",
        })
        return false;
      }
      return true
    },

    /**
     * 创建提交参数
     */
    createSubmitParams() {
      return {
        ...this.$store.state.app.location,
        ...this.formData,
        detailList: this.historyScanData,
        // dealerCode: data.dealerCode,
        // dealerName: data.dealerName,
      }
    },
  }
}
</script>

<template>
  <bm-layout
      title="创建调拨单"
      :header="true"
  >
    <div class="puts-in-storage-confirm">
      <div class="card">
        <p class="card-row">
          <span class="label">调出终端编码</span>
          <span>{{ formData.outTerminalCode }}</span>
        </p>
        <p class="card-row">
          <span class="label">调出终端名称</span>
          <span>{{ formData.outTerminalName }}</span>
        </p>
        <p class="card-row">
          <span class="label">调入终端编码</span>
          <span>{{ formData.inTerminalCode }}</span>
        </p>
        <p class="card-row">
          <span class="label">调入终端名称</span>
          <span>{{ formData.inTerminalName }}</span>
        </p>
        <div class="card-row">
          <span class="label">调拨类型</span>
          <picker
              class="at-input-picker input-box"
              mode="selector"
              name="value"
              :value="formData.allocationTypeName"
              range-key="label"
              :range="allocationTypes"
              placeholder="请选择"
              @change="allocationChange($event)"
          >
            <div class="picker-table">
              <div
                  class="picker"
                  :class="{'placeholder': !formData.allocationTypeName}"
              >
                {{ formData.allocationTypeName || "请选择调拨类型" }}
              </div>
              <img
                  src="../../../assets/images/箭头右@3x.png"
                  style="width: 20rpx; height: 32rpx;"
                  alt="编辑图标"
              >
            </div>
          </picker>
        </div>
      </div>

      <div class="product-content-title">
        <button
            class="button-sxg"
            @click="goScan(formData)"
        >
          扫码添加商品
        </button>
      </div>
      <div class="product-content card">
        <scroll-view
            style="height: 100%;"
            class="scroll"
            :scroll-y="true"
            scroll-with-animation
            :lower-threshold="50"
        >
          <div
              v-for="(i, k) in productList"
              :key="k"
              class="product-box"
          >
            <div class="product-info">
              <div class="product-info_box">
                <div class="info-box-top">
                  <span>{{ i.productName }}</span>
                  <span class="tab">{{ i.productCode }}</span>
                </div>
                <div class="info-box-center">
                  <img
                      :src="baseImageUrl + i.productPicture + '.id'"
                      alt=""
                  >
                  <div class="box-center_right">
                    <p><span class="label">零售价</span><span>{{ i.actualPrice || i.price }}</span></p>
                    <p><span class="label">扫码数量</span><span>{{ i.quantity }}</span></p>
                    <p><span class="label">规格</span><span>{{ i.productSpec }}</span></p>
                    <p><span class="label">批次号</span><span>{{ i.productBatch }}</span></p>
                  </div>
                </div>
                <div class="info-box-bottom">
                  <span class="label">码信息</span>
                  <div
                      v-for="code in i.code"
                      :key="code.barcode"
                  >
                    <p>{{ code.barcode }}</p>
                  </div>
                </div>
              </div>
            </div>
            <div
                class="delete"
                @click="deleteData(i)"
            >
              删除
            </div>
          </div>
        </scroll-view>
      </div>

      <div class="button-box" v-if="showButton">
        <div
            class="button-sxg"
            @click="sendProductAllotStockTS"
        >
          暂存
        </div>
        <div
            class="button-sxg"
            @click="sendProductAllotStockOut"
        >
          提交
        </div>
      </div>
    </div>
  </bm-layout>
</template>

<style scoped>

</style>
