/*
 * @Author: your name
 * @Date: 2021-09-22 17:46:37
 * @LastEditTime: 2021-09-22 17:46:52
 * @LastEditors: Please set LastEditors
 * @Description: In User Settings Edit
 * @FilePath: \cps-h5\packages\approval\src\views\components\v-drawer\index.ts
 */
import "./index.scss";
import {
    AtIcon,
    AtButton
} from "taro-ui-vue";
import vDate from "../../components/v-date/index.vue";
export default {
    components: {
        AtIcon,
        vDate,
        AtButton,
    },
    data() {
        return {
            typeItems: [{
                value: 1,
                label: "全部",
            },
            {
                value: 2,
                label: "请假审批",
            },
            {
                value: 3,
                label: "终端新增审批",
            },
            ],
            form: {
                typeActive: 0,
                star: "",
                end: "",
            },
        };
    },
    methods: {
        submit() {
            this.$emit("submitFn", this.form);
        },
        bindChange(v, key) {
            switch (key) {
                case "star":
                    this.form.star = v;
                    break;
                case "end":
                    this.form.end = v;
                    break;
            }
        },
        typeActiveFn(inx) {
            this.form.typeActive = inx;
        },
    },
};