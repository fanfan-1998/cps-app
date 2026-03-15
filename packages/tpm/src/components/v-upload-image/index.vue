<!--
 * @Author: NeveSto
 * @Date: 2022-10-09 15:40:33
 * @LastEditors: NeveSto
 * @LastEditTime: 2022-11-17 11:34:16
 * @Description: 
-->
<template>
  <view>
    <view class="up-title">
      <span v-if="required" class="required">*</span> {{ title }} ({{
        fileList.length
      }}/{{ maxCount }})
    </view>
    <view :class="['upload-container', props.isNeedExplain && 'block']">
      <view
        v-show="!isView"
        v-if="maxCount > fileList.length && !disabled && !props.isNeedExplain"
        :class="['upload-item', 'upload-img']"
        @tap="upload"
      >
        <image class="icon-camera" src="../../assets/images/camera.png" />
      </view>
      <view
        v-show="!isView"
        v-if="props.isNeedExplain && !disabled && maxCount > fileList.length"
      >
        <input
          id="uploadVideo"
          ref="uploadVideo"
          type="file"
          style="display: none"
          accept="video/*"
          @change="checkFile($event)"
        />
        <view :class="['upload-item', 'upload-img']" @tap="upVideo">
          <image class="icon-camera" src="../../assets/images/camera.png" />
        </view>
      </view>
      <!-- 不需要说明的视频上传 -->
      <template v-if="!props.isNeedExplain">
        <view v-for="(item, idx) in fileList" :key="idx" class="upload-item">
          <image
            class="item-img"
            :src="item.url || item.pictureUrl"
            lazy-load
            webp
            @tap="perview(item)"
          />
          <image
            v-show="!isView"
            v-if="!disabled"
            class="icon-delete"
            src="../../assets/images/delete.png"
            @tap="deleteImg(idx)"
          />
        </view>
      </template>

      <!-- 需要说明的上传 -->

      <template v-else>
        <view>
          <view v-for="(item, idx) in fileList" :key="idx" class="upload-item explain">
            <view class="item-img-cont">
              <video
                :id="'video' + idx"
                class="item-img"
                :src="item.url"
                :poster="item.url"
                initial-time="0"
                :controls="false"
                :autoplay="false"
                :loop="false"
                :muted="false"
              />

              <image
                v-show="!isView"
                v-if="!disabled"
                class="icon-delete"
                src="../../assets/images/delete.png"
                @tap="deleteImg(idx)"
              />
            </view>
            <view class="item-area">
              <AtTextarea
                :count="false"
                :value="item.remark"
                :disabled="disabled || isView"
                :on-change="
                  (value) => {
                    handleChange(value, idx);
                  }
                "
                :max-length="200"
                placeholder="请输入说明"
              />
            </view>
          </view>
        </view>
      </template>
    </view>
  </view>
</template>

<script>
import Taro from "@tarojs/taro";
import { showLoading, hideLoading, showToast } from "../utils/util";
import request from "@/utils/request";
import { AtTextarea } from "taro-ui-vue";
import axios from "axios";
export default {
  components: {
    AtTextarea,
  },
  props: {
    title: {
      default: "",
      type: String,
    },
    isView: Boolean,
    required: {
      default: false,
      type: Boolean,
    },
    // 上传图片列表
    value: {
      type: Array,
      default: () => {
        return [];
      },
    },
    // 能否预览图片
    preview: {
      type: Boolean,
      default: true,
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
    // disabled
    disabled: {
      type: Boolean,
      default: false,
    },
    props: {
      type: Object,
      default: () => {
        return {
          isNeedExplain: true, // 是否需要说明
          maxCount: 5,
        };
      },
    },
    field: {
      type: String,
      default: "",
    },
  },
  data() {
    return {
      fileList: this.value,
      userJwt: Taro.getStorageSync("userJwt") || {},
    };
  },
  computed: {
    maxCount() {
      return this.props.maxCount || 5;
    },
  },
  watch: {
    value: {
      handler(n, o) {
        this.fileList = n;
      },
      immediate: true,
    },
  },
  mounted() {
    console.log(this.props.isNeedExplain, this.props, "isNeedExplain");
  },
  methods: {
    // 上传视频
    upVideo() {
      console.log(1111);
      const input = document.querySelector("#uploadVideo");
      const fileInput = input.getElementsByClassName("weui-input");
      fileInput[0].setAttribute("accept", "video/*");
      fileInput[0].click();
    },
    checkFile(e) {
      // 选择的那个文件
      const file = e.target.firstChild.files[0];
      const formData = new FormData();
      formData.append("file", file);
      // 文件名称
      axios.post("/crm-venus/v1/venus/files/fileUpload/default", formData).then((res) => {
        this.fileList = [
          ...this.fileList,
          ...res.data.data.map((v) => {
            return {
              createTime: v.createTime,
              fileCode: v.id,
              createAccount: v.createAccount,
              originalFileName: v.originalFileName,
              prefix: v.prefix,
              remark: "",
              isImage: !!~e.type.indexOf("image"),
              url: `/crm-venus/v1/venus/files/download/${v.id}.id`,
            };
          }),
        ];
        e.target.firstChild.value = null;
        this.$emit("change", {
          field: this.field,
          value: this.fileList,
        });
      });
      // Taro.uploadFile({
      //   url: "/crm-venus/v1/venus/files/fileUpload/default",
      //   filePath: file.path,
      //   fileName: file.name,
      //   header: {
      //     jwt: this.userJwt.loginUserToken,
      //   },
      //   name: "file",
      //   success: (res) => {
      // this.fileList = [
      //   ...this.fileList,
      //   ...JSON.parse(res.data).data.map((v) => {
      //     return {
      //       createTime: v.createTime,
      //       fileCode: v.id,
      //       createAccount: v.createAccount,
      //       originalFileName: v.originalFileName,
      //       prefix: v.prefix,
      //       remark: "",
      //       isImage: !!~e.type.indexOf("image"),
      //       url: `https://crm3-to.biz-united.com.cn/crm-venus/v1/venus/files/download/${v.id}.id`,
      //     };
      //   }),
      // ];

      //   },
      // });
    },
    // 上传图片
    handleChange(v, index) {
      this.$set(this.fileList[index], "remark", v);
      this.$emit("change", {
        field: this.field,
        value: this.fileList,
      });
    },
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
          this.afterRead(res.tempFiles);
        },
      });
    },

    // 图片上传
    afterRead: function (files) {
      let { fileList } = this;
      let num = 0;
      let url = "/upload/";
      this.uploadFile(files, num, url, fileList);
    },

    // 上传
    async uploadFile(files) {
      if (files && files.length > 0) {
        const _this = this;
        await Promise.all(
          files.map((e) =>
            Taro.uploadFile({
              url: "/crm-venus/v1/venus/files/fileUpload/default",
              filePath: e.path,
              fileName: e.originalFileObj.name,
              header: {
                jwt: this.userJwt.loginUserToken,
              },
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
                    remark: "",
                    isImage: !!~e.type.indexOf("image"),
                    url: "/crm-venus/v1/venus/images/" + v.id + ".id",
                  };
                });
                this.fileList = this.fileList.concat(_data);
              },
              fail: (res) => {
                console.log(res);
              },
            })
          )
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
      this.$emit("change", {
        field: this.field,
        value: this.fileList,
      });
    },

    // 预览图片
    perview: function (item) {
      if (!this.preview) return false;
      let fileList = this.fileList;
      let imgList = fileList.map((v) => v.url);
      console.error(imgList, item);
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
.up-title {
  font-size: 32px;
  color: #333;
  background-color: white;
  padding: 20px 10px;
  box-sizing: border-box;
  display: block;
  width: 100%;
}
.upload-container {
  background-color: white;
  padding: 20px;
  box-sizing: border-box;
  display: flex;
  flex-wrap: wrap;
}
.upload-item,
.explain {
  /* width: 142px;
    height: 142px; */
  width: 80px;
  height: 80px;
  display: flex;
  align-items: center;
  justify-content: center;
  border-radius: 16px;
  margin: 0 20px 20px 0;
  position: relative;
}
.explain {
  width: 100%;
  height: 120px;
  margin-top: 20px;
  width: 100%;
  .item-img {
    width: 120px;
    height: 120px;
  }
}
.block {
  display: block;
}
.upload-img {
  background: #f8f8f8;
}
.icon-camera {
  width: 60px;
  height: 60px;
}
.item-img-cont {
  flex: none;
  width: 120px;
  height: 120px;
  margin-top: 10px;
  position: relative;
}
.at-textarea {
  padding: 0 0 0 20px;
}
.item-img {
  width: 80px;
  height: 80px;
  border-radius: 16px;
}
.item-area {
  flex: 1;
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
