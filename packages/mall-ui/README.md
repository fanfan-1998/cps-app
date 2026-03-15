<!--
 * @Author: Tang Hao
 * @Date: 2024-01-22 14:04:31
 * @LastEditors: Tang Hao
 * @LastEditTime: 2024-01-22 14:27:29
 * @Description: 
-->
## 为什么会有 mall-ui
1.mall-ui 包作为 cps3.0 积分商城改造产生；
2.老的积分商城是用过 mall 项目打包为h5部署形式，脱离小程序，体验不佳；
3.终端，经销商，消费者三个端都有积分商城功能，且UI样式，交互形式相同；
4.为了保证样式、交互统一，一套代码三端通用，拥有更高使用体验和便于维护的前提下，
单独抽离一个积分商城组件包，以组件的形式引入到需要使用的端即可。

## 目录结构

### 项目目录结构

├── api                         积分商城接口
|
├── components                  组件
|
|—— pages                       积分商城页面文件目录
|
|—— store                       积分商城vuex文件目录
|
├── main.js                     积分商城组件入口
|
└── README.md                   积分商城readme


## 代码规范

### 组件规范

1.组件名遵从小程序规范（全小写，from-select）
2.Boolean 值的组件属性需要显式绑定为 true，不支持简写
3.组件样式规范(全小写 .form-select)
4.组件文件夹名（全小写,下滑线隔开） + 组件类名（驼峰+首字母大写） + Vue注册组件名（全小写,下滑线隔开）除前缀，应保持一致。比如  edit + Edit + b-edit 、 form-select + FormSelect + b-form-select

### 文件夹及文件名命名规范

全小写 （from-select）


### 静态资源服务器地址替换

js: mall-ui 设计为组件式页面 导入到终端，经销商等小程序项目中
可以使用 process.env.xxxx获取全局环境编辑
或者通过 组件 props 传入参数进行使用

css：同理，可以通过 @import "@/assets/style/imagesBaseUrl.scss" 
引入项目所在静态资源文件夹里面定义的各种 scss 变量

