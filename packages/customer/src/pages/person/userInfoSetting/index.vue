<!--
 * @Author: 李洋
 * @Date: 2021-08-02 16:32:30
 * @LastEditors: Tang Hao
 * @LastEditTime: 2024-01-09 17:50:57
 * @Description: 定位地址
-->

<template>
  <bm-layout title="设置个人信息" :header="true">
    <view class="setting-user-info">
      <view class="info-item">
        <view class="title">头像：</view>
        <button class="avatar-wrapper" open-type="chooseAvatar" bind:chooseavatar="onChooseAvatar"
          @chooseavatar="onChooseAvatar">
          <image class="avatar" :src="avatarUrl"></image>
        </button>
      </view>
      <view class="info-item">
        <view class="title">昵称：</view>
        <input :maxlength="8" type="nickname" v-model="nickName" @blur="handleChangeName" class="weui-input" placeholder="请输入昵称" />
      </view>
      <view class="info-item">
        <view class="title">手机号：</view>
        <input :maxlength="11" v-model="mobile" class="weui-input" placeholder="请输入手机号" />
      </view>
    </view>
    <button class="update-button" type="primary" @tap="updateUserInfo">
      更新
    </button>
  </bm-layout>
</template>

<script lang="ts">
import Taro from "@tarojs/taro";
import { getBaseUrl } from "@/utils/common";
import { login } from "@/api";
import request from "@/utils/request";
import "./index.scss";

export default {
  name: "Accessorystores",
  data() {
    return {
      avatarUrl:
        "https://mmbiz.qpic.cn/mmbiz/icTdbqWNOwNRna42FI242Lcia07jQodd2FJGIYQfG0LAJGFxM4FbnQP6yfMxBgJ0F3YRqJCJ1aPAK2dQagdusBZg/0",
      nickName: "",
      userId: "",
      mobile: "",
    };
  },
  mounted() {
    this.setUserInfo();
  },
  methods: {
    onChooseAvatar(e) {
      const _this = this;
      console.log(e);
      Taro.showLoading({
        title: "上传中...",
        mask: true,
      });
      // 返回的 url 是临时文件路径，会失效
      const { avatarUrl } = e.detail;
      // 转存到 自己的服务器
      let params = {
        url: getBaseUrl("") + "/crm-venus/v1/venus/files/fileUpload/1",
        filePath: avatarUrl,
        name: "file",
        fileType: "image"
      }
      let header = {
        "content-type": "multipart/form-data"
      }
      request.upload(params, header).then((res) => {
        console.log(res)
        Taro.hideLoading();
        if (res) {
          const image = res[0];
          const url =
            getBaseUrl("") + "/crm-venus/v1/venus/images/" + image.id + ".id";
          _this.avatarUrl = url;
        }
      })

      // this.avatarUrl = avatarUrl;
    },
    setUserInfo() {
      const user = Taro.getStorageSync("loginInfo");
      if (user && Object.keys(user).length) {
        this.avatarUrl =
          user.avatarUrl ||
          "https://mmbiz.qpic.cn/mmbiz/icTdbqWNOwNRna42FI242Lcia07jQodd2FJGIYQfG0LAJGFxM4FbnQP6yfMxBgJ0F3YRqJCJ1aPAK2dQagdusBZg/0";
        this.nickName = user.nickname;
        this.userId = user.id;
      }
    },
    updateUserInfo() {
      if (this.nickName && this.avatarUrl) {
        Taro.showLoading({
          title: "加载中...",
          mask: true,
        });
        const data = {
          id: this.userId,
          nickname: this.nickName,
          avatarUrl: this.avatarUrl,
        };
        request.post(login.UPDATE_USERINFO, data).then((response) => {
          if (response) {
            Taro.hideLoading();
            Taro.showToast({
              title: "更新成功",
              icon: "none",
              duration: 3000,
            });
            Taro.setStorageSync("userInfo", response);
            const timer = setTimeout(() => {
              Taro.reLaunch({
                url: `/pages/person/index`,
              });
              clearTimeout(timer)
            }, 2000);
          }
        });
      } else {
        Taro.hideLoading()
        Taro.showToast({
          title: "信息不能为空",
          icon: "none",
          duration: 3000,
        });
      }
    },
    handleChangeName(e) {
      this.nickName = e.detail.value
      console.log(e)
    }
  },
};
</script>
