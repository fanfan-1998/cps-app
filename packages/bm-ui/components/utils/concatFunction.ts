/*
 * @Author: liyang
 * @Date: 2021-08-25 10:57:54
 * @LastEditTime: 2021-08-25 14:19:31
 * @LastEditors: Please set LastEditors
 * @Description: 串联执行指定的函数
 * @FilePath: /cps-h5/src/components/utils/concatFunction.ts
 */


/**
 * 串联执行指定的函数
 * @param arg 需要执行的函数
 * arg Array<Function>|{callback,methods:Array<Function>}
 * Object 参数如下:
 * callback 每一个methods执行完的回调
 * methods 串联执行的函数
 * Array<Function> 参数如下:
 * 函数行参:
 * column: 源传入的列配置信息
 * option: 可使用的 执行函数
 * option.exit 退出串联 终端后续函数执行 新的需要处理的数据，作为下一个function参数逐层传入
 * option.merge 合并配置项
 */
export default function concatFunction(...arg: any) {
  //标记 串联执行状态  true可以继续执行 false 终止后续执行
  let doing = true;
  //exit调用传入的参数 用于作为后续函数执行参数
  let exitParam = null;
  //退出串联
  function exit(param: any) {
    exitParam = param;
    doing = false;
  }
  //合并默认配置 将指定的配置合并默认的配置
  function merge(origin: any, merge: any) {
    return { ...origin, ...merge };
  }
  if (!arg && arg.length < 1) {
    return function() {};
  }
  let methods: any[] = [];
  let callback;
  const firstArg = arg[0];
  if (typeof firstArg === "object") {
    (callback = firstArg.callback), (methods = firstArg.methods);
  } else {
    methods = arg;
  }
  return function(column: any) {
    let i = 0;
    doing = true;
    while (doing && i < methods.length) {
      exitParam = null; //重置退出串联参数
      let newColumn = methods[i++](column, { exit, merge });
      exitParam && (newColumn = exitParam);
      callback &&
        (newColumn = callback(newColumn || {}, column, { exit, merge }));
      newColumn && (column = newColumn);
    }
    return column;
  };
}
