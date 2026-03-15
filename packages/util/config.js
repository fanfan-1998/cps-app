/*
 * @Author: Tang Hao
 * @Date: 2023-06-29 11:23:45
 * @LastEditors: Tang Hao
 * @LastEditTime: 2023-07-10 15:36:58
 * @Description:
 */

const isWeapp = typeof wx !== 'undefined' && wx.getAccountInfoSync;

const getBaseUrl = (url) => {
  let baseUrl;

  if (isWeapp) {
    const info = wx.getAccountInfoSync()
    if (info.miniProgram.envVersion === 'release') {
      baseUrl = 'https://cps-prod-app.sxg2017.com'
    } else if (info.miniProgram.envVersion === 'trial') {
      baseUrl = "http://bz1.sxg2017.com:8200";
    } else {
      baseUrl = "http://bz1.sxg2017.com:8200";
    }
  } else {
    baseUrl = 'https://cps-prod-app.sxg2017.com'
  }
  return baseUrl;
};

const getBaseUrlCrm = (url) => {
  let baseUrlCrm;

  if (isWeapp) {
    const info = wx.getAccountInfoSync()
    if (info.miniProgram.envVersion === 'release') {
      baseUrlCrm = 'https://crm-prod.sxg2017.com'
    } else if (info.miniProgram.envVersion === 'trial') {
      baseUrlCrm = "http://bz1.sxg2017.com:8200";
    } else {
      baseUrlCrm = "http://bz1.sxg2017.com:8200";
    }
  } else {
    baseUrlCrm = 'https://crm-prod.sxg2017.com'
  }
  return baseUrlCrm;
}


const getImageBaseUrl = (baseUrl) => {
  return getBaseUrl() + "/crm-venus/v1/venus/images/";
}

const getUploadBaseUrl = (baseUrl) => {
  return getBaseUrl() + "/crm-venus/v1/venus/files/fileUpload/default";
}

export default getBaseUrl;

export { getBaseUrl, getImageBaseUrl, getBaseUrlCrm , getUploadBaseUrl};
