<template>
  <div class="notification" v-if="visible">
    <div class="notification-content">{{ message }}</div>
  </div>
</template>

<script>
import "./notification.scss";

export default {
  props: {
    message: {
      type: String,
      required: true
    },
    duration: {
      type: Number,
      default: 3000 // 默认3秒关闭
    }
  },
  data() {
    return {
      visible: false,
      timer: null // 存储定时器ID，用于后续清除
    }
  },
  methods: {
    show() {
      this.visible = true;
      // 先清除可能存在的旧定时器，避免重复触发
      if (this.timer) {
        clearTimeout(this.timer);
      }
      // 保存定时器ID
      this.timer = setTimeout(() => {
        this.visible = false;
        this.timer = null; // 执行后清空定时器ID
      }, this.duration);
    }
  },
  beforeDestroy() {
    // 组件销毁前强制清除定时器，防止内存泄露
    if (this.timer) {
      clearTimeout(this.timer);
    }
  }
}
</script>

<style scoped></style>