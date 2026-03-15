/*
 * @Author: your name
 * @Date: 2021-09-18 17:48:02
 * @LastEditTime: 2021-09-22 14:24:45
 * @LastEditors: Please set LastEditors
 * @Description: In User Settings Edit
 * @FilePath: \cps-h5\packages\approval\src\api\details.ts
 */
export default {
    /** 详情*/
    getProcessInfo_POST: '/activiti/activitiProcessController/getProcessInfo',
    /**
     * processInstanceId: "75eda61121ac474c870c676f285274d4"
     * taskId: "7cce2fb3ac624b7cb9bd3541094067ad"
     */
    getProcessFormParam_POST: '/activiti/activitiProcessController/getProcessFormParam',
    /**
     * processInstId: "75eda61121ac474c870c676f285274d4"
     * taskId: "7cce2fb3ac624b7cb9bd3541094067ad"
     * 
     */
    query_GET: '/tpm/tpmLiqueurActController/query',
    /**
     * getApiTime: 1631958316061   
     * id: 4a1e3e6520f236afd57b1b94a4c409a4
     * 
     */

     getProcessSummary_GET:'/activiti/runtimeController/getProcessSummary'
    //  https://crmdev.biz-united.com.cn/?getApiTime=1632291780274&crmProcessInstanceId=21092211180008
}

