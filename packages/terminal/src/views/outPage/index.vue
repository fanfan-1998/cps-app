<!--
 * @Author: chenlei
 * @Date: 2021-07-23 10:32:41
 * @LastEditors: chenlei
 * @LastEditTime: 2021-07-23 10:48:09
 * @Description: 登录页面
-->

<template>
  <web-view :src="src"> </web-view>
</template>

<script>

export default {
  name: 'Error',
  components: {},
  data() {
    return {
      src: ""
    }
  },
  onLoad(options) {
    this.src = decodeURIComponent(options.src)
  },

  methods: {

  }
}
</script>
