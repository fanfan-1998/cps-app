/*
 * @Author: 冯杰
 * @Date: 2021-09-14 17:53:09
 * @LastEditTime: 2021-09-17 11:42:53
 * @FileName: 文件名
 */
/*
 *收货地址接口定义
 */
export default {
    /**
     * 收货地址列表
     */
    ADDRESSLIST:'/cps-mall/v2/order/addressVo/findByUserAccount',
    /*
     * 添加收货地址
     */
    ADD_ADDRESS:'/cps-mall/v2/order/address',
    /*
     * 删除收货地址
     */
    DELETE_ADDRESS:'/cps-mall/v2/order/address/',
    /*
     *编辑收货地址
     */
    EDIT_ADDRESS:'/cps-mall/v2/order/address'
}