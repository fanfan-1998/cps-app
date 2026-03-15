<!--
 * @Author: 程新智
 * @Date: 2021-09-17 17:48:07
 * @LastEditTime: 2022-11-28 16:45:04
 * @LastEditors: FengJie
 * @Description: In User Settings Edit
 * @FilePath: \cps-h5\packages\approval\src\views\schedule\drawer\index.vue
-->
<template>
  <view class="popup-content">
    <div class="popup-items">
      <div class="popup-item-top">
        <AtIcon
          value="chevron-left"
          size="50"
          color="#999999"
          @click.native="close"
        />
        按条件筛选
      </div>
      <!-- <div class="popup-item-type">
            <div class="popup-item-title">发起人</div>
            <div class="popup-item-content">
                <div class="type-items">
                   <input placeholder="请输入发起人" v-model="form.creatName"></input>
                </div>
            </div>
        </div> -->
      <div class="popup-item-date">
        <div class="popup-item-title">
          活动时间
        </div>
        <div class="popup-item-content">
          <!-- 时间组件 -->
          <vDate
            fields="day"
            :value="form.createStartTime"
            @change="bindChange($event, 'createStartTime')"
          >
            <div class="date-one">
              <input
                v-model="form.createStartTime"
                disabled
                placeholder="开始时间"
                type="text"
              >
              <img src="@/assets/images/schedule/date.png">
            </div>
          </vDate>
          <div class="date-center">
            -
          </div>
          <div class="date-one">
            <vDate
              fields="day"
              :value="form.createEndTime"
              @change="bindChange($event, 'createEndTime')"
            >
              <input
                v-model="form.createEndTime"
                disabled
                placeholder="结束时间"
                type="text"
              >
            </vDate>
            <img src="@/assets/images/schedule/date.png">
          </div>
        </div>
      </div>
      <!-- <div class="popup-item-type">
            <div class="popup-item-title">审批类型</div>
            <div class="popup-item-content">
                <div class="type-items">
                    <div class="popup-item-type-btn" v-for="(vo, inx) in typeItems" :key="inx" :class="form.businessFormCodeIdx == inx ? 'type-active' : ''" @click="typeActiveFn(inx)">
                        {{ vo.label }}
                    </div>
                </div>
            </div>
        </div> -->
    </div>
    <div class="popup-btn">
      <AtButton
        class="popup-def popup-back"
        :on-click="reset"
      >
        重置
      </AtButton>
      <AtButton
        class="popup-def popup-submit"
        :on-click="submit"
      >
        确认
      </AtButton>
    </div>
  </view>
</template>

<script>
import index from "./index.ts";
export default index;
</script>
