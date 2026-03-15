/*
 * @Author: 李洋
 * @Date: 2021-07-29 11:05:45
 * @LastEditors: Tang Hao
 * @LastEditTime: 2023-08-23 14:51:22
 * @Description: file content
 */
import { isEmpty } from "@/utils/common";
import "./index.scss";

const contents = [
  {
    flag: "1",
    // icon: require("../../../../assets/images/red-reward@2x.png"),
    value: '0.00',
    label: "红包奖励"
  },
  {
    flag: "2",
    // icon: require("../../../../assets/images/integral-reward@2x.png"),
    value: '0',
    label: "积分奖励"
  },
  {
    flag: "3",
    // icon: require("../../../../assets/images/cost-reward@2x.png"),
    value: '0.00',
    label: "费用奖励"
  }
]
export default {
  props: {
    title: {
      type: String,
      default: "标题"
    },
    prames: {
      type: Object,
      default: {}
    }
  },
  data() {
    return {
      contentData: []
    };
  },
  computed: {
    getname() {
      const standardUnit = this.prames?.standardBox?.standardUnit;
      return isEmpty(standardUnit) ? '' : `（${standardUnit}）`;
    },
  },
  created() {
    this.contentData = this.prames.rewards.map(v => {
      const vitem: any = contents.find(item => item.flag === v.flag) || {};
      return { ...v, icon: vitem.icon, label: vitem.label };
    });
  },
  methods: {
    tipsClass(length, index) {
      if(length < 2) {
        return 'margin-right-none'
      }
      if(length == 2 && index == 1) {
        return 'margin-right-none'
      }
      if(length > 2 && (index + 1) / 3 == 1) {
        return 'margin-right-none'
      }
      return 'margin-right'
    },
    onBack() {
      if (process.env.TARO_ENV === "weapp") {
        Taro.redirectTo({
          url: "/views/index/index",
        });
      } else {
        if (window) {
          window.location.href = `${window.location.origin}/dealer/index`;
        }
      }
    },
    goPage(type) {
      let url = "";
      if (type === 1) {
        this.onBack();
      }
      if (type === 2) {
        // url = "/views/scan/index?";
        if (process.env.TARO_ENV === "weapp") {
          Taro.redirectTo({
            url: "/views/scan/index?",
          });
        } else {
          window.location.href = `${window.location.origin}/dealer/scan`;
        }
        return;
      }
      this.$taro.redirectTo({
        url
      });
    }
  }
};
