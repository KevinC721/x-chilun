import { createRouter, createWebHistory } from 'vue-router'

// 懒加载页面组件 - 使用Webpack的代码分割
const Home = () => import(/* webpackChunkName: "home" */ '../views/Home.vue')
const AboutUs = () => import(/* webpackChunkName: "about" */ '../views/AboutUs.vue')
const ContactUs = () => import(/* webpackChunkName: "contact" */ '../views/ContactUs.vue')

// 路由配置
const routes = [
  {
    path: '/',
    name: 'Home',
    component: Home,
    meta: {
      title: '首页 - 小齿轮官网',
      description: '小齿轮官网，提供智能办公解决方案、数据安全与隐私保护、云端协作平台等服务。',
      keywords: '小齿轮,智能办公,数据安全,云端协作,办公解决方案',
      keepAlive: true,
      transition: 'fade'
    }
  },
  {
    path: '/about',
    name: 'AboutUs',
    component: AboutUs,
    meta: {
      title: '关于我们 - 小齿轮官网',
      description: '了解小齿轮团队，我们拥有多年行业经验，持续创新，以客户为中心提供优质服务。',
      keywords: '小齿轮,关于我们,专业团队,技术创新,客户至上',
      keepAlive: true,
      transition: 'fade'
    }
  },
  {
    path: '/contact',
    name: 'ContactUs',
    component: ContactUs,
    meta: {
      title: '联系我们 - 小齿轮官网',
      description: '联系小齿轮团队，了解更多关于智能办公解决方案、数据安全与隐私保护、云端协作平台的信息。',
      keywords: '小齿轮,联系我们,联系方式,咨询服务,合作洽谈',
      keepAlive: false,
      transition: 'fade'
    }
  },
  // 404页面
  {
    path: '/:pathMatch(.*)*',
    redirect: '/',
    meta: {
      title: '页面未找到 - 小齿轮官网',
      description: '抱歉，您访问的页面不存在，将为您跳转到首页。',
      keywords: '小齿轮,404,页面未找到'
    }
  }
]

// 创建路由实例
const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes,
  scrollBehavior(to, from, savedPosition) {
    if (savedPosition) {
      // 恢复保存的滚动位置
      return savedPosition
    } else if (to.hash) {
      // 处理锚点
      return {
        el: to.hash,
        behavior: 'smooth'
      }
    } else {
      return { top: 0 }
    }
  }
})

// 路由前置守卫，设置页面标题和meta标签
router.beforeEach((to, from, next) => {
  // 设置页面标题
  document.title = to.meta.title || '小齿轮官网'
  
  // 设置meta标签
  const updateMetaTag = (name, content) => {
    let tag = document.querySelector(`meta[name="${name}"]`) || document.querySelector(`meta[property="${name}"]`)
    if (!tag) {
      tag = document.createElement('meta')
      if (name.includes('og:')) {
        tag.setAttribute('property', name)
      } else {
        tag.setAttribute('name', name)
      }
      document.head.appendChild(tag)
    }
    tag.setAttribute('content', content)
  }
  
  // 更新description和keywords
  if (to.meta.description) {
    updateMetaTag('description', to.meta.description)
    updateMetaTag('og:description', to.meta.description)
  }
  
  if (to.meta.keywords) {
    updateMetaTag('keywords', to.meta.keywords)
  }
  
  // 性能优化：预加载下一个可能访问的路由（简单实现）
  const preloadRoutes = ['Home', 'AboutUs', 'ContactUs']
  if (to.name && preloadRoutes.includes(to.name)) {
    // 这里可以添加更复杂的预加载逻辑
  }
  
  next()
})

export default router