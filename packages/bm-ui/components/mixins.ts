import { isEmpty } from "lodash";

/*
 * @Author: 李洋
 * @Date: 2021-08-05 12:51:49
 * @LastEditors: liyang
 * @LastEditTime: 2021-12-07 20:43:38
 * @Description: file content
 */
interface StateInterFace {
  [id: string]: any;
}

export default {
  methods: {
    isWeapp() {
      return process.env.TARO_ENV === "weapp";
    },
    /**
     * @description: 模拟setState
     */

    setState(newState: StateInterFace, fn?: Function) {
      const ks = Object.keys(newState);
      if (Array.isArray(ks)) {
        ks.forEach(k => {
          if (k in this.state) {
            this.state[k] = newState[k];
          }
        });
      }
      this.$nextTick(() => {
        typeof fn === "function" && fn.call(this);
      });
    },
    // 设置style样式时获取单位
    getCompany(size) {
      let company = `${size / 2}px`;
      if (process.env.TARO_ENV === "weapp") {
        company = `${size}rpx`;
      }
      return company;
    },
    isEmpty(value) {
      if (value && Object.keys(value).length) return false;
      return true;
    },
    stringify: (data, name?) => {
      let string = "";
      if (data) {
        if (typeof data === "object") {
          if (Array.isArray(data)) {
            for (let key in data) {
              string += `${name}=${data[key]}&`;
            }
          } else {
            for (let key in data) {
              string += `${key}=${data[key]}&`;
            }
          }
        }
      }
      return string.replace(/&$/gi, '');
    },
    deepEqual(x, y) {
      // 指向同一内存时
      if (x === y) {
        return true;
      }
      else if ((typeof x == "object" && x != null) && (typeof y == "object" && y != null)) {
        if (Object.keys(x).length != Object.keys(y).length)
          return false;

        for (var prop in x) {
          if (y.hasOwnProperty(prop)) {
            if (!this.deepEqual(x[prop], y[prop]))
              return false;
          }
          else
            return false;
        }

        return true;
      }
      else
        return false;
    },
    setPrecision(value, precision, isround) {
      let _precision =
        typeof precision !== "undefined" && Number(precision)
          ? Number(precision)
          : 2;
      let _value = Number(value);
      if (typeof isround == "undefined") {
        return _value.toFixed(_precision);
      }
      return Math.round(
        (_value * Math.pow(10, _precision)) / Math.pow(10, _precision)
      ).toFixed(_precision);
    }
  }
};
