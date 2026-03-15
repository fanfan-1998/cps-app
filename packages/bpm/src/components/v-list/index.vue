<!--
 * @Author: 程新智
 * @Date: 2021-09-15 18:15:40
 * @LastEditTime: 2021-09-16 20:06:30
 * @LastEditors: Please set LastEditors
 * @Description: In User Settings Edit
 * @FilePath: \cps-h5\packages\approval\src\views\initiateApproval\components\form.vue
-->
<template>
<div class="v-list">
    <div class="list-items">
        <div class="list-item" v-for="(vo,inx) in list" :key="inx">
            <div class="list-key">{{vo.key}}</div>
            <div class="list-value">{{vo.value}}</div>
        </div>
    </div>
</div>
</template>

<script>
import "./index.scss";
export default {
    props: {
        list: {
            type: Array,
            default: () => [],
        },
    },
}
</script>
