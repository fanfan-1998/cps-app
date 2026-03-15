<!--
 * @Author: chenlei
 * @Date: 2021-08-25 11:18:25
 * @LastEditors: Tang Hao
 * @LastEditTime: 2023-06-01 15:05:48
 * @Description:
-->
<template>
  <Drawer :title="title" :show="show" mask right :width="300" :onClose="onClose">
    <!-- <div class="bm-filter-drawer">
      <div class="title">
        <bm-icon type="bm-left-line" /> -->
        <!-- {{ title }} -->
      <!-- </div>  -->
      <div class="bm-form">
        <div v-for="rule in rules" :key="rule.field" class="bm-form-item">
          <div class="bm-form-label">
            {{ rule.label }}
          </div>
          <div class="bm-form-content">
            <component :is="rule.type" v-if="rule.type != 'at-input'" v-bind="rule.props" :value="data[rule.field]"
              :on-change="(value) => handleChangeAt(value, rule)" />
            <input :value="data[rule.field]" v-if="rule.type == 'at-input'" :placeholder="rule.props.placeholder"
              @change="(event) => handleChangeInput(event, rule, rule.field)" class="protogenesis-input" />
          </div>
        </div>
      </div>
      <div slot="footer" class="bm-form-btn">
        <at-button type="secondary" :on-click="reset">
          重置
        </at-button>
        <view @tap="submit" class="drawer-search-btn">
          确认
        </view>
      </div>
    <!-- </div> -->
  </Drawer>
</template>

<script>
import Drawer from '../../drawer/index.vue'
import "./index.scss";
export default {
  components: {
    Drawer
  },
  props: {
    show: {
      type: Boolean,
      default: () => false
    },
    title: {
      type: String,
      default: () => '',
    },
    rules: {
      type: Array,
      default: () => []
    },
    onChange: {
      type: Function,
      default: function () {
        return function () { }
      },
    }
  },
  emits: ["doDrawer"],
  data() {
    return {
      data: {}
    }
  },
  created() {
    if (this.rules) {
      this.rules.forEach((rule) => {
        let { field, value } = rule;
        this.data[field] = value;
      });
    }
  },
  methods: {
    reset() {
      for (let key in this.data) {
        this.data[key] = ''
      }
      // this.data = {};
    },
    onClose() {
      this.$emit('doDrawer')
    },
    submit() {
      this.onChange && this.onChange(this.data);

    },
    handleChangeInput(value, rule) {
      let { field } = rule;
      let tmp = {
        [field]: value.detail.value

      };

      this.data = Object.assign({}, this.data, tmp);
    },
    handleChangeAt(value, rule) {
      let { field } = rule;
      let tmp = {
        [field]: value

      };

      this.data = Object.assign({}, this.data, tmp);
    }
  }
}
</script>
