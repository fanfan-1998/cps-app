<script>
import Taro from '@tarojs/taro'
import './index.scss'

export default {
  data() {
    return {
      icon: "",
      content: "",
      visible: false,
      timer: null
    }
  },
  mounted() {
    Taro.eventCenter.on('showToast', (options) => {
      this.content = options.content
      this.visible = true
      this.icon = options.icon

      if (this.timer) clearTimeout(this.timer)
      this.timer = setTimeout(() => {
        this.visible = false
      }, options.duration || 2000)
    })
  },
  beforeDestroy() {
    this.visible = false
  }
}

</script>

<template>
  <div class='custom-toast__mask' v-if="visible">
    <div :class="['custom-toast__content', icon !== 'none' ? 'with-icon' : 'icon']">
      <span v-if="icon !== 'none'" :class="['custom-toast__icon iconfont icon-' + icon]"/>
      <span class='custom-toast__text'>{content}</span>
    </div>
  </div>

</template>

<style scoped>

</style>
