<script>
import GiftScan from "../../components/gift-input"
import request from "@/utils/request";
import Taro from "@tarojs/taro";
import {isEmpty} from "@/utils/common";
import { getUploadBaseUrl, getImageBaseUrl } from "../../../../../util/config"
import { appChooseImage, appUploadFile } from "@/utils/app-native";

import "./index.scss"
export default {
  name: "GiftScan",
  mixins: [GiftScan],
  data() {
    return {
      memberNameDevelop: "",
      disabled: false,//是否可输入-会员名称
      isitAmember: 0,// 0. 不显示 1. 新会员 2. 老会员
      verificationinput: "", // 验证码
      isButtonDisabled: false, // 验证码按钮
      isCountingDown: false,
      countdown: 60,//倒计时
      file: {
        fileUrl: "",
      },
    }
  },
  methods: {


    /**
     * 提交出库参数
     * @param data
     * @returns {{enterType: string, participatorName, participatorCode, participatorType: string, sourceType: string, relateType: number, scanAction: string, barcodes: *, barcodeDtos: *, dealAmount: string, code: string, memberPhone: string, memberName: string}}
     */
    deliveryStorageParams(data) {
      const {terminal} = this.entryPage.data;
      return {
        ...this.$store.state.app.location,
        enterType: "2", // 1手动输入 2扫码输入
        participatorName: terminal.terminalName,
        participatorCode: terminal.terminalCode,
        participatorType: "terminal",
        sourceType: "c",
        relateType: 0, // 0不关联单据 1新建单据 2关联sfa单据
        scanAction: "terminal_outbound",
        barcodes: data.map((i) => i.barcode),
        barcodeDtos: data.map((i) => i.barcodeDtos),
        dealAmount: this.dealMoney,
        code: this.verificationinput,
        memberPhone: this.memberPhone,
        memberName: this.memberName,
        frontId: this.frontId,
        ...this.file,
      }
    },

    scanCodeOutbound() {
      const a = this.dealMoney;
      const b = this.memberPhone;
      const c = this.verificationinput;
      const d = this.memberName;
      let errMsg = ""

      const reg = /^(([1-9][0-9]*)|(([0]\.\d{1,2}|[1-9][0-9]*\.\d{1,2})))$/;
      const regPhone = /^1[23456789]\d{9}$/;
      if (!b) {
        errMsg = "请输入手机号"
      } else if (b && !regPhone.test(b)) {
        errMsg = "请输入正确的手机号"
      } else if (!d) {
        errMsg = "会员名称不能为空"
      }  else if ( isEmpty(c)) {
        errMsg = "验证码不能为空"

      }

      if(errMsg) {
        Taro.showToast({
          title: errMsg,
          icon: "none",
          duration: 3000,
        });
      }

      return !errMsg
    },

    /**
     * 获取批次号类型数据字典
     */
    getProductPatch(terminalCode,productCode) {
      const { orderInfo, terminal } = this.entryPage.data;

      request
        .get("/crm-octm/v1/retailReturn/findDetail", {
          batchNo: orderInfo.batchNo,
          productCode,
        })
        .then((res) => {
          res.forEach(item => {
            item.discountRatio = Number((item.actualPrice / item.retailPrice).toFixed(2)) * 100
            item.batchNo = item.productBatch
          })
          this.batchnumberList = res
        });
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
            if (this.entryPage.type === "scanGiftInput") {
              this.modalVisible = true;
            }

            if (this.entryPage.type === "salesReturn") {
             await this.sendScanCodeReturnProduct();
            }

          }
        },
      });
    },

    /**
     * 扫码退货 - 提交
     */
    async sendScanCodeReturnProduct(l) {
      console.log(this.entryPage.data);
      const { orderInfo, terminal } = this.entryPage.data;
      let dataVlaue = [...this.historyScanData]
      let code = {
        ...this.$store.state.app.location,
        detailList: dataVlaue,
        relateCode: orderInfo.batchNo,
        terminalName: terminal.terminalName,
        terminalCode: terminal.terminalCode,
      }
      const res = await request.post(
        "/crm-octm/v1/retailReturn/create",code);
      wx.showToast({
        icon: "none",
        title: "退货成功",
      });
      wx.setStorageSync("scanCodeInfo", res);
      setTimeout(() => {
        Taro.reLaunch({
          url:'../list/index',
        });
      }, 1000);
    },

    /**
     * 赠品出库
     * @returns {Promise<void>}
     */
    async sendScanCodeDeliveryStorage() {

      if(!this.scanCodeOutbound()) return;

      this.modalVisible = false;
      Taro.showLoading({title: "提交中..."});
      let historyScanData = this.historyScanData.map((item) => {
        return {
          barcodeDtos: item.barcodeDtos,
          barcode: item.barcode,
        }
      })

      let parameter = this.deliveryStorageParams(historyScanData)
      const res = await request.post(
        "/crm-octm/v1/allGiftDelivery/allGiftCreate", parameter);
      wx.showToast({
        icon: "none",
        title: "出库成功",
      });
      wx.setStorageSync("scanCodeInfo", res);
      setTimeout(() => {
        Taro.redirectTo({
          url: '../delivery-successful/index'
        });
      }, 1000);
    },

    // 手机号查询会员
    async PhoneMembers() {
      if (!this.validatePhone()) {
        // this.$message.error('请输入正确的手机号');
        Taro.showToast({
          title: "请输入正确的手机号",
          icon: "none",
        });
        return;
      }
      try {
        const response = await request.get(`/crm-octm/v1/mallMember/findDetailByPhone?phone=${this.memberPhone}`);
        if (response) {
          this.memberName = response.memberName
          this.disabled = true
          this.isitAmember = 1

          // 显示会员输入框
          this.memberNameDevelop = true
          // this.giftFlag = false
        } else {
          this.disabled = false
          this.isitAmember = 2
          // 显示会员输入框
          this.memberNameDevelop = true

          Taro.showToast({
            title: "暂未查询到会员信息，请进行会员新增",
            icon: "none",
            duration: 3000,
          });
        }

      } catch (err) {
        console.log(err);
      }

    },

    // 手机号格式校验方法
    validatePhone() {
      return /^1[3-9]\d{9}$/.test(this.memberPhone);
    },

    // 手机号验证
    async getVerificationCode() {
      if (!this.validatePhone()) {
        // this.$message.error('请输入正确的手机号');
        Taro.showToast({
          title: "请输入正确的手机号",
          icon: "none",
        });
        return;
      }
      this.isButtonDisabled = true;
      this.isCountingDown = true;
      try {
        await request.post(`/crm-octm/v1/mallMember/sendSmsCode?phone=${this.memberPhone}`);
        Taro.showToast({
          title: "验证码已发送，请查收",
          icon: "none",
        });

      } catch (error) {
        Taro.showToast({
          title: "获取验证码失败，请稍后重试",
          icon: "none",
        });
      } finally {
        // 启动倒计时
        this.startCountdown();
      }
    },

    startCountdown() {
      let timer = setInterval(() => {
        this.countdown--;
        if (this.countdown < 0) {
          clearInterval(timer);
          this.isCountingDown = false;
          this.countdown = 60;
          this.isButtonDisabled = false;
        }
      }, 1000);
    },

    /**
     * 选择文件
     */
    async chooseFileAndUpload() {
      try {
        const res: any = await appChooseImage({
          count: 1,
        });
        console.log(res);
        // 选择文件成功，返回选定的文件路径列表
        if (res.tempFilePaths && res.tempFilePaths.length > 0) {
          const filePath = res.tempFilePaths[0];
          // 开始上传文件
          this.uploadFile(filePath);
        }
      } catch (error) {
        console.error('选择图片失败:', error);
      }
    },

    /**
     * 上传文件
     * @param filePath
     */
    async uploadFile(filePath) {
      try {
        // 使用兼容层上传文件
        const res: any = await appUploadFile({
          url: getUploadBaseUrl(),
          filePath: filePath,
          name: 'file',
          header: {
            loginUserToken: Taro.getStorageSync('userJwt'),
            jwt: Taro.getStorageSync('userJwt'),
          },
        });
        
        if(res.statusCode === 200) {
          const files = JSON.parse(res.data).data;
          const file = files[0];
          this.file.fileUrl = getImageBaseUrl() + file.id + '.id'
          this.file.fileId = file.id
          console.log(this.file);
        }
      } catch (error) {
        // 上传文件失败
        console.error('上传文件失败:', error);
      }
    },

    openImageModal() {
      wx.showActionSheet({
        itemList: ['编辑', '删除'],
        success: (res) => {
          if(res.tapIndex === 0) {
            this.chooseFileAndUpload();
          }
          if(res.tapIndex === 1) {
           this.file.fileUrl = ""
           this.file.fileId =  ""
          }
          console.log('点击选项索引：', res.tapIndex);
        },
        fail(res) {
          console.log('失败原因：', res.errMsg);
        }
      });
    }
  }
}
</script>

<template>
  <bm-layout
    :title="entryPage.title"
    :header="true"
  >
    <div class="scan-code-page">
      <view class="custom-scan-content">
        <view class="camera-box">
          <camera
            mode="scanCode"
            flash="auto"
            frame-size="large"
            class="scan-view"
            @scanCode="scanCode"
          >
            <view class="scan-wrap">
              <view class="scan-line" />
            </view>
          </camera>
        </view>
        <div class="scan-code-bottom">
          <view
            class="camera-box_button"
            @click="selectPicture"
          >
            从相册选择
          </view>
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
                <img
                  :src="baseImageUrl + item.productPicture + '.id'"
                  alt=""
                >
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
                  <div
                    class="row_info_quantity"
                    @click="rowInfoQuantity(listData[key], index, listData[key].productBatch, true)"
                  >
                    <span>扫码数量 x</span><span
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
                <div class="price-text">
                  <span>批次号：</span>
                  <!-- @click="rowInfoQuantity(listData[key], index, listData[key].productBatch)" -->
                  <input
                    class="at-input-text"
                    :disabled="true"
                    :value="listData[key].productBatch || ''"
                    placeholder="请输入批次号"
                  >
                </div>
                <div class="price-text">
                  <span>库存数量：</span>{{ item.currentNumber }}
                </div>
              </div>
              <div class="list-row body">
                <div>码信息</div>
                <div>
                  <p
                    v-for="i in listData[key].code"
                    :key="i.barcode"
                    class="value"
                  >
                    <span>{{ i.barcode }}</span>
                    <span
                      class="icon iconfont bm-a-shanchu1x"
                      @click="deleteCode(i.barcode, item.productCode, listData[key].productBatch)"
                    />
                  </p>
                </div>
              </div>
            </view>
          </view>
        </scroll-view>
      </view>
      <view class="list-bottom-button">
        <button @tap="beforeSubmit">
          赠品录入完成
        </button>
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
            v-model="productCode"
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
    <div
      v-if="productQuantity"
      class="custom-modal"
    >
      <div class="custom-modal-body">
        <div class="body-information">
          <div class="customname">
            <div class="custom-modal-body_title">
              批次号:
            </div>
            <picker
              class="pickerType"
              mode="selector"
              name="country"
              :disabled="quantityDisabled"
              :value="batchNumberIndex"
              :range="batchnumberList"
              range-key="batchNo"
              placeholder="请选择"
              @change="projectChange($event)"
            >
              <div class="picker">
                {{ batchnumberList[batchNumberIndex] ? batchnumberList[batchNumberIndex].batchNo : "请选择操作单据类型" }}
              </div>
            </picker>
          </div>
          <div class="customname">
            <div class="custom-modal-body_title">
              库存数量:
            </div>
            <input
              v-model="currentNumber"
              type="text"
              placeholder="请输入库存数量"
              :disabled="true"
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
              :disabled="false"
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
            @click="barCodeQuantity({quantity, batchNo, currentNumber})"
          >
            确认
          </div>
        </div>
      </div>
    </div>
    <div
      v-if="modalVisible"
      class="custom-modal"
    >
      <div class="custom-modal-body">
        <div
          v-if="memberNameDevelop"
          class="cus-row"
        >
          <div class="label">
            会员姓名
          </div>
          <div class="val">
            <at-input
              :value="memberName"
              :disabled="disabled"
              :on-change="(v) => handleInput('memberName', v)"
            />
          </div>
        </div>
        <div class="cus-row verification">
          <div class="label">
            会员手机号
          </div>
          <div class="verificationCode">
            <div class="val verificationinput">
              <at-input
                :value="memberPhone"
                :on-change="(v) => handleInput('memberPhone', v)"
              />
            </div>
            <div
              class="verificationbutton"
              @click="PhoneMembers"
            >
              查询会员
            </div>
          </div>
          <div v-if="isitAmember !== 0">
            <text
              v-if="isitAmember === 1"
              class="member"
            >
              已有会员
            </text>
            <text
              v-if="isitAmember === 2"
              class="nonMember"
            >
              新增会员
            </text>
          </div>
        </div>
        <div class="cus-row verification">
          <div class="label">
            验证码
          </div>
          <div class="verificationCode">
            <div class="val verificationinput">
              <at-input
                :value="verificationinput"
                :on-change="(v) => handleInput('verificationinput', v)"
              />
            </div>
            <button
              class="verificationbutton"
              :disabled="isButtonDisabled"
              @click="getVerificationCode"
            >
              {{
                isCountingDown ? `${countdown}秒后重试` : '获取验证码'
              }}
            </button>
          </div>
        </div>
        <div class="cus-row verification">
          <div class="label">
            附件
          </div>
          <div
            class="verificationCode"
            @click="chooseFileAndUpload"
          >
            <img
              v-if="!file.fileUrl"
              src="../../../assets/images/upload-img@1x.png"
              alt="附件"
            >
            <img
              @click.stop="openImageModal"
              :src="file.fileUrl"
              alt="附件"
            >
          </div>
        </div>
        <div class="button-box">
          <div
            class="button-sxg default"
            @click="modalVisible = false"
          >
            取消
          </div>
          <div
            class="button-sxg default"
            @click="sendScanCodeDeliveryStorage"
          >
            确认
          </div>
        </div>
      </div>
    </div>
  </bm-layout>
</template>

<style scoped>

</style>
