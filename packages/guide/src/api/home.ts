/*
 * @Author: yuanshengsong
 * @Date: 2021-09-07 09:33:44
 * @Last Modified by: yuanshengsong
 * @Last Modified time: 2021-09-09 18:10:14
 */
export default{
    /**获取首页汇总信息 */
    SUMMARY:"/cps-mobile/v1/mobile/rewardRelParticipator/findByCurrentUser",
    /**获取首页扫码数据 */
    SCAN_SUMMARY:"/cps-mobile/v1/mobile/scanCodeStandard/findScanCodeStandardVoByDateType",
    /**切换终端 */
    SWITCHTERMINAL:"/mdm/mdmTerminalAppletLoginController/switchoverTerminal",
    /** 商品列表 */
    GOOODS_LIST:'/cps-mall/v2/commodity',
    /** 意见反馈列表 */
    FEEDBACK_GET: "/cps-mobile/v1/customer/feedback/findByCondition",
    /** 意见反馈详情 */
    FEEDBACK_DETAIL: "/cps-mobile/v1/customer/feedback",
    /** 意见反馈提交 */
    FEEDBACK_SUBMIT: "/cps-mobile/v1/customer/feedback",
    /** 获取月度、季度、年度 */
    TIMELIST_GET: "/crm-cps-mobile/v1/quantify/task/scanCode/findScanCodeQuantityTaskVoList"
}
