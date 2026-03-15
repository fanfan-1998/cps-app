<!--
 * @Author: 程新智
 * @Date: 2021-09-15 14:12:55
 * @LastEditTime: 2022-11-30 18:56:37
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
      <div class="form-cell">
        <div class="form-cell">
          <at-input
            name="posName"
            title="活动名称"
            type="text"
            disabled
            :value="basicsInfo.actionName"
            placeholder="请输入活动名称"
          />
        </div>
      </div>
      <div class="form-cell">
        <div class="form-cell">
          <at-input
            name="posName"
            title="活动时间"
            disabled
            type="text"
            :value="basicsInfo.actionStartTime+ ' 至 ' +basicsInfo.actionEndTime"
            placeholder="请输入活动时间"
          />
        </div>
      </div>
      <div class="form-cell">
        <div class="form-cell">
          <at-input
            name="posName"
            title="终端名称"
            disabled
            type="text"
            :value="basicsInfo.terminalName"
            placeholder="请输入终端名称"
          />
        </div>
      </div>
      <div class="form-cell">
        <div class="form-cell">
          <at-input
            name="posName"
            title="活动描述"
            disabled
            type="text"
            :value="basicsInfo.actionDescribe"
            placeholder="请输入活动描述"
          />
        </div>
      </div>
      <div class="form-cell">
        <div class="form-cell">
          <at-input
            name="posName"
            title="支付方式"
            disabled
            type="text"
            :value="basicsInfo.payTypeName"
            placeholder="请输入支付方式"
          />
        </div>
      </div>
    </div>
    <!-- 活动字段采集 -->
    <div class="implement-content">
      <div class="form-title">
        活动字段采集
      </div>
      <div
        v-for="(item,inx) in dynamicData"
        :key="inx"
      >
        <formTemplete
          :item="item"
          @change="fieldChange"
        />
      </div>
    </div>
    <!-- 陈列协议 -->
    <div class="implement-content">
      <div class="content-block">
        <view class="content-block-title">
          陈列协议
        </view>
        <at-tag
          type="primary"
          size="small"
          :on-click="()=>sigAgreement(true,null)"
        >
          点击签属协议
        </at-tag>
        <!-- <at-tag
          v-else
          type="primary"
          size="small"
          :on-click="sigAgreement"
        >
          点击查看协议
        </at-tag> -->
      </div>
      <div v-if="displayProtocols.length">
        <div
          v-for="(data,inx) in displayProtocols"
          :key="inx"
          class="fileDetail"
        >
          <div>
            <span>
              采集数据{{ inx + 1 }}
            </span>
            <!-- <span></span> -->
          </div>
          <div>
            <span>
              执行人：{{ data.createName }}
            </span>
            <!-- <span>{{}}</span> -->
          </div>
          <div>
            <span>
              执行时间：{{ data.createTime }}
            </span>
            <span class="btn-detail">
              <at-tag
                type="primary"
                size="small"
                :on-click="()=>sigAgreement(false,inx)"
              >
                查看详情
              </at-tag>
            </span>
          </div>
        </div>
      </div>
    </div>
    <!-- 活动数据采集 -->
    <div class="implement-content">
      <div class="content-block">
        <view class="content-block-title">
          活动数据采集
        </view>
        <at-tag
          type="primary"
          size="small"
          :on-click="()=>collection(true,null)"
        >
          点击采集
        </at-tag>
      </div>
      <div v-if="activitiesDetailCollects.length">
        <div
          v-for="(data,inx) in activitiesDetailCollects"
          :key="inx"
          class="fileDetail"
        >
          <div>
            <span>
              采集数据{{ inx + 1 }}
            </span>
            <!-- <span></span> -->
          </div>
          <div>
            <span>
              执行人：{{ data.createName }}
            </span>
            <!-- <span>{{}}</span> -->
          </div>
          <div>
            <span>
              执行时间：{{ data.createTime }}
            </span>
            <span class="btn-detail">
              <at-tag
                type="primary"
                size="small"
                :on-click="()=>collection(false,inx)"
              >
                查看详情
              </at-tag>
            </span>
          </div>
        </div>
      </div>
    </div>
    <!-- 按钮 -->
    <div class="submit-btn">
      <at-button
        circle
        type="primary"
        :on-click="submit"
      >
        提交
      </at-button>
    </div>
    <AtMessage />
  </div>
</template>

<script>
import Taro from "@tarojs/taro";
import request from "@/utils/request";
import {cloneDeep} from "@/utils/util.js";
import api from "@/api/index";
import "./index.scss";
import formTemplete from "../components/form_templete.vue"
import { AtMessage } from "taro-ui-vue";

export default {
  components: {
    formTemplete,
    AtMessage
  },
  data() {
    return {
      formValue:{},//动态表单数据
      basicsInfo:{},//基础信息
      dynamicData:[],//动态表单数据
      dynamicForm:{},
      newDynamicData:[],//深克隆数据
      params:{},//保存参数
      displayAgreement:{},//陈列协议数据
      displayProtocols:[],
      isDisplay:false,//是否有陈列协议
      isFile:false,//是否有数据采集
      activitiesDetailCollects:[],//活动数据采集
      dataAcquisition:{}
    };
  },
   mounted() {
    // 从活动页面传参到本页面
    let {
        router: {
            params
        },
    } = Taro.getCurrentInstance();
    params = JSON.parse(params.data);
    this.params = params
    this.getTpmActDetailByActDetailCode(params);
    // 获取本地保存数据
    // 陈列协议数据
    if(localStorage.getItem('sigAgreement')){
      this.displayAgreement = JSON.parse(localStorage.getItem('sigAgreement'))
    }
    // 数据采集
    if(localStorage.getItem('collection')){
      this.dataAcquisition = {
        ...JSON.parse(localStorage.getItem('collection')),
        terminalCode:this.params.terminalCode,
        terminalName:this.params.terminalName,
        activitiesCode: this.params.actionCode,
        activitiesName:this.params.actionName,
        activitiesDetailCode: this.params.actionDetailCode,
        isNew: true,
      }
    }
  },
  methods: {
    /**
     * 获取详情数据
    */
    async getTpmActDetailByActDetailCode(params){
      const res = await request.get(api.getTpmActDetailByActDetailCode,params)
      const {
        basicInfo,//基础信息
        fieldsCollectTemplateStruct:{dynamicFields},// 动态表单
        fieldsCollectTemplates,//动态表单，维护字段
        displayProtocols,// 陈列协议
        activitiesDetailCollects,// 数据采集
      } = res
      // 基本信息
      this.basicsInfo = basicInfo || {}

      // 当有详情数据时，组装动态表单字段值
      // let newObj = {}
      // if(fieldsCollectTemplates.length){
      //   fieldsCollectTemplates.forEach((v)=>{
      //     newObj = v.items[v.code]
      //   })
      // }
      // 组装陈列协议数据
      if(displayProtocols.length){
        this.isDisplay = true
        this.displayProtocols = displayProtocols
        // this.displayAgreement = displayProtocols[0]
      }
      // 组装数据采集
      if(activitiesDetailCollects.length){
        this.isFile = true
        this.activitiesDetailCollects = activitiesDetailCollects
      }

      // 动态表单
      // if(dynamicFields.length){
      //   this.dynamicData = dynamicFields.map((val)=>{
      //     val.value = null
      //     return val
      // })
      // }
      // 活动字段采集
      if(localStorage.getItem('field')){
        this.dynamicData = JSON.parse(localStorage.getItem('field'))
      }else{
        this.dynamicData =res.fieldsCollectTemplateStruct.dynamicFields
      }
      this.dynamicForm = res.fieldsCollectTemplateStruct || {}

      
    },
    /**
     * 提交事件
     */
    submit() {
      // 组装动态表单数据
      const fieldsCollectTemplates = []
      const _data = {}
      const _obj = {
        items:{
          data:{}
        }
      }
      this.dynamicData.length&&this.dynamicData.forEach((val)=>{
        _data[val.fieldCode] = val.value
      })
      _data.dynamicFormCode = this.dynamicForm.dynamicFormCode
      _obj.items.data = _data
      _obj.dynamicFormCode = this.dynamicForm.dynamicFormCode
      fieldsCollectTemplates.push(_obj)
      // 陈列协议数据
      if(Object.keys(this.displayAgreement).length === 0){
        // this.displayProtocols.push(this.displayAgreement)
        return Taro.atMessage({
          message: "请提交陈列协议！",
          type: "error",
        });
      }
      // 数据采集
      if(Object.keys(this.dataAcquisition).length === 0){
        // this.activitiesDetailCollects.push(this.dataAcquisition)
        return Taro.atMessage({
          message: "请进行数据采集！",
          type: "error",
        });
      }
      // 提交数据
      const data = {
        fieldsCollectTemplates,
        fieldsCollectTemplateStruct:this.dynamicForm,
        basicInfo:this.basicsInfo,
        dynamicFormCode:'dynamicFormOperationStrategyForActionTpmModel',
        stepFormOrNot: false,
        parentCode: this.params.actionDetailCode,
        displayProtocols:[this.displayAgreement],
        activitiesDetailCollects:[this.dataAcquisition]
      }
      // 提交请求
      request.post(api.createForm,data).then((res)=>{
        if(res){
          Taro.navigateTo({
            url: `pages/index/index`,
          });
          localStorage.removeItem('sigAgreement')
          localStorage.removeItem('field')
          localStorage.removeItem('collection')
        }else {
          return Taro.atMessage({
            message: "提交表单失败！",
            type: "error",
          });
        }
      })
      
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
      if (field === "beginTime") {
        this.formValue.timeInfoList[0].timeStr = value;
      } else {
        this.formValue.timeInfoList[1].timeStr = value;
      }

    },
    /**
     * range类型picker选择回调
     */
    onRangeChange(field, val,optionsField,valueField){
      this[valueField] = val.detail.value;
      this.formValue[field] = this[optionsField][val.detail.value].dictCode;
    },
    /**
     * 图片上传回调
     */
    onFileChange({ fileList }) {
      this.files = fileList;
      this.formValue.pictureList = fileList
    },
    /**
      * 陈列协议点击事件
    */
    sigAgreement(bool,inx){
      this.params.isDisplay = bool
      // 如果是查看详情设置localStorage
      // if(inx !== null){
      //   localStorage.setItem('sigAgreement',JSON.stringify(this.displayProtocols[inx]))
      // }
      // 组装传递参数
      const dataParams = JSON.stringify(this.params)
      Taro.navigateTo({
        url: `views/sig_agreement/index?data=${dataParams}`,
      });
    },
    /**
     * 活动数据采集点击事件
    */
    collection(bool,inx){
      this.params.isFile = bool
      // 如果是查看详情设置localStorage
      // if(inx !==null){
      //   const _files = this.activitiesDetailCollects[inx].detailCollectFiles.map((val)=>{
      //     val.fileCode ? val.url = `https://itn-crm3-to.biz-united.com.cn/crm-venus/v1/venus/files/download/${val.fileCode}.id` : null;
      //     return val
      //   })
      //   const fileObj = {
      //     remark:this.activitiesDetailCollects[inx].remark,
      //     files:_files
      //   }
      //   const _fileObj = JSON.stringify(fileObj)
      //   localStorage.setItem('collectionDetail',_fileObj)
      // }
      // 传递参数
      const dataParams = JSON.stringify(this.params)
      Taro.navigateTo({
        url: `views/data_collection/index?data=${dataParams}`,
      });
    },
    /**
     * 活动字段change事件
    */
    fieldChange(){
      this.newDynamicData = cloneDeep(this.dynamicData)
      localStorage.setItem('field',JSON.stringify(this.newDynamicData))
    }
  },
};
</script>
