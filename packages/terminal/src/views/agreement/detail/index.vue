<!--
 * @Author: 李洋
 * @Date: 2021-07-23 10:27:27
 * @LastEditors: Tang Hao
 * @LastEditTime: 2023-07-28 10:52:45
 * @Description: 协议详情
-->
<template>
  <bm-layout title="协议详情" :header="true">
    <div class="agreement-detail">
      <div class="rich-text">
        <rich-text :nodes="text" space="ensp" />
      </div>
      <div class="rich-btn">
<!--        <at-button-->
<!--          v-if="params.status === '0'"-->
<!--          type="secondary"-->
<!--          circle-->
<!--          :on-click="handleOnCancel"-->
<!--        >-->
<!--          取消签署-->
<!--        </at-button>-->
        <at-button
          v-if="params.status === '0'"
          type="primary"
          circle
          :disabled="disable"
          :on-click="() => handleOnSign()"
        >
          {{ btnText }}
        </at-button>
        <at-button
          v-if="params.status === '1'"
          type="primary"
          circle
          :on-click="() => dowloadFile()"
        >
          保存为PDF
        </at-button>
      </div>
    </div>
    <bm-modal
      :height="230"
      :visible="isDow"
      :on-cancel="dowClose"
      :on-ok="dowConfirm"
      :closable="false"
      title="提示"
      okText="复制链接"
      :content="'复制' + hrefPath + '链接前往浏览器下载PDF'"
    />
  </bm-layout>
</template>

<script>
import Taro from "@tarojs/taro";
import request from "@/utils/request";
import { getEnvs, ymdTime,getBaseUrl } from "@/utils/common";
import { agreement } from "@/api";
import "./index.scss";

export default {
  name: "AgreementDetail",
  components: {},
  data() {
    return {
      state: {
        ...getEnvs(),
      },
      params: {},
      btnText: "点击签署10s",
      timer: null,
      disable: true,
      time: 10,
      text: "",
      isDow: false,
      hrefPath: "",
      isFirstSubmit: true,
      isFirst: true
    };
  },
  created() {
    let {
      router: { params },
    } = Taro.getCurrentInstance();
    this.params = params;
  },
  mounted() {
    this.getList();
    this.timer = setInterval(() => {
      if (this.time > 0) {
        this.time = this.time - 1;
        this.btnText = `点击签署${this.time}s`;
      } else if (this.time === 0 && this.timer) {
        this.btnText = `点击签署`;
        this.disable = false;
        clearInterval(this.timer);
      }
    }, 1000);
  },
  methods: {
    getList() {
      const { id, status } = this.params;
      if (status === "0") {
        request.get(`${agreement.AGGREEMENT_DETAIL}`, { id }).then((res) => {
          let { agreementText } = res;
          let str = agreementText || "";
          this.text = str;
        });
      } else if (status === "1") {
        request.get(`${agreement.AGGREEMENT_DETAIL1}`, { id }).then((res) => {
          let {
            agreementText,
            relationDealer,
            signTime,
            signaturePath,
            tenantCode,
            relationTerminal,
          } = res;
          let str =  "";
          signaturePath = getBaseUrl() + '/crm-venus/v1/venus/images/' + signaturePath + '.id'
          const res1 = Taro.getSystemInfoSync();
          const ratio = res1.pixelRatio || res1.devicePixelRatio;
          let node = ""
          agreementText = agreementText.replace(/<table/g, '<table class="table"')
          agreementText = agreementText.replace(/<tr/g, '<tr class="tr"')
          agreementText = agreementText.replace(/<td/g, '<td class="td"')

          let width = 90 * ratio;
          let top = 10 * ratio;
          // <img style=${signStyle} src=${signaturePath}>
          let signStyle = `width:${width}px;margin-top:-${top}px`;
          str += `<div class="signContenner"><div class="firstSigher"><p>甲方：浙江寿仙谷医药股份有限公司</p></div><div class="secondSigner"><p>乙方：${relationDealer}</p></div><div class="thirdSigner"><span>丙方：${relationTerminal}</span></div></div>`;
          // let head_page =
          //   '<!DOCTYPE html> <html><head><meta charset="utf-8"><title></title><style>.signContenner{display:flex;flex-direction: column;padding: 122px 0px 49px;}.signContenner .firstSigher, .signContenner .secondSigner, .signContenner .thirdSigner, .signContenner .signDate{height: 40px;font-size: 28px;color: #333333;letter-spacing: 0;font-weight: 500;margin-bottom: 73px;}.signContenner .thirdSigner::after{content: "";display: block;clear: both;}.signContenner .thirdSigner>*{float: left;}</style></head><body>';
          // let foot_page = "</body></html>";
          // this.text = head_page + str + foot_page;
          this.text = str + agreementText + `<p class="signDate">丙方签署日期：${ ymdTime(signTime) || "-"}</p>`;
          console.log(this.text);
        });
      }
    },
    dowloadFile() {
      // this.isFirstSubmit = true;
      if (this.isFirst) {
        request.post(agreement.PDF, this.text).then((res) => {
          let path = res[0].url + "?time=" + new Date().getTime();
          this.isDow = !this.isDow;
          this.hrefPath = path;
        });
        // this.getPdf('协议', '.rich-text')
      }
      this.isFirst = false;
    },
    dowConfirm() {
      let _this = this;
      if (this.isFirstSubmit) {
        Taro.setClipboardData({
          data: this.hrefPath,
          success: function (res) {
            _this.isDow = false;
            _this.isFirst = true;
            Taro.hideLoading()
            Taro.showToast({
              title: "已复制链接到剪切板",
              icon: "none",
              duration: 3000,
            });
          },
        });
      }
      this.isFirstSubmit = false;
    },
    dowClose() {
      this.isDow = false;
      this.isFirst = true;
    },
    handleOnSign() {
      const { code } = this.params;
      // Taro.redirectTo({
      //   url: `/views/agreement/sign/index?code=${code}`,
      // });
      request.post(agreement.SIGN, {
        templateCode: code,
        signatureFilename: '',
        signaturePath: ''
      }).then((res) => {
        if (res === undefined) {
          Taro.hideLoading()
          Taro.showToast({
            title: '签署成功',
            icon: 'success',
            duration: 3000
          });
          setTimeout(() => {
            Taro.redirectTo({
              url: `/views/agreement/index?current=1`
            });
          }, 1500);
        } else {
          this.isFirstSubmit = true;
          // Taro.showToast({
          //   title: '签署失败',
          //   icon: 'none'
          // });
        }
      }).catch(err => {
        Taro.hideLoading()
        Taro.showToast({
          title: err.message || '签署失败',
          icon: 'none',
          duration: 3000
        });
        console.log(err, 'err')
      });
    },
    handleOnCancel() {
      Taro.redirectTo({
        url: `/views/agreement/index`,
      });
    },
  },
};
</script>

<style>
</style>
