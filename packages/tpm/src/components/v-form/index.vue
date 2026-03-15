<!--
 * @Author: 程新智
 * @Date: 2021-09-15 18:15:40
 * @LastEditTime: 2022-11-17 11:12:20
 * @LastEditors: NeveSto
 * @Description: In User Settings Edit
 * @FilePath: \cps-h5\packages\approval\src\views\initiateApproval\components\form.vue
-->
<template>
  <div class="v-form" :style="{ paddingBottom: isView ? '0' : '125px' }">
    <div class="items">
      <div v-for="(vo, inx) in columens" :key="inx" class="item">
        <component
          :is="vo.type"
          :ref="vo.field"
          :is-view="isView"
          :value="formData[vo.field]"
          :title="vo.title"
          :field="vo.field"
          :required="vo.required"
          :props="{ ...vo }"
          @change="setData"
        />
      </div>
    </div>
    <div v-if="!isView" class="btn-cont">
      <AtButton
        v-for="(item, idx) in buttonConfig"
        :key="idx"
        :type="item.type"
        @click.native="submit(idx)"
      >
        {{ item.title }}
      </AtButton>
    </div>
  </div>
</template>

<script>
import index from "./index";
export default index;
</script>
