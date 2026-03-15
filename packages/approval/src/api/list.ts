/*
 * @Author: your name
 * @Date: 2021-09-18 10:49:32
 * @LastEditTime: 2021-09-18 16:12:02
 * @LastEditors: Please set LastEditors
 * @Description: In User Settings Edit
 * @FilePath: \cps-h5\packages\approval\src\\list.ts
 */

export default {
    /** 待办列表 */
    DB_POST: '/activiti/runtimeController/listByPositionCode',
    /** 已办列表 */
    YB_POST: '/activiti/taActBaseController/taskDonePage',
    /** 已发列表 */
    YF_POST: '/activiti/runtimeController/listMyBpm',
    /** 抄送列表 */
    CS_POST: '/activiti/activitiCopyController/listPage',
}

