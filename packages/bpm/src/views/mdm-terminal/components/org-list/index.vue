<!--
 * @Author: kasuie
 * @Date: 2022-09-26 17:54:32
 * @LastEditors: kasuie
 * @LastEditTime: 2022-10-12 10:56:27
 * @Description:
-->
<template>
  <div>
    <AtDrawer
      :show="show"
      :right="true"
      :on-close="() => this.$emit('onClose')"
      class="self-drawer"
      mask
    >
      <p class="drawer-title">
        {{ title }}
      </p>
      <select-list
        ref="selectRef"
        :config="ListConfig"
        :data="data"
        class="drawer-select"
        @onCheckChange="onOk"
        @loading="(loading) => this.loading = loading"
      />
      <div class="self-drawer-buttons">
        <AtButton
          :loading="loading"
          size="small"
          :on-click="() => this.$emit('onClose')"
        >
          关闭
        </AtButton>
        <AtButton
          :loading="loading"
          size="small"
          type="primary"
          :on-click="submit"
        >
          确定
        </AtButton>
      </div>
    </AtDrawer>
  </div>
</template>
<script>
import "./index.scss";
import SelectList from "./v-select-list/index.vue";
import { AtButton,AtDrawer } from "taro-ui-vue";
export default {
    components: {
        AtButton,
        AtDrawer,
        SelectList
    },
    props: {
        modalConfig: {
            type: Object,
            default: () => {},
        },
        data: {
            type: Array,
            default: () => [],
        },
        isOpened: {
            type: Boolean,
            default: false
        },
        isModal: {
            type: Boolean,
            default: true
        }
    },
    data() {
        return {
            title: "", // 弹框标题
            ListConfig: null, // 弹框配置
            opened: false, // 弹框是否打开
            show: false, // 抽屉是否打开
            loading: false, // 加载状态
            checkedList: [], // 选中数据
            checkedKeys: [],
            params: {}
        };
    },
    watch: {
        modalConfig: {
            deep: true,
            handler(val, _) {
                if(val && typeof val == "object" ) {
                    const { resUrl, config, title, params, ...others } = val;
                    this.title = title || "选择";
                    this.params = params || {};
                    this.ListConfig = {
                        ...config,
                        resUrl
                    }
                    console.log(">>>config", val, others);
                }
            },
            immediate: true
        },
        isOpened: {
            deep: true,
            handler(val, _) {
                this.isModal ?
                this.opened = val || false :
                this.show = val || false ;
                if(typeof val != undefined && !val) {
                    this.$refs.selectRef.clear();
                    this.params = {};
                    this.checkedList = [];
                    this.checkedKeys = [];
                }
            },
        }
    },
    created() {
    },
    methods: {
        onOk({ checkedKeys, checkedList }) {
            this.checkedKeys = checkedKeys;
            this.checkedList = checkedList;
        },
        submit () {
            this.$emit("onGet", {
                paramsData: this.params,
                checkedList: this.checkedList,
                checkedKeys: this.checkedKeys
            })
        }
    }
};
</script>
