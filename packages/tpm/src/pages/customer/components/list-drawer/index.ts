/*
 * @Author: NeveSto
 * @Date: 2022-09-23 18:01:02
 * @LastEditors: NeveSto
 * @LastEditTime: 2022-10-08 10:17:03
 * @Description:
 */
import "./index.scss";
import {
    AtIcon,
    AtButton,
    AtList,
    AtListItem
} from "taro-ui-vue";
import vDate from "@/components/v-date/index.vue";
export default {
    components: {
        AtIcon,
        vDate,
        AtButton,
        AtList,
        AtListItem
    },
    data() {
        return {
            typeItems: [{
                value: null,
                label: "全部",
            },
            {
                value: 2,
                label: "请假",
            },
            {
                value: 3,
                label: "出差",
            },
            {
                value: 4,
                label: "加班",
            },
            {
                value: 4,
                label: "补卡",
            },
            {
                value: 4,
                label: "终端新增",
            },
            {
                value: 4,
                label: "客户新增",
            },
            {
                value: 4,
                label: "销售订单",
            },
            {
                value: 4,
                label: "物料订单",
            },
            {
                value: 4,
                label: "退货",
            },
            {
                value: 4,
                label: "换货",
            },
            {
                value: 4,
                label: "活动预付",
            },
            {
                value: 4,
                label: "核销申请",
            },
            ],
            form: {
                commitTimeStart: "",
                commitTimeEnd: "",
                creatName: '',
                // businessFormCodeIdx: 0,
                // businessFormCode: null
            },
            selectorChecked: null,
        };
    },
    methods: {
        // 往列表抛出筛选事件
        submit() {
            this.$emit("submitFn", this.form);
        },
        // 时间选择
        bindChange(v, key) {
            switch (key) {
                case "commitTimeStart":
                    this.form.commitTimeStart = v;
                    break;
                case "commitTimeEnd":
                    this.form.commitTimeEnd = v;
                    break;
            }
        },

        typeActiveFn(inx) {
            this.form.businessFormCodeIdx = inx;
            this.form.businessFormCode = this.typeItems[inx].value;
        },
        // 重置表单
        reset() {
            this.form = {
                commitTimeStart: "",
                commitTimeEnd: "",
                creatName: '',
                // businessFormCodeIdx: 0,
                // businessFormCode: null
            }
        },
        // 关闭
        close() {
            this.$emit('close')
        }
    },
};
