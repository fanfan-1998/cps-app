/*
 * @Author: NeveSto
 * @Date: 2022-11-07 11:45:40
 * @LastEditors: FengJie
 * @LastEditTime: 2022-11-30 14:09:45
 * @Description: 接口文件
 */
export default {
  // 获取表单数据
  getFormDynamicFidld: '/crm-mdm/v1/table/columnConfig/findByParentCodeAndFunctionCodeOrderByFormorder',
  // 获取数据字典
  getDict: '/crm-mdm/v1/dictionary/dictdata/findContainExtendByConditions',
  // 执行接口提交
  activityApply: '/crm-tpm/v1/TpmQuotaActivityModelEntity',
  // 会议执行接口提交
  activityImplement: '/crm-tpm/v1/tpmMeetingActivityModel',
  // 市场执行接口提交
  marketImplement: '/crm-tpm/v1/tpmMarketActivityModel',
  //查询活动详情（会议活动）
  FINDMEETING_ACTIVITYBYCODE: "/crm-tpm/v1/external/api/h5findMeetingActivityByCode",
  
  // 客户列表
  // /crm-mdm/v1/terminal/report/findByRelaCurTerminalDto?pageNum=1&pageSize=20&enableStatus=009&userName=18320983164&terminalName=
  getCustomer:"/crm-mdm/v1/terminal/report/findByRelaCurTerminalDto",
  // tpm活动-查询tpm活动列表
  getTpmActList:"/crm-sfa/v1/actionTpm/actionTpm/findByConditions",
  // tpm活动-通过活动明细编码获得活动详情信息
  getTpmActDetailByActDetailCode:"/crm-sfa/v1/actionTpm/actionTpmModel/findByActionTpmExecuteDto",
  // 选择经销商
  getDealer:"/crm-mdm/v1/terminal/terminalSupply/findByTerminalCodes",
  // 选择陈列产品项
  getDisplayLevel:"/crm-mdm/v1/productLevel/productLevel/findAll",
  // 陈列位置
  getPosition:"/crm-mdm/v1/dictionary/dictdata/findContainExtendByConditions",
  // 图片上传
  upload:"/crm-venus/v1/venus/files/fileUpload/1",
  // 活动执行提交事件
  createForm:"/crm-sfa/v1/template/dynamicTemplate/handleCreateForm",
  // 获取陈列活动
  getDisplay:"/crm-sfa/v1/actionOrdinary/actionDisplayExecute/findByConditions",
  // 获取费用活动
  getCost:"/sfa/sfaWorkDailyController/findWorkCompleteActivityExecutionList",
  // 获取方案活动
  getProgrammeActivities:"/sfa/sfaWorkDailyController/findReadyActivityExecution",
}