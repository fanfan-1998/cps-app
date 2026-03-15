/*
 * @Author: chenlei
 * @Date: 2021-08-15 11:06:24
 * @LastEditors: Please set LastEditors
 * @LastEditTime: 2021-10-14 14:06:25
 * @Description:
 */
/**
 * 协议管理接口定义
 */
export default {
  /** 待签署协议 */
  AGGREEMENT_AWAIT:'/cps-mobile/v1/agreement/template/findListByConditions',
  /** 签署协议 */
  AGGREEMENT:'/cps-mobile/v1/agreement/agreementReport/findByConditions',
  /** 待签署-协议模版详情 */
  AGGREEMENT_DETAIL:'/cps-mobile/v1/agreement/template/findDetailsById',
  /** 签署协议-协议详情 */
  AGGREEMENT_DETAIL1:'/cps-mobile/v1/agreement/agreement/findById',
  SIGN: '/cps-mobile/v1/agreement/agreement',
  SIGNUPLOAD: '/crm-venus/v1/venus/files/fileUpload/1',
  SIGN_SING: '/cps-mobile/v1/agreement/agreement/findExistByCurrentUser',
  PDF: '/cps-mobile/v1/itextpdf/iTextPdf/createPdfByHtml'
       
}
