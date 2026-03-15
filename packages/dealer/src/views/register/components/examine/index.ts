/*
 * @Author: 李洋
 * @Date: 2021-07-29 11:05:45
 * @LastEditors: Please set LastEditors
 * @LastEditTime: 2021-08-20 11:19:21
 * @Description: file content
 */
import Taro from "@tarojs/taro";
import "./index.scss";
const examines = [
  { label: "联系人", type: "contactPersonName", visible: [1, 2, 3], value: null },
  { label: "联系方式", type: "contactPersonPhone", visible: [1, 2, 3], value: null },
  { label: "终端店铺名称", type: "terminalName", visible: [1, 2, 3], value: null },
  { label: "提交审核日期", type: "auditTime", visible: [1, 2, 3], value: null },
  { label: "提交通过日期", type: "submitTime", visible: [2], value: null },
  { label: "审核驳回日期", type: "rejectTime", visible: [3], value: null },
  { label: "备注", type: "remark", visible: [3], value: null }
];
const imgs = {
  1: require("../../../../assets/images/register/haveinhand@2x.png"),
  2: require("../../../../assets/images/register/approved@2x.png"),
  3: require("../../../../assets/images/register/reviewrejected@2x.png")
};
export default {
  props: {
    value: {
      type: Object,
      default: null
    }
  },
  data() {
    return {
      status: 1, // 2审核通过 1审核中 3审核驳回
      statusImg: '',
      data: []
    };
  },
  watch: {
    value(val) {
      this.setData(val);
    }
  },
  mounted() {
    const status = this.value?.auditStatus;
    this.status = status;
    this.statusImg = imgs[status];
    this.data = examines.filter(v => v.visible.includes(status));
    this.setData(this.value)
  },
  methods: {
    setData(data) {
      if (typeof data === "object") {

        const obj = data;
        for (let key in obj) {
          this.data = this.data.map(v => {
            if (v.type === key) {
              v.value = obj[key];
            }
            return { ...v };
          });
        }
      }
    },
    onClick() {
      if (this.status === 3) {
        // 重新编辑
      } else {
        // 查看详情
      }
    },
    goPage() {
      Taro.redirectTo({
        url: "/views/login/index",
      })
    }
  }
};
