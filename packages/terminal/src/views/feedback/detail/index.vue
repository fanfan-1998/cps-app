<!--
 * @Author: liyang
 * @Date: 2021-08-07 16:42:00
 * @LastEditors: Tang Hao
 * @LastEditTime: 2023-07-28 10:52:37
-->
<template>
  <bm-layout
    class="feedback-detail-wrapper"
    title="意见反馈"
    :header="true"
    :onBack="onBack"
  >
    <view
      class="rule-itme"
      v-if="form.feedbackForm.handleStatus === 'deal_with' && id"
    >
      <view class="title">
        <view class="left">备注</view>
      </view>
      <view class="content">
        <view class="text">{{ form.feedbackForm["remark"] }}</view>
      </view>
    </view>

    <view
      class="rule-itme"
      v-for="(ruleItem, ruleIndex) in rule"
      :key="ruleIndex"
    >
      <view class="title">
        <view class="left"
          ><view
            class="bm-form-required"
            v-if="ruleItem.validate && ruleItem.validate[0].required"
            >*</view
          >{{ ruleItem.title
          }}<view class="remarks" v-if="ruleItem.type === 'imagePicker'"
            >(单张不超过5M，上传数量不超过3张)</view
          ></view
        >
        <view class="right" v-if="ruleItem.field === 'title'"
          >{{ num }}/{{ ruleItem.props.maxlength }}</view
        >
      </view>
      <view class="content">
        <at-textarea
          v-if="ruleItem.type === 'textarea'"
          :value="form.feedbackForm[ruleItem.field]"
          :onChange="(event) => handleChange({ ruleItem, ruleIndex, event })"
          :maxLength="ruleItem.props.maxlength"
          :count="false"
          :placeholder="ruleItem.props.placeholder"
          :disabled="id ? true : false"
        />
        <bm-image-picker
          v-if="ruleItem.type === 'imagePicker'"
          :files="form.feedbackForm[ruleItem.field]"
          :showNum="3"
          :onChange="(event) => handleChange({ ruleItem, ruleIndex, event })"
          :uploadIcon="uploadIcon"
          :maxSize="5"
          :disabled="id ? true : false"
        />
      </view>
    </view>
    <view class="bm-footer-button" v-if="!this.id">
      <view :class="`bm-button bm-button-linear`" @tap="submit"> 提交 </view>
    </view>
  </bm-layout>
</template>

<script>
import Taro from "@tarojs/taro";
import { home } from "@/api";
import request from "@/utils/request";
import "./index.scss";
import { mapState } from "vuex";

export default {
  name: "feedbackDetail",
  data() {
    return {
      uploadIcon: require("../../../assets/images/upload-img@2x.png"),
      data: {},
      id: null,
      rule: [
        // {
        //   type: "textarea",
        //   field: "title",
        //   value: undefined,
        //   title: "意见主题",
        //   validate: [{ required: true, message: "请输入意见主题" }],
        //   props: {
        //     placeholder: "请输入意见主题",
        //     maxlength: 15,
        //   },
        // },
        {
          type: "textarea",
          field: "description",
          value: undefined,
          title: "意见描述",
          // validate: [{ required: true, message: "请输入意见描述" }],
          props: {
            placeholder: "请输入您的宝贵意见",
            maxlength: 200,
          },
        },
        {
          type: "imagePicker",
          field: "pictureAddressList",
          value: undefined,
          title: "照片提交",
          // validate: [{ required: true, message: "请上传图片" }],
          props: {
            placeholder: "请上传图片",
          },
        },
      ],
      num: 0,
      isFirstSubmit: true,
    };
  },
  computed: mapState({
    form: (state) => state.form,
  }),
  created() {
    let {
      router: { params },
    } = Taro.getCurrentInstance();
    if (params.details) {
      this.id = JSON.parse(params.details).id;
    }
    this.getData();
  },
  mounted: function () {},
  methods: {
    // 获取详情数据
    async getData() {
      if (this.id) {
        const res = await request.get(home.FEEDBACK_DETAIL, { id: this.id });
        const _res = res && res !== true ? res : {};
        this.$store.commit("setFeedbackForm", {
          ..._res,
          pictureAddressList: _res.pictureAddressList
            ? _res.pictureAddressList.map((v) => ({ url: v }))
            : [],
        });
        this.setNum(_res.title);
      }
    },
    // 设置标题显示字数
    setNum(string) {
      this.num = string ? string.length : 0;
    },
    // 表单每个控件事件
    handleChange(prames) {
      const { ruleItem, ruleIndex, event } = prames;
      const _event = event.target ? event.target.value : event;
      if (ruleItem.field === "title") {
        this.setNum(_event);
      }
      this.$store.commit("setFeedbackForm", {
        [ruleItem.field]: _event,
      });
    },
    // 表单校验
    regRule(ruleObj = {}) {
      let ruleItem;
      let status = false;
      this.rule.forEach((v) => {
        const validate = v.validate || [];
        const { required, message } = validate[0] || {};
        if (required) {
          if ([undefined, null, ""].includes(ruleObj[v.field])) {
            if (!status) ruleItem = { ...v, message };
            status = true;
          } else {
            // 遍历validate校验规则
            validate.forEach((valItem) => {
              if (
                valItem.pattern &&
                valItem.pattern !== "" &&
                !valItem.pattern.test(ruleObj[v.field])
              ) {
                if (!status) ruleItem = { ...v, message: valItem.message };
                status = true;
              }
            });
          }
        }
      });
      if (ruleItem) {
        const { props, message } = ruleItem;
        Taro.hideLoading()
        Taro.showToast({
          title: message || props?.placeholder,
          icon: "none",
          duration: 3000,
        });
        return false;
      }
      return true;
    },
    async getRequest(par) {
      const res = await request.post(home.FEEDBACK_SUBMIT, par);
      console.log(res);
      // if (res) {
      //   Taro.redirectTo({
      //     url: "/views/feedback/scantips/index",
      //   });
      // }
      Taro.redirectTo({
        url: "/views/feedback/scantips/index",
      });
    },
    // 提交
    async submit() {
      const isSubmit = this.regRule(this.form.feedbackForm);
      const list = this.form.feedbackForm.pictureAddressList || [];
      if (isSubmit) {
        const par = {
          ...this.form.feedbackForm,
          pictureAddressList: list.map((v) => v.url),
          participatorCode: Taro.getStorageSync('terminalVoItem').terminalCode,
          participatorName: Taro.getStorageSync('terminalVoItem').terminalName,
        };
        this.isFirstSubmit && this.getRequest(par);
        this.isFirstSubmit = false;
      }
    },
    onBack() {
      Taro.redirectTo({
        url: "/views/feedback/index?",
      });
    },
  },
};
</script>
