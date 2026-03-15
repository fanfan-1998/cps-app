/*
 * @Author: 程新智
 * @Date: 2021-09-16 10:49:08
 * @LastEditTime: 2021-09-23 13:52:03
 * @LastEditors: Please set LastEditors
 * @Description: In User Settings Edit
 * @FilePath: \cps-h5\packages\approval\src\views\components\v-table\index.ts
 */
import "./index.scss";
export default {
    props: {
        // 配置项
        option: {
            type: Object,
            default: () => { },
        },
        // 数据
        data: {
            type: Array,
            default: () => [],
        },
    },
    data() {
        return {};
    },
};