/*
 * @Author: 李洋
 * @Date: 2021-08-10 19:24:19
 * @LastEditors: Tang Hao
 * @LastEditTime: 2023-10-13 13:50:39
 * @Description: 登录接口
 */
export default {
  /** 注册准入-成为渠道分利终端*/
  REGISTER_SIGNUP: "/crm-cps-mobile/v1/participator/terminal",
  /** 登陆准入-成为渠道分利终端*/
  REGISTER_SIGNUP_LOGIN: "/crm-cps-mobile/v1/participator/terminal/createBatchByPhone",
  /** 注册*/
  REGISTER_SAVE: "/crm-cps-mobile/v1/participator/terminal/push",
  /** 验证终端*/
  REGISTER_VALIDATE: "/crm-cps-mobile/v1/participator/terminal/validate",
  /** 查询*/
  REGISTER_FIND: "/crm-cps-mobile/v1/participator/terminal/findByOpenId",
  /** 校验手机号是否存在*/
  PHONE_TEST: "/crm-cps-mobile/v1/smsVerificationCode/smsVerificationCode/validatePhoneExists",
  /** 终端注册发送短信验证码*/
  // REGISTER_VCODE: "/mdm/mdmTerminalAppletLoginController/sendTerminalVerificationByMessage",

  /** 发送重置密码验证码*/
  LOGIN_RESET_PW: "/crm-cps-mobile/v1/smsVerificationCode/smsVerificationCode/sendRetrievePasswordVerificationCode",
  /** 重置密码并登陆*/
  // LOGIN_RESET: "/mdm/mdmTerminalAppletLoginController/loginAndResetByPhoneVerification",

  /** 更新密码第一步校验验证码是否正确 */
  CHECK_CODE:"/crm-cps-mobile/v1/smsVerificationCode/smsVerificationCode/checkVerificationCode",
  /** 更新终端用户密码接口*/
  UPDATE_PASSWORD:"/crm-mdm/v1/terminalUser/terminalUser/updatePassword",

  /** 首次登陆设置密码并登陆*/
  // LOGIN_SETPASS: "/mdm/mdmTerminalAppletLoginController/resetPasswordByPhone",
  // /** 账号+密码登录*/
  // LOGIN_ACCOUNT: "/mdm/mdmTerminalAppletLoginController/login",
  // /** 手机+密码登录*/
  // LOGIN_PHONE: "/mdm/mdmTerminalAppletLoginController/loginByPhone",
  /** 手机+验证码登录*/
  // LOGIN_VERIFICATION: "/mdm/mdmTerminalAppletLoginController/loginByPhoneVerification",

  //cps3.0 登录
  LOGIN_PHONE: "/crm-cps-mobile/v1/rbac/login",
  // LOGIN_PHONE: "/crm-mdm/v1/rbac/login",

  /** 退出登陆*/
  LOGIN_OUT: "/crm-cps-mobile/v1/rbac/logout",
  /** 获取 openId*/
  // OPENID_GET: "/mdm/mdmTerminalAppletLoginController/getTerminalAppletOpenIdByCode",
  /** 获取 token*/
  TOKEN_GET: "",
  /** 修改用户信息*/
  USER_EDIT: "",
  /** url携带openId+手机号+终端编码/客户编码 直接登陆*/
  // LOGIN_BLANK: "/mdm/mdmTerminalAppletLoginController/loginByOpenIdAndPhoneAndCode",
  /** 校验终端信息是否存在cps*/
  REG_TERMINAL: "/crm-cps-mobile/v1/participator/terminal/findByTerminalCodes",
  /** 请申请成为分利终端*/
  TURN_TERMINAL: "",
  /** 获取openId-何成*/
  OPENID: "/crm-cps-mobile/v1/wx/wxSso/authorize",
  /** 获取logo图片配置*/
  // CONFIG: "/mdm/sys/mdmIndexConfigController/config",

  // 获取终端列表
  GET_TERMINAL_LIST: '/crm-mdm/v1/terminalUser/terminalUser/findByUserName',

  // 注册
  REGISTER_NEW: '/crm-mdm/v1/terminal/terminal',
  // 终端提交审核
  REGISTER_SUBMIT_AUDIT: '/crm-mdm/v1/terminal/terminal/handlerCreateAndSubmit',
  // 微信换取手机号
  WECHAT_GET_USER_PHONE: '/crm-cps-mobile/v1/wx/wxApplet/findPhoneByCheckCodeAndIdentityType',

  // 获取子账户
  GET_SUB_ACCOUNT_LIST: '/crm-mdm/v1/terminalUser/terminalUser/findDetailsByUserNames',
  // 创建子账户
  CREATE_SUB_ACCOUNT: '/crm-mdm/v1/terminalUser/terminalUser',
  // 发送短信验证码 - 寿仙谷
  SEND_CODE_SMS: '/crm-cps-mobile/v1/smsVerificationCode/smsVerificationCode/sendPhoneNormalSmsCode',
  // 发送短信验证码
  LOGIN_VCODE_GET: "/crm-cps-mobile/v1/smsVerificationCode/smsVerificationCode/sendPhoneNormalSmsCode",
  // 删除子账号
  DELETE_SUB_ACCOUNT: '/crm-mdm/v1/terminalUser/terminalUser/deleteBatch'
};
