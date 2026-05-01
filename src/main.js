//1 vue3 使用createApp创建应用实例,创建一个vue3全局对象
import { createApp } from 'vue'
//2 引入全局样式文件
import './style.css'
//3 引入App.vue组件
import App from './App.vue'
//4 createApp(App) vue3将入口页面加载到全局对象中
let app = createApp(App)
//5 mount挂载到页面上,将vue3全局对象挂载到id为app的元素上
app.mount('#app')