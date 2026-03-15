<template>
  <div class="initiate-approval">
    <!-- 提交弹框 -->
    <!-- <AtModal :is-opened="isOpend"> -->
    <AtDrawer
      :show="isOpend"
      right
      mask
      class="drawerHeight"
    >
      <!-- <AtModalContent class="contentHeight"> -->
      <div class="titleModal">
        流程图
      </div>
      <div class="liucheng">
        <view class="timeLine">
          <view class="rounline">
            <img
              src="@/assets/images/submitApproval/start.png"
              class="round"
            >
            <view class="line line1" />
          </view>
          <span class="rightStyle">
            开始
          </span>
        </view>
        <view class="timeLine">
          <view class="rounline">
            <img
              src="@/assets/images/submitApproval/shenpi.png"
              class="round"
            >
            <!-- <view class="line line2" /> -->
          </view>
          <span class="rightStyle">
            {{ objData.btnGroupName }}<span class="tagstyle">{{ objData.signType === 'sign'?'或签':'会签' }}</span>
          </span>
        </view>
        <div class="contentStyle">
          <div
            class="countersign"
          >
            <span
              v-for="(val,inx) in orsigin"
              :key="inx"
              class="spanStyle"
            >
              {{ val.userName }}
              <span
                class="closeStyle"
                @click="delItem(val,inx)"
              >
                <at-icon
                  value="close-circle"
                  size="40"
                  color="red"
                />
              </span>
              
            </span>
          </div>
          <img
            src="@/assets/images/submitApproval/add.png"
            class="addStyle"
            @click="chooseApprovers('orsigin')"
          >
        </div>
        <view class="timeLine">
          <view class="rounline">
            <img
              src="@/assets/images/submitApproval/end.png"
              class="round"
            >
          </view>
          <span class="rightStyle">
            结束
          </span>
        </view>
      </div>
      <!-- </AtModalContent> -->
      <AtModalAction class="btnboot">
        <Button @click="handleClose">
          关闭
        </Button>
        <Button
          v-if="orsigin.length"
          @click="handleSubmit"
        >
          确定
        </Button>
      </AtModalAction>
    </AtDrawer>
    <!-- 审批人弹框 -->
    <select-modal
      :modal-config="modalConfig"
      :is-modal="false"
      :is-opened="isOpened"
      :data="orsigin"
      @onClose="isOpenedFn"
      @onGet="onGet"
    />
    <AtMessage />
  </div>
</template>
<script>
import Taro from '@tarojs/taro'
import { AtDrawer,AtModal, AtModalContent, AtModalAction,AtMessage  } from "taro-ui-vue";
import SelectModal from "@/components/v-select-modal"
import "./index.scss";

export default {
  components: {
    AtDrawer,
    AtModal,
    AtModalContent,
    AtModalAction,
    SelectModal,
    AtMessage
  },
  data() {
    return {
      isOpend: false,
      remark: "",
      //审批人数据
      orsigin:[],
      //会签数据
      countersign:[],
      //抄送人弹框默认数据
      modalConfig: {
        title: "请选择审批人",
        config: {
          rowClick: true, // 是否行点击选中
          multiple: true // 列表是否可以选择数据
        },
      },
      // 抄送人弹框状态
      isOpened:false,
      // 记录审批人与会签选择
      type:'',
      nodeId:''
    };
  },
  methods: {
    /**
     * 弹出框关闭事件
    */
    handleClose() {
      this.onClose()
      this.isOpend = false;
    },
    /**
     * 弹出框确定事件
    */
    handleSubmit(){
      if(!this.orsigin.length){
        return Taro.atMessage({
          message: '请添加审批人！',
          type:'error'
        })
      }
      const parmasData = {
        orsigin:this.orsigin,//审批人
        nodeId:this.nodeId
      }
      this.onSure(parmasData)
      this.isOpend = false;
    },
    /**
     * 添加审批人
     * @param val String
     *        'orsigin' - 审批人
    */
    chooseApprovers(val){
      this.type = val
      this.isOpened = true
    },
    /**
     * 删除审批人
     * @val Object 项数据
     * @inx Number 下标
    */
    delItem(val,inx){
      this.orsigin.splice(inx,1)
    },
    /**
     * 抄送人弹框关闭事件
    */
    isOpenedFn(){
      this.isOpened = false
    },
    /**
      * 抄送人弹框
      * @param val Object
    */
    onGet(val){
      if(val.checkedList.length){
        this.orsigin = val.checkedList
        this.isOpened = false
      }else{
        Taro.atMessage({
          message: '请选择审批人！',
          type:'error'
        })
      }
    }
  },
};
</script>
