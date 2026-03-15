<template>
  <div class="search-input">
    <i class="iconfont bm-search"></i>
    <input :placeholder="placeholder" v-model="keyword" type="text" @confirm="confirmInputSearch">
  </div>
</template>

<script>
import "./index.scss"
export default {
  name: "index",
  props: {
    placeholder: String
  },
  data() {
    return {
      keyword: ''
    }
  },
  methods: {
    /**
     * 输入框 确认 查询
     * @param val 输入框
     */
    confirmInputSearch(val) {
      this.$emit('confirm', val)
    }
  }
}
</script>

<style scoped>

</style>
