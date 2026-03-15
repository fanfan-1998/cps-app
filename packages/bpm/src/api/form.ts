/*
 * @Author: your name
 * @Date: 2021-09-18 15:08:18
 * @LastEditTime: 2022-10-09 19:27:40
 * @LastEditors: FengJie
 * @Description: In User Settings Edit
 * @FilePath: \cps-h5\packages\approval\src\\form.ts
 */
export default {
    /** 保存并提交 */
    SAVE_POST: '/mdm/m/bpmMain/saveAndSubmit',
    /** 查询是否自选审批人 */
    GET_OPTIONAL_APPROVERS:'/crm-workflow/v1/process/ProcessTemplateNodeUser/findByProcessKey',
    //审批 请假接口
    QING_JIA:'/crm-sfa/v1/sfa/leave/create',
    //审批 出差接口
    CHU_CHAI:'/crm-sfa/v1/travel/travelApply/create',
    //审批 补打卡类型
    REPAIR_CLOCK_IN_TYPE:'/crm-sfa/v1/attendance/attendanceRecord/findByAttendanceFillClockDto',
    //审批 补打卡新增
    REPAIR_CLOCK_IN_ADD:'/crm-sfa/v1/attendance/attendanceFillApply/create',
    // 加班
    JIA_BAN: '/crm-sfa/v1/overtime/overtimeApply/create',
    // 查询流程名称
    FIND_APPROVAL:"/crm-workflow/v1/process/processTemplate/findListByLoginDetailConditions",
    // 获取流程节点
    FIND_FLOWAPPROVAL:"/crm-workflow/v1/process/processTemplate/findDetailById"
}

