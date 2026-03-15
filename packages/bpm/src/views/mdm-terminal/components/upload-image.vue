<!--
 * @Author: NeveSto
 * @Date: 2022-10-09 15:40:33
 * @LastEditors: NeveSto
 * @LastEditTime: 2022-10-13 15:16:07
 * @Description: 
-->
<template>
  <view class="upload-container">
    <view
      class="upload-item upload-img"
      @tap="upload"
      v-if="maxCount > fileList.length && !disabled"
    >
      <slot>
        <image class="icon-camera" src="./images/camera.png"></image>
      </slot>
    </view>
    <view class="upload-item" v-for="(item, idx) in fileList" :key="idx">
      <image
        class="item-img"
        :style="{ width: width + 'Px', height: height + 'Px' }"
        :src="item.url || item.pictureUrl"
        lazy-load
        webp
        @tap="perview(item)"
      ></image>
      <image
        v-if="!disabled"
        class="icon-delete"
        src="./images/delete.png"
        @tap="deleteImg(index)"
      ></image>
    </view>
  </view>
</template>

<script>
import Taro from "@tarojs/taro";
import { showLoading, hideLoading, showToast } from "../../utils/util";
export default {
  props: {
    // 上传的最大张数
    maxCount: {
      type: Number,
      value: 1,
    },
    // 上传图片列表
    propsFileList: {
      type: Array,
      value: [],
    },
    // 能否预览图片
    preview: {
      type: Boolean,
      value: true,
    },
    // 选择图片的来源，album相册，camera相机
    capture: {
      type: Array,
      value: ["album", "camera"],
    },
    // 所选的图片的尺寸，original原图，compressed压缩图
    sizeType: {
      type: Array,
      value: ["original", "compressed"],
    },
    // 是否添加水印
    addWater: {
      type: Boolean,
      value: false,
    },
    // 水印参数
    waterParams: {
      type: Object,
      value: {},
    },
    // disabled
    disabled: {
      type: Boolean,
      value: false,
    },
    // 上传后显示图片宽度
    width: {
      type: Number,
      value: 80,
    },
    // 上传后显示图片高度
    height: {
      type: Number,
      value: 80,
    },
  },
  data() {
    return {
      fileList: this.propsFileList,
    };
  },
  methods: {
    // 点击选择图片
    upload: function () {
      let { maxCount, fileList, sizeType, capture } = this;
      let length = maxCount - fileList.length;
      if (length > 0) {
        maxCount = length;
      } else {
        Taro.showToast({
          title: `最多可上传${maxCount}张图片`,
          icon: "none",
        });
        return false;
      }
      Taro.chooseImage({
        count: maxCount, // 最多可以选择的图片张数
        sizeType: sizeType, // original原图，compressed压缩图
        sourceType: capture, // album相册，camera相机
        success: (res) => {
          console.log(res, "res");
          this.afterRead(res.tempFiles);
        },
      });
    },

    // 图片上传
    afterRead: function (files) {
      // let files = e.detail.file
      let { fileList, addWater, waterParams } = this;
      let num = 0;
      //   let url =  'http://itn-crm3-tm.biz-united.com.cn/crm-upload/v1/uploadController/uploadOssList';
      let url = "/upload/";
      //   if (addWater) {
      //     showLoading("定位中...");
      //     this.getLocation().then((res) => {
      //       this.reverseGeocoder(res.latitude, res.longitude).then((res) => {
      //         hideLoading();
      //         waterParams["address"] = res.result.address;
      //         this.uploadFile(files, num, url, waterParams, fileList);
      //       });
      //     });
      //   } else {
      this.uploadFile(files, num, url, waterParams, fileList);
      //   }
    },

    // 上传
    async uploadFile(files, num, url, waterParams, fileList) {
      if (files && files.length > 0) {
        await Promise.all(
          files.map(async (e) => {
            await Taro.uploadFile({
              url: "/crm-venus/v1/venus/files/fileUpload/1",
              filePath: e.path,
              fileName: e.originalFileObj.name,
              name: "file",
              success: (res) => {
                const { data } = JSON.parse(res.data) || {};
                let _data = data || [];
                _data = _data.map((v) => {
                  return {
                    createTime: v.createTime,
                    fileCode: v.id,
                    createAccount: v.createAccount,
                    originalFileName: v.originalFileName,
                    prefix: v.prefix,
                    url:
                      "http://itn-crm3-to.biz-united.com.cn/crm-venus/v1/venus/images/" +
                      v.id +
                      ".id",
                  };
                });
                this.fileList = [...this.fileList, ..._data];
                console.error(this.fileList, "this.fileList");
              },
              fail: (res) => {
                console.log(res);
              },
            });
          })
        );
        this.getFileList();
      }
    },

    // 图片删除
    deleteImg: function (index) {
      this.fileList.splice(index, 1);
      this.getFileList();
    },

    // 获得上传后图片列表
    getFileList: function () {
      let fileList = this.fileList;
      this.$emit("getFileList", { fileList: fileList });
    },

    // 预览图片
    perview: function (item) {
      if (!this.preview) return false;
      let fileList = this.fileList;
      let imgList = fileList.map((v) => v.url);
      Taro.previewImage({
        current: item.url,
        urls: imgList,
      });
    },
  },
};
</script>

<style lang="scss" scoped>
/* components/custom/upload-image/index.wxss */
.upload-container {
  display: flex;
  flex-wrap: wrap;
}
.upload-item {
  /* width: 142px;
  height: 142px; */
  // width: 80px;
  // height: 80px;
  display: flex;
  align-items: center;
  justify-content: center;
  border-radius: 16px;
  margin: 0 20px 20px 0;
  position: relative;
}
.upload-img {
  background: #f8f8f8;
}
.icon-camera {
  width: 60px;
  height: 60px;
}
.item-img {
  width: 80px;
  height: 80px;
  border-radius: 16px;
}
.icon-delete {
  width: 36px;
  height: 36px;
  padding: 10px;
  position: absolute;
  top: -23px;
  right: -23px;
  z-index: 1;
}
</style>
