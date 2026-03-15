<!--
 * @Author: yangzhang
 * @Date: 2022-09-30 18:05:43
 * @LastEditors: NeveSto
 * @LastEditTime: 2022-11-17 16:29:43
 * @Descripttion:
-->

<script>
import Taro from "@tarojs/taro";
import "./index.scss";
import Form from "@/components/v-form/index.vue";
import Api from "@/api/index.ts";
import request from "@/utils/request";
import md5 from "js-md5";
export default {
  extends: Form,
  data() {
    return {
      submitUrl: Api.marketImplement,
      functionCode: "market_do_form",
      initFormDetailUrl: Api.FINDMEETING_ACTIVITYBYCODE, // 初始化表单获取部分详情接口
    };
  },
  created() {
    let {
      router: { params },
    } = Taro.getCurrentInstance();
    this.routeParams = params.data ? JSON.parse(params.data) : {};
    this.getPartDetail(this.routeParams.code, this.routeParams);
    this.formData.activityCode = this.routeParams.activityCode;
  },
  mounted() {},
  methods: {
    setValue(item) {
      if (item.field == "imgVos") {
        item.isNeedExplain = false;
      }
      if (
        [
          "activityCode",
          "customerAddress",
          "customerName",
          "contactPerson",
          "contactPhone",
        ].includes(item.field)
      ) {
        item.disabled = true;
      }
      if (item.field == "activityCode") {
        this.formData[item.field] = this.routeParams && this.routeParams.activityCode;
      }
      if (item.field == "customerAddress") {
        this.formData[item.field] = this.routeParams && this.routeParams.address;
      }
      if (item.field == "customerName") {
        this.formData[item.field] = this.routeParams && this.routeParams.customerName;
      }
      if (item.field == "contactPerson") {
        this.formData[item.field] = this.routeParams && this.routeParams.leader;
      }
      if (item.field == "contactPhone") {
        this.formData[item.field] = this.routeParams && this.routeParams.phone;
      }
      if (item.type == "FormSwitch") {
        item.activity = "1";
        item.inactivity = "0";
      }
    },

    beforeSetData(params) {
      const _params = { ...params };
      _params.fileVos = [...params.imgVos, ...params.videoVos].map((e) => {
        return {
          activityFileRemark: !e.isImage ? e.remark : "图片",
          activityFileType: e.isImage ? "1" : "0",
          activityFileUrl: e.url,
        };
      });
      delete _params.imgVos;
      delete _params.videoVos;
      return _params;
    },
  },
};
</script>
