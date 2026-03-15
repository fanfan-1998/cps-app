/*
 * @Author: your name
 * @Date: 2021-08-16 17:23:17
 * @LastEditTime: 2021-10-29 17:49:12
 * @LastEditors: Please set LastEditors
 * @Description: 大转盘
 * @FilePath: /cps-h5/src/api/scan.ts
 */
export default {
    /** 奖品list*/
    PRICE_LIST: "/cps-mobile/v1/activity/rewardActivity/findDetailByTime",
    /** 积分*/
    GET_BALANCE: "/cps-mall/v2/balance",
    /** 次数*/
    GET_NUMS: "/cps-mobile/v1/activity/activityRecord/findByActivityCodeAndParticipatorCode",
    /** 随机中奖*/
    LOTTERY: "/cps-mobile/v1/activity/activityLottery/lottery",
    /** 中奖记录list*/
    RECORD_LIST: "/cps-mobile/activity/rewardActivityReceive/findByConditions",
    /** 地址*/
    ADD_ADRESS: "/cps-mobile/activity/address",
    INTEGRAL_DETAILS: "/cps-mall/v2/orderVo/findByConditions",
    // 确认收获
    HARVEST: "",
    REWARD: "/cps-mobile/v1/gift/rewardGiftDetail/updateTypeByActivityAndParticipatorAndProduct"
};
