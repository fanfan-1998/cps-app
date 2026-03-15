<!--
 * @Author: chenlei
 * @Date: 2021-07-23 10:50:22
 * @LastEditors: Tang Hao
 * @LastEditTime: 2024-02-28 10:53:26
 * @LastEditors: chenlei
 * @LastEditTime: 2021-08-05 17:51:04
 * @Description: H5 开发文档
-->
## 目录结构

### 项目目录结构

├── dist                        编译结果目录
|
├── config                      项目编译配置目录
|   ├── index.js                默认配置
|   ├── dev.js                  开发环境配置
|   └── prod.js                 生产环境配置
|
├── src                         源码目录
|   ├── assets
|       └── style
|   |       └── theme.scss      主题配置  
|   ├── components              自定义全局组件
|   |   └── index               组件名称
|   |       ├── index.vue       视图
|   |       ├── index.ts        组件逻辑
|   |       └── index.scss      页面样式
|   ├── style
|   |   └── theme.scss          主题配置  
|   ├── plugins
|   |   └── taro.js             taro-ui-vue组件
|   |   └── bm.js               自定义全局组件
|   ├── pages                   页面文件目录
|   |   └── index               index 页面目录
|   |       ├── index.js        index 页面逻辑
|   |       ├── index.css       index 页面样式
|   |       └── index.config.js index 页面配置
|   ├── views                   分包页面
|   |   └── index               index 页面目录
|   |       ├── index.vue       index 页面逻辑
|   |       ├── index.scss      index 页面样式
|   |       └── index.config.js index 页面配置
|   |
|   ├── app.js                  项目入口文件
|   ├── app.css                 项目总通用样式
|   └── app.config.js            项目入口配置
|
├── project.config.json         微信小程序项目配置 project.config.json
├── project.tt.json             字节跳动小程序项目配置 project.config.json
├── project.swan.json           百度小程序项目配置 project.swan.json
├── project.qq.json             QQ 小程序项目配置 project.config.json
|
├── babel.config.js             Babel 配置
├── tsconfig.json               TypeScript 配置
├── .eslintrc                  ESLint 配置
|
└── package.json


## 代码规范

### 组件规范

1.组件名遵从小程序规范（全小写，from-select）
2.Boolean 值的组件属性需要显式绑定为 true，不支持简写
3.组件样式规范(全小写 .form-select)
4.组件文件夹名（全小写,下滑线隔开） + 组件类名（驼峰+首字母大写） + Vue注册组件名（全小写,下滑线隔开）除前缀，应保持一致。比如  edit + Edit + b-edit 、 form-select + FormSelect + b-form-select

### 文件夹及文件名命名规范

全小写 （from-select）

### 事件规范

1. 使用 @ 修饰符（或 v-on:，更多用法可以参考Vue文档）替代小程序事件名中的 bind(替代支付宝小程序事件名中的 on)。
2. taro原组件点击事件使用 @tap（例如<view @tap="onClick"></view>）
3. HTML标签点击事件使用@click（例如<div @click="onClick"></div>）
4. 一个元素上面不能同时出现两个事件@tap和@click

### WXML规范

1. wxml标签可以单独出现的情况，尽量单独出现，例如<input />。
2. 控制每行HTML的代码数量在50个字符以内，方便阅读浏览，多余的代码进行换行处理，标签所带属性每个属性间进行换行。

### 注释规范

1. 页面级，需要陈述页面功能，例如：
    <!--
  * @Author: chenlei
  * @Date: 2021-07-22 18:29:31
  * @LastEditors: chenlei
  * @LastEditTime: 2021-07-23 10:32:31
  * @Description: 渠道分利首页（ 终端/经销 ）,包括扫码数据统计、日常任务、收益管理、订单数据管理、积分兑换专区功能
    -->
2. 组件级 例如：
    <!--
  * @Author: chenlei
  * @Date: 2021-01-28 10:56:14
  * @LastEditors: chenlei
  * @LastEditTime: 2021-02-04 14:51:43
  * @Description: 结合iconfont,可以快速使用iconfont字体库组件
    -->
3. 函数 例如：
    <!--
   * 描述函数主要功能
   * @param _field 
   * @param _api 
   -->

4. 请勿在代码后面直接注释

## 技术栈说明

### Taro （https://taro-docs.jd.com/taro/docs/README）

  是一个开放式跨端跨框架解决方案，支持使用 React/Vue/Nerv 等框架来开发 微信 / 京东 / 百度 / 支付宝 / 字节跳动 / QQ 小程序 / H5 / RN 等应用。

### taro-ui-vue (http://taro-ui-vue.fontend.com/#/)

  一套基于 Taro 框架开发的多端 UI 组件库

### vue (https://cn.vuejs.org/)

  js框架

### vuex (https://vuex.vuejs.org/zh/)

  状态管理

### 更新字体库

npx iconfont-taro

### 静态资源服务器地址替换

js 全局文件服务器变量地址:

/config/index.js => env.IMAGES_BASE_URL; 
引用: process.env.IMAGES_BASE_URL;

css 全局文件服务器变量地址:

/scr/assets/style/imagesBaseUrl.scss => $images-base-url;
引用: @import "@/assets/style/imagesBaseUrl.scss";
      background: url($images-base-url + 'xxx.png');
