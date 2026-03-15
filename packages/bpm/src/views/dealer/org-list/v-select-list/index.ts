/*
 * @Author: kasuie
 * @Date: 2022-09-26 13:57:05
 * @LastEditors: kasuie
 * @LastEditTime: 2022-09-26 14:28:53
 * @Description: 
 */
import "./index.scss";
export default {
    props: {
        config: {
            type: Object,
            default: () => { },
        },
        data: {
            type: Array,
            default: () => [],
        },
    },
    data() {
        return {
            value: "",
            idKey: "",
            checkedALL: false,
            checkedList:  [], // 选中数据
            checkedKeys: [],
            columns: [], // 列配置
            multiple: null, // 列表选择类型
            current: 0, // tab页
            search: ""
        };
    },
};