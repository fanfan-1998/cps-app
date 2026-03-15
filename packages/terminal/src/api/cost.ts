export default {
    /**费用审核列表 */
    VERIFY_LIST: "/crm-cps-mobile/v1/cost/terminalBill/findByDealerCode",
    /**费用审批接口 */
    VERIFY_APPROVAL: "/crm-cps-mobile/v1/cost/terminalBill/approve",
    /**费用明细列表 */
    DETAIL_LIST: "/crm-cps-mobile/v1/cost/detail/findByConditions",
    /**费用核销列表 */
    VERIFICATION_LIST:"/crm-cps-mobile/v1/cost/terminalBill/findByReviewStatusAndTime",
    /**费用汇总 */
    COST_SUMMEARY: "/crm-cps-mobile/v1/cost/terminal/findByCurrentUser",
    /**申请核销 */
    CREATED_VERIFY:"/crm-cps-mobile/v1/cost/terminalBill"
}
