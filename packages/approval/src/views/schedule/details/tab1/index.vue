<!--
 * @Author: 程新智
 * @Date: 2021-09-16 19:13:53
 * @LastEditTime: 2021-09-22 14:49:10
 * @LastEditors: Please set LastEditors
 * @Description: In User Settings Edit
 * @FilePath: \cps-h5\packages\approval\src\views\schedule\details\tab1\index.vue
-->
<template>
  <div>
    <div class="list">
      <div class="items">
        <div class="item" v-for="(vo, inx) in items" :key="inx">
          <div v-if="inx === 0">
            <div class="item-one item-public">
              <div class="public-title">
                <span class="title-border"></span>{{ vo.title }}
              </div>
            </div>
            <div class="item-two item-public">
              <div class="public-label">申请人</div>
              <div class="public-value">{{ vo.sqr }}</div>
            </div>
            <div class="item-three item-public">
              <div class="public-label">申请时间</div>
              <div class="public-value">{{ vo.sqsj }}</div>
            </div>
            <div class="item-three item-public">
              <div class="public-label">主题</div>
              <div class="public-value">{{ vo.zt }}</div>
            </div>
            <div class="item-three item-public">
              <div class="public-label">申请人职位</div>
              <div class="public-value">{{ vo.sqrzw }}</div>
            </div>
          </div>
          <div v-if="inx === 1">
            <div class="item-one item-public">
              <div class="public-title">
                <span class="title-border"></span>{{ vo.title }}
              </div>
            </div>
            <div class="item-two item-public">
              <div class="public-label">类型</div>
              <div class="public-value">{{ vo.sqr }}</div>
            </div>
            <div class="item-three item-public">
              <div class="public-label">申请费用金额</div>
              <div class="public-value">{{ vo.sqsj }}</div>
            </div>
            <div class="item-three item-public">
              <div class="public-label">支付方式</div>
              <div class="public-value">{{ vo.zffs }}</div>
            </div>
          </div>
          <div v-if="inx === 2">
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
          </div>
        </div>
        <!-- 附件 -->
        <div class="approval-content">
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
        </div>
        <!-- 表单信息 -->
        <div class="item">
          <div class="item-one item-public">
            <div class="public-title">
              <span class="title-border"></span>表单信息
            </div>
          </div>
          <div class="form-content">
            <formInfo />
          </div>
        </div>
        <!-- 功能操作 -->
        <div class="item">
          <div class="item-one item-public">
            <div class="public-title">
              <span class="title-border"></span>功能操作
            </div>
          </div>
          <div class="form-content">
            <textarea
              class="form-textarea"
              placeholder="请输入审批意见"
              style="width: 100%; min-height: 60px"
              maxlength="100"
              :auto-height="true"
            />
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import "../index.scss";
import vTable from "../../../components/v-table/index.vue";
import formInfo from "./formInfo.vue";
import { AtButton } from "taro-ui-vue";

export default {
  props: {
    tab1Data: {
      type: Object,
      default: () => {},
    },
  },
  components: {
    vTable,
    formInfo,
    AtButton,
  },
  data() {
    return {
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
      items: [
        {
          type: 0,
          title: "申请人信息",
          sqr: "智亚楠",
          sqsj: "2021-09-09 18:00:00",
          zt: "定额活动审批",
          sqrzw: "华南区销售经理",
        },
        {
          title: "流程指标信息",
          zffs: 0,
          sqr: "智亚楠",
          sqsj: "2021-09-09 18:00:00",
        },
        {
          title: "基本信息",
          zffs: 0,
          sqr: "智亚楠",
          sqsj: "2021-09-09 18:00:00",
        },
      ],
    };
  },
  created() {
    console.log(this.tab1Data);
  },
};
</script>
