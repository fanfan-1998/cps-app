import Taro from "@tarojs/taro";
//设置公参
export const setPublicParams = (params) => {
  const app = getApp()
  const publicParams = Taro.getStorageSync('publicParams') || {}
  const data = {
    ...publicParams,
    ...params,
    ...params
  }
  Taro.setStorageSync('publicParams', data)
  app.globalData.publicParams = data
}

/**
 * 格式化时间
 */
export const dateFormat = (fmt, date) => {
  let ret;
  date = new Date(date);
  const opt = {
    "Y+": date.getFullYear().toString(), // 年
    "m+": (date.getMonth() + 1).toString(), // 月
    "d+": date.getDate().toString(), // 日
    "H+": date.getHours().toString(), // 时
    "M+": date.getMinutes().toString(), // 分
    "S+": date.getSeconds().toString() // 秒
    // 有其他格式化字符需求可以继续添加，必须转化成字符串
  };
  for (let k in opt) {
    ret = new RegExp("(" + k + ")").exec(fmt);
    if (ret) {
      fmt = fmt.replace(
        ret[1],
        ret[1].length == 1 ? opt[k] : opt[k].padStart(ret[1].length, "0")
      )
    }
  }
  return fmt;
};

// 十以内数字补零
export const formatNumber = n => {
  n = n.toString()
  return n[1] ? n : '0' + n
}

/**
 * 统一提示框
 */
export const showToast = (msg) => {
  return Taro.showToast({
    title: msg,
    icon: 'none',
    mask: true,
    duration: 2000
  })
}

/**
 * 统一加载框
 */
export const showLoading = (text = '加载中...') => {
  return Taro.showLoading({
    title: text,
    mask: true
  })
}

/**
 * 统一取消加载框
 */
export const hideLoading = () => {
  return Taro.hideLoading()
}

/**
 * 传给后台的文件格式重组
 */
export const recomposeFiles = (files) => {
  let newFiles = []
  if(files && files.length>0){
    files.map(v=>{
      newFiles.push({
        fileName: v.fileName || '',
        objectName: v.objectName || '',
        url: v.url||'',
        suffix: v.suffix || ''
      })
    })
  }
  return newFiles
}

/**
 * 回显文件地址拼接
 * cb 自定义处理函数
 */
export const spliceFiles = (files, cb) => {
  let newFiles = []
  if(files && files.length>0){
    newFiles = files.map(v=>{
      return  cb ? cb(v) : v.url;
    })
  }
  return newFiles
}

/**
 * 回显文件地址拼接(复原)
 */
export const restoreFiles = (files, preText = 'picUrl', urlText = 'picPath', descText = 'picDesc') => {
  let newFiles = []
  if(files && files.length>0){
    files.map(v=>{
      newFiles.push({
        objectName: v[descText] || '',
        urlPath: v[urlText] || '',
        urlPathPrefix: v[preText] || '',
        url: v[preText] + v[urlText]
      })
    })
  }
  return newFiles
}

/**
 * 计算两个日期之间的天数
 * @param dateString1  开始日期 yyyy-MM-dd
 * @param dateString2  结束日期 yyyy-MM-dd
 * @returns {number} 如果日期相同 返回一天 开始日期大于结束日期，返回0
 */
export const getDaysBetween = (dateString1,dateString2) => {
  var  startDate = Date.parse(dateString1);
  var  endDate = Date.parse(dateString2);
  if (startDate>endDate){
      return 0;
  }
  if (startDate==endDate){
      return 1;
  }
  var days=(endDate - startDate)/(1*24*60*60*1000) + 1;
  return  days;
}

/**
 * 获取两日期之间日期列表函数
 * @param stime  开始日期 yyyy-MM-dd
 * @param etime  结束日期 yyyy-MM-dd
 * @returns {Array} 
 */
export const getdiffdate = (stime, etime) => {
  //初始化日期列表，数组
  var diffdate = new Array();
  var i = 0;
  //开始日期小于等于结束日期,并循环
  while (stime <= etime) {
    diffdate[i] = stime;

    //获取开始日期时间戳
    var stime_ts = new Date(stime).getTime();
    // console.log('当前日期：'+stime   +'当前时间戳：'+stime_ts);

    //增加一天时间戳后的日期
    var next_date = stime_ts + (24 * 60 * 60 * 1000);

    //拼接年月日，这里的月份会返回（0-11），所以要+1
    var next_dates_y = new Date(next_date).getFullYear() + '-';
    var next_dates_m = (new Date(next_date).getMonth() + 1 < 10) ? '0' + (new Date(next_date).getMonth() + 1) + '-' : (new Date(next_date).getMonth() + 1) + '-';
    var next_dates_d = (new Date(next_date).getDate() < 10) ? '0' + new Date(next_date).getDate() : new Date(next_date).getDate();

    stime = next_dates_y + next_dates_m + next_dates_d;

    //增加数组key
    i++;
  }
  return diffdate
}

/**
 * @desc 两个数组去重
 * @param {Array} array1 数组1
 * @param {Array} array2 数组2
 * @param {String} key 去重字段
 * */
export const uniqueArr = (array1, array2, key) => {
  const arraydata = array1.concat(array2);
  const hash = {};
  const newArr = arraydata.reduce((item, next) => {
    if (!hash[next[key]]) {
      hash[next[key]] = true;
      item.push(next);
    }
    return item;
  }, []);
  return newArr;
}

/**
 * @desc 【递归函数】根据functionCode获取该节点的对象
 * @param {Array} list 数组菜单
 * @param {String} functionCode 菜单编码
 * */
export const  getNode = function(list, functionCode){
  for(let i in list){
    if(list[i].code == functionCode){
      return list[i]
    }
    if(list[i].children&&list[i].children.length>0){
      let node = getNode(list[i].children, functionCode)
      if(node!==undefined){
        return node;
      }
    }
  }
}

/**
 * @desc 【递归函数】深克隆
 * @param {*} obj 克隆对象
 * @returns
 */
export const cloneDeep = function(source) {
  let target;
  if (typeof source === 'object') {
    target = source === null ? null: Array.isArray(source) ? [] : {}
    for (let key in source) {
      if (source.hasOwnProperty(key)) {
        if (typeof source[key] !== 'object') {
          target[key] = source[key]
        } else {
          target[key] = cloneDeep(source[key])
        }
      }
    }
  } else {
    target = source
  }
  return target
}
  

/**
 * @description: 【防抖】
 * @return {*}
 * @author: NeveSto
 */
export const debounce = function(fn, delay = 1000) {
  let timer = null
  return function() {
    clearTimeout(timer)
    timer = setTimeout(() => {
      fn.apply(this, arguments)
    }, delay)
  }
}
