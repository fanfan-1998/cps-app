<!--
 * @Author: 程新智
 * @Date: 2021-09-16 20:29:52
 * @LastEditTime: 2022-10-13 18:58:43
 * @LastEditors: kasuie
 * @Description: In User Settings Edit
 * @FilePath: \cps-h5\packages\approval\src\views\schedule\details\tab2\index.vue
-->
<template>
  <div class="tab2-content">
    <div class="tab2-items">
      <div
        v-for="(vo, inx) in items"
        :key="inx"
        class="tab2-item"
      >
        <div
          class="tab2-item-icon"
        >
          <img
            src="@/assets/images/schedule/tg.png"
          >
        </div>
        <div class="tab2-item-content">
          <div class="tab2-item-content-one">
            <div>{{ vo.userName }}</div>
            <div>{{ vo.createTime }}</div>
            <div>审批意见：{{ vo.content }}</div>
          </div>
          <div :class="`tab2-item-content-two ${vo.operationStr == '驳回' ? 'tab2-item-content-two-error' : ''}`">
            {{ vo.operationStr }}
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import "./index.scss";
import request from "@/utils/request";
export default {
  components:{
  },
  props: {
    row: {
      type: Object,
      default: () => {},
    }
  },
  data() {
    return {
      states: ["通过", "回退", "驳回"],
      options: [], // 数据字典
      items: [], // 日志数据
      rows:{},
      type:null,
      remark:"",
    };
  },
  watch: {
    row: {
      deep: true,
      handler (val, _) {
        if(val) {
          const { row, type,_index } = val;
          (_index == 2 && this.items.length == 0) ? this.getOptRecords(val) : null;
          this.type=type;
          this.rows=row;
        }
        console.log(val);
      },
      immediate: true
    }
  },
  methods: {
    /**
     * @description: 根据数据查找流程日志
     * @param {*} params 数据
     */
    getOptRecords (params) {
      const { processInstanceId, processNo } = params;
      let url = "/crm-workflow/v1/processTaskLog/findByProcessNo";
      processInstanceId ? url = "/crm-workflow/v1/processTaskLog/findByProcessInstanceId": null;
      request
        .get(url, {
          processInstanceId: processInstanceId,
          processNo: processNo,
        })
        .then((res) => {
          if(res) {
            let arr = [];
            res.map(v => {
              const { processLogRecordVos } = v;
              arr = processLogRecordVos ? arr.concat(processLogRecordVos) : arr;
            })
            this.items = arr;
            this.findDictCodes();
          }
        })
    },
    /**
     * @description: 数据字典格式化数据
     */
    async findDictCodes () {
      const res = await request.get("/crm-mdm/v1/dictionary/dictdata/findByDictTypeCodeList", {
        dictTypeCodeList: ["bpm_log_operate_type"]
      });
      this.options = res ? res["bpm_log_operate_type"] || [] : [];
      this.items = this.items.map(v => {
        const index = this.options.findIndex(vv => vv.dictCode == v.operation);
        if(index > -1) {
          v.operationStr = this.options[index].dictValue;
        }
        // v.createTime = moment(v.createTime).format("YYYY-MM-DD HH:mm:ss"); // 格式化时间
        v.createTime = this.formatDate(v.createTime); // 格式化时间
        return v;
      }).sort(function(a, b) { // 根据时间排序
          return b.createTime < a.createTime ? -1 : 1
      });
    },
    formatDate(val){
      let now = new Date(val);
      let year = now.getFullYear(); //得到年份
      let month = now.getMonth()+1;//得到月份
      let date = now.getDate();//得到日期
      let hour= now.getHours();//得到小时数
      let minute= now.getMinutes();//得到分钟数
      let second= now.getSeconds();//得到秒数
      return `${year}-${month}-${date} ${hour}:${minute>9?'':'0'}${minute}:${second>9?'':'0'}${second}`
   },
  }
};
</script>
