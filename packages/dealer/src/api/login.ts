/*
 * @Author: 李洋
 * @Date: 2021-08-10 19:24:19
 * @LastEditors: Tang Hao
 * @LastEditTime: 2023-08-09 16:47:59
 * @Description: 登录接口
 */
export default {
  /** 终端已存在注册*/
  REGISTER_SIGNUP: "/crm-cps-mobile/v1/participator/terminal",
  /** 注册*/
  REGISTER_SAVE: "/crm-cps-mobile/v1/participator/terminal",
  /** 验证终端*/
  REGISTER_VALIDATE: "/crm-cps-mobile/v1/participator/terminal/validate",
  /** 查询*/
  REGISTER_FIND: "/crm-cps-mobile/v1/participator/terminal/findByOpenId",
  /** 校验手机号是否存在*/
  PHONE_TEST: "/crm-cps-mobile/v1/smsVerificationCode/smsVerificationCode/validatePhoneExists",
  /** 终端注册发送短信验证码*/
  // REGISTER_VCODE: "/mdm/mdmTerminalAppletLoginController/sendTerminalVerificationByMessage",
  /** 发送短信验证码*/
  LOGIN_VCODE_GET: "/crm-cps-mobile/v1/smsVerificationCode/smsVerificationCode/sendPhoneNormalSmsCode",
  /** 发送重置密码验证码*/
  LOGIN_RESET_PW: "/crm-cps-mobile/v1/smsVerificationCode/smsVerificationCode/sendRetrievePasswordVerificationCode",
  /** 重置密码并登陆*/
  // LOGIN_RESET: "/mdm/mdmDmsAppletLoginController/loginAndResetByPhoneVerification",

   /** 更新密码第一步校验验证码是否正确 */
   CHECK_CODE:"/crm-cps-mobile/v1/smsVerificationCode/smsVerificationCode/checkVerificationCode",
   /** 更新终端用户密码接口*/
   UPDATE_PASSWORD:"/crm-mdm/v1/customerUser/customerUser/resetPassword",

  /** 账号+密码登录*/
  // LOGIN_ACCOUNT: "/mdm/mdmDmsAppletLoginController/login",
  // /** 手机+密码登录*/
  // LOGIN_PHONE: "/mdm/mdmDmsAppletLoginController/loginByPhone",

  //cps3.0 登录
  LOGIN_PHONE: "/crm-cps-mobile/v1/rbac/login",
  // LOGIN_PHONE: "/crm-mdm/v1/rbac/login",

  /** 退出登陆*/
  LOGIN_OUT: "/crm-cps-mobile/v1/rbac/logout",
  /** 手机+验证码登录*/
  // LOGIN_VERIFICATION: "/mdm/mdmDmsAppletLoginController/loginByPhoneVerification",
  /** 获取 openId*/
  // OPENID_GET: "/mdm/mdmDmsAppletLoginController/getTerminalAppletOpenIdByCode",
  /** 获取 token*/
  TOKEN_GET: "",
  /** 修改用户信息*/
  USER_EDIT: "",
  /** url携带openId+手机号+终端编码/客户编码 直接登陆*/
  LOGIN_BLANK: "/mdm/mdmDmsAppletLoginController/loginByOpenIdAndPhoneAndCode",
  /** 校验经销商是否存在cps*/
  REG_DEALER: "/crm-cps-mobile/v1/participator/dealer/findByCustomerCode",
  /** 获取logo图片配置*/
  // CONFIG: "/mdm/sys/mdmIndexConfigController/config"

   /** 获取经销商列表*/
   GET_DEALER_LIST: "/crm-mdm/v1/customerUser/customerUser/findByUserName",
};
