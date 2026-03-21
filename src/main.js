import { createApp } from 'vue'
import './style.css'
import App from './App.vue'
import router from './router'

const app = createApp(App)

// 使用Vue Router
app.use(router)

// 性能优化：禁用生产环境的开发提示
if (import.meta.env.PROD) {
  app.config.productionTip = false
}

// 性能优化：全局错误处理
app.config.errorHandler = (err, vm, info) => {
  console.error('应用错误:', err)
  console.log('组件:', vm)
  console.log('错误信息:', info)
  // 实际项目中可以添加错误上报逻辑
}

app.mount('#app')
