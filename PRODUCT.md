<!--
 * @Author: chenlei
 * @Date: 2021-06-09 17:11:52/Users/chenlei/Desktop/PRODUCT.md
 * @LastEditors: chenlei
 * @LastEditTime: 2021-09-23 18:00:12
 * @Description: 
-->


## 下载node
```
    // linux内核 64位 (正是环境)
    wget https://nodejs.org/dist/v14.17.0/node-v14.17.0-linux-x64.tar.xz
    
    // armv8内核 （华为鲲鹏）
    wget https://nodejs.org/dist/v14.17.0/node-v14.17.0-linux-arm64.tar.xz

    // 下载的node包一般在 /usr/local 下
    tar -xvf node-v14.17.0-linux-x64.tar.xz

```

## 配置环境变量

```
  vim  /etc/profile

  // 定义node目录
  NODE_HOME=/usr/local/node/node-v14.17.0-linux-x64 

  // 加入PATH变量
  PATH=${JAVA_HOME}/bin:${NODE_HOME}/bin:$PATH


  // 生效变量
  source /etc/profile

  // 查看环境变量
  echo $PATH

  // 验证node
  node -v

  
```

## 设置软连接，node在任何地方都能使用

```

  ln -s /usr/local/node/node-v14.17.0-linux-x64/bin/node  /usr/local/bin/node
  ln -s /usr/local/node/node-v14.17.0-linux-x64/bin/npm  /usr/local/bin/npm

```

## 安装pm2 或者 http-server

npm i pm2 -g


##  前端资源包目录规划

```
    cd /home/node
    
```


