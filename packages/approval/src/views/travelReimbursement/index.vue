<!--
 * @Author: 程新智
 * @Date: 2021-09-15 14:12:55
 * @LastEditTime: 2021-09-17 09:56:44
 * @LastEditors: Please set LastEditors
 * @Description: In User Settings Edit
 * @FilePath: \cps-h5\packages\approval\src\views\finished\index.vue
-->
<template>
  <div class="travel-reimbursement">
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
      <div class="btn btn-2" @click="submitFn">提交</div>
    </div>
    <!-- 流程名称 -->

    <div style="height: 44px"></div>
  </div>
</template>

<script>
import vForm from "../components/v-form/index.vue";
import vTable from "../components/v-table/index.vue";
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
            label: "请假人",
            prop: "qjr",
            placeholder: "请输入请假人姓名",
          },
          {
            label: "请假类型",
            prop: "qjlx",
            type: "select",
            placeholder: "请选择流程名称",
            dic: ["类型一", "类型二", "类型三", "类型四"],
          },
          {
            label: "开始时间",
            prop: "kssj",
            type: "date",
            fields:"second"
          },
          {
            label: "结束时间",
            prop: "jssj",
            type: "date",
            fields:"second"
          },
           {
            label: "请假时长",
            prop: "qjsc",
          },
          {
            label: "请假说明",
            prop: "qjsm",
            type: "textarea",
          },
        ],
      };
    },
  },
  data() {
    return {
      form: {
        qjr: "", //请假人
        qjlx: "", //请假类型
        kssj: "", //开始时间
        jssj: "", //结束时间
        qjsc: "", //请假时长
        qjsm: "", //请假说明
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
    submitFn(){
      console.log(this.form);
    }
  },
};
</script>
