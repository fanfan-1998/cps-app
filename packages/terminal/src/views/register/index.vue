<!--
 * @Author: 李洋
 * @Date: 2021-08-02 16:32:30
 * @LastEditors: Tang Hao
 * @LastEditTime: 2024-02-28 10:58:06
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
        <bm-perfect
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
    <!-- <bm-examine v-else :value="examineData" /> -->
  </bm-layout>
</template>
<script lang="ts">
import Taro from "@tarojs/taro";
import Perfect from "./components/perfect/index.vue";
// import Examine from "./components/examine/index.vue";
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
    // "bm-examine": Examine,
  },
  data() {
    return {
      image: process.env.IMAGES_BASE_URL +
        "/register/success@2x.png",
      resultType: "", // 验证结果(1.注册终端 2.加入分利终端 3.已存在)
      btnName: "下一步",
      // btnName: "提交审核",
      visibleOne: false, // 提示1
      visibleTwo: false, // 提示2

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
      registersOne: {},
      // 终端类型
      terminalType: [],
      // 所属组织
      orgList: [],
      // 客户组织
      customerOrgList: [],
      // 是否扫邀请码
      isInvitation: false,
      // 邀请码
      invitationCode: "",
      // 有效期为100年的jwt
      jwt: "eyJ6aXAiOiJHWklQIiwia2lkIjoiMTgyMjQwOTA5OTYiLCJ0eXAiOiJ1IiwidGVuYW50Q29kZSI6ImRlZmF1bHQiLCJhbGciOiJIUzUxMiJ9.H4sIAAAAAAAAAIVRTUvEMBD9L3PuIf2wm_a6J0FkQUFQREIz7RaySUlTdFkW9KZH8eJFRDwKevLg7sE_Y3fxX5jYXVEUzGny3mTee5kJNDXqUuYK0gkoXWyzEUIKi9Ob9vX5_f62vToDD4QqSrk7rizle6AqlJscUtkIYTkmi4YVuL5rJbCvONaQHkB_sEOID4ceGJRMGkfY8Rxz1ghjJ2tk4ofmcn6-fHhqH-8WFy9vs1l7eW27KlbXx0pbTSBhliRxxhjneR4jcpKEIaE-4b0IMxa7blWbLwf7ewEJQhIHG-Tz-JFzk2s16vJ0pkuO0pRm3GHQuClDJV3t0yCISEKsqkXtF60yEIsR6tJ1iqsUW8Q_iiyUDUvBNcrB_2bWfu3rPxo8YFmmGml-eXGrk53qd2LqAZ5UdlMxpUGP0iSefgD3-ptk5wEAAA.QAF1YuaOjHXCCCYDX9Zd1LsK-2IssfabbngTl7m0raJAczChxP1eC2udtWHqO9eYQ4CnD9q4Ztiv4UibfDn6pw",
    };
  },
  onLoad(params) {
    console.log("onLoad监听页面加载", params);
    const { q } = params;
    // 扫邀请码码跳转进来的
    if (q) {
      this.isInvitation = true;
      const qurry = this.getParams(decodeURIComponent(q));
      this.invitationCode = qurry.id;
    }
  },
  created() {
    this.getDictData();
  },
  mounted() {
    this.handleInitRuleValue()
  },
  methods: {
    getDictData() {
      Taro.showLoading({
        title: "加载中...",
        mask: true,
      });
      const p1 = request.get(
        "/crm-mdm/v1/dictionary/dictdata/findContainExtendByConditions",
        {
          dictTypeCode: "channel",
        }
      );
      const p2 = request.get(
        "/crm-mdm/v1/dictionary/dictdata/findContainExtendByConditions",
        {
          dictTypeCode: "terminal_type",
        }
      );
      // const p3 = request.get(
      //   "/crm-mdm/v1/org/orgTree/findByOrgNameStruTree?enableStatus=009"
      // );
      const p4 = request.get("/crm-mdm/v1/customerOrg/tree?enableStatus=009");
      Promise.all([p1, p2, p4])
        .then((response) => {
          this.ternminalChannel = response[0];
          this.terminalType = response[1];
          this.orgList = this.handleDataFlat(response[2]);
          this.customerOrgList = this.handleDataFlat(response[3]);
          //
          const infoOne = this.perfectRule.find(
            (item) => item.name === "infoOne"
          ).rule;
          // 终端渠道 赋值
          const channel = infoOne.find((c) => c.field === "channel");
          channel.props.dataSource = this.ternminalChannel.map(
            (v) => v.dictValue
          );
          // 终端渠道 赋值
          const terminalType = infoOne.find((c) => c.field === "terminalType");
          terminalType.props.dataSource = this.terminalType.map(
            (v) => v.dictValue
          );
          // 组织 赋值
          const orgCode = infoOne.find((c) => c.field === "orgCode");
          orgCode.props.dataSource = this.orgList.map((v) => v.orgName);
          // 客户组织 赋值
          const customerOrgCode = infoOne.find(
            (c) => c.field === "customerOrgCode"
          );
          customerOrgCode.props.dataSource = this.customerOrgList.map(
            (v) => v.name
          );
          Taro.hideLoading();
        })
        .catch((err) => {
          Taro.hideLoading();
        });
    },
    onModal(type, show) {
      if (type === "one") {
        this.visibleOne = false;
        if (show) {
          // 校验成为渠道分利终端
          this.create(this.registersOne).then((res) => {
            if (res) {
              Taro.redirectTo({
                url: "/pages/login/index",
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
      return request.post(login.REGISTER_SIGNUP, {
        ...this.app.registers,
        ...par,
      });
    },
    async submit() {
      // const isSubmit = this.getSubmitData(this.perfects);
      // if (!isSubmit) {
      //   return;
      // }



      Taro.redirectTo({
        url: "/views/register/page/completeInformation/index",
      });

      let rules: any[] = [...this.perfects[0].rule];
      let data: any = {};
      rules.forEach((rule) => {
        data[rule.field] = rule.value;
      });

      Taro.setStorageSync('registerTerminal', data)
      // console.log(data);
      return

      // 处理联系人
      const contact: any[] = [...this.perfects[1].rule];
      let contacts: any = {};
      contact.forEach((rule) => {
        contacts[rule.field] = rule.value;
      });
      contacts.contactMain = true;
      data.contacts = [contacts];
      // 处理图片
      data.licenseImagePath = data.licenseImagePath.length
        ? data.licenseImagePath[0].id
        : "";
      data.shopImagePath = data.shopImagePath.length
        ? data.shopImagePath[0].id
        : "";
      // 处理数据
      // 为简化流程，注释内容 start
      // if (data.terminalType.length) {
      //   const terminalType = this.terminalType.find(
      //     (e) => e.dictValue === data.terminalType
      //   );
      //   data.terminalType = terminalType ? terminalType.dictCode : "";
      // }
      // if (data.channel.length) {
      //   const channel = this.ternminalChannel.find(
      //     (e) => e.dictValue === data.channel
      //   );
      //   data.channel = channel ? channel.dictCode : "";
      // }
      // if (data.orgCode.length) {
      //   const orgCode = this.orgList.find((e) => e.orgName === data.orgCode);
      //   data.orgCode = orgCode ? orgCode.orgCode : "";
      //   data.orgList = orgCode
      //     ? [
      //         {
      //           orgCode: orgCode.orgCode,
      //           orgName: orgCode.orgName,
      //         },
      //       ]
      //     : [];
      // }
      // if (data.customerOrgCode.length) {
      //   const customerOrgCode = this.customerOrgList.find(
      //     (e) => e.name === data.customerOrgCode
      //   );
      //   data.customerOrgCode = customerOrgCode ? customerOrgCode.code : "";
      //   data.customerOrgList = customerOrgCode
      //     ? [
      //         {
      //           orgCode: customerOrgCode.code,
      //           orgName: customerOrgCode.name,
      //         },
      //       ]
      //     : [];
      // }
      // 为简化流程，注释内容 end

      // 邀请码注册的终端
      if (this.isInvitation) {
        data.sourceType = "user_guide";
        data.sourceValue = this.invitationCode;
      }
      // 自动审批流程
      data.processBusiness = {
        filesCodes: null,
        processKey: "LCHZ2023060100000023",
        processTitle:
          "bm00001测试终端0001140发人123456789企业名称四川省成都市ab7bcd3e-1c9b-4b6e-a718-15c51338e2c3031657d2-2d1e-4f0c-9a1d-6cc146704940",
        remark: null,
        userName: "admin",
      };

      // 一下字段为简化流程 默认参数
      data.terminalType = "1";
      data.channel = "40";
      data.orgList = [
        {
          orgCode: "ZH00001489",
          orgName: "中国石油",
        },
      ];
      data.customerOrgList = [
        {
          orgCode: "KHZZ2023051200000027",
          orgName: "cps组织",
        },
      ];
      Taro.showLoading({
        title: "提交中...",
        mask: true,
      });
      try {
        const res: any = await request.post(login.REGISTER_SUBMIT_AUDIT, data, {
          header: {
            jwt: this.jwt,
          },
        });
        if (res) {
          this.success = true;
          setTimeout(() => {
            this.onBack();
          }, 2000);
        }
        Taro.hideLoading();
      } catch (e) {
        Taro.hideLoading();
        Taro.showToast({
          title: e.message,
          icon: "none",
          duration: 3000,
        });
      }
    },
    // 提交成功后触发
    onCloseToast() {
      this.success = false;
      this.examineStatus = true;
    },
    perfectChange(e) {
      this.perfects = e;
    },
    onBack() {
      Taro.redirectTo({
        url: "/pages/login/index",
      });
    },
    handleDataFlat(data) {
      const newArr = data.reduce((pre, curr) => {
        return pre.concat(
          curr.children && curr.children.length
            ? this.handleDataFlat(curr.children)
            : curr
        );
      }, []);
      return newArr;
    },
    getParams(url) {
      let query = url.substr(url.indexOf("?")); //获取url中"?"符后的字串
      let obj = new Object();
      if (query.indexOf("?") != -1) {
        let str = query.substr(1);
        let strs = str.split("&");
        for (let i = 0; i < strs.length; i++) {
          obj[strs[i].split("=")[0]] = decodeURI(strs[i].split("=")[1]);
        }
      }
      return obj;
    },
    handleInitRuleValue() {
      const fields = [
        'licenseImagePath',
        'shopImagePath',
      ]
      this.perfectRule.forEach(rule => {
        rule.rule.forEach(item => {
          if (fields.includes(item.field)) {
            item.value = []
          } else {
            item.value = ''
          }
        })
      })
    }
  },
};
</script>
