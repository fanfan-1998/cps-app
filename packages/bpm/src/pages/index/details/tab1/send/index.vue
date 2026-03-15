<!--
 * @Author: your name
 * @Date: 2021-09-17 14:26:17
 * @LastEditTime: 2022-09-26 13:53:44
 * @LastEditors: kasuie
 * @Description: In User Settings Edit
 * @FilePath: \cps-h5\packages\approval\src\views\schedule\details\tab1\send\index.vue
-->
<template>
<div class="send-items">
    <div class="schedule-top">
        <div class="search">
            <AtIcon value="search" size="30" color="#999999"></AtIcon>
            <AtInput name="value1" type="text" placeholder="请输入用户名称" :value="search" :onChange="handleInput" />
        </div>
    </div>
    <div class="send-items-list">
        <AtCheckbox :options="checkboxOption" :selectedList="checkedList" :onChange="handleChange" />
    </div>
</div>
</template>

<script>
import {
    AtInput,
    AtIcon,
    AtCheckbox
} from "taro-ui-vue";
import "./index.scss";

export default {
    components: {
        AtInput,
        AtIcon,
        AtCheckbox,
    },
    data() {
        return {
            search: "",
            checkedList: ['list1'],
            checkboxOption: [{
                value: 'list1',
                label: 'T001 张三 业务员',
            }, {
                value: 'list2',
                label: 'T002 张三 经理'
            }, {
                value: 'list3',
                label: 'T003 张三 总监'
            }, {
                value: 'list4',
                label: 'T004 张三 区域销售'

            }, {
                value: 'list5',
                label: 'T005 张三 区域销售'

            }]
        };
    },
    methods: {
        handleInput(val) {
            console.log(val);
        },
        handleChange(value) {
            this.checkedList = value
        }
    },
};
</script>
