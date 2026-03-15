<!--
 * @Author: kasuie
 * @Date: 2022-10-12 16:40:33
 * @LastEditors: kasuie
 * @LastEditTime: 2022-10-15 18:00:07
 * @Description: 
-->
<template>
  <div class="terminal-wrapper">
    <div class="item-title item-public">
      <div class="public-title">
        <span class="title-border" />基本信息
      </div>
    </div>
    <div class="item-public">
      <div class="public-label">
        终端编码
      </div>
      <div class="public-value">
        {{ formInfo.terminalCode }}
      </div>
    </div>
    <div class="item-public">
      <div class="public-label">
        终端名称
      </div>
      <div class="public-value">
        {{ formInfo.terminalName }}
      </div>
    </div>
    <div class="item-public">
      <div class="public-label">
        终端地址
      </div>
      <div class="public-value">
        {{ formInfo.terminalAddress }}
      </div>
    </div>
    <div class="item-title item-public">
      <div class="public-title">
        <span class="title-border" />店铺信息
      </div>
    </div>
    <div class="item-public">
      <div class="public-label">
        终端类型
      </div>
      <div class="public-value">
        {{ formInfo.terminalType }}
      </div>
    </div>
    <div class="item-public">
      <div class="public-label">
        渠道
      </div>
      <div class="public-value">
        {{ formInfo.channel }}
      </div>
    </div>
    <div class="item-public">
      <div class="public-label">
        所属组织
      </div>
      <div class="public-value">
        {{
          formInfo.orgList &&
            formInfo.orgList.length > 0 &&
            formInfo.orgList[0].orgName
        }}
      </div>
    </div>
    <div class="item-public">
      <div class="public-label">
        客户组织
      </div>
      <div class="public-value">
        {{
          formInfo.customerOrgList &&
            formInfo.customerOrgList.length > 0 &&
            formInfo.customerOrgList[0].orgName
        }}
      </div>
    </div>
    <div class="item-title item-public">
      <div class="public-title">
        <span class="title-border" />营业执照信息
      </div>
    </div>
    <div class="item-public">
      <div class="public-label">
        营业执照法人姓名
      </div>
      <div class="public-value">
        {{ formInfo.licensePersonName || "暂无" }}
      </div>
    </div>
    <div class="item-public">
      <div class="public-label">
        营业执照注册号
      </div>
      <div class="public-value">
        {{ formInfo.licenseRegisterNumber || "暂无" }}
      </div>
    </div>
    <div class="item-public">
      <div class="public-label">
        营业执照企业名称
      </div>
      <div class="public-value">
        {{ formInfo.licenseFirmName || "暂无" }}
      </div>
    </div>
    <div :class="formInfo.licenseImagePath && formInfo.licenseImagePath.length ? '': 'item-public'">
      <div class="public-label">
        营业执照照片
      </div>
      <div :class="formInfo.licenseImagePath && formInfo.licenseImagePath.length ? '': 'public-value'">
        <img
          v-if="formInfo.licenseImagePath && formInfo.licenseImagePath.length"
          class="imageStyle"
          :src="formInfo.licenseImagePath"
          @click="()=>showPerview(formInfo.licenseImagePath)"
        >
        <span v-else>暂无</span>
      </div>
    </div>
    <div v-for="(item, index) in formInfo.contacts">
      <div class="item-title item-public">
        <div class="public-title">
          <span class="title-border" />{{ `联系人${index + 1}信息` }}
        </div>
      </div>
      <div class="item-public">
        <div class="public-label">
          联系人姓名
        </div>
        <div class="public-value">
          {{ item.contactName }}
        </div>
      </div>
      <div class="item-public">
        <div class="public-label">
          联系人电话
        </div>
        <div class="public-value">
          {{ item.contactPhone }}
        </div>
      </div>
    </div>
    <div class="item-title item-public">
      <div class="public-title">
        <span class="title-border" />供货关系
      </div>
    </div>
    <div class="item-public">
      <div class="public-label">
        渠道
      </div>
      <div class="public-value">
        {{
          (formInfo.supplys &&
            formInfo.supplys.length &&
            formInfo.supplys[0].channelName) ||
            "暂无"
        }}
      </div>
    </div>
    <div class="item-public">
      <div class="public-label">
        上级客户
      </div>
      <div class="public-value">
        {{
          (formInfo.supplys &&
            formInfo.supplys.length &&
            formInfo.supplys[0].customerName) ||
            "暂无"
        }}
      </div>
    </div>
    <div class="item-public">
      <div class="public-label">
        业务员姓名
      </div>
      <div class="public-value">
        {{
          (formInfo.supplys &&
            formInfo.supplys.length &&
            formInfo.supplys[0].fullName) ||
            "暂无"
        }}
      </div>
    </div>
    <div class="item-public">
      <div class="public-label">
        业务员岗位
      </div>
      <div class="public-value">
        {{
          (formInfo.supplys &&
            formInfo.supplys.length &&
            formInfo.supplys[0].positionName) ||
            "暂无"
        }}
      </div>
    </div>
  </div>
</template>
<script>
import Taro from "@tarojs/taro";
import "./index.scss";
import request from "@/utils/request";
import UploadImage from "@/components/v-upload-image/index";
export default {
  components: {
    UploadImage,
  },
  props: {
    formState: {
      type: Object,
    },
  },
  data() {
    return {
      formInfo: {},
      channelList: [],
      terminalType: [],
    };
  },
  mounted() {
    this.getInfo();
  },
  methods: {
    /**
     * @description: 获取详情
     */
    getInfo() {
      request
        .get(`/crm-mdm/v1/terminal/terminal/findDetailByTerminalCode`, {
          terminalCode: this.formState.businessFormNo,
        })
        .then((res) => {
          if (res) {
            console.log(res);
            this.formInfo = res;
            this.getLeaveList();
          }
        });
    },
    /**
     * @description: 获取数据字典
     */
    getLeaveList() {
      request
        .get("/crm-mdm/v1/dictionary/dictdata/findContainExtendByConditions", {
          dictTypeCode: "channel",
          pageSize: 20,
        })
        .then((res) => {
          this.channelList = res;
          let index = this.channelList.findIndex(
            (v) => v.dictCode == this.formInfo.channel
          );
          if (index > -1) {
            this.formInfo.channel = this.channelList[index].dictValue;
          }
        });
      request
        .get("/crm-mdm/v1/dictionary/dictdata/findContainExtendByConditions", {
          dictTypeCode: "terminal_type",
          pageSize: 20,
        })
        .then((res) => {
          this.terminalType = res;
          let index = this.terminalType.findIndex(
            (v) => v.dictCode == this.formInfo.terminalType
          );
          if (index > -1) {
            this.formInfo.terminalType = this.terminalType[index].dictValue;
          }
        });
    },
    // 预览图片
    showPerview(item) {
      console.log("item----->", item);
      Taro.previewImage({
        current: item,
        urls: [item],
      });
    },
  },
};
</script>
