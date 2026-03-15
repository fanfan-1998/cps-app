/*
 * @Author: FengJie
 * @Date: 2022-09-29 17:55:44
 * @LastEditors: yangzhang
 * @LastEditTime: 2022-10-08 22:30:35
 * @Description:
 */


import Vue from 'vue';
import Submit from './index.vue';
import request from "@/utils/request";
import { form } from "@/api";

const extendVue = Vue.extend(Submit);

let instance;

const approvalSubmit = async(processKey,callback) => {
    console.log(processKey, callback);
  // fetch()
  //请求数据
  const res = await request.get(
    form.GET_OPTIONAL_APPROVERS + "?processKey=" + processKey
  );
  //是否有数据
  if (res && res.length) {
    // 筛选数据中是否有自选审批人
    const bool = res.some((val) => val.signOptional);
    const nodeIndex = res.findIndex((val)=>val.signOptional)
    // res.forEach((val)=>{

    // })
    if (bool) {
      //打开弹窗
      instance = new extendVue({
        data: {
          isOpend: true,
          nodeId: res[nodeIndex].processTaskId,
          objData:res[nodeIndex]
        },
        propsData: {
          onSure: (data) => {
            // 确定事件，抛出数据
            callback && typeof callback === "function" && callback(data);
          },
          onClose: (data) => {
            // 取消事件，删除节点
            document.body.removeChild(instance.$mount().$el);
          },
        },
        props: {
          onSure:Function,
          onClose: Function,
        },
      });
      document.body.appendChild(instance.$mount().$el);

    }else{
        callback && typeof callback === "function" && callback();
    }
  }


}


export default approvalSubmit
