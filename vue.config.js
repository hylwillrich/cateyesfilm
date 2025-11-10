const { defineConfig } = require('@vue/cli-service')
module.exports = defineConfig({
  transpileDependencies: true,
  publicPath: '/',
  devServer: {
    //port:8080,
    //可设置多个代理
    proxy: { // 目的是解决跨域
      '/api': {
        //目标API地址
        target: 'http://localhost:7001',
        // 如果要代理websockets
        ws: true,
        // 将主机标头的原点更改为目标URL
        changeOrigin: true,
        pathRewrite: {
          '^/api': ''
        }
      }
    }
  }
})
