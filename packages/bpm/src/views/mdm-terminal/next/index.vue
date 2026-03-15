<template>
  <div>
    <div class="top-bg" />
    <div class="container step_2">
      <card-title
        :title="params.terminalName"
        title-color="#333"
      >
        <div class="list-container">
          <div class="list-address">
            <text>客户地址：</text>
            <text class="flex-1 list-no-top">
              {{ params.terminalAddress }}
            </text>
          </div>
        </div>
      </card-title>
      <card-title-line
        title="终端信息"
        title-color="#333"
      >
        <div class="list-container">
          <div class="list">
            <div class="required">
              *
            </div>
            <div>终端编码：</div>
            <input
              v-model="listCardT.terminalCode"
              :disabled="!!params.id"
              class="list-right"
              placeholder-class="color-999"
              placeholder="请输入终端编码"
            >
          </div>
          <div class="list">
            <div class="required">
              *
            </div>
            <picker
              mode="selector"
              :range="channelList"
              @tap="clickPicker('channel')"
              @change="changePicker($event, 'channel')"
            >
              <AtList>
                <AtListItem
                  title="渠道:"
                  arrow="right"
                  :class="listCardT.channel >= 0 ? 'color-999' : ''"
                  :extra-text="listCardT.channel >= 0 ? channelList[listCardT.channel] : '请选择'"
                />
              </AtList>
            </picker>
          </div>
          <div class="list">
            <div class="required">
              *
            </div>
            <picker
              mode="selector"
              :range="terminalTypeList"
              @tap="clickPicker('terminalType')"
              @change="changePicker($event, 'terminalType')"
            >
              <AtList>
                <AtListItem
                  title="终端类型:"
                  arrow="right"
                  :class="listCardT.terminalType >= 0 ? 'color-999' : ''"
                  :extra-text="listCardT.terminalType >= 0 ? terminalTypeList[listCardT.terminalType] : '请选择终端类型'"
                />
              </AtList>
            </picker>
          </div>
          <div
            class="list"
            data-key="orgSelect"
            data-title="选择所属组织"
            data-api="orgTree"
          >
            <div class="required">
              *
            </div>
            <div>所属组织：</div>
            <div
              class="flex-1"
              @click="goSelectTree('org')"
            >
              <text
                v-if="listCardT.orgList.length && listCardT.orgList.length > 0"
                class="color-333"
              >
                {{
                  listCardT.orgList[0].orgName
                }}
              </text>
              <text
                v-else
                class="color-999"
              >
                请选择所属组织
              </text>
            </div>
            <image
              src="../assets/images/arrow-right.png"
              class="icon-arrow"
            />
          </div>
          <div
            class="list"
            data-key="customerOrgSelect"
            data-title="选择客户组织"
            data-api="customerOrgTree"
          >
            <div class="required">
              *
            </div>
            <div>客户组织：</div>
            <div
              class="flex-1"
              @click="goSelectTree('customerOrg')"
            >
              <text
                v-if="listCardT.customerOrgList.length && listCardT.customerOrgList.length > 0"
                class="color-333"
              >
                {{
                  listCardT.customerOrgList[0].orgName
                }}
              </text>
              <text
                v-else
                class="color-999"
              >
                请选择客户组织
              </text>
            </div>
            <image
              src="../assets/images/arrow-right.png"
              class="icon-arrow"
            />
          </div>
          <div class="list">
            <div class="required">
              *
            </div>
            门头照<text class="color-999">
              （请上传一张门店正照）
            </text>
          </div>
          <div class="img-list">
            <upload-image
              :max-count="1"
              :props-file-list="listCardT.fileList"
              @getFileList="getFileList($event, 'listCardT')"
            />
          </div>
        </div>
      </card-title-line>
      <card-title-line
        title="营业执照信息"
        desc="（选填）"
        title-color="#333"
      >
        <div class="list-container">
          <div class="list">
            <div class="list-left">
              营业执照注册号：
            </div>
            <input
              v-model="listCardL.licenseRegisterNumber"
              class="flex-1"
              placeholder-class="color-999"
              placeholder="请输入营业执照注册号"
            >
          </div>
          <div class="list">
            <div class="list-left">
              营业执照企业名称：
            </div>
            <input
              v-model="listCardL.licenseFirmName"
              class="flex-1"
              placeholder-class="color-999"
              placeholder="请输入营业执照企业名称"
            >
          </div>
          <div class="list">
            <div class="list-left">
              营业执照法人姓名：
            </div>
            <input
              v-model="listCardL.licensePersonName"
              class="flex-1"
              placeholder-class="color-999"
              placeholder="请输入营业执照法人姓名"
            >
          </div>
          <div class="list">
            营业执照图片：<text class="color-999">
              （请上传带有注册号的一面）
            </text>
          </div>
          <div class="img-list">
            <upload-image
              :max-count="1"
              :props-file-list="listCardL.fileList"
              @getFileList="getFileList($event, 'listCardL')"
            />
          </div>
        </div>
      </card-title-line>
      <card-title-line
        title="供货关系"
        title-color="#333"
      >
        <div class="list-container">
          <block
            v-for="(item, index) in listCardS"
            :key="index"
          >
            <block v-if="index > 0">
              <div class="list-line" />
              <div class="contactTitle">
                <div class="flex-1">
                  供货关系{{ index + 1 }}
                </div>
                <image
                  src="../assets/images/delete.png"
                  class="icon-delete"
                  data-key="supplys"
                  :data-index="index"
                  @tap="deleteBlock"
                />
              </div>
            </block>
            <div class="list">
              <div class="required">
                *
              </div>
              <picker
                mode="selector"
                :range="channelList"
                @tap="clickPicker('channels', 'index')"
                @change="changePicker($event, 'channels', index)"
              >
                <AtList>
                  <AtListItem
                    title="渠道:"
                    arrow="right"
                    :class="listCardS[index].channel >= 0 ? 'color-999' : ''"
                    :extra-text="listCardS[index].channel >= 0 ? channelList[listCardS[index].channel] : '请选择渠道'"
                  />
                </AtList>
              </picker>
            </div>
            <div class="list">
              <div class="required">
                *
              </div>
              <picker
                mode="selector"
                :range="customerList"
                @tap="clickPicker('customer', 'index')"
                @change="changePicker($event, 'customer', index)"
              >
                <AtList>
                  <AtListItem
                    title="上级客户:"
                    arrow="right"
                    :class="listCardS[index].customerIndex >= 0 ? 'color-999' : ''"
                    :extra-text="listCardS[index].customerIndex >= 0 ? customerListOBJ[listCardS[index].customerIndex].customerName : '请选择上级客户'"
                  />
                </AtList>
              </picker>
            </div>
            <div class="list">
              <div class="list-left2">
                业务员姓名：
              </div>
              <div class="flex-1 color-333">
                {{ item.fullName || loginInfo.fullName || "" }}
              </div>
            </div>
            <div class="list pb40">
              <div class="list-left2">
                业务员岗位：
              </div>
              <div class="flex-1 color-333">
                {{ item.positionName || loginInfo.positionName || "" }}
              </div>
            </div>
          </block>
        </div>
      </card-title-line>
      <card-title-line
        title="终端联系人信息"
        title-color="#333"
      >
        <div
          slot="title"
          class="add-icon"
        >
          <image
            src="../assets/images/add.png"
            class="icon-add"
            data-key="listCardMs"
            @tap="addBlock"
          />
        </div>
        <div class="list-container">
          <block
            v-for="(item, index) in listCardMs"
            :key="index"
          >
            <block v-if="index > 0">
              <div class="list-line" />
              <div class="contactTitle">
                <div class="flex-1 contacts-name">
                  联系人{{ index + 1 }}
                </div>
                <image
                  src="../assets/images/delete.png"
                  class="icon-delete"
                  data-key="listCardMs"
                  :data-index="index"
                  @tap="deleteBlock"
                />
              </div>
            </block>
            <div class="list list-center">
              <div class="list-left2">
                是否为主联系人：
              </div>
              <at-switch
                class="terminal-at-switch"
                active-color="#0579FE"
                :checked="item.contactMain"
                :on-change="(val) => switchChange(index, val)"
                data-index="index"
              />
            </div>
            <div class="list">
              <div class="list-left2">
                终端联系人{{ index + 1 }}姓名：
              </div>
              <input
                v-model="listCardMs[index].contactName"
                class="flex-1"
                placeholder-class="color-999"
                placeholder="请输入联系人姓名"
              >
            </div>
            <div class="list">
              <div class="list-left2">
                终端联系人{{ index + 1 }}电话：
              </div>
              <input
                v-model="listCardMs[index].contactPhone"
                class="flex-1"
                placeholder-class="color-999"
                placeholder="请输入联系人电话"
                maxlength="11"
              >
            </div>
          </block>
        </div>
      </card-title-line>
    </div>

    <!-- 底部按钮 -->
    <div class="bottom-cover" />
    <div class="bottom">
      <template v-if="id && actApproveStatus !== '1'">
        <div
          class="bottom-btn"
          data-type="submit"
          @click="sumbit"
        >
          提交
        </div>
      </template>
      <template v-else>
        <div
          class="bottom-btn bottom-short-btn bottom-btn-left"
          data-type="save"
          @click="sumbit"
        >
          保存
        </div>
        <div
          class="bottom-btn bottom-short-btn"
          data-type="submit"
          @click="sumbit"
        >
          提交
        </div>
      </template>
    </div>

    <AtMessage />

    <!-- 所属组织 -->
    <select-list
      :data="selectData"
      :modal-config="modalConfig"
      :is-opened="isSelOpen"
      :is-modal="false"
      @onClose="closeFn('isSelOpen')"
      @onGet="OnGet"
    />
    <NewApproval
      :show="isShow"
      :form-data="listCardL"
      business-code="CRM20201127000000110"
      @onClose="eventClose"
      @onSubmit="getApproval"
    />
  </div>
</template>
<script>
import CardTitleLine from "../components/card-title-line.vue";
import CardTitle from "../components/card-title.vue";
import UploadImage from "@/components/v-upload-image/index";
import Taro from "@tarojs/taro";
import NewApproval from "@/components/new-approval/index";
import selectList from "../components/org-list";
import { AtSwitch, AtList, AtListItem, AtMessage } from "taro-ui-vue";
import request from "@/utils/request";
import './index.scss'
export default {
  components: {
    CardTitleLine,
    NewApproval,
    UploadImage,
    CardTitle,
    AtSwitch,
    AtList,
    AtListItem,
    selectList,
    AtMessage
  },
  data() {
    return {
      isShow:false,
      listCardT: {
        terminalCode: "",
        channel: -1,
        channelObj: {},
        terminalType: -1,
        terminalObj: {},
        orgList: [],
        customerOrgList: [],
        fileList: []
      },
      listCardL: {
        licenseRegisterNumber: null,
        licenseFirmName: null,
        licensePersonName: null,
        fileList: []
      },
      listCardS: [{
        channel: -1,
        customer: {},
        customerIndex: -1,
        fullName: "",
        positionName: ""
      }],
      listCardMs: [{
        contactMain: false,
        contactName: "",
        contactPhone: ""
      }],
      isSelOpen: false,
      modalConfig: null,
      loading: false, // 是否加载中
      channelList: [], // 渠道
      channelListObj: [], // 渠道
      terminalTypeList: [], // 终端类型
      orgList: [], // 所属部门
      customerList: [], // 上级客户
      params: {},
      loginInfo: {},
      id: null,
      selectData:[],
      orgselectData:[], //选中的所属组织
      customerOrgData:[],//中的客户组织
    };
  },
  methods: {
    closeFn: function (key) {
      this[key] = false;
    },
    OnGet: function ({ checkedList, paramsData}) {
      const { key } = paramsData || {};
      if(key && key == "org") {
        this.listCardT.orgList = checkedList || [];
        this.orgselectData = checkedList;
      } else if(key && key == "customerOrg") {
        this.customerOrgData = checkedList;
        this.listCardT.customerOrgList = (checkedList || []).map(v => {
          return {
            orgCode: v.customerOrgCode,
            orgName: v.customerOrgName
          }
        });
      }
      this.isSelOpen = false;
    },
    // 获取输入框的值
    getValue: function (key) {
      let value = e.detail.value;
      //   let key = e.currentTarget.dataset.key;
      //   this[key]
      this.setData(
        {
          [key]: value,
        },
        () => {
          if (key == "ttIndex") {
            this.setData({
              terminalType: this.terminalTypeList[this.ttIndex].dictCode,
            });
          }
        }
      );
    },

    // 获取图片地址
    getFileList: function ({ fileList }, key) {
      this[key]['fileList'] = fileList;
    },

    changePicker: function ({ detail }, name, index) {
      const { value } = detail || {};
      if (name == "channel") {
        this.listCardT.channel = value;
        this.listCardT.channelObj= this.channelListObj[value];
      } else if (name == "terminalType") {
        this.listCardT.terminalType = value;
        this.listCardT.terminalObj= this.terminalTypeListObj[value];
      } else if(name == "channels") {
        this.listCardS[index].channel = value;
      } else if (name == "customer") {
        this.listCardS[index].customerIndex = value;
        this.listCardS[index].customer = this.customerListOBJ[value];
      }
    },

    // 点击picker
    clickPicker: function (name, index) {
      //   let name = e.currentTarget.dataset.name;
      //   let index = e.currentTarget.dataset.index;
      if (name == "channel") {
        // 渠道
        if (this.channelList.length <= 0) {
          this.getDictionary("channel", "channelList");
          //   this.selectComponent("#channel").onShow();
        }
      } else if (name == "terminalType") {
        // 终端类型
        if (this.terminalTypeList.length <= 0) {
          this.getDictionary("terminal_type", "terminalTypeList");
          //   this.selectComponent("#terminalType").onShow();
        }
      } else if (name == "org") {
        // 所属组织
        if (this.orgList.length <= 0) {
          this.getOrgList();
          let str = "#org" + index;
          //   this.selectComponent(str).onShow();
        }
      } else if (name == "customer") {
        // 供货关系——上级客户
        if (this.customerList.length <= 0) {
          this.getCustomerList();
          let str = "#customer" + index;
          //   this.selectComponent(str).onShow();
        }
      } else if (name == "channels") {
        // 供货关系——渠道
        if (this.channelList.length <= 0) {
          this.getDictionary("channel", "channelList");
          let str = "#channel" + index;
          //   this.selectComponent(str).onShow();
        }
      }
    },

    // 选中组织和客户组织的抽屉
    goSelectTree: function (key) {
      if(key == "org") {
        this.modalConfig = {
          title: "选择所属组织",
          config: {
            idKey: "orgCode", // 唯一标识判断选中
            rowClick: true, // 是否行点击选中
            columns: [
              { field: "orgCode", title: "组织编码" },
              { field: "orgName", title: "组织名称" },
            ],
            multiple: false,
            searchKey: "orgName",
            params: {
              enableStatus: "009",
            },
          },
          params: {
            key: "org"
          },
          resUrl: "/crm-mdm/v1/org/org/findByConditions",
        }
        this.selectData = this.orgselectData
      }else if(key == "customerOrg"){
        this.modalConfig = {
          title: "选择客户组织",
          config: {
            idKey: "customerOrgCode", // 唯一标识判断选中
            rowClick: true, // 是否行点击选中
            columns: [
              { field: "customerOrgCode", title: "客户组织编码" },
              { field: "customerOrgName", title: "客户组织名称" },
            ],
            multiple: false,
            searchKey: "customerOrgName",
            params: {
              enableStatus: "009",
            },
          },
          params: {
            key: "customerOrg"
          },
          resUrl: "/crm-mdm/v1/customerOrg/customerOrg/findByConditions",
        }
        this.selectData = this.customerOrgData
      }
      this.isSelOpen = true;
    },

    setData(data, callback) {
      console.log(data);
        for(let key in data){
            this[key] = data[key];
        }
        console.log(this, 'this')
    },
    // 开关变化
    switchChange: function (index, value) {
      let contacts = this.listCardMs;
      for (var i = 0; i <= contacts.length - 1; i++) {
        console.log(value, contacts[i].contactMain);
        if (value && contacts[i].contactMain == true) {
          console.log(`已存在主联系人！`);
          return false;
        }
      }
      this.listCardMs[index].contactMain = value;
    },

    // 获取数据字典数据
    getDictionary: function (dictTypeCode, key) {
      let params = {
        dictTypeCode: dictTypeCode,
      };
      var promise = new Promise((resolve, reject) => {
        this.loading = true;
        request
          .get("/crm-mdm/v1/dictionary/dictdata/findContainExtendByConditions", params)
          .then((res) => {
            //   if (res.success) {
            let result = res || [];
            this[key] = result.map((e) => e.dictValue);
            this[key + "Obj"] = result;
            this.loading = false;
            console.log(this.channelList, key, "kkeykeykeykey");
            resolve();
            //   }
          });
      });
      return promise;
    },

    // 获取所属部门
    getOrgList: function () {
      let params = {
        enableStatus: "009",
      };
      var promise = new Promise((resolve) => {
        this.setData({
          loading: true,
        });
        request.post("/mdm/mdmOrgController/select", params).then((res) => {
          let data = res.data;
          let result = data ? data.result : {};
          if (data.success) {
            this.setData({
              orgList: result,
              loading: false,
            });
            resolve();
          }
        });
      });
      return promise;
    },

    // 获取上级客户
    getCustomerList: function () {
      var promise = new Promise((resolve) => {
        this.setData({
          loading: true,
        });
        request
          .get("/crm-mdm/v1/customer/customer/findByConditions", { enableStatus: "009" })
          .then((res) => {
            const { records = [] } = res || {};
            this.setData({
              customerList: records.map((e) => e.customerName),
              customerListOBJ: records,
              loading: false,
            });
            resolve();
          });
      });
      return promise;
    },

    // 添加一块数据
    addBlock: function (e) {
      let key = e.currentTarget.dataset.key;
      let list = this[key];
      if (key == "supplys") {
        list.push({ oIndex: -1, cIndex: -1 });
      } else if(key == "listCardMs"){
        list.push({
          contactMain: false,
          contactName: "",
          contactPhone: ""
        });
      } else {
        list.push({});
      }
      this.setData({
        [key]: list,
      });
    },

    // 删除一块数据
    deleteBlock: function (e) {
      let key = e.currentTarget.dataset.key;
      let index = +e.currentTarget.dataset.index;
      let list = this[key];
      console.log(key, index);
      list.map((v, k) => {
        if (k == index) {
          list.splice(k, 1);
        }
      });
      this.setData({
        [key]: list,
      });
    },

    // 校验表单
    checkForm: function () {
      if (this.listCardT.channel < 0) {
        Taro.atMessage({
          message: "请选择渠道！",
          type: "error",
        });
        return false;
      }
      if (this.listCardT.terminalType < 0) {
        Taro.atMessage({
          message: "请选择终端类型！",
          type: "error",
        });
        return false;
      }
      if (!this.listCardT.orgList || !this.listCardT.orgList.length) {
        Taro.atMessage({
          message: "请选择所属组织！",
          type: "error",
        });
        return false;
      }
      if (!this.listCardT.customerOrgList || !this.listCardT.customerOrgList.length) {
        Taro.atMessage({
          message: "请选择客户组织！",
          type: "error",
        });
        return false;
      }
      if (!this.listCardT.fileList || this.listCardT.fileList.length <= 0) {
        Taro.atMessage({
          message: "请上传一张门店正照！",
          type: "error",
        });
        return false;
      }
      let supplys = this.listCardS;
      for (var i = 0; i <= supplys.length - 1; i++) {
        if (supplys[i].channel < 0) {
          Taro.atMessage({
            message: `请选择供货关系${i + 1}中的渠道！`,
            type: "error",
          });
          return false;
        }
        if (supplys[i].customerIndex < 0) {
          Taro.atMessage({
            message: `请选择供货关系${i + 1}中的上级客户！`,
            type: "error",
          });
          return false;
        }
      }
      return true;
    },

    // 整理传参数据
    getParams: function () {
      let loginInfo = this.loginInfo || {};
      const { terminalCode, channelObj, terminalObj, orgList, customerOrgList, fileList } = this.listCardT || {};
      const { licensePersonName, licenseFirmName, licenseRegisterNumber } = this.listCardL || {};
      let contacts = (this.contacts || [])
        .filter((v) => v.contactName || v.contactPhone)
        .map((v) => {
          v.contactMain = !!v.contactMain;
          return v;
        });
      let channelList = this.channelListObj;
      let customerList = this.customerListOBJ;
      console.log(this.listCardS, this.loginInfo);
      let supplys = (this.listCardS || []).map((v) => {
        return {
          customerCode: v.customer.customerCode,
          customerName:v.customer.customerName,
          channel: channelList[v.channel].dictCode,
          channelName: channelList[v.channel].dictValue,
          fullName: v.fullName || loginInfo.fullName,
          orgCode: v.orgCode || loginInfo.orgCode,
          orgName: v.orgName || loginInfo.orgName,
          userName: v.userName || loginInfo.userName,
          positionCode: v.positionCode || loginInfo.positionCode,
          positionName: v.positionName || loginInfo.positionName,
          terminalCode: terminalCode,
          supplyType: "default",
        };
      });
      let params = {
        ...this.params,
        competenceCode: "CRM20201127000000110",
        terminalCode: terminalCode,
        channel: channelObj.dictCode,
        channelName: channelObj.dictValue,
        terminalType: terminalObj.dictCode,
        terminalTypeName:terminalObj.dictValue,
        orgList: orgList,
        customerOrgList: customerOrgList,
        shopImagePath: fileList && fileList.length > 0
            ? fileList[0].url
            : null,
        licenseRegisterNumber: licenseRegisterNumber,
        licensePersonName, licensePersonName,
        licenseFirmName: licenseFirmName,
        licenseImagePath:
          this.listCardL.fileList && this.listCardL.fileList.length > 0
            ? this.listCardL.fileList[0].url
            : null,
        contacts: this.listCardMs,
        supplys: supplys
      };
      return params;
    },
     /**
     * 获取流程数据
     */
     getApproval(v){
      request
      .post('/crm-mdm/v1/terminal/terminal/handlerCreateAndSubmit', {
        ...this.getParams(),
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
    // 点击底部按钮
    sumbit: function (e) {
      let type = e.currentTarget.dataset.type;
      if (!this.checkForm()) return false;
      let params = this.getParams();
      params["processKey"] = "terminal-add";
      params["processTitle"] = "SFA小程序序提交审核";
      let path = "";
      if (this.id) {
        params["competenceCode"] = "CRM20201127000000110";
        path = "terminalUpdateAndSubmit";
      } else {
        // 新增
        if (type == "save") { // 保存
          path = "/crm-mdm/v1/terminal/terminal";
          request.post(path, params).then((res) => {
            if (res) {
              Taro.redirectTo({
                url: `pages/index/index`,
              });
            }
          });
        } else {
          this.isShow = true;
        }
      }
    },
    // 获取详情
    getDetail: async function () {
      let params = {
        id: this.id,
      };
      let res = await request.get("/crm-mdm/v1/terminal/terminal/findDetailById", params);
      if (res.success) {
        let result = res.result || {};
        let shopImage = result.shopImagePath ? [{ url: result.shopImagePath }] : [];
        let licenseImage = result.licenseImagePath
          ? [{ url: result.licenseImagePath }]
          : [];
        let orgSelect = null,
          customerOrgSelect = null;
        //解析所属组织和客户组织
        const { orgList, customerOrgList } = result;
        if (Array.isArray(orgList) && orgList.length) {
          orgSelect = {
            orgCode: orgList[0].orgCode,
            orgName: orgList[0].orgName,
          };
        }
        if (Array.isArray(customerOrgList) && customerOrgList.length) {
          customerOrgSelect = {
            code: customerOrgList[0].orgCode,
            name: customerOrgList[0].orgName,
          };
        }
        this.setData({
          params: result,
          terminalCode: result.terminalCode,
          terminalType: result.terminalType,
          actApproveStatus: result.actApproveStatus,
          orgSelect: orgSelect,
          customerOrgSelect: customerOrgSelect,
          shopImage: shopImage,
          licenseImage: licenseImage,
          contacts: result.contacts || [{}],
          supplys: result.supplys || [{ oIndex: -1, cIndex: -1 }],
        });
        // 渠道
        await this.getDictionary("channel", "channelList");
        let channelList = this.channelList;
        let cIndex = this.cIndex;
        channelList.map((v, k) => {
          if (v.dictCode == result.channel) {
            cIndex = k;
          }
        });
        this.setData(
          {
            cIndex: cIndex,
          },
          () => {
            this.selectComponent("#channel").setIndexes(cIndex);
          }
        );
        // 终端类型
        await this.getDictionary("terminal_type", "terminalTypeList");
        let terminalTypeList = this.terminalTypeList;
        let ttIndex = this.ttIndex;
        terminalTypeList.map((v, k) => {
          if (v.dictCode == result.terminalType) {
            ttIndex = k;
          }
        });
        this.setData(
          {
            ttIndex: ttIndex,
          },
          () => {
            this.selectComponent("#terminalType").setIndexes(ttIndex);
          }
        );
        // 供货关系——渠道，上级客户
        await this.getCustomerList();
        let supplys = this.supplys;
        let customerList = this.customerList;
        supplys.map((m) => {
          m["oIndex"] = -1;
          m["cIndex"] = -1;
          channelList.map((v, k) => {
            if (m.channel == v.dictCode) {
              m["oIndex"] = k;
            }
          });
          customerList.map((v, k) => {
            if (m.customerCode == v.customerCode) {
              m["cIndex"] = k;
            }
          });
        });
        this.setData(
          {
            supplys: supplys,
          },
          () => {
            this.supplys.map((v, k) => {
              let str1 = "#channel" + k;
              this.selectComponent(str1).setIndexes(v.oIndex);
              let str = "#customer" + k;
              this.selectComponent(str).setIndexes(v.cIndex);
            });
          }
        );
      }
    },
  },

  /**
   * 生命周期函数--监听页面加载
   */
  onLoad: async function (options) {
    this.loginInfo = Taro.getStorageSync("userInfo") || {},
    this.listCardS[0].fullName = this.loginInfo.fullName;
    this.listCardS[0].positionName = this.loginInfo.positionName;
    this.setData({
      id: options.id || "",
      actApproveStatus: options.actApproveStatus || "",
      params: options.msg ? JSON.parse(options.msg) : {},
      loginInfo: this.loginInfo
    });
    this.listCardL.licenseRegisterNumber = this.params.licenseRegisterNumber;
    options.id && (await this.getDetail());
    console.log(options, this.loginInfo);
  },
};
</script>
