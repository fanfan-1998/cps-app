<!--
 * @Author: yangzhang
 * @Date: 2022-09-30 18:05:43
 * @LastEditors: NeveSto
 * @LastEditTime: 2022-11-17 11:12:45
 * @Descripttion:
-->

<script>
import Taro from "@tarojs/taro";
import "./index.scss";
import Form from "@/components/v-form/index.vue";
import FormScan from "./components/scan.vue";
import Api from "@/api/index.ts";
export default {
  components: {
    FormScan,
  },
  extends: Form,
  data() {
    return {
      submitUrl: Api.activityImplement,
      routeParams: {}, // 页面参数
    };
  },
  created() {
    let {
      router: { params },
    } = Taro.getCurrentInstance();
    this.routeParams = params.data ? JSON.parse(params.data) : {};
    this.formData.activityCode = this.routeParams.activityCode;
  },
  methods: {
    setValue(item) {
      if (item.field == "imgVos") {
        item.isNeedExplain = false;
      }
      if (item.field == "videoVos") {
        item.isNeedExplain = true;
      }
      if (item.field == "activityCode") {
        this.formData[item.field] = this.routeParams && this.routeParams.activityCode;
      }
      if (item.field == "activityName") {
        this.formData[item.field] = this.routeParams && this.routeParams.activityName;
        item.disabled = true;
      }
      if (item.field == "startTime") {
        this.formData[item.field] = this.routeParams && this.routeParams.startTime;
        item.disabled = true;
      }
      if (item.field == "scanvo") {
        item.scanTable = Taro.getStorageSync("scanTable") || { scanTable: [] };
      }
      return item;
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
      console.error(_params, "_params");
      return _params;
    },
  },
};
</script>
