<!--
 * @Author: kasuie
 * @Date: 2022-10-14 13:46:08
 * @LastEditors: kasuie
 * @LastEditTime: 2022-10-14 18:54:56
 * @Description: 
-->
<template>
  <view class="filter-drawer">
    <div class="filter-items">
      <!-- <div class="filter-item-top">
                <AtIcon value="chevron-left" @click.native='close' size="50" color="#999999"></AtIcon>
                按条件筛选
            </div> -->
      <div class="filter-item-type">
        <div class="filter-item-title">
          用户编码
        </div>
        <div class="filter-item-content">
          <div class="type-items">
            <input
              v-model="form.userCode"
              class="filter-drawer-input"
              placeholder="请输入用户编码"
            >
          </div>
        </div>
      </div>
      <div class="filter-item-type">
        <div class="filter-item-title">
          用户名
        </div>
        <div class="filter-item-content">
          <div class="type-items">
            <input
              v-model="form.userName"
              class="filter-drawer-input"
              placeholder="请输入用户名"
            >
          </div>
        </div>
      </div>
      <div class="filter-item-type">
        <div class="filter-item-title">
          组织编码
        </div>
        <div class="filter-item-content">
          <div class="type-items">
            <input
              v-model="form.orgCode"
              class="filter-drawer-input"
              placeholder="请输入组织编码"
            >
          </div>
        </div>
      </div>
      <!-- <div class="filter-item-type">
                <div class="filter-item-title">组织名称</div>
                <div class="filter-item-content">
                    <div class="type-items">
                       <input class="filter-drawer-input" placeholder="请输入组织名称" v-model="form.orgName" />
                    </div>
                </div>
            </div> -->
    </div>
    <div class="filter-btn">
      <AtButton
        class="filter-def filter-back"
        :on-click="reset"
      >
        重置
      </AtButton>
      <AtButton
        class="filter-def filter-submit"
        :on-click="submitFilter"
      >
        确认
      </AtButton>
    </div>
  </view>
</template> 
<script>
import "./index.scss";
import { AtIcon, AtButton } from "taro-ui-vue";
export default {
    components: {
        AtIcon,
        AtButton
    },
    props: {
        defaultParams: {
            type: Object,
            default: () => {},
        },
    },
    data () {
        return {
            form: {
                orgCode: "",
                userCode: "",
                userName: "",
                orgName: ""
            }
        }
    },
    watch: {
        defaultParams: {
            deep: true,
            handler(val) {
                if(val) {
                    const { userCode, orgCode, userName, orgName } = val || {};
                    this.form.userCode = userCode || "";
                    this.form.orgCode = orgCode || "";
                    this.form.userName = userName || "";
                    this.form.orgName = orgName || "";
                }
            },
            immediate: true
        }
    },
    methods: {
        // 重置表单
        reset() {
            this.form = {
                orgCode: "",
                userCode: "",
                userName: "",
                orgName: ""
            }
        },
        // 关闭
        close() {
            this.$emit('close')
        },
        submitFilter() {
            this.$emit("filter", this.form)
        }
    }
}
</script>
    