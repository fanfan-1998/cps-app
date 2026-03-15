<!--
 * @Author: 程新智
 * @Date: 2021-09-16 19:13:53
 * @LastEditTime: 2022-10-17 14:12:18
 * @LastEditors: kasuie
 * @Description: In User Settings Edit
 * @FilePath: \cps-h5\packages\approval\src\views\schedule\details\tab1\index.vue
-->
<template>
  <div>
    <div class="detail-list">
      <div class="items">
        <div
          v-for="(vo, inx) in items"
          v-show="inx != 1 || indicatorsValue != null"
          :key="inx"
          class="item"
        >
          <div v-if="inx === 0">
            <div class="item-one item-public">
              <div class="public-title">
                <span class="title-border" />{{ vo.title }}
              </div>
            </div>
            <div class="item-two item-public">
              <div class="public-label">
                申请人
              </div>
              <div class="public-value">
                {{ vo.data.createName }}
              </div>
            </div>
            <div class="item-three item-public">
              <div class="public-label">
                申请时间
              </div>
              <div class="public-value">
                {{ vo.data.createTime }}
              </div>
            </div>
            <div class="item-three item-public">
              <div class="public-label">
                主题
              </div>
              <div class="public-value">
                {{ vo.data.processName }}
              </div>
            </div>
            <!-- <div class="item-three item-public">
              <div class="public-label">申请人职位</div>
              <div class="public-value">{{ vo.data.create_account }}</div>
            </div> -->
          </div>
          <div v-if="inx === 1">
            <div class="item-one item-public">
              <div class="public-title">
                <span class="title-border" />{{ vo.title }}
              </div>
            </div>
            <div class="item-three item-public">
              <div class="public-label">
                节点名称
              </div>
              <div class="public-value">
                {{ indicatorsValue && indicatorsValue[0].nodeName }}
              </div>
            </div>
            <div class="item-three item-public">
              <div class="public-label">
                指标
              </div>
              <div class="public-value">
                {{ indicatorsValue && indicatorsValue[0].indicators }}
              </div>
            </div>
          </div>
          <!-- <div v-if="inx === 2">
            <div class="item-one item-public">
              <div class="public-title">
                <span class="title-border"></span>{{ vo.title }}
              </div>
            </div>
            <div class="item-two item-public">
              <div class="public-label">活动名称</div>
              <div class="public-value">{{ vo.sqr }}</div>
            </div>
            <div class="item-three item-public">
              <div class="public-label">开始时间</div>
              <div class="public-value">{{ vo.sqsj }}</div>
            </div>
            <div class="item-three item-public">
              <div class="public-label">结束时间</div>
              <div class="public-value">{{ vo.zffs }}</div>
            </div>
            <div class="item-three item-public">
              <div class="public-label">费用预算编码</div>
              <div class="public-value">{{ vo.zffs }}</div>
            </div>
            <div class="item-three item-public">
              <div class="public-label">预算科目</div>
              <div class="public-value">{{ vo.zffs }}</div>
            </div>
            <div class="item-three item-public">
              <div class="public-label">可用余额</div>
              <div class="public-value">{{ vo.zffs }}</div>
            </div>
            <div class="item-three item-public">
              <div class="public-label">活动大类</div>
              <div class="public-value">{{ vo.zffs }}</div>
            </div>
            <div class="item-three item-public">
              <div class="public-label">备注</div>
              <div class="public-value">{{ vo.zffs }}</div>
            </div>
          </div> -->
        </div>
        <!-- 表单信息 -->
        <component
          :is="componentName"
          :form-state="row"
        />
        <!-- <div class="item">

          <div class="item-one item-public">
            <div class="public-title">
              <span class="title-border"></span>表单信息
            </div>
          </div>
          <div class="form-content">
            <formInfo />
          </div>
        </div> -->
        <!-- 附件 -->
        <!-- <div class="approval-content">
          <div class="item">
            <div class="public-title">
              <span class="title-border"></span>附件
            </div>
            <div class="content">
              <vTable :option="tableOption" :data="data">
                <template v-slot:cz>
                  <div class="item-del">下载附件</div>
                </template>
              </vTable>
            </div>
          </div>
        </div> -->
      </div>
    </div>
  </div>
</template>

<script>
import "../index.scss";
import vTable from "@/components/v-table/index.vue";
import formInfo from "./formInfo.vue";
import Taro from "@tarojs/taro";
import { AtButton } from "taro-ui-vue";
export default {
  components: {
    vTable,
    formInfo,
    AtButton,
  },
  props: {
    tab1data: {
      type: Object,
      default: () => {
        return {}
      },
    },
    processData:{
      type: Object,
      default: () => {},
    },
  },
  data() {
    return {
      componentName:'',
      tableOption: {
        headerAlign: "center",
        columnAlign: "center",
        column: [
          {
            label: "附件名称",
            prop: "fjmc",
          },
          {
            label: "上传者",
            prop: "scz",
          },
          {
            label: "上传时间",
            prop: "scsj",
          },
          {
            label: "操作",
            prop: "cz",
            slot: true,
          },
        ],
      },
      data: [
        {
          scz: "小智",
          fjmc: "流程图",
          scsj: "2020.09.12 18:00:00",
        },
      ],
      status: ["审批中"],
      formData: {
        row: {}
      },
      items: [
        // {
        //   type: 0,
        //   title: "申请人信息",
        //   data: {}
        // },
        // {
        //   title: "流程指标信息",
        //   zffs: 0,
        //   sqr: "智亚楠",
        //   sqsj: "2021-09-09 18:00:00",
        // },
        // {
        //   title: "基本信息",
        //   zffs: 0,
        //   sqr: "智亚楠",
        //   sqsj: "2021-09-09 18:00:00",
        // },
      ],
      indicatorsValue: null,
      content: "",
      remark:"",
      files: [],
      type: null,
      view: false,
      row: {}
    };
  },
  watch: {
    tab1data: {
     deep: true,
      handler (val, _) {
        const { row, type, view } = val || {};
        // this.items[0].data = row;
        this.row = row;
        this.type = type ? type : null;
        this.view = view || false;
      },
      immediate: true
    },
    processData:{
      deep: true,
      handler (val) {
        const { indicatorsValue, processInstanceFilesVos } = val || {};
        // console.log(`processData => `,val);
        if(val.formCode){
          console.log(val);
          this.componentName = window.micro.getAsyncBpmFormComponent(val.formCode);
        }
        this.files = processInstanceFilesVos || [];
        this.indicatorsValue = indicatorsValue || null;
      },
      immediate: true
    }
  },
  methods: {
    downloadFile (fileCode, fileName) {
      let file = `/crm-venus/v1/venus/files/download/${fileCode}.id`;
      // const blob = new Blob(content) // 构造一个blob对象来处理数据
      // 对于<a>标签，只有 Firefox 和 Chrome（内核） 支持 download 属性
      // IE10以上支持blob但是依然不支持download
      if ("download" in document.createElement("a")) {
        // 支持a标签download的浏览器
        const link = document.createElement("a"); // 创建a标签
        link.download = fileName; // a标签添加属性
        link.style.display = "none";
        link.href = file;
        document.body.appendChild(link);
        link.click(); // 执行下载
        URL.revokeObjectURL(link.href); // 释放url
        document.body.removeChild(link); // 释放标签
      }
    }
  }
};
</script>
