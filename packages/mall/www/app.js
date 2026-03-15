/*
 * @Author: chenlei
 * @Date: 2021-01-15 13:51:24
 * @LastEditors: Please set LastEditors
 * @LastEditTime: 2021-09-23 10:19:14
 * @Description:
 */

const fs = require('fs');
const path = require('path');
const compression = require('compression');
const frameguard = require('frameguard');
// const bodyParser = require("body-parser");
const express = require('express');
const createProxyMiddleware = require('http-proxy-middleware');
const history = require('connect-history-api-fallback');
const pkg = require('./app.json');

const app = express();
const host = pkg.host || 'localhost';
const port = pkg.port || 8080;

// gzip 启用
app.use(compression());

// 防劫持攻击
app.use(frameguard({ action: 'sameorigin' }));

app.use(
  history({
    index: '/mall/index.html',
    rewrites: [
      { from: /\/mdm\//, to: '/mdm/' },
      { from: /\/cps-mobile\//, to: '/cps-mobile/' },
      { from: /\/upload\//, to: '/upload/' },
      { from: /\/cps-mall\//, to: '/cps-mall/' },
    ],
  }),
);

app.use((req, res, next) => {
  console.log("req>>>>",req.url);
  next();
})

app.use('/mall', express.static(path.join(__dirname, 'mall')));

app.use('/mdm/', createProxyMiddleware({
  changeOrigin: true,
  target: pkg.mdm,
  pathRewrite: { '^/mdm/': '/mdm/' }
}));

app.use('/cps-mobile/', createProxyMiddleware({
  changeOrigin: true,
  target: pkg.cps,
  pathRewrite: { '^/cps-mobile/': '/cps-mobile/' }
}));

app.use('/cps-mall/', createProxyMiddleware({
  changeOrigin: true,
  target: pkg.mall,
  pathRewrite: { '^/cps-mall/': '/cps-mall/' }
}));

app.use('/upload', createProxyMiddleware({
  changeOrigin: true,
  target: pkg.upload,
  pathRewrite: { '^/upload/': '/upload/' },
}));

app.listen(port, (err) => {
  console.log(`Example app listening on port ${port}!\n`);
  if (err) {
    return console.log(err);
  }
});
