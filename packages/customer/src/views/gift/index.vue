<template>
  <view class="resources-header">
    <at-tabs :current="current" :tab-list="tabList" :on-click="handleClick">
      <at-tabs-pane :current="current" :index="0"/>
      <at-tabs-pane :current="current" :index="1"/>
      <at-tabs-pane :current="current" :index="2"/>
      <at-tabs-pane :current="current" :index="3"/>
    </at-tabs>
    <bm-scroll-view
        ref="scrollView3"
        :onDataSourses="getData"
        :data-source-url="url"
        :auto-get-list="false"
      >
      <template v-slot="{ data }">
        <resources-list
          :serial="current"
          :dataSourse="data"
          @refresh="refresh"
        ></resources-list>
      </template>
      </bm-scroll-view>
  </view>
</template>

<script>
import Taro from "@tarojs/taro";
import request from "@/utils/request";
import { gift } from "../../api";
import "./index.scss";
import List from "./component/list/index.vue";
import { mapState } from "vuex";

const { GIFT_LIST, GIFT_NUMBER } = gift; // 资源签收列表
export default {
  name: "resourse_index",
  components: {
    "resources-list": List,
  },
  data() {
    return {
      url: GIFT_LIST,
      current: 0, //当前选择的标签页
      tabList: [
        { title: "全部", value: "0" },
        { title: "待核销", value: "1" },
        { title: "待发货", value: "4" },
        { title: "待收货", value: "5" },
        { title: "已完成", value: "2" },
        // { title: "部分核销", value: "3" },
        { title: "已过期", value: "4" },
      ], //领取状态的选项卡列表
      dataSourse: [], //资源列表
      tabListIndex: [], //tabList各索引的数量
      params: {
        current: 1,
        size: 5,
        page: 1,
        auditState: "",
        selectType: null
      },
    };
  },
  computed: mapState({
    form: (state) => state.form,
  }),
  // 首先从路由参数中获取到current参数，如果存在则赋值给current变量。接下来，调用getData方法加载资源列表数据，并更新tabList数组中对应标签页的标题。
  created() {
   
  },
  onShow() {
    let {
      router: { params },
    } = Taro.getCurrentInstance();
    params.current ? (this.current = Number(params.current)) : "";
    // this.setParams(this.current);
    this.getNumber();
    this.handleClick(this.current);
    
  },
  methods: {
    // 切换tabs
    handleClick(value) {
      this.params.current = 1
      this.params.page = 1
      this.setParams(value);
      this.current = value;
      this.dataSourse = []
    },
    // 切换tabs获取相关数据
    async setParams(prames) {
      let params = {
        ...this.params
      }
      console.log(prames)
      // tab值判断
      if (prames != null) {
        // 0:待核销 1:已完成 2:部分核销 2:已过期
        switch (prames) {
          case 0:
            params.auditState = '';
            delete params.selectType
            break;
          case 1:
            params.auditState = '0';
            delete params.selectType
            break;
          case 2:
            params.auditState = '4';
            delete params.selectType
            break;
            case 3:
          params.auditState = '5';
            delete params.selectType
            break;
          case 4:
            params.auditState = '1';
            delete params.selectType
            break;
          case 5:
            delete params.auditState
            params.selectType = '2';
            break;
        }
      }
      // 手动获取数据
      // const ref = `scrollView${this.current}`
      const ref = `scrollView3`
      this.$refs[ref].params = {}
      this.$refs[ref].getList(params)
    },
    // 获取各Tabs数量
    async getNumber() {
      let res = await request.get(GIFT_NUMBER);
      if (res.allCount) {
        // this.tabListIndex = [res.allCount, res.notAuditCount, res.auditCount, res.partAuditCount, res.expireAuditCount]
        this.tabListIndex = [
          res.allCount,
          res.notAuditCount,
          res.waitAuditCount,
          res.takeAuditCount,
          res.auditCount,
          res.expireAuditCount,
        ];
        if (this.tabListIndex.length) {
          this.tabList = this.tabList.map((item, i) => {
            item.title =
              item.title.replace(/ *\([^)]*\) */g, "") +
              `(${this.tabListIndex[i]})`;
            return item;
          });
        }
      }
    },
    getData(data) {
       // 获取数据之后 更新标题 后面显示符合条件的数据
       const res = data.map((element, i) => {
        const reward = element.rewardGiftMaterialVo;
        let unit = "";
        if (reward && reward.length) {
          unit = reward[0].materialUnitName;
        }

        element.indate = element.cashEndDate;
        element.unitName = unit ? element.amount + unit : element.amount;
        return element;
      });
      this.dataSourse = res;
    },
    refresh(tabIndex) {
      this.getNumber();
      if (tabIndex) {
        this.handleClick(tabIndex)
      } else {
        let params = {
          ...this.params
        }
        const ref = `scrollView3`
        this.$refs[ref].getList(params)
      }
    
    }
  },
};
</script>
