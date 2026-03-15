<!--
 * @Author: 程新智
 * @Date: 2021-09-17 17:48:07
 * @LastEditTime: 2021-09-17 18:37:17
 * @LastEditors: Please set LastEditors
 * @Description: In User Settings Edit
 * @FilePath: \cps-h5\packages\approval\src\views\schedule\drawer\index.vue
-->
<template>
<view class="popup-content">
    <div class="popup-items">
        <div class="popup-item-top">
            <AtIcon value="chevron-left" size="50" color="#999999"></AtIcon>
            按条件筛选
        </div>
        <div class="popup-item-date">
            <div class="popup-item-title">申请时间</div>
            <div class="popup-item-content">
                <!-- 时间组件 -->
                <vDate fields="second" start="2010-00-00 00:00:00" end="2030-12-30 23:59:59" :value="form.star" @change="bindChange($event, 'star')">
                    <div class="date-one">
                        <input disabled placeholder="申请时间" v-model="form.star" type="text" />
                        <img src="../../../assets/images/schedule/date.png" />
                    </div>
                </vDate>
                <div class="date-center">-</div>
                <div class="date-one">
                    <vDate fields="second" start="2010-00-00 00:00:00" end="2030-12-30 23:59:59" :value="form.end" @change="bindChange($event, 'end')">
                        <input disabled placeholder="结束时间" v-model="form.end" type="text" />
                    </vDate>
                    <img src="../../../assets/images/schedule/date.png" />
                </div>
            </div>
        </div>
        <div class="popup-item-type">
            <div class="popup-item-title">审批类型</div>
            <div class="popup-item-content">
                <div class="type-items">
                    <div class="popup-item-type-btn" v-for="(vo, inx) in typeItems" :key="inx" :class="form.typeActive == inx ? 'type-active' : ''" @click="typeActiveFn(inx)">
                        {{ vo.label }}
                    </div>
                </div>
            </div>
        </div>
    </div>
    <div class="popup-btn">
        <AtButton class="popup-def popup-back">重置</AtButton>
        <AtButton class="popup-def popup-submit" :onClick="submit">确认</AtButton>
    </div>
</view>
</template>

<script>
import index from "./index.ts";
export default index;
</script>
