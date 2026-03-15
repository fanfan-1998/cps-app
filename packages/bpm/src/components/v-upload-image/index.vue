<!--
 * @Author: NeveSto
 * @Date: 2022-10-09 15:40:33
 * @LastEditors: yangzhang
 * @LastEditTime: 2022-10-15 19:51:16
 * @Description:
-->
<template>
  <view class="upload-container">
    <view
      v-for="(item, index) in fileList"
      :key="index"
      class="upload-item"
    >
      <image
        class="item-img"
        :src="item.url || item.pictureUrl"
        :style="{ width: width + 'px', height: height + 'px' }"
        lazy-load
        webp
        @tap="perview(item)"
      />
      <image
        v-if="!disabled"
        class="icon-delete"
        src="@/assets/images/delete.png"
        @tap="deleteImg(index)"
      />
    </view>
    <view
      v-if="maxCount > fileList.length && !disabled"
      class="upload-item upload-img"
      @tap="upload"
    >
      <slot>
        <image
          :style="{ width: width + 'px', height: height + 'px' }"
          class="icon-camera"
          src="@/assets/images/camera.png"
        />
      </slot>
    </view>
  </view>
</template>

  <script>
  import Taro from "@tarojs/taro";
  import { showLoading, hideLoading } from "@/utils/util";
  export default {
    props: {
      // 上传的最大张数
      maxCount: {
        type: Number,
        default: 9,
      },
      // 上传图片列表
      propsFileList: {
        type: Array,
        default: () =>([]),
      },
      // 能否预览图片
      preview: {
        type: Boolean,
        default: true,
      },
      // 选择图片的来源，album相册，camera相机
      capture: {
        type: Array,
        default: () =>(["album", "camera"]),
      },
      // 所选的图片的尺寸，original原图，compressed压缩图
      sizeType: {
        type: Array,
        default: () =>(["original", "compressed"]),
      },
      // 是否添加水印
      addWater: {
        type: Boolean,
        default: false,
      },
      // 水印参数
      waterParams: {
        type: Object,
        default: () =>({}),
      },
      // disabled
      disabled: {
        type: Boolean,
        default: false,
      },
      // 上传后显示图片宽度
      width: {
        type: Number,
        default: 60,
      },
      // 上传后显示图片高度
      height: {
        type: Number,
        default: 60,
      },
    },
    data() {
      return {
        fileList: [],
        userJwt: Taro.getStorageSync("userJwt") || {}
      };
    },
    watch:{
      propsFileList:{
        deep:true,
        handler:function(val) {
          console.log(val)
          this.fileList = val || []
        },
        immediate:true
      }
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
        this.uploadFile(files);
      },

      // 上传
      async uploadFile(files) {
        if (files && files.length > 0) {
          showLoading()
          await Promise.all(
            files.map((e) => (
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
                      ...v,
                      createTime: v.createTime,
                      fileCode: v.id,
                      createAccount: v.createAccount,
                      originalFileName: v.originalFileName,
                      prefix: v.prefix,
                      url:
                        "/crm-venus/v1/venus/images/" +
                        v.id +
                        ".id",
                    };
                  });
                  this.fileList = [...this.fileList, ..._data];
                },
                fail: (res) => {
                  console.log(res);
                },
              })
            ))
          );
          hideLoading()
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
    }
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
    // width: 120px;
    // height: 120px;
    display: flex;
    align-items: center;
    justify-content: center;
    border-radius: 16px;
    margin: 0 20px 20px 0;
    position: relative;
  }
  .upload-img {
    width: 120px;
    height: 120px;
    background: #f8f8f8;
  }
  // .icon-camera {
  //   width: 60px;
  //   height: 60px;
  // }
  .item-img {
    // width: 120px;
    // height: 120px;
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
