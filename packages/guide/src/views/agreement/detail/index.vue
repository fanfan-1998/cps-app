<!--
 * @Author: 李洋
 * @Date: 2021-07-23 10:27:27
 * @LastEditors: Tang Hao
 * @LastEditTime: 2023-06-30 16:37:09
 * @Description: 协议详情
-->
<template>
  <bm-layout title="协议详情" :header="true">
    <div class="agreement-detail">
      <div class="rich-text">
        <rich-text :nodes="text" space="ensp" />
      </div>
      <div class="rich-btn">
        <at-button
          v-if="params.status === '0'"
          type="secondary"
          circle
          :on-click="handleOnCancel"
        >
          取消签署
        </at-button>
        <at-button
          v-if="params.status === '0'"
          type="primary"
          circle
          :disabled="disable"
          :on-click="() => handleOnSign()"
        >
          {{ btnText }}
        </at-button>
        <at-button v-if="params.status === '1'" type="primary" circle>
          保存为PDF
        </at-button>
      </div>
    </div>
  </bm-layout>
</template>

<script>
import Taro from "@tarojs/taro";
import request from "@/utils/request";
import { getEnvs, ymdTime, getBaseUrl } from "@/utils/common";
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
          let {
            agreementText,
            agreementName,
            relationDealer,
            signEndTime,
            signStartTime,
            tenantCode,
          } = res;
          let str = agreementText || "";
          if (str !== "") {
            let signStyle = "width:162px;height:59px";
            str += `<div class="signContenner"><div class="firstSigher"><p>甲方：${"五粮液股份有限公司"}</p></div><div class="secondSigner"><p>乙方：${
              relationDealer || "-"
            }</p></div><div class="thirdSigner"><span>丙方：${
              agreementName || "-"
            }</span></div></div>`;
            // str += `<div class="signContenner"><div class="firstSigher"><p>甲方：${tenantCode || '-'}</p></div><p class="signDate">日期：${ymdTime(signStartTime) + '<span>至</span>' + ymdTime(signEndTime)}</p></div>`
          }
          console.log(str, 'str')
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
          let str = agreementText || "";
          signaturePath = getBaseUrl() + '/crm-venus/v1/venus/images/' + signaturePath + '.id'
          if (str !== "") {
            // let signStyle = "width:162px;height:59px";
            let signStyle = "height:59px";
            str += `<div class="signContenner"><div class="firstSigher"><p>甲方：${
              tenantCode || "-"
            }</p></div><div class="secondSigner"><p>乙方：${relationDealer}</p></div><div class="thirdSigner"><span>丙方：${relationTerminal}</span></div><p class="signDate">丙方签署日期：${
              ymdTime(signTime) || "-"
            }</p></div>`;
          }
          this.text = str;
        });
      }
    },
    handleOnSign() {
      const { code } = this.params;
      this.$taro.navigateTo({
        url: `/views/agreement/sign/index?code=${code}`,
      });
    },
    handleOnCancel() {
      Taro.redirectTo({
        url: `/views/agreement/index?`,
      });
    },
  },
};
</script>

<style></style>
