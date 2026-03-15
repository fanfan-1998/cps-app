<template>
  <div class="item">
    <view
      class="item-box"
      v-for="(item, index) in newData"
      :key="index"
    >
      <view
        :class="item.activityStatus === 2 ? 'title' : 'title title-bg'"
      >
        <view class="title-label">
          <view :class="item.title.className"></view>
          <span class="title-label-text">{{item.title.label}}</span>
        </view>
        <view class="title-text">{{item.title.text}}</view>
      </view>
      <view class="entry-line">
        <view
          class="entry-line-item"
          v-for="(entry, i) in item.entry"
          :key="i"
        >
          <view :class="entry.className"></view>
          <span class="line-title">{{entry.topic}}</span>
          <span class="line-text">{{entry.text}}</span>
        </view>
      </view>
      <!-- 底部内容 -->
      <view class="footer-line">
        <!-- 左侧内容 -->
        <view>
          <view
            class="info"
            v-for="(fotInfo, d) in item.footer.info"
            :key="d"
          >
            <!-- <img class="line-icon" :src="fotInfo.iconUrl" alt="" /> -->
            <view :class="fotInfo.className"></view>
            <span class="line-title">{{fotInfo.topic}}</span>
            <span class="line-title">{{fotInfo.text}}</span>
          </view>
        </view>
        <!-- 右侧按钮 -->
        <view class="footer-btn" @tap="handleClick(index)">{{item.footer.btn.title}}</view>
      </view>
    </view>
  </div>
</template>

<script>
import "./index.scss"
export default {
  name: 'item',
  props: {
    data: {
      type: Array,
      default: () => []
    },
    field: {
      type: String,
      default: () => ''
    },
    onChange: {
      type: Function,
      default: function () {
        return function () {}
      },
    }
  },
  data() {
    return {
      newData: this.data,
    }
  },
  mounted() {},
  methods: {
    handleClick(val) {
      if(this.field && this.onChange) {
        this.onChange({
          [this.field]: val
        });
      }
    }
  }
}
</script>