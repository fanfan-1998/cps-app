/*
 * @Author: 程新智
 * @Date: 2021-09-16 10:47:00
 * @LastEditTime: 2021-09-17 09:58:39
 * @LastEditors: Please set LastEditors
 * @Description: In User Settings Edit
 * @FilePath: \cps-h5\packages\approval\src\views\components\v-form\index.ts
 */
import "./index.scss";
import { AtIcon } from "taro-ui-vue"
import vDate from "../v-date/index.vue"
export default {
    components: {
        AtIcon,
        vDate
    },
    props: {
        option: {
            type: Object,
            default: () => { },
        },
        form: {
            type: Object,
            default: () => { },
        },
    },
    methods: {
        onChange(e, dic, prop) {
            this.form[prop] = dic[e.detail.value];
        },
        onTimeChange(e, prop) {
            this.form[prop] = e
        },
    },
};