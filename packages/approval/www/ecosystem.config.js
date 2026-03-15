/*
 * @Author: chenlei
 * @Date: 2020-08-10 17:44:34
 * @LastEditors: chenlei
 * @LastEditTime: 2021-08-16 10:23:42
 * @Description:
 */
module.exports = {
  apps: [
    {
      name: 'cps-h5-terminal',
      script: 'app.js',

      exec_mode: 'cluster',
      env: {
        NODE_ENV: 'development',
      },
      env_production: {
        NODE_ENV: 'production',
      },
      out_file: './logs/out.log', // 普通日志路径
      error_file: './logs/err.log', // 错误日志路径
      merge_logs: true,
      log_date_format: 'YYYY-MM-DD HH:mm Z', // 设置日志的日期格式
    },
  ],
};
