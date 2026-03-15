/*
 * @Author: chenlei
 * @Date: 2021-01-15 13:51:24
 * @LastEditors: yangzhang
 * @LastEditTime: 2022-11-28 17:53:58
 * @Description:
 */

const fs = require("fs");
const path = require("path");
const compression = require("compression");
const frameguard = require("frameguard");
const express = require("express");
const createProxyMiddleware = require("http-proxy-middleware");
const history = require("connect-history-api-fallback");
const pkg = require("./app.json");
const expressWs = require("express-ws");

const app = express();
const host = pkg.host || "localhost";
const port = pkg.port || 8080;
/** 动态网关域名 */
let domain;
/** 动态网关端口 */
let gatewayPort;
/** 动态网关协议 */
let protocol;
// gzip 启用
app.use(compression());

// 防劫持攻击
app.use(frameguard({ action: "sameorigin" }));
// 支持ws
const router = express.Router();
expressWs(router);
app.use(
  history({
    index: "/index.html",
    rewrites: [
      { from: /\/crm-mdm\//, to: "/crm-mdm/" },
      { from: /\/crm-dms\//, to: "/crm-dms/" },
      { from: /\/crm-cps\//, to: "/crm-cps/" },
      { from: /\/crm-sfa\//, to: "/crm-sfa/" },
      { from: /\/crm-workflow\//, to: "/crm-workflow/" },
      { from: /\/crm-venus\//, to: "/crm-venus/" },
    ],
  })
);

app.use((req, res, next) => {
  res.setTimeout(80000, () => {
    console.log("网关接口响应超时");
  });

  // 解析head中的域
  const { tenant } = req.headers;
  if (typeof tenant !== "undefined") {
    const _tenant = new Buffer.from(tenant, "base64");
    const gateway = JSON.parse(_tenant.toString());
    console.log("gateway>>>", gateway);
    const { tenantDomains } = gateway;

    if (gateway && typeof gateway.gatewayPort !== "undefined") {
      gatewayPort = gateway.gatewayPort;
    }

    if (gateway && typeof gateway.scheme !== "undefined") {
      protocol = gateway.scheme;
    }

    if (tenantDomains && tenantDomains.length) {
      let index = tenantDomains.findIndex(
        (item) => item.appType === pkg.appType && item.external === pkg.external
      );

      if (index > -1) {
        domain = tenantDomains[index].domain;
        console.log("domain init>>>", domain);
      }
    }
  }
  next();
});

app.use("/", express.static(path.join(__dirname, "dist")));

function getDomain() {
  return {
    target: pkg.proxy,
    changeOrigin: true,
    // onProxyRes: function (proxyRes, req, res) {
    //   console.log("proxyRes headers>>>", proxyRes.headers);
    // },
    // onProxyReq: function (proxyReq, req, res) {
    //   console.log("proxyReq host>>>", proxyReq.host);
    //   console.log("proxyReq path>>>", proxyReq.path);
    // },
    // onError: function (err, req, res, target) {
    //   console.log("proxyReq target>>>", target);
    //   console.log("proxyReq err>>>", err);
    //   console.log("proxyReq err host", req.host);
    // },
    // router: function (req) {
    //   //获取请求协议
    //   console.log("req.headers>>>", req.headers);
    //   console.log("domain user>>>", domain);

    //   let _router = {
    //     protocol: protocol ? `${protocol}:` : "http:",
    //     host: domain ? domain : "",
    //   };

    //   // 域名-端口
    //   if (gatewayPort) {
    //     _router.port = gatewayPort;
    //   }

    //   console.log("_router>>>", _router);

    //   return _router;
    // },
  };
}

app.use("/crm-mdm", createProxyMiddleware(getDomain()));
app.use("/crm-dms", createProxyMiddleware(getDomain()));
app.use("/crm-cps", createProxyMiddleware(getDomain()));
app.use("/crm-sfa", createProxyMiddleware(getDomain()));
app.use("/crm-workflow", createProxyMiddleware(getDomain()));
app.use("/crm-venus", createProxyMiddleware(getDomain()));

app.listen(port, (err) => {
  console.log(`Example app listening on port ${port}!\n`);
  if (err) {
    return console.log(err);
  }
});
