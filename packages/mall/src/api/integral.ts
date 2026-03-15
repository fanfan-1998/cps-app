/*
 * @Author: 冯杰
 * @Date: 2021-09-16 18:31:02
 * @LastEditTime: 2021-09-29 15:50:00
 * @FileName: 文件名
 */
/*
 * 积分兑换记录接口定义
 */
export default {
    /**
     * 获取积分兑换记录列表
     */
    GET_INTEGRALRECORD:'/cps-mall/v2/orderVo/findByConditions',
    /**
     * 获取剩余积分
     */
     GET_BALANCE:'/cps-mall/v2/balance',
    /** */
     GET_COUPONCODE:'/cps-mall/v2/orderVo/virtual',
     /**积分明细列表 */
    INTEGRALS_LIST:"/cps-mobile/v1/integral/detailResp/findByCurrentUser"
}
