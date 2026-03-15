/*
 * @Author: NeveSto
 * @Date: 2021-09-16 10:47:00
 * @LastEditTime: 2022-11-29 15:48:55
 * @LastEditors: NeveSto
 * @Description: H5 动态表单
 */
import "./index.scss";
import {
  FormInput,
  FormText,
  FormTextArea,
  FormUpload,
  FormSwitch,
  FormSelect,
  FormDatePicker,
  FormHeader,
} from "../index.js";
import { AtButton } from "taro-ui-vue";
import { debounce, showToast } from "@/utils/util";
import request from "@/utils/request";
import Api from "@/api/index.ts";
import md5 from 'js-md5'
import Taro from "@tarojs/taro";
export default {
  components: {
    FormInput,
    FormText,
    FormTextArea,
    FormUpload,
    AtButton,
    FormSelect,
    FormDatePicker,
    FormSwitch,
    FormFormHeader: FormHeader,
  },
  data() {
    return {
      formData: {}, // 需要上传的数据集合
      requestUrl: Api.getFormDynamicFidld, // 获取动态表单地址
      functionCode: "activity_implement_form", // 表单编码
      parentCode: "CRM2020112300000004414", // 父级编码
      customerComponents: [], // 自定义组件
      columens: [], // 表单存在字段
      extralParams: {}, // 额外参数
      submitUrl: Api.activityImplement, // 提交接口
      routeParams: {},
      isView: false,
      getDetailUrl: "/crm-tpm/v1/external/api/findAllById",
      buttonConfig: [
            {
              title: "提交",
              type: "primary",
            },
          ]
    };
  },
  created() {
    this.initForm();
    let {
      router: { params },
    } = Taro.getCurrentInstance();
    this.routeParams = params.data ? JSON.parse(params.data) : {};
    this.isView = this.routeParams.pageType === 'VIEW'
  },
  methods: {
    // 初始化表单数值
    initFormData(dynamicFields) {
      dynamicFields.forEach((e) => {
        e = this.setValue(e);
      });
    },
    // 循环设置初始值
    setValue(e) {
      // 照片初始为数组
      // if (e.type == 'FormUpload') {
      //     this.formData[e.field] = []
      // }
      // 回显设置初始值
      // if (e.field == 'colsed') {
      //     this.formData[e.field] = true
      // }
      // if (e.field == 'payType') {
      //     this.formData[e.field] = '2'
      // }
      //  if (e.type == 'FormFormHeader') {
      //         e.borderColor = '#6190e8'
      //  }
      // 校验规则
      //  if (e.field == 'costTypeCategoryCode') {
      //     e.validate = new RegExp("^[0-9]*$")
      //  }
      return e;
    },
    // 提交 通过index 判断当前操作类型
    submit: debounce(function (index) {
      console.error(this.formData, "提交前");
      let params = Object.assign(this.extralParams, this.formData, {
        parentCode: this.parentCode, // 表单所属的父级菜单必传
        dynamicKey: this.functionCode
      });
      if (!this.validateFormData()) return false;
      params = this.beforeSetData(params);
      if (index == 0) {
        let method = 'post'
        if (this.routeParams.id) {
          params.id  = this.routeParams.id
          method = 'patch'
        }
        request[method](this.submitUrl, params).then((res) => {
          if (res) {
            this.afterAddSuccess(index);
            showToast("操作成功");
          }
        });
      }
    }, 500),
    //  提交前处理数据
    beforeSetData(params) {
      return params;
    },
    // 验证是否是必填及输入正确性
    validateFormData() {
      let flag = true;
      try {
        this.columens.forEach((e) => {
          if (e.required && !this.formData[e.field]) {
            throw `${e.title}不能为空`;
          }
          if (e.validate && !e.validate.test(this.formData[e.field])) {
            throw `${e.title}输入格式不正确`;
          }
        });
      } catch (error) {
        flag = false;
        showToast(error);
      }
      return flag;
    },
    // 初始化表单
    initForm() {
      request
        .get(this.requestUrl, {
          functionCode: this.functionCode,
          parentCode: this.parentCode,
        })
        .then(async (res) => {
          this.columens = res.map((e) => {
            return {
              ...e,
              isNeedExplain: e.type == "upload",
              type: `Form${e.type[0].toUpperCase() + e.type.substr(1)}`,
            };
          });
          this.initFormData(this.columens);
          if (this.routeParams.id) {
            await this.getDetailById();
          }
        });
    },
    // 获取表单详情并回显
    async getDetailById() {
      const nonce = Math.floor(
        (Math.random() + Math.floor(Math.random() * 9 + 1)) * Math.pow(10, 10 - 1)
      );
      const timestamp = new Date().getTime();
      const a = "test_key";
      const b = "9b5991cc5902c8f37bbb6fe166a8f8712";
      let detail = await request.get(this.getDetailUrl, {
        id: this.routeParams.id,
      },{
        header: {
          appkey: a,
          nonce,
          timestamp,
          signature: md5(
            `appkey=${a}&appsecret=${b}&nonce=${nonce}&timestamp=${timestamp}`
          ),
        },
      });
      detail = this.afterGetDetailAction(detail)
      this.formData = Object.assign(this.formData, detail);
      console.error('获取详情后:', this.formData)
      this.$forceUpdate()
    },
    // 获取表单后对数据操作
    afterGetDetailAction(data) {
      if (data.fileVos) {
        data.imgVos = []
        data.videoVos = []
        data.fileVos.forEach(e => {
          if (e.activityFileType == '1') {
            data.imgVos.push(
              {
                remark : "图片",
                 url :e.activityFileUrl,
              }
            )
          } else {
            data.videoVos.push(
              {
                remark :  e.activityFileRemark,
                 url :e.activityFileUrl,
              }
            )
          }
        })
      }
      return data
    },
    // 操作成功后动作
    afterAddSuccess(index) {
      console.log(index);
    },
    // 接收组件回传的值
    setData: debounce(function (obj) {
      this.$set(this.formData, obj.field, obj.value);
      console.error(this.formData, "this.formData");
    }, 200),
  }
};
