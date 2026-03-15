<!--
 * @Author: your name
 * @Date: 2021-09-17 14:26:31
 * @LastEditTime: 2022-09-29 16:37:01
 * @LastEditors: kasuie
 * @Description: In User Settings Edit
 * @FilePath: \cps-h5\packages\approval\src\views\schedule\details\tab1\back\index.vue
-->
<template>
  <div>
    <div class="self-items">
      <div
        class="self-item"
        v-for="(vo, inx) in list"
        :key="inx"
        @click="avtiveFn(inx, vo)"
        :class="active == inx ? 'slef-active' : ''"
      >
        {{ vo.processNodeName }}
      </div>
      <div class="self-item" v-if="list.length == 0">无可回退节点</div>
    </div>
  </div>
</template>

<script>
import "./index.scss";
export default {
  props: {
    list: {
      type: Array,
      default: [],
    },
  },
  data() {
    return {
      active: null,
    };
  },
  watch: {
    list: {
      deep: true,
      handler(val, _) {
        if(val) {
          this.active = null;
        }
      },
      immediate: true
    }
  },
  methods: {
    avtiveFn(inx, vo) {
      this.active = inx;
      this.$emit('avtiveFn', vo);
    },
  },
};
</script>
