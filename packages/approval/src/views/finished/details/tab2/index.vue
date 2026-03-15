<!--
 * @Author: 程新智
 * @Date: 2021-09-16 20:29:52
 * @LastEditTime: 2021-09-17 14:20:56
 * @LastEditors: Please set LastEditors
 * @Description: In User Settings Edit
 * @FilePath: \cps-h5\packages\approval\src\views\schedule\details\tab2\index.vue
-->
<template>
  <div class="tab2-content">
    <div class="tab2-items">
      <div class="tab2-item" v-for="(vo, inx) in items" :key="inx">
        <div
          class="tab2-item-icon"
          :class="[
            { 'tab2-item-icon': vo.state == 0 },
            { 'tab2-item-icon-err': vo.state == 1 },
            { 'tab2-item-icon-err': vo.state == 2 },
          ]"
        >
          <img
            src="../../../../assets/images/schedule/tg.png"
            v-if="vo.state == 0"
          />
          <img
            src="../../../../assets/images/schedule/ht.png"
            v-if="vo.state == 1"
          />
          <img
            src="../../../../assets/images/schedule/bh.png"
            v-if="vo.state == 2"
          />
        </div>
        <div class="tab2-item-content">
          <div class="tab2-item-content-one">
            <div>{{ vo.name }}</div>
            <div>{{ vo.time }}</div>
          </div>
          <div class="tab2-item-content-two">{{ states[vo.state] }}</div>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import "./index.scss";
export default {
  data() {
    return {
      states: ["通过", "回退", "驳回"],
      items: [
        {
          state: 0,
          name: "智亚楠",
          time: "2021/09/09 18:00:00",
        },
        {
          state: 0,
          name: "智亚楠",
          time: "2021/09/09 18:00:00",
        },
            {
          state: 0,
          name: "智亚楠",
          time: "2021/09/09 18:00:00",
        },
        {
          state: 1,
          name: "智亚楠",
          time: "2021/09/09 18:00:00",
        },
        
      ],
    };
  },
};
</script>
