<!--
 * @Author: your name
 * @Date: 2021-09-17 14:26:31
 * @LastEditTime: 2021-09-17 15:32:10
 * @LastEditors: Please set LastEditors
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
        @click="avtiveFn(inx)"
        :class="active == inx ? 'slef-active' : ''"
      >
        {{ vo }}
      </div>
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
  methods: {
    avtiveFn(inx) {
      this.active = inx;
      this.$emit('avtiveFn', this.active);
    },
  },
};
</script>
