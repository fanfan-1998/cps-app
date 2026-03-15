<!--
 * @Author: 程新智
 * @Date: 2021-09-15 14:12:55
 * @LastEditTime: 2023-06-16 14:13:42
 * @LastEditors: yangzhang
 * @Description: In User Settings Edit
 * @FilePath: \cps-h5\packages\approval\src\views\finished\index.vue
-->
<template>
  <div class="sfa-leave-wrap">
    <!-- 头信息 -->
    <div class="sfa-leave-content">
      <div class="titleInfo">
        <image
          class="imgStyle"
          src="./assets/images/user2.png"
        />
        <div>
          <div class="form-cell">
            <at-input
              title="经销商名称"
              type="text"
              required
              :value="formValue.customerName"
              :on-change="(val) => onChange('customerName', val)"
              placeholder="请输入经销商名称"
            />
          </div>
          <div class="form-cell form-address">
            <VFormSelectItem
              title="地址"
              placeholder=""
              :value="address"
            >
              <span
                class="refreshStyle"
                @click="openMap"
              >
                <at-icon
                  value="map-pin"
                  size="26"
                  color="blue"
                />
              </span>
            </VFormSelectItem>
          </div>
        </div>
      </div>
    </div>
    <!-- 基本信息 -->
    <div class="sfa-leave-content">
      <div class="form-title">
        基本信息
      </div>
      <div class="form-cell">
        <picker
          mode="selector"
          :range="channelList"
          range-key="dictValue"
          :value="channelIndex"
          @change="
            (val) =>
              onRangeChange('channelName', val, 'channelList', 'channelIndex')
          "
        >
          <VFormSelectItem
            required
            title="渠道"
            placeholder="请选择所属渠道"
            :value="channelIndex >= 0 ? channelList[channelIndex].dictValue : ''"
          />
        </picker>
      </div>
      <div class="form-cell">
        <picker
          mode="selector"
          :range="customerList"
          range-key="dictValue"
          :value="customerIndex"
          @change="
            (val) =>
              onRangeChange(
                'customerTypeName',
                val,
                'customerList',
                'customerIndex'
              )
          "
        >
          <VFormSelectItem
            required
            title="客户类型"
            :value="customerIndex >= 0 ? customerList[customerIndex].dictValue : ''"
          />
        </picker>
      </div>

      <div
        class="form-cell"
        @click="isOrgOpen = true"
      >
        <VFormSelectItem
          required
          title="所属组织"
          :value="formValue.orgName"
        />
      </div>
      <div
        class="form-cell"
        @click="isCusOrgOpen = true"
      >
        <VFormSelectItem
          required
          title="所属客户组织"
          :value="formValue.customerOrgName"
        />
      </div>

      <div class="form-cell">
        <at-input
          title="营业法人代表"
          type="text"
          :value="formValue.legalRepresentative"
          :on-change="(val) => onChange('legalRepresentative', val)"
          placeholder="请输入营业法人代表"
        />
      </div>
      <div class="form-cell">
        <at-input
          title="客户联系方式"
          type="text"
          :value="formValue.customerContact"
          :on-change="(val) => onChange('customerContact', val)"
          placeholder="请输入客户联系方式"
        />
      </div>
      <div class="form-cell">
        <at-input
          title="注册地址"
          type="text"
          :value="formValue.registeredAddress"
          :on-change="(val) => onChange('registeredAddress', val)"
          placeholder="请输入注册地址"
        />
      </div>
    </div>
    <!-- 联系人信息 -->
    <div class="sfa-leave-content">
      <div class="form-title userInfo">
        联系人信息
        <at-icon
          value="add-circle"
          size="28"
          color="blue"
          :on-click="userClick"
        />
      </div>
      <div
        v-for="(user, index) in formValue.contactList"
        :key="index"
      >
        <div
          v-if="index > 0"
          class="userDel"
        >
          联系人{{ index + 1 }}
          <at-icon
            value="subtract-circle"
            size="28"
            color="red"
            :on-click="() => userDelClick(index)"
          />
        </div>
        <div class="form-cell">
          <at-switch
            title="是否为主联系人"
            :border="user.contactMain"
          />
        </div>
        <div class="form-cell">
          <at-input
            :title="'联系人' + (index + 1) + '姓名'"
            type="text"
            :value="user.contactName"
            placeholder="请输入联系人姓名"
          />
        </div>
        <div class="form-cell">
          <at-input
            :title="'联系人' + (index + 1) + '电话'"
            type="text"
            :value="user.contactPhone"
            placeholder="请输入联系人电话"
          />
        </div>
      </div>
    </div>
    <!-- 对接人员信息 -->
    <div class="sfa-leave-content">
      <div class="form-title">
        对接人员信息
      </div>
      <div class="form-cell">
        <picker
          mode="selector"
          :range="channelList"
          range-key="dictValue"
          :value="dockChannelIndex"
          @change="
            (val) =>
              onRangeChange(
                'dockChannel',
                val,
                'channelList',
                'dockChannelIndex'
              )
          "
        >
          <VFormSelectItem
            required
            title="所属渠道"
            :value="dockChannelIndex >= 0
              ? channelList[dockChannelIndex].dictValue
              : ''"
          />
        </picker>
      </div>
      <div @click="isOpened = true">
        <AtList class="reset-list">
          <AtListItem
            title="对接人姓名"
            :extra-text="docking.fullName?docking.fullName:'请选择对接人姓名'"
            arrow="right"
          />
          <AtListItem
            title="对接人岗位"
            :extra-text="docking.positionName?docking.positionName:'请选择对接人岗位'"
            arrow="right"
          />
          <AtListItem
            title="对接人电话"
            :extra-text="docking.contact?docking.contact:'请选择对接人姓名'"
            arrow="right"
          />
        </AtList>
      </div>
      
      <div class="submit-btn">
        <at-button
          circle
          type="primary"
          :on-click="submit"
        >
          提交
        </at-button>
      </div>
    </div>
    <AtMessage />
    <!--选择企业用户-->
    <select-modal
      :data="tempData"
      :modal-config="modalConfig"
      :is-opened="isOpened"
      :is-modal="false"
      @onClose="isOpenedFn"
      @onGet="onGet"
    />
    <!-- 所属组织 -->
    <org-list
      :data="orgData"
      :modal-config="orgConfig"
      :is-opened="isOrgOpen"
      :is-modal="false"
      @onClose="isOrgOpenFn"
      @onGet="orgOnGet"
    />
    <!-- 所属客户组织 -->
    <cus-org-list
      :data="cusOrgData"
      :modal-config="cusOrgConfig"
      :is-opened="isCusOrgOpen"
      :is-modal="false"
      @onClose="isCusOrgOpenFn"
      @onGet="cusOrgOnGet"
    />
    <!-- 地图弹窗 -->
    <dealer-map
      :open-map="mapOpen"
      @setLocation="setLocation"
      @closeMap="closeMap"
    />
    <NewApproval
      :show="isShow"
      :form-data="formValue"
      business-code="CRM20201127000000116"
      @onClose="eventClose"
      @onSubmit="getApproval"
    />
  </div>
</template>

<script>
import Taro from "@tarojs/taro";
import request from "@/utils/request";
import { dealer } from "@/api";
import { AtMessage,AtList, AtListItem} from "taro-ui-vue";
import "./index.scss";
// import approvalSubmit from "@/components/approval/index.js";
import { mapState } from "vuex";
import orgList from "./org-list";
import cusOrgList from "./org-list";
import {getPosition} from "@/utils/util";
import dealerMap from "../location"
import VFormSelectItem from '@/components/v-form-select-item';
import NewApproval from "@/components/new-approval/index";
import SelectModal from "@/components/v-select-modal";
export default {
  components: {
    AtMessage,
    orgList,
    cusOrgList,
    dealerMap,
    VFormSelectItem,
    NewApproval,
    SelectModal,
    AtList,
    AtListItem,
  },
  data() {
    return {
      isOpened: false,
      tempData: [],
      modalConfig: {
        title: "请选择对接人",
        config: {
          rowClick: true, // 是否行点击选中
          multiple: false, // 列表是否可以选择数据
        },
      },
      formValue: {
        competenceCode: "CRM20201127000000116",
        customerName: "",
        legalRepresentative: "",
        customerContact: "",
        registeredAddress: "",
        channel: "",
        channelName: "",
        customerType: "",
        customerTypeName: "",
        orgCode: "",
        orgName: "",
        customerOrgCode: "",
        customerOrgName: "",
        contactList: [
          {
            contactName: "",
            contactPhone: "",
            contactMain: false,
          },
        ],
        dockingList: [],
        latitude: 30.64242,
        longitude: 104.04311,
        submitProcess: true,
      },
      docking: {
        channel: "",
        channelName: "",
        contact: "",
        fullName: "",
        orgCode: "",
        orgName: "",
        positionCode: "",
        positionName: "",
        userName: "",
      },
      scanLocation: {
        latitude: null,
        longitude: null,
      },
      //渠道
      channelList: [],
      channelIndex: undefined,
      //客户类型
      customerList: [],
      customerIndex: undefined,
      //对接人渠道
      dockChannelIndex: undefined,
      //所属组织
      isOrgOpen: false,
      orgConfig: {
        title: "选择所属组织",
        config: {
          pageAble: true, // 是否展示分页器
          showChecked: false, // 是否在头部展示选中人
          idKey: "orgCode", // 唯一标识判断选中
          rowClick: true, // 是否行点击选中
          columns: [
            // 默认展示列
            { field: "orgCode", title: "组织编码" },
            { field: "orgName", title: "组织名称" },
          ],
          multiple: false, // 列表是否可以选择数据
          searchKey: "orgName",
          params: {
            enableStatus: "009",
          },
        },
        resUrl: "/crm-mdm/v1/org/org/findByConditions",
      },
      orgData:[],
      //所属客户组织
      isCusOrgOpen: false,
      cusOrgConfig: {
        title: "选择客户组织",
        config: {
          pageAble: true, // 是否展示分页器
          showChecked: false, // 是否在头部展示选中人
          idKey: "customerOrgCode", // 唯一标识判断选中
          rowClick: true, // 是否行点击选中
          columns: [
            // 默认展示列
            { field: "customerOrgCode", title: "客户组织编码" },
            { field: "customerOrgName", title: "客户组织名称" },
          ],
          multiple: false, // 列表是否可以选择数据
          searchKey: "customerOrgName",
        },
        params: {
          enableStatus: "009",
        },
        resUrl: "/crm-mdm/v1/customerOrg/customerOrg/findByConditions",
      },
      cusOrgData:[],
      address:'',//详细地址
      mapOpen:false,
      isShow:false,
    };
  },
  computed: {
    ...mapState(["userInfo"]),
  },
  mounted() {
    this.getChannel();
    this.getCustomerType();
    // this.getUserInfo();
    // 获取位置
    getPosition((succ)=>{
      console.log('成功回调',succ);
      if(!this.address){
          // 设置详细地址
          const {province,city,district,street,streetNumber} = succ.addressComponents
          this.address = province + city + district + street + streetNumber
          // 获取经纬度
          const {lat,lng} = succ.position
          this.formValue.latitude = lat
          this.formValue.longitude = lng
        }else{
          return false
        }
    },(err)=>{
      console.log('失败回调',err);
    })
  },
  methods: {
    /**
     * 获取流程数据
     */
     getApproval(v){
      request
      .post("/crm-mdm/v1/customer/customer/create", {
        ...this.formValue,
        processBusiness:{...v},
      })
      .then((res) => {
        if (res) {
          Taro.atMessage({
            message: "操作成功！",
            type: "success",
          });
          Taro.redirectTo({
            url: `pages/index/index`,
          });
        }
      });
    },
    /**
     * 流程关闭事件
     */
    eventClose(){
      this.isShow= false;
    },
    /**
     * 提交事件
     */
    submit() {
      if (
        this.formValue.customerName &&
        this.formValue.channel &&
        this.formValue.customerType &&
        this.formValue.orgCode &&
        this.formValue.customerOrgCode &&
        this.dockChannelIndex >=0
      ) {
        this.isShow=true;
      } else {
        return Taro.atMessage({
          message: "请填写表单数据！",
          type: "error",
        });
      }
    },
    /**
     * 打开地图
    */
    openMap(){
      this.mapOpen = true
    },
    /**
     * 地图数据返回
     * @info Object
    */
    setLocation(info){
      this.address = info.poiPlace +info.poiaddress
      this.formValue.latitude = info.latlng.lat
      this.formValue.longitude = info.latlng.lng
      this.mapOpen = false
    },
    /**
     * 关闭地图
    */
    closeMap(){
      this.mapOpen = false
    },
    /**
     * 获取本地用户信息并设置
     */
    getUserInfo() {
      const userData = Taro.getStorageSync("userInfo");
      this.docking.contact = userData.userPhone;
      this.docking.fullName = userData.fullName;
      this.docking.orgCode = userData.orgCode;
      this.docking.orgName = userData.orgName;
      this.docking.positionCode = userData.positionCode;
      this.docking.positionName = userData.positionName;
      this.docking.userName = userData.userName;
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
    onDateChange(field, val) {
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
    onRangeChange(field, val, optionsField, valueField) {
      this[valueField] = val.detail.value;
      this.formValue[field] = this[optionsField][val.detail.value].dictValue;
      if (field === "customerTypeName") {
        this.formValue.customerType =
          this[optionsField][val.detail.value].dictCode;
      } else if (field === "dockChannel") {
        this.docking.channel = this[optionsField][val.detail.value].dictCode;
        this.docking.channelName =
          this[optionsField][val.detail.value].dictValue;

        this.formValue.dockingList = [this.docking];
      } else {
        this.formValue.channel = this[optionsField][val.detail.value].dictCode;
      }
    },
    /**
     * 获取渠道
     */
    getChannel() {
      request.get(dealer.CHANNEL, { dictTypeCode: "channel" }).then((res) => {
        this.channelList = res;
      });
    },
    /**
     * 客户类型
     */
    getCustomerType() {
      request
        .get(dealer.CHANNEL, { dictTypeCode: "customer_type" })
        .then((res) => {
          this.customerList = res;
        });
    },
    /**
     * 弹框关闭
    */
    isOrgOpenFn() {
      this.isOrgOpen = false;
    },
    isCusOrgOpenFn() {
      this.isCusOrgOpen = false;
    },
    /**
     * 组织、客户组织弹框
     * @param val Object
     */
    orgOnGet(val) {
      if (val.checkedList.length) {
        this.formValue.orgName = val.checkedList[0].orgName;
        this.formValue.orgCode = val.checkedList[0].orgCode;
        this.orgData = val.checkedList;
        this.isOrgOpen = false;
      } else {
        Taro.atMessage({
          message: "请选择所属组织！",
          type: "error",
        });
      }
    },
    cusOrgOnGet(val) {
      if (val.checkedList.length) {
        this.formValue.customerOrgName = val.checkedList[0].customerOrgName;
        this.formValue.customerOrgCode = val.checkedList[0].customerOrgCode;
        this.cusOrgData = val.checkedList;
        this.isCusOrgOpen = false;
      } else {
        Taro.atMessage({
          message: "请选择客户组织！",
          type: "error",
        });
      }
    },
    /**
     * 添加联系人
     */
    userClick() {
      this.formValue.contactList.push({
        contactName: "",
        contactPhone: "",
        contactMain: false,
      });
    },
    /**
     * 删除联系人
     */
    userDelClick(index) {
      this.formValue.contactList.splice(index, 1);
    },
    selectUser(){
      this.isOpened = true;
    },
    //弹框关闭
    isOpenedFn() {
      this.isOpened = false;
    },
    /**
     * 抄送人弹框
     * @param val Object
     */
     onGet(val) {
      if (val.checkedList.length) {
        const userInfo = val.checkedList[0];
        console.log("企业用户信息：",userInfo)
        this.tempData = val.checkedList;
        this.docking.fullName = userInfo.userName;
        this.docking.positionName= userInfo.positionName;
        this.docking.positionCode = userInfo.positionCode;
        this.docking.contact= userInfo.userPhone;
        this.docking.orgCode = userInfo.orgCode;
        this.docking.orgName = userInfo.orgName;
        this.isOpened = false;
      } else {
        Taro.atMessage({
          message: "请选择申请人！",
          type: "error",
        });
      }
    },
  },
};
</script>
