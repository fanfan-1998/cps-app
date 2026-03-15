/*
 * @Author: 李洋
 * @Date: 2021-07-29 11:05:45
 * @LastEditors: Please set LastEditors
 * @LastEditTime: 2021-10-10 10:43:25
 * @Description: file content
 */
import Taro from "@tarojs/taro";
import mixins from "../mixins";
import classNames from 'classnames';
import "./index.scss";

const locpicker = {
  key: process.env.LOCATION_APIKEY,
  referer: "blackpink", // 您的应用名称
  zoom: 16, // 缩放级别
  mapdraggable: 1, // 地图区域可拖动
  coord: "30.536512,104.068471", // 当前经纬度
  search: 1, // 显示搜索区域
  type: 1, // 表示该组件是以iframe内嵌页面的形式调用的
  radius: 2000, // 周边检索的半径1000-5000
};
export default {
  name: "Layout",
  mixins: [mixins],
  props: {
    className: {
      type: [Object, String],
      default: () => { },
    },
    onChange: {
      type: Function,
      default: () => {
        return function () { }
      },
    },
    /** 选择地位地址返回的页面路径 */
    url: {
      type: String,
      default: '',
    },
    /**
     * @description: 地图配置信息
     * @param key // key值
     * @param referer // 您的应用名称
     * @param zoom // 缩放级别
     * @param mapdraggable // 地图区域可拖动
     * @param coord // 当前经纬度
     * @param search // 显示搜索区域
     * @param type // 表示该组件是以iframe内嵌页面的形式调用的
     * @param radius // 周边检索的半径1000-5000
     */
    locpicker: {
      type: Object,
      default: () => {
        return {}
      },
    },
    title: {
      type: String,
      default: '定位地址',
    },
    header: {
      type: Boolean,
      default: true,
    }
  },
  data() {
    return {
      newLocpicker: this.stringify(locpicker),
      _locpicker: { ...locpicker, ...this.locpicker }
    };
  },
  computed: {
  },
  created() {
    window.addEventListener(
      "message",
      (event) => {
        // 接收位置信息，用户选择确认位置点后选点组件会触发该事件，回传用户的位置信息
        var loc = event.data;
        if (loc && loc.module == "locationPicker") {
          //防止其他应用也会向该页面post信息，需判断module是否为'locationPicker'
          const poiaddress = loc.poiaddress;
          var reg = /.+?(省|市|自治区|自治州|县|区)/g;
          const poiname = poiaddress.match(reg) ? poiaddress.match(reg).slice(0, 3) : [];
          if (typeof this.onChange == 'function') {
            this.onChange({
              ...loc,
              poiPlace: poiname.toString().replace(/,/g, " "),
              poiaddress: poiaddress.replace(
                poiname.toString().replace(/,/g, ""),
                ""
              ),
            })
          }
          Taro.redirectTo({
            url: this.url,
          });
        }
      },
      false
    );
  },
  methods: {
    classNames() {
      return classNames(['bm-location-box'], this.className)
    }
  }
};
