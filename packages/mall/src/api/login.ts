/*
 * @Author: 李洋
 * @Date: 2021-08-10 19:24:19
 * @LastEditors: yuanshengsong
 * @LastEditTime: 2021-09-23 16:11:38
 * @Description: 登录接口
 */
export default {
  /** 终端已存在注册*/
  REGISTER_SIGNUP: "/cps-mobile/v1/participator/terminal",
  /** 注册*/
  REGISTER_SAVE: "/cps-mobile/v1/participator/terminal/push",
  /** 验证终端*/
  REGISTER_VALIDATE: "/cps-mobile/v1/participator/terminal/validate",
  /** 查询*/
  REGISTER_FIND: "/cps-mobile/v1/participator/terminal/findByOpenId",
  /** 校验手机号是否存在*/
  PHONE_TEST: "/mdm/mdmTerminalAppletLoginController/checkPhoneExistAndUsable",
  /** 终端注册发送短信验证码*/
  REGISTER_VCODE: "/mdm/mdmTerminalAppletLoginController/sendTerminalVerificationByMessage",
  /** 发送短信验证码*/
  LOGIN_VCODE_GET: "/mdm/mdmTerminalAppletLoginController/sendVerificationForLoginByMessage",
  /** 发送重置密码验证码*/
  LOGIN_RESET_PW: "/mdm/mdmTerminalAppletLoginController/sendVerificationForLoginAndResetByMessage",
  /** 重置密码并登陆*/
  LOGIN_RESET: "/mdm/mdmTerminalAppletLoginController/loginAndResetByPhoneVerification",
  /** 首次登陆设置密码并登陆*/
  LOGIN_SETPASS: "/mdm/mdmTerminalAppletLoginController/resetPasswordByPhone",
  /** 账号+密码登录*/
  LOGIN_ACCOUNT: "/mdm/mdmTerminalAppletLoginController/login",
  /** 手机+密码登录*/
  LOGIN_PHONE: "/mdm/mdmTerminalAppletLoginController/loginByPhone",
  /** 手机+验证码登录*/
  LOGIN_VERIFICATION: "/mdm/mdmTerminalAppletLoginController/loginByPhoneVerification",
  /** 退出登陆*/
  LOGIN_OUT: "/mdm/mdmTerminalAppletLoginController/logout",
  /** 获取 openId*/
  OPENID_GET: "/mdm/mdmTerminalAppletLoginController/getTerminalAppletOpenIdByCode",
  /** 获取 token*/
  TOKEN_GET: "",
  /** 修改用户信息*/
  USER_EDIT: "",
  /** url携带openId+手机号+终端编码/客户编码 直接登陆*/
  LOGIN_BLANK: "/mdm/mdmTerminalAppletLoginController/loginByOpenIdAndPhoneAndCode",
  /** 校验终端信息是否存在cps*/
  REG_TERMINAL: "/cps-mobile/v1/participator/terminal/findByTerminalCodes",
  /** 请申请成为分利终端*/
  TURN_TERMINAL: "",
  /** 获取logo图片配置*/
  CONFIG: "/mdm/sys/mdmIndexConfigController/config"
};
