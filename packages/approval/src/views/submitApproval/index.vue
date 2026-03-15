<!--
 * @Author: 程新智
 * @Date: 2021-09-15 14:12:55
 * @LastEditTime: 2021-09-18 16:15:37
 * @LastEditors: Please set LastEditors
 * @Description: In User Settings Edit
 * @FilePath: \cps-h5\packages\approval\src\views\finished\index.vue
-->
<template>
  <div class="initiate-approval">
    <!-- 基本信息 -->
    <div class="approval-content">
      <div class="items">
        <div class="item">
          <div class="title"><span class="title-border"></span> 基本信息</div>
          <div class="content">
            <vForm :option="option" :form="form" />
          </div>
        </div>
      </div>
    </div>
    <!-- 附件 -->
    <div class="approval-content">
      <div class="items">
        <div class="item">
          <div class="title"><span class="title-border"></span> 附件</div>
          <div class="content">
            <vTable :option="tableOption" :data="data">
              <template v-slot:cz>
                <div class="item-del">删除</div>
              </template>
            </vTable>
            <div class="item-up-btn">
              <button size="mini">
                <img src="../../assets/images/submitApproval/up.png" /> 上传附件
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
    <!-- 操作 -->
    <div class="submit">
      <div class="btn btn-1">取消</div>
      <div class="btn btn-2" @click="getList">提交</div>
    </div>
    <!-- 流程名称 -->

    <div style="height:44px"></div>
  </div>
</template>

<script>
import vForm from "../components/v-form/index.vue";
import vTable from "../components/v-table/index.vue";
import request from "../../utils/request";
import { form } from "../../api";
import "./index.scss";
export default {
  components: {
    vForm,
    vTable,
  },
  computed: {
    option() {
      return {
        type: "add",
        column: [
          {
            label: "申请人",
            prop: "createName",
            placeholder: "请获取申请人姓名",
          },
          {
            label: "部门",
            placeholder: "请获取部门",
            prop: "bm",
          },
          {
            label: "流程名称",
            prop: "lcmc",
            type: "select",
            placeholder: "请选择流程名称",
            dic: ["流程一", "流程二", "流程三", "流程四"],
          },
          {
            label: "主题",
            prop: "zt",
          },
          {
            label: "详情",
            prop: "xq",
            type: "textarea",
          },
        ],
      };
    },
  },
  // 
  data() {
    return {
      form:{
        lockUserName:"",
          createName:"",//申请人
          createDateSecond:new Date(),
          bm:"",//部门
          lcmc:"",//流程名称
          zt:"",//主题
          xz:""//详情
      },
      tableOption: {
        headerAlign: "center",
        columnAlign: "center",
        column: [
          {
            label: "附件名称",
            prop: "fjmc",
            width: 150,
          },
          {
            label: "上传时间",
            prop: "scsj",
            width: 150,
          },
          {
            label: "操作",
            prop: "cz",
            width: 150,
            slot: true,
          },
        ],
      },
      data: [
        {
          fjmc: "流程图",
          scsj: "2020.09.12 18:00:00",
        },
      ],
    };
  },
  methods: {
    //获取数据
    async getList() {
      let parmas = this.form
      const res = await request.post(form.SAVE_POST, parmas);
      if (res) {
         this.items = res.data
      }
    },
  },
};
</script>
