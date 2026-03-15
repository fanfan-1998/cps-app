<!--
 * @Author: NeveSto
 * @Date: 2022-10-09 17:04:31
 * @LastEditors: FengJie
 * @LastEditTime: 2022-10-10 15:20:12
 * @Description: 
-->
<template>
  <div>
    <slot @tap="showPopup" />
    <Popup
      :z-index="9999"
      :show="show"
      position="bottom"
      bind:close="closePopup"
    >
      <Picker
        v-if="range.length"
        id="picker"
        ref="picker"
        show-toolbar
        toolbar-class="toolbar"
        :columns="range"
        :value-key="valueKey"
        :default-index="defaultIndex"
        :loading="loading"
        @confirm="confirm"
        @cancel="cancel"
      />
      <view
        v-else
        class="picker-popup-empty"
      >
        <image
          class="empty-image"
          src="./images/empty.png"
        />
        <text
          v-if="emptyDesc"
          class="empty-text"
        >
          {{ emptyDesc }}
        </text>
      </view>
    </Popup>
  </div>
</template>

<script>
export default {
  components: {
    Popup,
    Picker,
  },
  props: {
    // 对象数组，配置每一列显示的数据
    range: {
      type: Array,
      value: [],
    },
    // 选项对象中，文字对应的 key
    valueKey: {
      type: String,
      value: "",
    },
    // 单列选择器的默认选中项索引
    defaultIndex: {
      type: Number,
      value: 0,
    },
    loading: {
      type: Boolean,
      value: false,
    },
    // 是否可以点击
    canClick: {
      type: Boolean,
      value: false,
    },
    // 是否可以点击
    disabled: {
      type: Boolean,
      value: false,
    },
    emptyDesc: {
      type: String,
      value: "",
    },
  },
  data() {
    return {
        show: false, // 是否弹出弹窗
    }
  },
  /**
   * 组件的方法列表
   */
   methods: {
    // 显示弹窗
    showPopup: function () {
      if (!this.disabled) {
        let range = this.range;
        if (this.canClick) {
          if (range && range.length > 0) {
            this.show = true
          } else {
            this.$emit('click');
          }
        } else {
            this.show = true
        }
      }
    },
    onShow: function () {
        this.show = true
    },
    // 关闭弹窗
    closePopup: function () {
        this.show = false
    },
    // 点击取消按钮
    cancel: function () {
      this.closePopup();
      this.$emit('cancel');
    },
    // 点击确定按钮
    confirm: function (idx) {
      this.closePopup();
      let keyvalue = e.detail.value;
      this.triggerEvent('confirm', { value: idx, keyvalue: keyvalue });
    },
    // 设置默认选中项
    setIndexes: function (index) {
      this.$refs.picker.setColumnValue([index]);
    },
  },
};
</script>

<style lang="scss" scoped></style>
