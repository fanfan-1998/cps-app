<!--
 * @Author: 李洋
 * @Date: 2021-08-02 15:57:14
 * @LastEditors: Tang Hao
 * @LastEditTime: 2023-07-28 10:52:32
 * @Description: 商品陈列执行
-->
<template>
  <bm-layout
    class="goodsdisplay-details-wrapper"
    title="商品陈列执行"
    :header="true"
  >
    <view class="details">
      <bm-title class="bm-labelTitle-not" :title="baseInfos.title">
<!--        <template v-slot:headerRight></template>-->
        <view class="details-item content">
          <view class="row">
            <view class="row-item">
              <view :class="`left`">执行状态</view>
              <view :class="`right  false status ${baseInfos.colorType}`">{{ baseInfos.execStatus }}</view>
            </view>
            <view class="row-item">
              <view :class="`left`">审核状态</view>
              <view :class="`right  false`">{{ baseInfos.auditStatus }}</view>
            </view>
            <view class="row-item">
              <view :class="`left image-left`">陈列标准</view>
              <view :class="`right  false`">
                <img @click="viewImage(getImageBaseUrl() + baseInfos.displaySampleGraphs[0].displayTaskUploadDetails[0].fileCode + '.id')" :src="getImageBaseUrl() + baseInfos.displaySampleGraphs[0].displayTaskUploadDetails[0].fileCode + '.id'" alt=""></view>
            </view>
            <view class="row-item">
              <view :class="`left image-left`">陈列要求</view>
            </view>
            <view class="row-table" >
              <view  class="row-table_head row-table_content">
                <view >陈列产品</view>
                <view >陈列方式</view>
                <view >陈列标准</view>
              </view>
              <view class="row-table_content" v-for="(i, index) in baseInfos.displayRangeDetailVos" :key="i.specialName || index">
                <view>{{ i.specialName }}</view>
                <view>{{baseInfos.displayType}}</view>
                <view>{{i.displayNumber}}</view>
              </view>
            </view>
          </view>
        </view>
<!--        <view class="details-item iamges">-->
<!--          <view class="body">-->
<!--            <bm-image-picker-->
<!--              :required="true"-->
<!--              :files="baseInfos.displayTaskUploadVos"-->
<!--              :showNum="3"-->
<!--              :onChange="(event) => handleChange('iamges', event)"-->
<!--              :uploadIcon="uploadIcon"-->
<!--              :disabled="hiddenClass === 'hidden' || pageType === 'view'"-->
<!--              :uploadUrl="upUrl"-->
<!--            />-->
<!--          </view>-->
<!--        </view>-->
        <view class="details-item iamges">
          <view class="body">
            <bm-image-picker
              :title="baseInfos.iamges.title"
              :required="true"
              :files="baseInfos.iamges.value || []"
              :showNum="3"
              :onChange="(event) => handleChange('iamges', event)"
              :uploadIcon="uploadIcon"
              :disabled="hiddenClass === 'hidden' || pageType === 'view'"
              :uploadUrl="upUrl"
            />
          </view>
        </view>
        <view class="details-item remark">
          <view class="title"
            >备注({{ baseInfos.remark.value.length }}/30)</view
          >
          <at-textarea
            :class="hiddenClass === 'hidden' ? 'form-item-hidden' : ''"
            :value="baseInfos.remark.value"
            :onChange="(event) => handleChange('remark', event)"
            :maxLength="30"
            :count="false"
            placeholder="请输入备注"
            :disabled="hiddenClass === 'hidden' || pageType === 'view'"
          />
        </view>
      </bm-title>
    </view>
    <view class="footer" v-if=" pageType !== 'view'">
      <view :class="`bm-button bm-button-linear ${hiddenClass}`" @tap="submit">
        提交
      </view>
    </view>
  </bm-layout>
</template>
<script lang="ts">
import Taro from "@tarojs/taro";
import request from "@/utils/request";
import { goods } from "@/api";
import { isEmpty ,getBaseUrl, getImageBaseUrl} from "@/utils/common";

import "./index.scss";
export default {
  name: "GoodsdisplayDetails",
  components: {},
  data() {
    return {
      getImageBaseUrl,
      upUrl: getBaseUrl() + "/crm-venus/v1/venus/files/fileUpload/1",
      uploadIcon: require("../../../assets/images/upload-img@2x.png"),
      iamgeUrlList: [],
      isOpened: false,
      baseInfos: {
        title: "2020年1月第6次执行任务",
        status: { label: "已驳回", value: 2, colorType: "red" },
        content: {
          value: [],
        },
        iamges: {
          title: "陈列执行(最多上传3张图片)",
          value: [],
        },
        remark: {
          value: "",
        },
      },
      taskStatusData: [],
      duration: 500,
      isCircular: false,
      hasIndicatorDots: true,
      pageType: 'edit',
    };
  },
  onLoad(options) {
    console.log('detail', options)
    this.pageType = options.pageType
  },
  computed: {
    hiddenClass() {
      const num = this.baseInfos.uploadPictureNumber || 0;
      return [4, 5, 6].includes(Number(this.baseInfos.status.value)) || num > 1
        ? "hidden"
        : "";
    },
  },
  created() {
    console.log(12345);
    const { displayDetail } = this.$store.state.goods;
    this.taskStatusData = displayDetail.taskStatusData || [];
    this.getEdit({ businessCode: displayDetail.businessCode });
  },
  mounted() {},
  methods: {
    viewImage(url) {
      wx.previewlmage({
        url: url
      })
    },

    async getEdit(prames) {

      const res = await request.get(goods.GOODS_DETAILS, prames);
      const newRes = res && res !== true ? res : {};
      // 接口taskStatus字段值修改
      let resTaskStatus = null;
      switch (res.taskStatus) {
        case "success":
          resTaskStatus = 5;
          break;
        case "running":
          resTaskStatus = 2;
          break;
        case "default":
          resTaskStatus = 0;
          break;
        case "fail":
          resTaskStatus = 6;
          break;
        default:
          console.log(123);
      }
      const status = {
        ...this.taskStatusData.find((v) => v.value == resTaskStatus),
      };

      let num = newRes.uploadPictureNumber || 0;
      res.result !== null ? (num = 2) : (num = 0); // 2 审核通过 0 待完成
      const hidden =
        [4, 5, 6].includes(Number(status.value)) || num > 1 ? "hidden" : "";
      const daaaa =
        newRes.displayRangeDetailVos?.map((v) => {
          return {
            title: v.specialName || "-",
            value: v.displayNumber || 0,
          };
        }) || [];
      // res.result.iamges = res.result.displayTaskUploadVos[0].displayTaskUploadDetails
      this.baseInfos = res.result || {
        ...newRes,
        title: newRes.taskName,
        status,
        iamges: {
          title: "陈列执行(最多上传3张图片)",
          value: this.getImageValue(newRes.displayTaskUploadVos),
        },
        remark: {
          value: newRes.remark || "",
        },
      };
      console.log('this.baseInfos =====>', this.baseInfos);
    },
    getImageValue(iamges) {
      console.log(iamges, '123')
      let data;
      let imagesList:any = []
      let result:any = []
      if (!isEmpty(iamges)) {
        data = iamges
          .sort((a, b) => {
            const numa = a.uploadNumber || 0;
            const numb = b.uploadNumber || 0;
            return numa - numb;
          })
        data.forEach((images, index) => {
          if (images.displayTaskUploadDetails && index === data.length -1) {
            imagesList = images.displayTaskUploadDetails
          }
        })
        console.log(imagesList);
        result = imagesList.filter((v) => {
          if(v.fileCode) {
            v.url = getBaseUrl() + "/crm-venus/v1/venus/images/" + v.fileCode + ".id"
            return v
          }
        });
      }
      console.log(result);
      return result;
    },
    handleChange(type, e) {
      if (type === "iamges") {
        e = e.map((item) => {
          return {
            ...item,
            fileCode: item.id || item.fileCode,
            id: item.fileName ? "" : item.id,
          };
        });
      }
      this.baseInfos[type].value = e;
    },
    handleClick(pathList) {
      this.isOpened = true;
      this.iamgeUrlList = pathList;
    },
    onClose() {
      this.isOpened = false;
    },
    async submit() {
      console.log(this.baseInfos);
      const { businessCode, iamges, remark, uploadPictureNumber } =
        this.baseInfos;
      const num = uploadPictureNumber ?? 0;
      // const _iamges = iamges.value.filter((v) => v.id); // 每次传新的图片给后端
      const _iamges = iamges.value
      const par = {
        businessCode,
        displayTaskUploads: _iamges.map((v, i) => {
          return {
            businessCode,
            id: "",
            fileCode: v.fileCode,
            originalFileName: v.originalFileName,
            pictureSerialNumber: String(i),
            pictureUrl: v.url,
            uploadNumber: num + 1,
          };
        }),
        id: "",
        remark: remark.value,
        uploadNumber: num + 1,
      };
      try {
        Taro.showLoading({ title: "提交中...", mask: true });
        const res = await request.post(goods.GOODS_SUBMIT, par);
        Taro.hideLoading();
        Taro.navigateBack();
      } catch (e) {
        const { message } = e.data;
        Taro.hideLoading();
        Taro.showToast({
          title: message,
          icon: "none",
          duration: 3000,
        });
      }
    },
  },
};
</script>
