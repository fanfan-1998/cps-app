<!--
 * @Author: NeveSto
 * @Date: 2022-10-08 17:16:55
 * @LastEditors: kasuie
 * @LastEditTime: 2022-10-11 16:15:50
 * @Description: 
-->
<template>
  <div class="content">
    <div class="title">
      <div class="title-body">
        <image :src="icon" class="title-icon" v-if="icon"></image>
        <div class="required" v-if="stateType == 'Y'">*</div>
        <div
          :class="['title-text', isFlex1?'flex-1':'']"
          :style="{color:titleColor}"
          >{{ title }}</div
        >
        <div class="title-desc">{{ desc }}</div>
      </div>
      <slot name="title"></slot>
    </div>
    <slot></slot>
  </div>
</template>

<script>
export default {
  props: {
    // 图标
    icon: {
      type: String,
      value: "",
    },
    // 标题
    title: {
      type: String,
      value: "",
    },
    //*号
    stateType: {
      type: String,
      value: "",
    },
    // 标题是否有flex:1样式
    isFlex1: {
      type: Boolean,
      value: false,
    },
    // 右侧小字
    desc: {
      type: String,
      value: "",
    },
    // 标题颜色
    titleColor: {
      type: String,
      value: "#0579FE",
    }
  },
};
</script>

<style lang="scss" scoped>
/* dailyWork/components/card-title/index.wxss */
.title {
  display: flex;
  align-items: center;
  padding: 34px 24px 40px 24px;
}
.title-body {
  flex: 1;
  display: flex;
  align-items: center;
  flex-wrap: wrap;
}
.title-icon {
  width: 30px;
  height: 30px;
  padding-right: 16px;
}
.title-text {
  font-size: 30px;
  color: #0579fe;
  /* font-weight: 600; */
}
.title-desc {
  flex-shrink: 0;
  white-space: nowrap;
  font-size: 28px;
  color: #999;
}
.flex-1 {
  flex: 1;
}
.required {
  color: red;
  font-size: 26px;
  margin-right: 10px;
}
.content{
  border-radius: 10px;
  background-color: white;
  margin-bottom: 24px;
}
</style>
