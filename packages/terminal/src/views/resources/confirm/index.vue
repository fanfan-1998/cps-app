<template>
  <bm-layout class="resources-wrapper" title="资源签收" :header="true">
    <view class="active"> 请核对您收到的资源及数量正确 </view>
    <view class="infoBox">
      <view class="title">资源签收信息</view>
      <custom-table :tableData="tableData"></custom-table>
    </view>
    <view class="active required">请上传您的签收图片</view>
    <!-- 图片上传组件 -->
    <view class="image-box">
      <bm-image-picker
        :title="imgList.title"
        :required="true"
        :files="imgList.value"
        :showNum="3"
        :onChange="(event) => handleChange('images', event)"
        :uploadIcon="uploadIcon"
        :disabled="taskStatus"
        :uploadUrl="upUrl"
      ></bm-image-picker>
      <!-- :uploadUrl="" -->
    </view>
    <!-- 确认签收按钮 -->
    <view
      class="confirmBtn"
      v-if="!taskStatus"
      @tap="goPage()"
      >确认签收</view
    >
    <!-- 成功弹窗-->
    <view
      v-if="showBox"
      :style="`z-index: ${showBox ? 999 : 0}`"
      class="successBox"
    >
      <view class="box">
        <img class="icon" src="../../../assets/images/success@1x.png" />
        <view class="text">签收成功</view>
      </view>
    </view>
  </bm-layout>
</template>

<script lang="ts">
import Taro from "@tarojs/taro";
import request from "@/utils/request";
import { resources } from "@/api";
import CustomTable from "../component/table/index.vue";
import {getBaseUrl} from '@/utils/common';
import "./index.scss";
const { RESOURCES_DETAIL,RESOURCES_SUBMIT } = resources;
export default {
  name: "confirm_page",
  components: {
    "custom-table": CustomTable
  },
  data() {
    return {
      upUrl:  getBaseUrl() + "/crm-venus/v1/venus/files/fileUpload/1",
      detailUrl: RESOURCES_DETAIL,
      seveUrl: RESOURCES_SUBMIT,
      taskStatus: false,// 图片上传按钮禁用
      uploadIcon: require("../../../assets/images/upload-img@2x.png"),
      tableData: {
        columns: [
          {
            title: "资源名称",
            render: false,
            dataIndex: "signResourceName",
          },
          {
            title: "资源数量",
            render: false,
            dataIndex: "quantity",
          },
          {
            title: "资源单位",
            render: false,
            dataIndex: "saleUnit",
          },
        ],
        dataSource: []
      },
      showBox: false,
      imgList: {
        title: '',
        value: []
      }
    };
  },
  created() {
    this.getWidth();
    let {
      router: { params },
    } = Taro.getCurrentInstance() as any;

    if (params.id){
      this.getData(params.id);
    }
  },
  methods: {
    async getData(id) {
      // console.log("根据id获取数据>>>",id);
      let params = {
        id,
      }
      const res = await request.get(this.detailUrl,params);
      console.log(res);
      this.tableData.dataSource = res.signTaskActivityDetails;
      this.getDataRes = res;
      this.imgList.value = res.signTaskActivityPictures;
      this.taskStatus = res.signTaskStatus === 0 || res.signTaskStatus === 3 ? false : true;
    },
    getWidth() {
      Taro.getSystemInfo({
        success: (res) => {
          this.width = res.windowWidth - 60;
        },
      });
    },
    handleChange(type, params) {
      this.imgList.value = params;
      // console.log("上传图片信息>>>>", params);
    },
    async goPage() {
      if (this.taskStatus) {
        Taro.showModal({
          title: "提醒",
          content: "任务已签收/过期，无法保存",
          showCancel: false,
          confirmText: "返回列表",
          success: (res) => {
            if (res.confirm) {
              Taro.navigateTo({
                  url: "/views/resources/index",
              });
            }
          }
        })
      } else {
        this.imgList.value.forEach((item, index) => {
          item.indexCode = index;
        });
        let params = {
          ...this.getDataRes,
          signTaskActivityPictures: this.imgList.value
        }
        try {
         const res = await request.patch(this.seveUrl,params)
          Taro.showToast({
            title: "签收成功",
            icon: "success",
            duration: 3000,
          });
          setTimeout(() => {
            Taro.redirectTo({
              url: "/views/resources/index?current=2",
            });
          }, 1500);

        } catch(e) {
          Taro.showToast({
            title: "签收失败",
            icon: "none",
            duration: 3000,
          });
        }

          // this.showBox = true;
          // setTimeout(() => {

          // }, 500);
      }
    },
  },
};
</script>
