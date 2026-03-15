/*
 * @Author: liyang
 * @Date: 2021-08-21 11:03:02
 * @LastEditTime: 2023-06-09 13:58:10
 * @LastEditors: Tang Hao
 * @Description: 保存数据字典
 * @FilePath: /cps-h5/packages/terminal/src/store/modules/dict.ts
 */

import dicts from "../data";
import request from "../../utils/request";

export default {
  namespaced: true, // 解决不同模块的冲突问题，引用时需要加上前缀模块名
  state: {
    dicts: dicts, // 数据字典集合
    loaded: false
  },
  actions: {
    findDictCodes({ state }) {
      return state.dicts;
    },
    /**
     * @description: 多个获取数据字典集合
     * @param {*} dictTypeCodeList // （必传）字典类型编码集合 例如：'111,222'
     */
    async getDicts({ commit }) {
      const _dictTypeCodeList = [
        "channel",
        "DisplayTaskStatus",
        "AgreementStatus",
        "signStatus",
      ]
      // const res: any = await request.post(`/crm-mdm/v1/dictionary/dictdata/findByDictTypeCodeList  `, _dictTypeCodeList);
      // const newRes = res && res !== true ? res : {};
      // for(let i in res) {
      //   newRes[i] = res[i].map(v => ({label: v.dictValue, value: v.dictCode}))
      // }
      // commit("saveDicts", newRes);
      // return newRes;
    },
    /**
     * @description: 单个数据字典接口参数说明
     * @param {*} dictTypeCode // （必传）字典类型编码
     * @param {*} dictValue // 字典值，模糊查询
     * @param {*} parentDictCode // 字典类型编码，删选该字典编码的下一级
     */
    async getDictData({ commit }, { dictTypeCode }) {
      let res: any = [];
      res = await request.get(`/crm-mdm/v1/dictionary/dictdata/findContainExtendByConditions`, {
        dictTypeCode,
      });
      const newData = res && res !== true ? res.map(v => ({label: v.dictValue, value: v.dictCode})) : [];
      commit("saveDicts", { [dictTypeCode]: newData });
      return newData;
    }
  },
  mutations: {
    saveDicts(state, dicts) {
      state.dicts = { ...state.dicts, ...dicts };
      state.loaded = true;
    }
  }
};
