<!--
 * @Author: 程新智
 * @Date: 2021-09-15 14:12:55
 * @LastEditTime: 2022-11-30 16:15:35
 * @LastEditors: FengJie
 * @Description: In User Settings Edit
 * @FilePath: 
-->
<template>
  <div class="collection-wrap">
    <!-- 陈列照 -->
    <div class="collection-content">
      <div class="activity-title">
        <span>
          <span class="text-color">陈列照</span>（最多上传5张照片）
        </span>
        <span class="text-color">
          示例图片
        </span>
      </div>
      <div class="activity-photo">
        <AtImagePicker
          multiple
          show-add-btn
          :count="5"
          :files="displayFiles"
          :on-change="displayFileChange"
        />
      </div>
    </div>
    <!-- 活动照 -->
    <!-- <div class="collection-content">
      <div class="activity-title">
        <span>
          <span class="text-color">活动照</span>（最多上传5张照片）
        </span>
        <span class="text-color">
          示例图片
        </span>
      </div>
      <div class="activity-photo">
        <AtImagePicker
          multiple
          show-add-btn
          :count="5"
          :files="activityFiles"
          :on-change="activityFileChange"
        />
      </div>
    </div> -->
    <!-- 推广照 -->
    <!-- <div class="collection-content">
      <div class="activity-title">
        <span>
          <span class="text-color">推广照</span>（最多上传5张照片）
        </span>
        <span class="text-color">
          示例图片
        </span>
      </div>
      <div class="activity-photo">
        <AtImagePicker
          multiple
          show-add-btn
          :count="5"
          :files="plugFiles"
          :on-change="plugFileChange"
        />
      </div>
    </div> -->
    <!-- 活动描述 -->
    <div class="collection-content">
      <div class="form-title">
        活动描述
      </div>
      <div class="form-cell">
        <at-textarea
          :value="remark"
          :count="false"
          placeholder="请输入请假理由"
          :on-change="(val) => onChange(val)"
        />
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
// import request from "@/utils/request";
// import { form } from "@/api";
import "./index.scss";
import { AtImagePicker,AtTextarea,AtMessage } from 'taro-ui-vue'
export default {
  components: {
    AtImagePicker,
    AtTextarea,
    AtMessage
  },
  data() {
    return {
      formValue:{},
      activityFiles: [],
      plugFiles:[],
      displayFiles:[],
      remark:'',
      params:{}
    };
  },
  created(){
    // 接收其它页面传参
    let {
        router: {
            params
        },
    } = Taro.getCurrentInstance();
    this.params = JSON.parse(params.data);
    // if(!this.params.isFile){
      // 查看当前页面有无数据
      if(localStorage.getItem('collection')){
        // this.isDisable = true
        let newData = JSON.parse(localStorage.getItem('collection'))
        this.remark = newData.remark
        this.displayFiles = newData.detailCollectFiles
      }
    // }
  },
  methods: {
    onChange(val){
      this.remark = val
    },
    /**
     * 提交事件
     */
    submit() {
      let isTure = true
      // if(!this.activityFiles.length){
      //   isTure = false
      //   return Taro.atMessage({
      //     message: "请上传活动照",
      //     type: "error",
      //   });
      // }
      // if(!this.plugFiles.length){
      //   isTure = false
      //   return Taro.atMessage({
      //     message: "请上传推广照",
      //     type: "error",
      //   });
      // }
      if(!this.displayFiles.length){
        isTure = false
        return Taro.atMessage({
          message: "请上传推广照",
          type: "error",
        });
      }
      if(!this.remark){
        isTure = false
        return Taro.atMessage({
          message: "请输入活动描述",
          type: "error",
        });
      }
      if(isTure){
        const value =  {
          // detailCollectFiles:[...this.activityFiles,...this.plugFiles],
          detailCollectFiles:this.displayFiles,
          remark:this.remark
        }
        localStorage.setItem('collection',JSON.stringify(value))
        Taro.navigateTo({
          url: `views/implement/index`,
        });
      }
    },
    /**
     * 活动图片上传回调
     */
    activityFileChange(fileList) {
      this.uplaodFileImg('activity',fileList)
    },
    /**
     * 推广照图片上传回调
    */
    plugFileChange(fileList){
      this.uplaodFileImg('plug',fileList)
    },
    /**
     * 陈列照片上传回调
    */
    displayFileChange(fileList){
      this.uplaodFileImg('display',fileList)
    },
    /**
     * 上传图片到服务器
    */
   async uplaodFileImg(type,files){
    if (files && files.length > 0) {
          await Promise.all(
            files.map(async (e) => {
              console.log('e',e);
              await Taro.uploadFile({
                url: "/crm-venus/v1/venus/files/fileUpload/collection",
                filePath: e.file.path,
                fileName: e.file.originalFileObj.name,
                name: "file",
                success: (res) => {
                  const { data } = JSON.parse(res.data) || {};
                  let _data = data || [];
                  _data = _data.map((v) => {
                    return {
                      createTime: v.createTime,
                      fileCode: v.id,
                      createAccount: v.createAccount,
                      originalFileName: v.originalFileName,
                      prefix: v.prefix,
                      url:
                        `https://itn-crm3-to.biz-united.com.cn/crm-venus/v1/venus/images/${v.id}.id`,
                      collectRequireCode:this.params.actionCode,
                      collectRequireName:this.params.actionName,
                    };
                  });
                  if(type === 'activity'){
                    this.activityFiles.push(..._data)
                  }else if(type === 'plug'){
                    this.plugFiles.push(..._data);
                  }else if(type === 'display'){
                    this.displayFiles.push(..._data)
                  }
                },
                fail: (res) => {
                  console.log(res);
                },
              });
            })
          );
        }
   }
  },
};
</script>
