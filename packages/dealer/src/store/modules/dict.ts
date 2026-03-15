/*
 * @Author: liyang
 * @Date: 2021-08-21 11:03:02
 * @LastEditTime: 2023-05-26 14:23:30
 * @LastEditors: Tang Hao
 * @Description: 保存数据字典
 * @FilePath: /cps-h5/src/store/modules/dict.ts
 */

import dicts from "../data";
import request from "../../utils/request";

export default {
  namespaced: true,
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
    async getDicts({ commit }, { dictTypeCodeList }) {
      // const res: any = await request.post(`/mdm/mdmdictdata/batchDictSelect`, dictTypeCodeList);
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
    async getDictData({ commit }, { dictTypeCode, dictValue, parentDictCode }) {
      let res: any = [];
      res = await request.post(`/mdm/mdmdictdata/list`, {
        dictTypeCode,
        dictValue,
        parentDictCode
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
