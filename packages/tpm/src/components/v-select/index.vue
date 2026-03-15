<template>
  <div class="v-select">
    <div class="v-select-cont" @click="openSheet">
      <span class="v-select-title">
        <span v-if="required" class="required">*</span>
        {{ title }}
      </span>
      <span class="v-select-value">
        {{ dictValue || `请选择${title}` }}
        >
      </span>
    </div>
    <AtActionSheet :is-opened="isOpened" :on-close="handleClose">
      <AtActionSheetItem
        v-for="(item, idx) in list"
        :key="idx"
        :on-click="
          () => {
            clickBtn(item.dictCode);
          }
        "
      >
        {{ item.dictValue }}
      </AtActionSheetItem>
    </AtActionSheet>
  </div>
</template>

<script>
import { AtActionSheet, AtActionSheetItem } from "taro-ui-vue";
import Api from "@/api/index.ts";
import request from "@/utils/request";
export default {
  components: {
    AtActionSheet,
    AtActionSheetItem,
  },
  props: {
    title: String,
    field: String,
    required: Boolean,
    dictCode: String,
    isView: Boolean,
    props: {
      type: Object,
      default: () => {
        return {};
      },
    },
    value: {
      type: [String, Number],
      default: null,
    },
  },
  data() {
    return {
      isOpened: false,
      list: [],
      dictValue: this.value,
    };
  },
  watch: {
    "props.dictCode": {
      handler(n, o) {
        if (n != o) {
          this.getListByDicCode(n);
        }
      },
      immediate: true,
      deep: true,
    },
  },
  methods: {
    openSheet() {
      if (this.isView) return false;
      this.isOpened = true;
    },
    handleClose() {
      this.isOpened = false;
    },
    clickBtn(value) {
      console.log(value, "value");
      this.$emit("change", {
        field: this.field,
        value,
      });
      this.dictValue = this.list.find((e) => e.dictCode == value).dictValue;
      this.handleClose();
    },
    getListByDicCode(code) {
      request
        .get(Api.getDict, {
          dictTypeCode: code,
        })
        .then((res) => {
          this.list = res;
          if (this.dictValue) {
            this.dictValue = this.list.find(
              (e) => e.dictCode == this.dictValue
            ).dictValue;
          }
        });
    },
  },
};
</script>

<style lang="scss" scoped>
.v-select {
  &-cont {
    padding: 20px 10px;
    border-bottom: 1px solid #f8f8f8;
    border-top: 1px solid #f8f8f8;
    display: flex;
    justify-content: space-between;
    background-color: white;
  }
  &-title {
    font-size: 32px;
    color: #333;
  }
  &-value {
    font-size: 32px;
    color: #999;
  }
}
</style>
