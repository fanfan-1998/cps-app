<template>
  <bm-layout class="resources-wrapper" title="卡券" :header="true">
    <view class="resources-header">
      <at-tabs :current="current" :tab-list="tabList" :on-click="handleClick">
        <at-tabs-pane :current="current" :index="0">
          <bm-scroll-view v-if="current === 0">
            <resources-list v-if="dataSourse.length > 0" :serial="current" :dataSourse="dataSourse"></resources-list>
          </bm-scroll-view>
        </at-tabs-pane>
        <at-tabs-pane :current="current" :index="1">
          <bm-scroll-view v-if="current === 1">
            <resources-list v-if="dataSourse.length > 0" :dataSourse="dataSourse" :serial="current"></resources-list>
          </bm-scroll-view>
        </at-tabs-pane>
        <at-tabs-pane :current="current" :index="2">
          <bm-scroll-view v-if="current === 2">
            <resources-list v-if="dataSourse.length > 0" :serial="current" :dataSourse="dataSourse"></resources-list>

          </bm-scroll-view>
        </at-tabs-pane>
        <at-tabs-pane :current="current" :index="3">
          <bm-scroll-view v-if="current === 3">
            <resources-list v-if="dataSourse.length > 0" :serial="current" :dataSourse="dataSourse"></resources-list>
          </bm-scroll-view>
        </at-tabs-pane>
      </at-tabs>

    </view>
    <Modal @getData="this.getData"></Modal>
  </bm-layout>
</template>

<script lang="ts">
import Taro from "@tarojs/taro";
import request from "@/utils/request";
import { coupon } from "../../api";
import "./index.scss";
import List from "./component/list/index.vue"
import { mapState } from "vuex";
import Modal from './component/modal/index.vue'


const { Get_All_Coupon,Counpon_Number } = coupon; // 资源签收列表
export default {
  name: "resourse_index",
  components: {
    "resources-list": List,
    Modal
  },
  data() {
    return {
      url: Get_All_Coupon,
      current: 0, //当前选择的标签页
      tabList: [
        { title: "全部", value: "0" },
        { title: "待领取", value: "1" },
        { title: "已完成", value: "2" },
        { title: "已过期", value: "3" },
      ], //领取状态的选项卡列表
      dataSourse: [],//资源列表
      tabListIndex:[],//tabList各索引的数量
    }
  },
  computed: mapState({
    form: (state) => state.form,
  }),
  // 首先从路由参数中获取到current参数，如果存在则赋值给current变量。接下来，调用getData方法加载资源列表数据，并更新tabList数组中对应标签页的标题。
  created() {
    let {
      router: { params },
    } = Taro.getCurrentInstance() as any;
    params.current ? this.current = Number(params.current) : '';
    this.getData(this.current);
    this.getNumber()
  },
  watch: {
    current(val) {
      console.log("current>>>", val);
    }
  },
  methods: {
    // 切换tabs
    handleClick(value) {
      this.current = value;
      this.getData(value);
    },
    // 切换tabs获取相关数据
    async getData(prames) {

      let parame = {
        // enableStatus: "009",
        // queryFlag: "H5",
        // selectType: 2,//已过期
        current: 1,
        size: 10,

      }
      console.log("prames", prames);

      // tab值判断
      if (prames) {
        prames--;
        // 0:待领取 1:已完成 2:已过期
        switch (prames) {
          case 0:
            parame = {
              ...parame,
              receiveState: 0,
            }
            break;
          case 1:
            parame = {
              ...parame,
              receiveState: 1,
            }
            break;
          case 2:
            parame = {
              ...parame,
              selectType: 2,
            }
            break;
          default:
            break;
        }

      }

      console.log("parame", parame);
      // 请求获取数据
      const res = await request.get(this.url, parame);


      // 获取数据之后 更新标题 后面显示符合条件的数据
      if (prames >= 0&&this.tabListIndex.length) {
        this.tabList = this.tabList.map((item, i) => {
            item.title = item.title.replace(/ *\([^)]*\) */g, "") + `(${this.tabListIndex[i]})`;
          return item;
        });
      }
      this.dataSourse = res.records;
    },
   async getNumber(){
        let res = await request.get(Counpon_Number);
      if (res.allCount) {
        this.tabListIndex = [res.allCount,res.unclaimedCount,res.receiveCount,res.expiredCount]

      }
    }
  }
}
</script>
