<!--
 * @Author: NeveSto
 * @Date: 2022-10-09 15:14:44
 * @LastEditors: NeveSto
 * @LastEditTime: 2022-10-09 16:45:26
 * @Description: 
-->
<template>
  <div class="card">
    <div class="title">
      <div class="title-line"></div>
      <div class="title-text" :style="{ color: titleColor }">{{ title }}</div>
      <slot name="title"></slot>
    </div>
    <slot></slot>
  </div>
</template>
<script>
export default {
  props: {
    titleColor: String,
    title: String,
  },
};
</script>
<style lang="scss" scoped>
.card {
  background: #ffffff;
  box-shadow: 0 0 16px 0 rgba(0, 0, 0, 0.04);
  border-radius: 16px;
  margin-bottom: 24px;
}
/* components/custom/card-title-line/index.wxss */
.title{
  display: flex;
  align-items: center;
  padding: 24px;
  position: relative;
}
.title-line{
  width: 6px;
  height: 40px;
  background-color: #0579FE;
  border-radius: 4px;
  position: absolute;
  top: 24px;
  left: 0;
  z-index: 1;
}
.title-text{
  flex: 1;
  font-size: 30px;
  line-height: 40px;
  color: #333;
}
</style>
