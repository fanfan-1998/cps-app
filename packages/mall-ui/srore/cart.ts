/*
 * @Author: Tang Hao
 * @Date: 2023-12-15 17:21:55
 * @LastEditors: Tang Hao
 * @LastEditTime: 2024-01-15 09:52:53
 * @Description: 积分商城抽离的公共购物车模块
 */
import { isEmpty } from "util";
import Taro from "@tarojs/taro";
import request from "@/utils/request"; // 这里的request 是指向的引用模块的request
import mall from "../api/mall";

export default {
  state: {
    // 购物车数据
    carts: Taro.getStorageSync("carts") || [],
    // 立即兑换商品暂存数据
    cashImmediatelyGoods: [],
    // 常用收货地址
    commonUseAddress: Taro.getStorageSync("commonUseAddress") || {},
    // 编辑购物车商品数量 防抖 timer
    timer: null,
    // 首页积分商城列表
    indexGoodsList: [],
    // 用户的收货地址
    userAddressList: Taro.getStorageSync("userAddressList") || [],
  },
  getters: {
    // 获取已经选中的个数
    chooseNum: (state) => {
      if (isEmpty(state.carts)) {
        return 0;
      }
      return state.carts.filter((v) => v.isChoose === true).length;
    },
    // 获取所有个数
    allNum: (state) => {
      if (isEmpty(state.carts)) {
        return 0;
      }
      return state.carts.length;
      // return state.carts.reduce((a, b) => a + (b.nums ?? 0), 0);
    },
    // 所有选择的积分
    totalChooseIntegral: (state) => {
      if (isEmpty(state.carts)) {
        return 0;
      }
      const chooseData = state.carts.filter((i) => i.isChoose);
      return chooseData.reduce((a, b) => a + (b.totalIntegral ?? 0), 0);
    },
    // 所有选择的商品数量
    totalChooseNumber: (state) => {
      if (isEmpty(state.carts)) {
        return 0;
      }
      const chooseData = state.carts.filter((i) => i.isChoose);
      return chooseData.reduce((a, b) => a + (b.quantity ?? 0), 0);
    },
    // 结算商品
    cashCarGoods: (state) => {
      if (isEmpty(state.carts)) {
        return [];
      }
      return state.carts.filter((i) => i.isChoose);
    },
    // 立即兑换的积分
    totalImmediatelyIntegral: (state) => {
      if (isEmpty(state.cashImmediatelyGoods)) {
        return 0;
      }
      return state.cashImmediatelyGoods.reduce(
        (a, b) => a + (b.totalIntegral ?? 0),
        0
      );
    },
    // 立即兑换的商品数量
    totalImmediatelyNumber: (state) => {
      if (isEmpty(state.cashImmediatelyGoods)) {
        return 0;
      }
      return state.cashImmediatelyGoods.reduce(
        (a, b) => a + (b.quantity ?? 0),
        0
      );
    },
    // 获取当前用户的常用收货地址
    getUserCommonUsedAddress(state) {
      if (isEmpty(state.commonUseAddress)) {
        return null;
      }
      return state.commonUseAddress || null;
    },
  },
  mutations: {
    // 加入购物车
    addCart(state, cartItem) {
      const user = Taro.getStorageSync("userInfo");
      const data = {
        goodsCode: cartItem.goodsCode,
        id: cartItem.id,
        quantity: cartItem.quantity,
        orderCartGoodsDtos: [
          {
            quantity: cartItem.quantity,
            goodsCode: cartItem.goodsCode,
          },
        ],
        account: user.account,
        customerCode: user.participatorCode,
      };
      // 立即兑换添加到购物车 取消toast提示
      const { hidenToast } = cartItem;
      request.post(mall.ADD_SHOPPING_CAR, data).then((response) => {
        if (!hidenToast) {
          Taro.showToast({
            title: "添加成功",
            icon: "none",
            duration: 2000,
          });
        }
        // 拉取购物车列表更新store数据
        this.commit("getCarList");
      });
    },
    // 获取购物车列表
    getCarList(state) {
      // return new Promise((resolve, reject) => {
      //   const user = Taro.getStorageSync("userInfo");
      //   const params = {
      //     account: user.account,
      //     customerCode: user.participatorCode,
      //   };
      //   request
      //     .get(mall.SHOPPING_CAR_LIST, params)
      //     .then((response) => {
      //       if (response) {
      //         const choosedCar = state.carts
      //           .filter((e) => e.isChoose && e.isShelf == "1") //isShelf == '1' 上架状态的商品
      //           .map((a) => a.id);
      //         state.carts = response.map((item) => {
      //           return {
      //             ...item,
      //             isChoose: choosedCar.includes(item.id),
      //             totalIntegral: item.quantity * item.goodsPrice,
      //           };
      //         });
      //         Taro.setStorageSync("carts", state.carts);
      //       }
      //       resolve(response);
      //     })
      //     .catch((error) => {
      //       reject(error);
      //     });
      // });
    },
    // 变更购物车数量
    changeCarNumber(state, { id, act, quantity, cashType }) {
      const { carts, cashImmediatelyGoods } = state;
      // 通过 cashType 判断是立即兑换的商品 还是 购物车兑换的商品
      const current =
        cashType === "immediately"
          ? cashImmediatelyGoods.find((e) => e.id === id)
          : carts.find((e) => e.id === id);
      if (act === "add") {
        current.quantity++;
      } else if (act === "reduce") {
        if (current.quantity > 1) {
          current.quantity--;
        } else {
          Taro.showToast({
            title: "数量不能小于1",
            icon: "none",
            duration: 2000,
          });
          current.quantity = 1;
          return;
        }
      } else if (act === "input") {
        // 输入框输入数量
        if (quantity > 0) {
          current.quantity = quantity;
        } else {
          Taro.showToast({
            title: "数量不能小于1",
            icon: "none",
            duration: 2000,
          });
          current.quantity = 1;
          return;
        }
      }
      current.totalIntegral = current.quantity * current.goodsPrice;
      // 立即兑换 确认页面修改商品数量 不用通过接口修改商品数量
      if (cashType === "immediately") {
        return;
      }
      clearTimeout(state.timer);
      state.timer = setTimeout(() => {
        const data = {
          id,
          quantity: current.quantity,
        };
        request.post(mall.MODIFY_CAR_NUMBER, data).then((response) => {
          // 拉取购物车列表更新store数据
          this.commit("getCarList");
        });
      }, 1000);
    },
    // 购物车商品勾选事件
    chooseCar(state, ids) {
      state.carts.forEach((item) => {
        item.isChoose = ids.includes(item.id);
      });
      Taro.setStorageSync("carts", state.carts);
    },
    // 删除购物车商品
    deleteCar(state, id) {
      state.carts = state.carts.filter((o) => o.id != id);
      request.delete(`${mall.DEL_SHOPPING_CAR}?ids=${id}`).then((response) => {
        // 拉取购物车列表更新store数据
        this.commit("getCarList");
      });
    },
    // 立即兑换暂存数据
    setCashImmediatelyGoods(state, goods) {
      state.cashImmediatelyGoods = [...goods];
      // Taro.setStorageSync("cashImmediatelyGoods", goods);
    },
    // 选择一个收货地址作为常用地址
    selectAddress(state, address) {
      state.commonUseAddress = {
        ...address,
      };
      Taro.setStorageSync("commonUseAddress", state.commonUseAddress);
    },
    // 获取首页积分商城列表
    getIndexGoodsList(state, params) {
      // request.get(mall.GOODS_LIST, params).then((response) => {
      //   const { records } = response;
      //   if (records && records.length) {
      //     state.indexGoodsList = records;
      //   }
      // });
      // // 拉取购物车列表更新store数据
      // this.commit("getCarList");
    },
    setCarts(state, data) {
      const _data = data || [];
      // 积分处理
      _data.forEach((v) => {
        v.totalIntegral = v.nums * v.integral;
        return v;
      });
      state.carts = _data;
    },
    // 删除常用地址
    deleteUsedAddress(state, data) {
      const extData = state.commonUseAddress;
      if (extData) {
        // 如果缓存的常用地址 = 正在删除的地址 则删除掉缓存数据
        if (extData.id == data.id) {
          state.commonUseAddress = null
          Taro.setStorageSync("commonUseAddress", state.commonUseAddress);
        }
      }
    },
    // 存储用户地址列表数据
    setUserAddressList(state, data) {
      state.userAddressList = [...data];
      Taro.setStorageSync("userAddressList", data);
    },
    // 进入兑换确认页面 获取默认的地址作为收货地址
    getUserDefaultAddress(state) {
      if (state.userAddressList && state.userAddressList.length) {
        const defaultAddress =
          state.userAddressList.find((a) => a.defaultAddress) || null;
        this.commit("selectAddress", defaultAddress);
      } else {
        this.commit("selectAddress", null);
      }
    },
    // 获取当前用户的收货地址
    requestUserAddressList(state) {
      const user = Taro.getStorageSync("userInfo");
      const searchParams = {
        customerCode: user.participatorCode
      }
      // request.get(mall.USER_ADDRESS_LIST, searchParams).then((response) => {
      //   if (response.records && response.records.length) {
      //     this.commit("setUserAddressList", response.records);
      //   }
      // });
    },
  },
  actions: {},
};
