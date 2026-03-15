## version 2.6.8.3

## 项目目录结构

├── packages               工程包
|   ├── bm-ui              UI组件库
|   ├── customer           消费者端
|   ├── dealer             经销商端
|   ├── terminal           终端
|   ├── mall               积分商城
|   ├── approval           移动审批
|   ├── guide              导购端
|   ├── util               工具函数包

## 在运行项目或者打包的时候如果出现一下错误提示
Error: Cannot find module "node:path"

解决方案：请升级 node 到 14.21.x 以上的版本

## 修改请求域名

util -> config.js 全局修改请求域名

### 第一步 安装lerna

npm i

### 第二步 安装所有工程依赖

npm run bootstrap 或者
lerna bootstrap

### 第三步 切换至工程目录 比如 terminal

npm install -g @tarojs/cli@3.3.2 

参考readme.md 或 package.json 运行工程

## H5部署为node节点 比如 terminal

cd packages/terminal

<!-- 打包编译 -->

npm run build:h5

<!-- 生成文件在同级 www 里面,  直接压缩 www.zip 文件上传至服务器, unzip www.zip -->

cd www

<!-- app.json说明 -->

<!-- 端口号 -->
port:"8083" 

<!-- node内部代理，接口路径 -->
mdm: "http://139.9.159.191:8086"
cps: "http://139.9.159.191:8085"
upload: "http://139.9.159.191:8084"
mall: "http://139.9.159.191:8091"

<!-- 安装node依赖 -->
npm i

<!-- 启动node服务 -->
pm2 start


## nginx代理静态H5

cd packages/terminal

<!-- 打包编译后，只需copy www/terminal 放置 nginx根目录 -->

npm run build:h5


## 生成小程序（不建议） 比如 terminal

cd packages/terminal

<!-- 打包编译 -->

npm run build:weapp

<!-- 生成文件在同级 dist 里面, 用微信工具打开，部署小程序开发一致 -->

## 小程序用web-view 嵌入H5（建议）

1. 绑定域名

  先登录微信公众平台进入“公众号设置”的“功能设置”里填写“JS接口安全域名”。

2. 小程序绑定业务域名
   
  先登录微信公众平台进入“小程序开发管理”的“开发设置”里填写“业务域名”。


### 静态资源服务器地址替换

js 全局文件服务器变量地址:

/config/index.js => env.IMAGES_BASE_URL; 
引用: process.env.IMAGES_BASE_URL;

css 全局文件服务器变量地址:

/scr/assets/style/imagesBaseUrl.scss => $images-base-url;
引用: @import "@/assets/style/imagesBaseUrl.scss";
      background: url($images-base-url + 'xxx.png');
