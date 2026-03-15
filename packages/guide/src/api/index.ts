/*
 * @Author: 李洋
 * @Date: 2021-08-10 19:24:07
 * @LastEditors: Tang Hao
 * @LastEditTime: 2023-06-28 14:32:33
 * @Description: api接口
 */
import login from './login';
import agreement from "./agreement";
import wallet from "./wallet";
import scan from "./scan";
import goods from "./goods";
import integrals from "./integrals"
import cost from "./cost"
import home from "./home"
import customer from "./customer"

export {
  /** 登录api*/
  login,
  agreement,
  wallet,
  /** 商品扫码api*/
  scan,
  /** 商品陈列api*/
  goods,
  /** 积分明细api */
  integrals,
  /** 费用审核 */
  cost,
  /**首页 */
  home,
  // 客户管理
  customer
}

const basicUrl=''
export default basicUrl;
