<!--
 * @Author: 李洋
 * @Date: 2021-08-02 16:32:30
 * @LastEditors: liyang
 * @LastEditTime: 2021-12-01 14:49:47
 * @Description: 新终端注册
-->

<template>
  <bm-layout
    class="register-wrapper"
    title="新终端注册"
    :header="true"
    :onBack="onBack"
  >
    <view class="register-box" v-if="!examineStatus">
      <view class="register">
        <view class="register-form bm-form" v-if="btnName === '下一步'">
          <bm-title title="请输入您的基本信息">
            <view class="bm-list">
              <bm-list-item
                :icon="item.icon"
                v-for="(item, index) in rule"
                :key="index"
                :lineType="
                  index !== 1 && rule.length !== index + 1 ? 'solid' : ''
                "
                :rightLineType="index === 1 ? 'dashed' : ''"
              >
                <input
                  v-if="item.type === 'input'"
                  class="control"
                  :type="item.props.type"
                  :placeholder="item.props.placeholder"
                  :value="app.registers[item.field]"
                  @input="(event) => handleChange({ item, event })"
                />
                <view
                  class="picker"
                  v-if="item.type === 'location'"
                  @tap="goPage"
                >
                  <view class="picker-item">
                    <view
                      class="picker-item-placeholder"
                      v-show="!app.registers[item.field]"
                      >{{ item.props.placeholder }}</view
                    >
                    <view
                      class="picker-item-value"
                      v-show="app.registers[item.field]"
                    >
                      {{ app.registers[item.field] }}
                    </view>
                    <image
                      class="picker-item-icon"
                      src="../../assets/images/register/location@2x.png"
                    />
                  </view>
                </view>
              </bm-list-item>
            </view>
          </bm-title>
        </view>
        <bm-perfect
          v-if="btnName !== '下一步'"
          :prames="app.registers"
          :onChange="perfectChange"
          :rule="perfectRule"
        />
      </view>
      <view class="footer">
        <view class="bm-button bm-button-linear" @tap="submit">
          {{ btnName }}
        </view>
      </view>
      <bm-modal
        title="提示"
        :visible="visibleOne"
        :height="148"
        :closable="false"
        okText="成为渠道分利终端"
        :onCancel="() => onModal('one', 0)"
        :onOk="() => onModal('one', 1)"
        content="经校验,您的终端信息已录入系统,无需再次提交注册申请"
      />
      <bm-modal
        title="提示"
        :visible="visibleTwo"
        :height="148"
        :closable="false"
        :isCancelText="false"
        :onOk="() => onModal('two', 1)"
        content="经校验,您已是渠道分利终端,无需再次提交注册申请"
      />
      <bm-toast
        :isOpened="success"
        text="提交成功"
        status="success"
        :duration="2000"
        :image="image"
        hasMask
        :onClose="onCloseToast"
      />
    </view>
    <bm-examine v-else :value="examineData" />
  </bm-layout>
</template>
<script lang="ts">
import Taro from "@tarojs/taro";
import Perfect from "./components/perfect/index.vue";
import Examine from "./components/examine/index.vue";
import mixins from "./mixins";
import "./index.scss";
import request from "../../utils/request";
import { login } from "../../api";
import perfectRule from "./components/perfect/define";

export default {
  name: "Forgotpassword",
  mixins: [mixins],
  components: {
    "bm-perfect": Perfect,
    "bm-examine": Examine,
  },
  data() {
    return {
      image: require("../../assets/images/register/success@2x.png"),
      title: "找回密码",
      resultType: "", // 验证结果(1.注册终端 2.加入分利终端 3.已存在)
      btnName: "下一步",
      // btnName: "提交审核",
      visibleOne: false, // 提示1
      visibleTwo: false, // 提示2
      // 基本信息规则
      rule: [
        {
          type: "input",
          field: "terminalName",
          value: undefined,
          validate: [{ required: true, message: "请输入终端门店名称" }],
          icon: "bm-terminal-line",
          props: {
            type: "text",
            placeholder: "请输入终端门店名称",
          },
        },
        {
          type: "input",
          field: "registrationNumber",
          value: undefined,
          icon: "bm-business-license",
          props: {
            type: "text",
            placeholder: "请输入营业执照注册号",
          },
        },
        {
          type: "location",
          field: "poiPlace",
          value: undefined,
          label: null,
          icon: "bm-location",
          props: {
            placeholder: "点击获取终端门店位置",
          },
        },
        {
          type: "input",
          field: "poiaddress",
          value: undefined,
          icon: "",
          props: {
            type: "text",
            placeholder: "详细地址（可手动修改）",
          },
        }
      ],
      // 完善信息规则
      perfectRule: perfectRule,
      perfects: {},
      // 提交成功状态
      success: false,
      // 提交审核结果
      examineStatus: false,
      // 审核结果数据
      examineData: {},
      // 终端渠道数据字典
      ternminalChannel: [],
      //成为渠道分利终端提交数据
      registersOne: {}
    };
  },
  created() {
    this.getDictData();
  },
  mounted() {},
  methods: {
    async getDictData() {
      this.ternminalChannel = await this.$store.dispatch("dict/getDictData", {
        dictTypeCode: "channel",
      });
      const newRes = [];
      this.ternminalChannel.forEach((v) => {
        newRes.push(v.label);
      });
      this.perfectRule = perfectRule.map((item: any) => {
        if (item.name === "infoOne") {
          item.rule = item.rule.map((v) => {
            if (v.field === "channel") {
              v.props.dataSource = newRes;
            }
            return v;
          });
        }
        return item;
      });
    },
    handleChange(prames) {
      const { item, event } = prames;
      this.$store.commit("setRegisters", {
        [item.field]: event.target ? event.target.value : event,
      });
    },
    onModal(type, show) {
      if (type === "one") {
        this.visibleOne = false;
        if (show) {
          // 校验成为渠道分利终端
          this.create(this.registersOne).then((res) => {
            console.log("校验成为渠道分利终端>>>>", res);
            if (res) {
              Taro.redirectTo({
                url: "/views/login/index",
              });
            }
          });
        }
      } else {
        this.visibleTwo = false;
      }
    },
    // 创建渠道终端
    create(par = {}) {
      return request.post(login.REGISTER_SIGNUP, { ...this.app.registers, ...par });
    },
    async submit() {
      if (this.btnName === "下一步") {
        const {
          location,
          terminalAddress,
          latitude,
          longitude,
          terminalName,
          registrationNumber,
        } = this.app.registers;
        let par = {
          terminalName,
          registrationNumber,
          latitude,
          longitude,
          terminalAddress,
          location,
        };
        // 点击【下一步】按钮时，系统根据营业执照注册号校验此终端是否已经存在于终端列表
        const res: any = await request.post(login.REGISTER_VALIDATE, par);
        if (res) {
          this.registersOne = { ...this.app.registers, ...res };
          this.$store.commit("setRegisters", { ...res, ...this.app.registers });
          if (res.resultType == "1") {
            this.btnName = "提交审核";
          }
          if (res.resultType == "2") {
            this.visibleOne = true;
          }
          if (res.resultType == "3") {
            this.visibleTwo = true;
          }
        }
        return;
      }
      if (this.btnName === "提交审核") {
        // 完善信息提交审核
        const isSubmit = this.getSubmitData(this.perfects);
        const { channel, shopSign, businessLicense,contactPersonName, contactPersonPhone, code } = this.app.registers;
        if (isSubmit) {
          const res: any = await await request.post(login.REGISTER_SAVE, {
            ...this.app.registers,
            channel: this.ternminalChannel.find(v => v.label === channel)?.value,
            shopSignPath: shopSign[0]?.url,
            shopSignFilename: "",
            businessLicensePath: businessLicense[0]?.url,
            businessLicenseFilename: "",
            contactPersons: [{contactPersonName, contactPersonPhone, code}],
            businessLicense: undefined,
            shopSign: undefined,
            poiPlace: undefined,
            poiaddress: undefined
          });
          if (res) {
            this.success = true;
            const examineData = await request.get(login.REGISTER_FIND, {
              openId: res.openId || "123456",
            });
            const _examineData: any = examineData || {};
            console.log("examineData", _examineData);
            if (examineData) {
              const contactPersons = _examineData.contactPersons || [{}];
              this.examineData = {
                ..._examineData,
                ...contactPersons[0],
              };
            }
          }
        }
        return;
      }
    },
    // 提交成功后触发
    onCloseToast() {
      console.log("提交成功后触发");
      this.success = false;
      this.examineStatus = true;
    },
    perfectChange(e) {
      this.perfects = e;
    },
    goPage() {
      Taro.navigateTo({
        url: "/views/location/index",
      });
    },
    onBack() {
      Taro.redirectTo({
        url: "/views/login/index",
      });
    },
  },
};
</script>
