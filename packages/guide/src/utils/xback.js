/*
 * @Author: your name
 * @Date: 2021-11-05 11:39:52
 * @LastEditTime: 2021-11-25 14:50:07
 * @LastEditors: liyang
 * @Description: In User Settings Edit
 * @FilePath: /cps-h5/packages/dealer/src/utils/xback.js
 */
!function(pkg, undefined){
    var STATE = 'x-back';
    var element;
    var onPopState = function(event){
      event.state === STATE && fire();
    }
    var record = function(state){
      process.env.TARO_ENV === "h5" && history.pushState(state, null, location.href);
    }
    var fire = function(){
      // 创建一个指定类型的事件。其返回的对象必须先初始化并可以被传递给 element.dispatchEvent
      var event = document.createEvent('Events');
      // 初始化
      event.initEvent(STATE, false, false);
      element.dispatchEvent(event);
    }
    var listen = function(listener){
      // window.history.pushState(null, null, "#");
      element.addEventListener(STATE, listener, false);
    }
    !function(){
      element = document.createElement('span');
      window.addEventListener('popstate', onPopState);
      this.listen = listen;
      record(STATE);
    }.call(window[pkg] = window[pkg] || {});
  }('XBack');