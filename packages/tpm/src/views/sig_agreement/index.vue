<!--
 * @Author: 程新智
 * @Date: 2021-09-15 14:12:55
 * @LastEditTime: 2022-11-30 19:08:36
 * @LastEditors: FengJie
 * @Description: In User Settings Edit
 * @FilePath: 
-->
<template>
  <div class="implement-wrap">
    <!-- 基础信息 -->
    <div class="implement-content">
      <div class="form-title">
        基础信息
      </div>
      <div
        class="form-cell form-userName"
      >
        <picker
          mode="selector"
          :range="dealerList"
          range-key="customerName"
          :value="dealerIndex"
          @change="(val) => onRangeChange('superiorCustomerCode','superiorCustomerName', val,'dealerList','dealerIndex')"
        >
          <div class="form_item">
            <at-input
              :editable="false"
              title="陈列品牌"
              type="text"
              required
              placeholder="请选择陈列品牌"
              :value="formValue.superiorCustomerCode?dealerIndex >= 0? dealerList[dealerIndex].customerName:formValue.superiorCustomerName:''"
            />
            <at-icon
              value="chevron-right"
              size="28"
              color="#999999"
            />
          </div>
        </picker>
      </div>
      <div
        class="form-cell form-userName"
      >
        <picker
          mode="selector"
          :range="displayList"
          range-key="productLevelName"
          :value="displayIndex"
          @change="(val) => onRangeChange('productLevelCode','productLevelName', val,'displayList','displayIndex')"
        >
          <div class="form_item">
            <at-input
              :editable="false"
              title="陈列品项"
              type="text"
              required
              placeholder="请选择陈列品项"
              :value="formValue.productLevelCode?displayIndex >= 0? displayList[displayIndex].productLevelName :formValue.productLevelName:''"
            />
            <at-icon
              value="chevron-right"
              size="28"
              color="#999999"
            />
          </div>
        </picker>
      </div>
      <div class="form-cell product-box">
        <view class="product-title">
          陈列产品
        </view>
        <div
          class="product-title"
          @click="addProduct"
        >
          <view
            class="at-icon at-icon-add-circle"
          >
            添加产品
          </view>
        </div>
      </div>
      <div
        class="form-cell form-userName"
      >
        <picker
          mode="selector"
          :range="positionList"
          range-key="dictValue"
          :value="positionIndex"
          @change="(val) => onRangeChange('locationType','locationName', val,'positionList','positionIndex')"
        >
          <div class="form_item">
            <at-input
              :editable="false"
              title="陈列位置"
              type="text"
              required
              placeholder="请选择陈列位置"
              :value="formValue.locationType? positionIndex >= 0? positionList[positionIndex].dictValue :formValue.locationName:''"
            />
            <at-icon
              value="chevron-right"
              size="28"
              color="#999999"
            />
          </div>
        </picker>
      </div>
      <div class="form-cell">
        <at-input
          title="备注"
          type="text"
          required
          :value="formValue.remark"
          :on-change="(val) => onChange('remark', val)"
          placeholder="请输入备注"
        />
      </div>
      <div class="form-cell">
        <at-input
          title="陈列规格"
          type="text"
          required
          :value="formValue.displaySpecification"
          :on-change="(val) => onChange('displaySpecification', val)"
          placeholder="请输入陈列规格"
        />
      </div>
      <div class="form-cell">
        <at-input
          title="陈列件数"
          type="number"
          required
          :value="formValue.displayNumber"
          :on-change="(val) => onChange('displayNumber', val)"
          placeholder="请输入陈列件数"
        />
      </div>
      <div class="form-cell">
        <picker
          mode="date"
          :value="formValue.displayStartDate"
          @change="(val) => onDateChange('displayStartDate', val)"
        >
          <div class="form_item">
            <at-input
              title="开始时间"
              type="text"
              required
              placeholder="请选择开始时间"
              :value="formValue.displayStartDate"
            />
            <at-icon
              value="chevron-right"
              size="28"
              color="#999999"
            />
          </div>
        </picker>
      </div>
      <div class="form-cell">
        <picker
          mode="date"
          :value="formValue.displayEndDate"
          @change="(val) => onDateChange('displayEndDate', val)"
        >
          <div class="form_item">
            <at-input
              title="结束时间"
              type="text"
              required
              placeholder="请选择结束时间"
              :value="formValue.displayEndDate"
            />
            <at-icon
              value="chevron-right"
              size="28"
              color="#999999"
            />
          </div>
        </picker>
      </div>
      <div class="form-cell">
        <at-input
          title="陈列月份"
          type="number"
          required
          :value="formValue.displayMonth"
          :on-change="(val) => onChange('displayMonth', val)"
          placeholder="请输入陈列月份"
        />
      </div>
      <div class="form-cell">
        <at-input
          title="每月支付现金"
          type="number"
          required
          :value="formValue.mothPayAmount"
          :on-change="(val) => onChange('mothPayAmount', val)"
          placeholder="请输入每月支付现金"
        />
      </div>
      <div class="form-cell">
        <at-input
          title="合计奖励现金"
          type="number"
          required
          :value="formValue.totalRewardAmount"
          :on-change="(val) => onChange('totalRewardAmount', val)"
          placeholder="请输入合计奖励现金"
        />
      </div>
      <div class="form-cell">
        <at-input
          title="奖励收款人"
          type="text"
          required
          :value="formValue.rewardPayee"
          :on-change="(val) => onChange('rewardPayee', val)"
          placeholder="请输入奖励收款人"
        />
      </div>
      <div class="form-cell">
        <at-input
          title="联系电话"
          type="phone"
          required
          :value="formValue.contactPhone"
          :on-change="(val) => onChange('contactPhone', val)"
          placeholder="请输入联系电话"
        />
      </div>
    </div>
    <!-- 店主签字 -->
    <div class="implement-content">
      <div class="form-title">
        店主签字
      </div>
      <div
        class="autograph"
        @click="signClick"
      >
        <img
          v-if="formValue.signUrl"
          :src="formValue.signUrl"
        >
      </div>
    </div>
    <!-- 按钮 -->
    <div
      class="implement-btn"
    >
      <!-- <at-button
        v-if="isDisable"
        type="primary"
        :on-click="back"
      >
        返回
      </at-button> -->
      <at-button
        type="primary"
        :on-click="submit"
      >
        确定
      </at-button>
    </div>
    <AtMessage />
    <!-- 店主签字弹框 -->
    <at-modal
      :is-opened="isOpened"
    >
      <at-modal-content>
        <signTemplete
          ref="canvas"
          :canvas-width="400"
          :canvas-height="600" 
          :canvas-backgroung="'#fff'" 
          :stoke-color="'#000'" 
          :line-width="1"
          :is-opened="isOpened" 
          class="canvas"
        />
      </at-modal-content>
      <at-modal-action>
        <Button
          @click="handleCancel"
        >
          取消
        </Button>
        <Button
          @click="handleConfirm"
        >
          确认
        </Button>
      </at-modal-action>
    </at-modal>
  </div>
</template>

<script>
import Taro from "@tarojs/taro";
import request from "@/utils/request";
import api from "@/api/index";
import { AtMessage } from "taro-ui-vue";
import "./index.scss";
import signTemplete from "../components/sign.vue";
import axios from "axios";

export default {
  components: {
    AtMessage,
    signTemplete,
  },
  data() {
    return {
      isOpened:false,
      files: [],
      // 陈列品牌
      dealerList: [],
      dealerIndex:undefined,
      // 陈列品项
      displayList:[],
      displayIndex:undefined,
      // 陈列位置
      positionList:[],
      positionIndex:undefined,
      // 签名图片链接
      url:'',
      file:null,
      fileList:[],
      formValue: {
        contactPhone:"",
        rewardPayee:"",
        totalRewardAmount:"",
        mothPayAmount:"",
        displayMonth:"",
        displayEndDate:"",
        displayStartDate:"",
        displayNumber:"",
        displaySpecification:"",
        remark:"",
        locationType:"",
        locationName:"",
        productLevelCode:"",
        productLevelName:"",
        superiorCustomerCode:"",
        superiorCustomerName:"",
      },
      isDisable:false
    };
  },
  created(){
    // 接收其它页面传参
    let {
        router: {
            params
        },
    } = Taro.getCurrentInstance();
    params = JSON.parse(params.data);
    this.getDealer(params)
    this.getDisplayLevel()
    this.getPosition()
    // 是否是新增协议
    // if(!params.isDisplay){
      // 查看当前页面有无数据
      if(localStorage.getItem('sigAgreement')){
        // this.isDisable = true
        let _data = JSON.parse(localStorage.getItem('sigAgreement'))
        this.formValue = _data
        // 签名图片
        this.formValue.signUrl = `https://itn-crm3-to.biz-united.com.cn/crm-venus/v1/venus/files/download/${_data.signFileCode}.id`
      }
    // }
  },
  methods: {
    /**
     * 获取陈列位置
    */
    getPosition(){
      request.get(api.getPosition,{
        dictTypeCode:'diplay_place'
      }).then((res)=>{
        this.positionList = res
      })
    },
    /**
     * 获取经销商
    */
    getDealer(params){
      request.get(api.getDealer,{
        codes:params.terminalCode
      }).then((res)=>{
        this.dealerList = res
      })
    },
    /**
     * 获取陈列品项
    */
    getDisplayLevel(){
      request.get(api.getDisplayLevel).then((res)=>{
        this.displayList = res
      })
    },
    /**
     * 提交事件
     */
    submit() {
      // 校验必填数据
      let isTure = true
      //陈列品项
      if(!this.formValue.productLevelCode){
        isTure = false
        return Taro.atMessage({
          message: "请选择陈列品项",
          type: "error",
        });
      }
      //陈列规格
      if(!this.formValue.displaySpecification){
        isTure = false
        return Taro.atMessage({
          message: "请输入陈列规格",
          type: "error",
        });
      }
      //陈列件数
      if(!this.formValue.displayNumber){
        isTure = false
        return Taro.atMessage({
          message: "请输入陈列件数",
          type: "error",
        });
      }
      //开始时间
      if(!this.formValue.displayStartDate){
        isTure = false
        return Taro.atMessage({
          message: "请选择开始时间",
          type: "error",
        });
      }
      //结束时间
      if(!this.formValue.displayEndDate){
        isTure = false
        return Taro.atMessage({
          message: "请选择结束时间",
          type: "error",
        });
      }
      //陈列月份
      if(!this.formValue.displayMonth){
        isTure = false
        return Taro.atMessage({
          message: "请输入陈列月份",
          type: "error",
        });
      }
      //每月支付现金
      if(!this.formValue.mothPayAmount){
        isTure = false
        return Taro.atMessage({
          message: "请输入每月支付现金",
          type: "error",
        });
      }
      //合计奖励现金
      if(!this.formValue.totalRewardAmount){
        isTure = false
        return Taro.atMessage({
          message: "请输入合计奖励现金",
          type: "error",
        });
      }
      //奖励收款人
      if(!this.formValue.rewardPayee){
        isTure = false
        return Taro.atMessage({
          message: "请输入奖励收款人",
          type: "error",
        });
      }
      //联系电话
      if(!this.formValue.contactPhone){
        isTure = false
        return Taro.atMessage({
          message: "请输入联系电话",
          type: "error",
        });
      }
      //陈列品牌
      if(!this.formValue.superiorCustomerCode){
        isTure = false
        return Taro.atMessage({
          message: "请选择陈列品牌",
          type: "error",
        });
      }
      //备注
      if(!this.formValue.remark){
        isTure = false
        return Taro.atMessage({
          message: "请输入备注",
          type: "error",
        });
      }
      //陈列位置
      if(!this.formValue.locationType){
        isTure = false
        return Taro.atMessage({
          message: "请选择陈列位置",
          type: "error",
        });
      }
      //店主签字
      if(!this.formValue.signUrl){
        isTure = false
        return Taro.atMessage({
          message: "请进行店主签字",
          type: "error",
        });
      }

      if(isTure){
        if(!this.formValue.signFileCode){
          this.formValue.signFileCode = this.file.fileCode;
        } 
        // 临时商品数据
        this.formValue.products=[{
          barCode: null,
          baseUnit: null,
          beginDateTime: "2022-10-27 00:00:00",
          enableStatus: "009",
          endDateTime: "2026-10-31 00:00:00",
          id: "c3859fc3eeaffd97bd40dffba2d52c11",
          isShelf: "Y",
          maintenanceIntroduction: true,
          maintenancePicture: true,
          picUrl: null,
          price: 5,
          primaryPictureUrl: null,
          productCode: "6913320",
          productLevelCode: "CPCJ00000121",
          productLevelName: "牙膏",
          productName: "纳美牙膏5378347",
          productType: "standard",
          saleCompany: null,
          saleUnit: "毫升",
          spec: "支"
        }]
        localStorage.setItem('sigAgreement',JSON.stringify(this.formValue))
        Taro.navigateTo({
          url: `views/implement/index`,
        });
      }
    },
    /**
     * 返回上个页面
    */
    back(){
      Taro.navigateTo({
        url: `views/implement/index`,
      });
    },
    /**
     * 普通字段改变回调
     */
    onChange(field, val) {
      this.formValue[field] = val;
    },
    /**
     * 时间选择器回调
     */
     onDateChange(field, val){
      const value = val.detail.value;
      this.formValue[field] = value;
    },
    /**
     * range类型picker选择回调
     */
    onRangeChange(field, name,val,optionsField,valueField){
      this[valueField] = val.detail.value;
      if(field === "superiorCustomerCode"){
        this.formValue[field] = this[optionsField][val.detail.value].customerCode;
        this.formValue[name] = this[optionsField][val.detail.value].customerName;
      }else if(field === "locationType"){
        this.formValue[field] = this[optionsField][val.detail.value].dictCode;
        this.formValue[name] = this[optionsField][val.detail.value].dictValue;
      }else{
        this.formValue[field] = this[optionsField][val.detail.value][field];
        this.formValue[name] = this[optionsField][val.detail.value][name];
      }
    },
    /**
     * 添加产品点击事件
    */
    addProduct(){
      console.log('添加产品');
    },
    /**
     * 店主签字点击事件
    */
   signClick(){
    this.isOpened = true
   },
   /**
    * 签字弹框确认按钮事件
   */
   async handleConfirm(){
    // 获取签字图片信息
    this.url = this.$refs.canvas.save().url;
    this.file = this.$refs.canvas.save().file;
    const formData = new FormData();
    formData.append("file",this.file)
    // 上传签字图片
    axios.post("/crm-venus/v1/venus/files/fileUpload/default", formData).then((res) => {
      console.log('res--->',res);
      if(res.status === 200){
        // 保存数据
        const fileObj = {}
        res.data.data.length && res.data.data.forEach((v) => {
          fileObj.createTime= v.createTime
          fileObj.fileCode= v.id
          fileObj.createAccount=v.createAccount
          fileObj.originalFileName= v.originalFileName
          fileObj.prefix=v.prefix
          fileObj.remark=""
          fileObj.url=`/crm-venus/v1/venus/files/download/${v.id}.id`
        })
        this.file = fileObj
        this.formValue['signUrl'] = `https://itn-crm3-to.biz-united.com.cn${fileObj.url}` 
        this.formValue['signFileCode'] = fileObj.fileCode
        // 关闭弹框并清除签名
        this.handleCancel()
      }else{
        Taro.atMessage({
          message: '上传签字图片失败！',
          type:'error'
        })
      }
    });
   },
   /**
    * 签字弹框取消事件
   */
  handleCancel(){
    this.$refs.canvas.clear();
    this.isOpened = false
  }
  },
};
</script>
