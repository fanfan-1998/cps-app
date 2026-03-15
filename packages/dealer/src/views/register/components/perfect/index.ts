/*
 * @Author: 李洋
 * @Date: 2021-07-29 11:05:45
 * @LastEditors: Please set LastEditors
 * @LastEditTime: 2021-09-08 14:34:13
 * @Description: file content
 */
import mixins from "../../mixins";
import "./index.scss";
export default {
  mixins: [mixins],
  props: {
    onChange: {
      type: Function,
      default: function() {
        return function() {};
      }
    },
    prames: {
      type: Object,
      default: {}
    },
    rule: {
      type: Array,
      default: []
    }
  },
  data() {
    return {
      rules: this.rule,
      // phone: null,
      // code: null,
      uploadIcon: require('../../../../assets/images/upload-img@2x.png')
    };
  },
  mounted() {
    this.onChange && this.onChange(this.rules);
  },
  methods: {
    getString(string, num = 3) {
      if(string && string.length > num) {
        return string.slice(0, num) + '...'
      }
      return string || '-';
    },
    handleChange(prames) {
      const { item, ruleIndex, event } = prames;
      const _event = event.target ? event.target.value : event;
      let obj: any = { [item.field]: _event,}
      if(item.field === 'channel') {
        const dataSource = item.props?.dataSource || [];
        const index = item.value ? Number(_event) : 0;
        obj.channel = dataSource[index] || ""
      }
      this.$store.commit("setRegisters", obj);
      this.rules.forEach((ruleItem, index) => {
        if (index === ruleIndex) {
          ruleItem.rule.forEach(v => {
            if (v.field === item.field) {
              v.value = event.target ? event.target.value : event;
            }
            return { ...v };
          });
        }
        return { ...ruleItem };
      });
      this.onChange && this.onChange(this.rules);
    },
    getCode() {
      this.onCode({phone: this.app?.registers?.contactPersonPhone});
    }
  }
};
