<!--
 * @Author: chenlei
 * @Date: 2021-08-07 16:42:00
 * @LastEditors: Please set LastEditors
 * @LastEditTime: 2021-09-23 17:01:17
-->
<template>
  <view class="layout-content">
    <bm-scroll-view
      :data-source-url="url"
      :default-params="params"
      :filter="filter"
    >
      <template v-slot="{ data }">
        <showcase-list :config="getData(data)" />
      </template>
    </bm-scroll-view>
    <view
      class="package-box"
      @tap="goPackage"
    >
      <view class="number">
        {{ getAllNum }}
      </view>
      <image
        class="package"
        :src="packageImg"
      />
    </view>
  </view>
</template>

<script>
import Taro from "@tarojs/taro";
import { home } from "@/api";
import request from "@/utils/request";
import ShowcaseList from "../showcase-list/index.vue";
import "./index.scss";
import { mapState } from "vuex";

const img1 = ""; // 默认图
const packageImg = require("../../../../assets/images/index/package.png");
export default {
  name: "LayoutContent",
  components: {
    "showcase-list": ShowcaseList,
  },
  data() {
    return {
      url: home.GOOODS_LIST,
      packageImg: packageImg,
      params: {
        classId: '',
      },
      filter: [
        {
          trigger: "tag",
          field: "classId",
          value: "",
          options: [],
        },
        {
          trigger: "search",
          placeholder: "输入商品名称查询",
          field: "name",
        },
      ],
    };
  },
  computed: mapState({
    cart: (state) => state.cart,
    getAllNum() {
      return this.$store.getters.allNum;
    },
  }),
  created() {
    this.getGoodsClassify();
  },
  mounted: function () {},
  methods: {
    // 获取商品分类数据
    async getGoodsClassify() {
      const res = await request.get(home.GOOODS_CLASSIFIY);
      const _res = res && res !== true ? res.map(v => ({...v, label: v.name, value: v.id})) : [];
      this.filter[0].options = [{label: '全部', value: ''},..._res];
    },
    getData(data) {
      const _data = data.map((v) => {
        return {
          ...v,
          title: v.name,
          imagePath: v.pictureForList || img1,
          integral: v.price || 0
        };
      });
      const newData = _data;
      return {
        name: "integral",
        path: `/views/details/index`,
        data: newData,
      };
    },
    goPackage() {
      Taro.navigateTo({
        url: "/views/car/index",
      });
    },
  },
};
</script>
