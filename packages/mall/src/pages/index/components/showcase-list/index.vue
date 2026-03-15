<!--
 * @Author: chenlei
 * @Date: 2021-08-10 10:22:32
 * @LastEditors: liyang
 * @LastEditTime: 2021-12-04 15:01:15
 * @Description:
-->
<template>
  <div class="showcase-list">
    <div class="showcase-list-integral">
      <div
        v-for="(item, index) in config.data"
        :key="index"
        class="wrap"
      >
        <view
          class="wrap-top"
          @tap="() => handleOnClick(config.path, item)"
        >
          <view class="p1-box">
            <img
              class="p1"
              :src="item.imagePath"
              mode="aspectFit"
            >
          </view>
          <div class="p2">
            {{ getTitle(item.title) }}
          </div>
          <div class="label">
            <!-- {{ item.typeName + '商品' }} -->
            <bm-form-text :value="item.type" dictCode="goodsTypes" />
          </div>
        </view>
        <div class="p3">
          <div class="sp1">
            {{ item.integral }}
            <span>积分</span>
          </div>
          <image
            class="sp2"
            :src="addCartImg"
            @tap="() => addCart(item)"
          />
        </div>
      </div>
    </div>
  </div>
</template>
<script>
import Taro from "@tarojs/taro";
import "./index.scss";
export default {
  props: {
    config: {
      type: Object,
      default: () => {
        return {
          name: "",
          path: "",
          data: [],
        };
      },
    },
  },
  data() {
    return {
      addCartImg: require('../../../../assets/images/index/add-cart@2x.png')
    }
  },
  methods: {
    handleOnClick(path, row) {
      if (typeof path !== "undefined" && path !== "") {
        Taro.navigateTo({
          url: `${path}?id=${row.id}`,
        });
      }
    },
    getTitle(title, num = 10) {
      if(title && title.length > num ) {
        return title.slice(0, num) + '...'
      };
      return title || '-';
    },
    addCart(item) {
      Taro.showToast({
        title: '添加成功',
        icon: "none",
        duration: 1000
      });
       setTimeout(() => {
        this.$store.commit('addCart', item);
      }, 1000)
    }
  },
};
</script>
