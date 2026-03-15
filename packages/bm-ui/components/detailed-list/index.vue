<template>
  <view :class="classNames(rootClassName, className)">
    <view
      @tap="() => checkedDta.checkable ? changeCheckStatus(item, index) : ''"
      class="bm-detailed-list-box"
      v-for="(item, index) in newData"
      :key="index"
    >
      <view class="box-left" v-if="checkedDta.checkable">
        <view
          class="radio"
          :style="{background: `url(${checkedDta.checkedIcon})`}"
          v-if="checkedDta.checkable && item.detailChecked"
        ></view>
        <view
          class="radio"
          :style="{background: `url(${checkedDta.checkedNoneIcon})`}"
          v-if="checkedDta.checkable && !item.detailChecked"
        ></view>
      </view>
      <view class="box-right">
        <bm-title
          :class="`${getShowTitle(index)}`"
          :title="showTitle ? item[title] : ''"
        >
          <template #headerRight>
            <slot name="headerRight" :dataItem="item"></slot>
          </template>
          <view
            ref="content"
            id="content"
            :class="`content ${getContentClass(index)}`"
            :style="getContentStyle(index)"
          >
            <view
              class="row"
              v-for="(i, ind) in rule"
              :key="ind"
              v-show="show(i, item, ind)"
            >
              <view v-if="i.type === 'line'" class="line-box">
                <view class="line-wrap">
                  <view class="line bm-line-solid"></view>
                  <view class="left-cir"></view>
                  <view class="right-cir"></view>
                </view>
              </view>
              <view v-if="i.type === 'many'" class="many-box">
                <view
                  class="row-item"
                  v-for="(manyItem, manyIndex) in item[i.field]"
                  :key="manyIndex"
                >
                  <view class="left">{{ i.title }} </view>
                  <view :class="`right ${renderClassName(i, item, ind)}`"
                    >{{ render(i, manyItem, ind) }}
                  </view>
                </view>
              </view>
              <view class="row-item" v-if="!types.includes(i.type)">
                <view class="left">{{ i.title }} </view>
                <view v-if="i.type === 'images'" class="right image-box">
                  <img
                    class="img"
                    :src="render(i, item, ind)"
                    @tap.stop="() => handelOnClick(i, item, ind)"
                  />
                </view>
                <view
                  v-else
                  :class="`right ${renderClassName(i, item, ind)}`"
                  @tap.stop="() => handelOnClick(i, item, ind)"
                >
                  {{ render(i, item, ind) }}
                </view>
              </view>
            </view>
            <view class="open-hide" v-if="isShow()">
              <view
                class="item open"
                @tap.stop="() => open(true, index)"
                v-show="!dataStatus[index].isOpen"
                >展开<bm-icon type="bm-down-line"
              /></view>
              <view
                class="item hide"
                @tap.stop="() => open(false, index)"
                v-show="dataStatus[index].isOpen"
                >收起<bm-icon type="bm-down-line"
              /></view>
            </view>
          </view>
          <view class="row-footer">
            <slot name="rowFooter" :dataItem="item"></slot>
          </view>
        </bm-title>
      </view>
    </view>
    <view class="footer">
      <view class="bm-footer-button-fixed" v-if="checkedDta.checkable">
        <view class="left"
          ><view
            :class="`radio ${radioClass()}`"
            @tap="changeCheckAll"
            :style="radioStyle()"
          ></view>
          <view>全选</view>
        </view>
        <view class="right">
          <slot name="footer" />
        </view>
      </view>
      <slot name="footer" v-if="!checkedDta.checkable" />
    </view>
  </view>
</template>

<script>
import DetailedList from "./index";
export default DetailedList;
</script>
