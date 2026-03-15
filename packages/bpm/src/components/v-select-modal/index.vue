<!--
 * @Author: kasuie
 * @Date: 2022-09-26 17:54:32
 * @LastEditors: kasuie
 * @LastEditTime: 2022-10-14 15:33:51
 * @Description: 
-->
<template>
  <div>
    <AtDrawer
      v-if="!isModal"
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
        ref="drawerRef"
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
    <AtModal
      v-else
      :is-opened="opened"
      class="self-modal"
    >
      <AtModalHeader class="self-title">
        {{ title }}
      </AtModalHeader>
      <AtModalContent>
        <select-list 
          ref="modalRef"
          :config="ListConfig"
          @onCheckChange="onOk"
        />
      </AtModalContent>
      <AtModalAction>
        <Button
          class="self-back"
          @click="() => this.$emit('onClose')"
        >
          关闭
        </Button>
        <Button
          class="self-submit"
          @click="submit"
        >
          确定
        </Button>
      </AtModalAction>
    </AtModal>
  </div>
</template>
<script>
import "./index.scss";
import SelectList from "../v-select-list/index.vue";
import { 
    AtModal,
    AtModalHeader,
    AtModalContent,
    AtModalAction,
    AtButton,
    AtDrawer } from "taro-ui-vue";
export default {
    components: {
        AtModal,
        AtModalHeader,
        AtModalContent,
        AtModalAction,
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
            defaultConfig: {
                idKey: "userCode",
                rowClick: false,
                columns: [
                    { field: "userCode", title: "用户编码" },
                    { field: "userName", title: "用户名称" },
                    { field: "positionName", title: "用户职位" }
                ],
                multiple: true
            },
            params: {}
        };
    },
    watch: {
        modalConfig: {
            deep: true,
            handler(val, _) {
                if( typeof val == "object" ) {
                    const { config, title, params, ...others } = val;
                    this.title = title || "选择";
                    this.params = params || {};
                    this.ListConfig = {
                        ...this.defaultConfig,
                        ...config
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
                    this.params = {};
                    this.$refs.drawerRef ? this.$refs.drawerRef.clear() : null;
                    this.$refs.modalRef ? this.$refs.modalRef.clear() : null;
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