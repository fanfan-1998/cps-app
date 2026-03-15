/*
 * @Author: 李洋
 * @Date: 2021-08-10 19:24:07
 * @LastEditors: Tang Hao
 * @LastEditTime: 2023-12-07 16:55:08
 * @Description: api接口
 */
import login from './login';
import agreement from "./agreement";
import wallet from "./wallet";
import scan from "./scan";
import goods from "./goods";
import cost from "./cost";
import integrals from "./integrals";
import home from "./home";
import resources from "./resources";
import coupon from "./coupon";
import resourcePayment from "./resource-payment";
import mall from "./mall";
export {
  /** 登录api*/
  login,
  agreement,
  wallet,
  /** 商品扫码api*/
  scan,
  /** 商品陈列api*/
  goods,
  /**费用 */
  cost,
  /**积分 */
  integrals,
  /**首页 */
  home,
  /**资源签收 */
  resources,
  // 卡券
   coupon,
  // 资源支付
  resourcePayment,
  // 积分商城
  mall
}

const basicUrl=''
export default basicUrl;
