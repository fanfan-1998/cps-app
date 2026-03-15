/*
 * @Author: chenlei
 * @Date: 2021-08-15 17:15:35
 * @LastEditors: chenlei
 * @LastEditTime: 2021-08-15 17:17:00
 * @Description:
 */
const formatTime = date => {
  const year = date.getFullYear()
  const month = date.getMonth() + 1
  const day = date.getDate()
  const hour = date.getHours()
  const minute = date.getMinutes()
  const second = date.getSeconds()

  return [year, month, day].map(formatNumber).join('/') + ' ' + [hour, minute, second].map(formatNumber).join(':')
}

const formatNumber = n => {
  n = n.toString()
  return n[1] ? n : '0' + n
}

export default {
  formatTime: formatTime
}
