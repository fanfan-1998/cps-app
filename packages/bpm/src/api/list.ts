/*
 * @Author: NeveSto
 * @Date: 2022-09-21 14:44:59
 * @LastEditors: NeveSto
 * @LastEditTime: 2022-09-26 11:40:06
 * @Description: 
 */
export default {
    /** 待办列表 */
    DB_GET: '/crm-workflow/v1/process/task/findTodoListByConditions',
    /** 已办列表 */
    YB_GET: '/crm-workflow/v1/process/task/findCompleteListByConditions',
    /** 已发列表 */
    YF_GET: '/crm-workflow/v1/process/task/findCommitListByConditions',
    /** 抄送列表 */
    CS_GET: '/crm-workflow/v1/processTaskCopy/findByConditions',
    /** 沟通管理 */
    GT_GET: '/crm-workflow/v1/processTaskCommunicate/findByConditions',
    /** 审批摘要详情 */
    FIND_PROCESS_DETAIL:"/crm-workflow/v1/process/processDataDetail/findSummaryByProcessInstanceId"
}

