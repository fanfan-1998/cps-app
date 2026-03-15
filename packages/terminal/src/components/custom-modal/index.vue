<template>
  <div class="custom-modal" v-if="show">
    <div class="custom-modal_body">
      <div>
        <div class="modal_body_header row">
          {{ "选择" }}
        </div>
        <div class="modal_body_center">
          <div class="row"
               @click="selectData = i"
               :class="{'selected': i[options.value] === selectData[options.value]}"
               v-for="i in listData">
            {{ i[options.label] }}
          </div>
        </div>
        <div class="modal_body_footer ">
          <div class="row toRed" @click="selectConfirm">确认</div>
          <div class="row" @click="this.onClose">取消</div>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import './index.scss'

export default {
  name: "index",
  props: {
    show: {
      type: Boolean,
      default: false,
    },
    title: {
      type: String,
      default: "选择",
    },
    options: {
      type: Object | undefined,
      default: () => {
        return {label: "name", value: "code"}
      }
    },
    listData: {
      type: Array,
      default: () => []
    },
    /** 点击取消回调*/
    onClose: {
      type: Function,
      default: function () {
        return function () { };
      }
    },
    /** 点击取消回调*/
    onConfirm: {
      type: Function,
      default: function () {
        return function () { };
      }
    },
  },
  data() {
    return {
      selectData: {},
    }
  },
  methods: {
    /**
     * 确认
     */
    selectConfirm() {
      this.visible = false
      console.log(this.visible);
      this.onConfirm(this.selectData)
      this.onClose()
    }
  }
}
</script>

<style scoped lang="scss">


</style>
