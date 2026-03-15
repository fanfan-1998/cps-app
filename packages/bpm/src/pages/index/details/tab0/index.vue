<!--
 * @Author: 崔开均
 * @Date: 2023-05-04 16:02:00
 * @LastEditTime: 2023-06-16 10:41:00
 * @LastEditors: yangzhang
 * @Description: In User Settings Edit
 * @FilePath: \cps-h5\packages\approval\src\views\schedule\details\tab1\index.vue
-->
<template>
  <div>
    <div class="detail-list">
      <div class="items">
        <div class="item">
          <div>
            <div class="item-one item-public">
              <div class="public-title">
                <span class="title-border" />摘要
              </div>
            </div>
            <div class="item-two item-public">
              <div class="public-label">
                流程名称
              </div>
              <div class="public-value">
                {{ detail.processName }}
              </div>
            </div>
            <div class="item-three item-public">
              <div class="public-label">
                流程编码
              </div>
              <div class="public-value">
                {{ detail.processNo }}
              </div>
            </div>
            <div class="item-three item-public">
              <div class="public-label">
                主题
              </div>
              <div class="public-value">
                {{ detail.processTitle }}
              </div>
            </div>
            <div class="item-three item-public">
              <div class="public-label">
                发起人
              </div>
              <div class="public-value">
                {{ detail.submitUserName }}
              </div>
            </div>
            <div class="item-three item-public">
              <div class="public-label">
                发起人职位
              </div>
              <div class="public-value">
                {{ detail.positionName }}
              </div>
            </div>
            <div class="item-three item-public">
              <div class="public-label">
                发起人所属组织
              </div>
              <div class="public-value">
                {{ detail.orgName }}
              </div>
            </div>
            <div class="item-three item-public">
              <div class="public-label">
                发起日期
              </div>
              <div class="public-value">
                {{ detail.createTime }}
              </div>
            </div>
            <div class="item-three item-public">
              <div class="public-label">
                详情
              </div>
              <div class="public-value">
                {{ detail.remark }}
              </div>
            </div>
          </div>
        </div>
        <div
          v-show="detail.indicatorsValue && detail.indicatorsValue.length > 0"
          class="item"
        >
          <div class="public-title">
            <span class="title-border" />流程指标
          </div>
          <div class="content">
            <vTable
              :option="flowData"
              :data="detail.indicatorsValue"
            />
          </div>
        </div>
        <div
          v-show="detail.processTaskLogs && detail.processTaskLogs.length > 0"
          class="item"
        >
          <div class="public-title">
            <span class="title-border" />审批意见
          </div>
          <div class="content">
            <vTable
              :option="approverData"
              :data="detail.processTaskLogs"
            />
          </div>
        </div>
        <div class="item">
          <div class="public-title">
            <span class="title-border" />附件
          </div>
          <div class="content">
            <!-- detail.processInstanceFilesVos -->
            <vTable
              :option="fileData"
              :data="detail.processInstanceFilesVos"
            >
              <template v-slot:cz="{row}">
                <div
                  v-if="row.prefix === 'jpg' || row.prefix === 'png' || row.prefix === 'pdf'"
                  class="does"
                >
                  <div
                    class="does_view"
                    style="color: #409eff;cursor: pointer;"
                    @click="perview(`/crm-venus/v1/venus/images/${row.fileCode}.id`)"
                  >
                    预览
                  </div>
                  <div
                    style="color: #409eff;cursor: pointer;"
                    @click="downLoad(row)"
                  >
                    下载
                  </div>
                </div>
                <div v-else class="does">
                  <div
                    style="color: #409eff;cursor: pointer;"
                    @click="downLoad(row)"
                  >
                    下载
                  </div>
                </div>
              </template>
            </vtable>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import "../index.scss";
import vTable from "@/components/v-table/index.vue";
import { AtButton } from "taro-ui-vue";
import Taro from "@tarojs/taro";
import API from "@/api/list";
import request from "@/utils/request";
import {download} from '@/utils/util';
export default {
  components: {
    vTable,
    AtButton,
  },
  props: {
    tab0data: {
      type: Object,
      default: () => {},
    },
  },
  data() {
    return {
      flowData: {
        headerAlign: "center",
        columnAlign: "center",
        column: [
          {
            label: "节点名称",
            prop: "nodeName",
          },
          {
            label: "指标",
            prop: "indicators",
          },
        ],
      },//流程指标
      approverData: {
        headerAlign: "center",
        columnAlign: "center",
        column: [
          {
            label: "处理人",
            prop: "modifyName",
          },
          {
            label: "操作动作",
            prop: "operateTypeName",
          },
          {
            label: "审批时间",
            prop: "modifyTime",
          },
          {
            label: "审批意见",
            prop: "operateRemark",
          },
        ],
      },//审批意见
      fileData: {
        headerAlign: "center",
        columnAlign: "center",
        column: [
          {
            label: "附件名称",
            prop: "originalFileName",
          },
          {
            label: "上传者",
            prop: "createName",
          },
          {
            label: "上传时间",
            prop: "createTime",
          },
          {
            label: "操作",
            prop: "cz",
            slot: true,
          },
        ],
      },//附件
      data: [
        {
          scz: "小智",
          fjmc: "流程图",
          scsj: "333",
        },
      ],
      row:{},
      type:null,
      detail:{},
      remark:"",
    };
  },
  watch: {
    tab0data: {
     deep: true,
      handler (val, _) {
        const { row, type } = val || {};
        this.row = row;
        this.type = type ? type : null;
      },
      immediate: true
    },
  },
  created() {
      let {
          router: {
              params
          },
      } = Taro.getCurrentInstance();
      params = JSON.parse(params.data);
      this.getDetail(params.processInstanceId)
  },
  methods: {
    textChange(e){
      this.remark= e;
    },
    // 预览图片
      perview(item) {
        Taro.previewImage({
          current: item,
          urls:[item]
        });

      },
    // 下载
    downLoad(row) {
      download(`/crm-venus/v1/venus/files/download/${row.fileCode}.id`,row.originalFileName)

    },
    //查询详情
     getDetail(id){
      Promise.all([request.get("/crm-mdm/v1/dictionary/dictdata/findContainExtendByConditions", {
        dictTypeCode: "bpm_log_operate_type",
      }), request.get(`${API.FIND_PROCESS_DETAIL}?processInstanceId=${id}`)]).then(([res1,res2]) => {
          // console.log(`getDetail =>`,res1,res2);
          if(res2){
            const operate_type = res1 || [];
            if(res2.processTaskLogs && operate_type.length){
              res2.processTaskLogs.forEach(item => {
                const obj = operate_type.find(elem => elem.dictCode === item.operateType);
                if(obj){
                  item.operateTypeName = obj.dictValue
                }

              })
            }
            this.detail = res2 || {};
          }
      })
      // request.get(`${API.FIND_PROCESS_DETAIL}?processInstanceId=${id}`).then(res=>{
      //   if(!Object.keys(res).length) return;
      //   console.log('详情：',res)
      //   this.detail = res || {};
      // })
    },
  }
};
</script>
