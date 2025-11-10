import Vue from 'vue'

import App from './App.vue'
import './registerServiceWorker'
import router from './router'
import store from './store'

import ElementUI from "element-ui"
import 'element-ui/lib/theme-chalk/index.css'
Vue.use(ElementUI);


import axios from 'axios'
axios.defaults.withCredentials = true;
// 组件发起请求
Vue.prototype.$http = axios;

axios.defaults.baseURL = "http://localhost:7001"

//导航栏全局组件
import myNav from "./components/myNav.vue"
Vue.component("my-nav", myNav)

Vue.config.productionTip = false



new Vue({
  router,
  store,
  render: h => h(App)
}).$mount('#app')
