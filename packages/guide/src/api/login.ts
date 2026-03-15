/*
 * @Author: 李洋
 * @Date: 2021-08-10 19:24:19
 * @LastEditors: liyang
 * @LastEditTime: 2021-12-06 10:42:54
 * @Description: 登录接口
 */
export default {
  /** 终端已存在注册*/
  REGISTER_SIGNUP: "/cps-mobile/v1/participator/terminal",
  /** 注册*/
  REGISTER_SAVE: "/cps-mobile/v1/participator/terminal",
  /** 验证终端*/
  REGISTER_VALIDATE: "/cps-mobile/v1/participator/terminal/validate",
  /** 查询*/
  REGISTER_FIND: "/cps-mobile/v1/participator/terminal/findByOpenId",
  /** 校验手机号是否存在*/
  PHONE_TEST: "/mdm/mdmDmsAppletLoginController/checkPhoneExistAndUsable",
  /** 终端注册发送短信验证码*/
  REGISTER_VCODE: "/mdm/mdmTerminalAppletLoginController/sendTerminalVerificationByMessage",
  /** 发送短信验证码*/
  LOGIN_VCODE_GET: "/mdm/mdmDmsAppletLoginController/sendVerificationForLoginByMessage",
  /** 发送重置密码验证码*/
  LOGIN_RESET_PW: "/mdm/mdmDmsAppletLoginController/sendVerificationForLoginAndResetByMessage",
  /** 重置密码并登陆*/
  LOGIN_RESET: "/mdm/mdmDmsAppletLoginController/loginAndResetByPhoneVerification",
  /** 账号+密码登录*/
  LOGIN_ACCOUNT: "/mdm/mdmDmsAppletLoginController/login",
  /** 手机+密码登录*/
  // LOGIN_PHONE: "/mdm/mdmDmsAppletLoginController/loginByPhone",
  /** 退出登陆*/
  LOGIN_OUT: "/mdm/mdmDmsAppletLoginController/logout",
  /** 手机+验证码登录*/
  LOGIN_VERIFICATION: "/mdm/mdmDmsAppletLoginController/loginByPhoneVerification",
  /** 获取 openId*/
  OPENID_GET: "/mdm/mdmDmsAppletLoginController/getTerminalAppletOpenIdByCode",
  /** 获取 token*/
  TOKEN_GET: "",
  /** 修改用户信息*/
  USER_EDIT: "",
  /** url携带openId+手机号+终端编码/客户编码 直接登陆*/
  LOGIN_BLANK: "/mdm/mdmDmsAppletLoginController/loginByOpenIdAndPhoneAndCode",
  /** 校验经销商是否存在cps*/
  REG_DEALER: "/cps-mobile/v1/participator/dealer/findByCustomerCode",
  /** 获取logo图片配置*/
  CONFIG: "/mdm/sys/mdmIndexConfigController/config",

    //cps3.0 登录
  LOGIN_PHONE: "/crm-cps-mobile/v1/rbac/login",
};
