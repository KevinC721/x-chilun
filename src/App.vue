<script setup>
import { ref, onMounted, onUnmounted } from 'vue'
import { useRouter } from 'vue-router'

const router = useRouter()

// 响应式状态
const isScrolled = ref(false)
const isMobileMenuOpen = ref(false)
const isLoading = ref(false)

// 监听滚动事件
const handleScroll = () => {
  isScrolled.value = window.scrollY > 20
}

// 监听路由变化，显示/隐藏加载指示器
router.beforeEach(() => {
  isLoading.value = true
})

router.afterEach(() => {
  isLoading.value = false
})

// 生成JSON-LD结构化数据
const generateJsonLd = () => {
  // 基础组织信息
  const organization = {
    "@context": "https://schema.org",
    "@type": "Organization",
    "name": "小齿轮官网",
    "url": window.location.origin,
    "logo": `${window.location.origin}/logo.png`,
    "description": "小齿轮官网，提供智能办公解决方案、数据安全与隐私保护、云端协作平台等服务。",
    "contactPoint": {
      "@type": "ContactPoint",
      "telephone": "400-123-4567",
      "contactType": "客服热线"
    }
  }

  // 首页结构化数据
  if (router.currentRoute.value.name === 'Home') {
    return {
      "@context": "https://schema.org",
      "@type": "WebSite",
      "name": "小齿轮官网",
      "url": window.location.origin,
      "description": "小齿轮官网，提供智能办公解决方案、数据安全与隐私保护、云端协作平台等服务。",
      "publisher": organization
    }
  }

  // 关于我们页面结构化数据
  if (router.currentRoute.value.name === 'AboutUs') {
    return {
      "@context": "https://schema.org",
      "@type": "AboutPage",
      "name": "关于我们 - 小齿轮官网",
      "url": `${window.location.origin}/about`,
      "description": "了解小齿轮团队，我们拥有多年行业经验，持续创新，以客户为中心提供优质服务。",
      "publisher": organization
    }
  }

  // 联系我们页面结构化数据
  if (router.currentRoute.value.name === 'ContactUs') {
    return {
      "@context": "https://schema.org",
      "@type": "ContactPage",
      "name": "联系我们 - 小齿轮官网",
      "url": `${window.location.origin}/contact`,
      "description": "联系小齿轮团队，了解更多关于智能办公解决方案、数据安全与隐私保护、云端协作平台的信息。",
      "publisher": organization,
      "contactPoint": {
        "@type": "ContactPoint",
        "telephone": "400-123-4567",
        "email": "contact@xiaochilun.com",
        "contactType": "客服热线"
      }
    }
  }

  // 默认结构化数据
  return organization
}

// 动态添加JSON-LD结构化数据到页面
const addJsonLdToPage = () => {
  // 移除现有的JSON-LD脚本
  const existingScripts = document.querySelectorAll('script[type="application/ld+json"]')
  existingScripts.forEach(script => script.remove())

  // 生成新的JSON-LD数据
  const jsonLdData = generateJsonLd()
  if (jsonLdData) {
    // 创建新的脚本标签
    const script = document.createElement('script')
    script.type = 'application/ld+json'
    script.textContent = JSON.stringify(jsonLdData)
    
    // 添加到head标签中
    document.head.appendChild(script)
  }
}

// 监听路由变化，更新JSON-LD数据
router.afterEach(() => {
  addJsonLdToPage()
})

// 生命周期钩子
onMounted(() => {
  window.addEventListener('scroll', handleScroll)
  // 页面加载时添加JSON-LD数据
  addJsonLdToPage()
})

onUnmounted(() => {
  window.removeEventListener('scroll', handleScroll)
})
</script>

<template>
  <div class="app-container">
    <!-- 头部导航 -->
    <header class="header" :class="{ 'header-scrolled': isScrolled }">
      <div class="container mx-auto px-4 sm:px-6 lg:px-8">
        <div class="flex items-center justify-between h-20">
          <!-- Logo -->
          <div class="logo">
            <img src="./assets/log_xcl.png" alt="小齿轮" class="logo-image" />
          </div>
          
          <!-- 桌面导航 -->
          <nav class="nav hidden md:flex items-center space-x-8">
            <router-link 
              to="/" 
              class="nav-link px-4 py-2 rounded-lg font-medium transition-all duration-300"
              :class="{ 'is-active': $route.name === 'Home' }"
              @click="isMobileMenuOpen = false"
            >
              首页
            </router-link>
            <router-link 
              to="/about" 
              class="nav-link px-4 py-2 rounded-lg font-medium transition-all duration-300"
              :class="{ 'is-active': $route.name === 'AboutUs' }"
              @click="isMobileMenuOpen = false"
            >
              关于我们
            </router-link>
            <router-link 
              to="/contact" 
              class="nav-link px-4 py-2 rounded-lg font-medium transition-all duration-300"
              :class="{ 'is-active': $route.name === 'ContactUs' }"
              @click="isMobileMenuOpen = false"
            >
              联系我们
            </router-link>
          </nav>
          
          <!-- 移动端菜单按钮 -->
          <button 
            class="md:hidden transition-all duration-300"
            @click="isMobileMenuOpen = !isMobileMenuOpen"
          >
            <svg xmlns="http://www.w3.org/2000/svg" class="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 6h16M4 12h16M4 18h16" v-if="!isMobileMenuOpen"/>
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12" v-else-if="isMobileMenuOpen"/>
            </svg>
          </button>
        </div>
      </div>
      
      <!-- 移动端导航菜单 -->
      <nav 
        class="md:hidden absolute w-full left-0 top-20 z-50 transition-all duration-300 ease-in-out"
        :class="{ 'opacity-0 pointer-events-none translate-y-[-10px]': !isMobileMenuOpen, 'opacity-100 pointer-events-auto translate-y-0': isMobileMenuOpen }"
      >
        <div class="bg-white shadow-xl rounded-b-xl p-4 space-y-3">
          <router-link 
            to="/" 
            class="block py-3 px-5 rounded-lg font-medium transition-all duration-300"
            :class="{ 'is-active': $route.name === 'Home' }"
            @click="isMobileMenuOpen = false"
          >
            首页
          </router-link>
          <router-link 
            to="/about" 
            class="block py-3 px-5 rounded-lg font-medium transition-all duration-300"
            :class="{ 'is-active': $route.name === 'AboutUs' }"
            @click="isMobileMenuOpen = false"
          >
            关于我们
          </router-link>
          <router-link 
            to="/contact" 
            class="block py-3 px-5 rounded-lg font-medium transition-all duration-300"
            :class="{ 'is-active': $route.name === 'ContactUs' }"
            @click="isMobileMenuOpen = false"
          >
            联系我们
          </router-link>
        </div>
      </nav>
    </header>

    <!-- 路由加载指示器 -->
    <div 
      class="loading-indicator" 
      v-if="isLoading"
    >
      <div class="loading-spinner"></div>
    </div>

    <!-- 主要内容 - 路由视图 -->
    <main class="main">
      <router-view v-slot="{ Component }">
        <transition name="page" mode="out-in">
          <component :is="Component" />
        </transition>
      </router-view>
    </main>

    <!-- 页脚 -->
    <footer class="footer bg-bg-secondary border-t border-border-color">
      <div class="container mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div class="flex flex-col md:flex-row justify-between items-center">
          <div class="mb-4 md:mb-0">
            <p class="text-text-secondary text-sm">
              &copy; 2025 小齿轮官网. 保留所有权利.
            </p>
          </div>
          <div class="flex space-x-6">
            <a href="#" class="text-text-secondary hover:text-primary-color transition-colors text-sm">
              隐私政策
            </a>
            <a href="#" class="text-text-secondary hover:text-primary-color transition-colors text-sm">
              服务条款
            </a>
          </div>
        </div>
      </div>
    </footer>
  </div>
</template>

<style scoped>
/* 基础导航样式 */
.header {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  z-index: 100;
  background-color: transparent;
  padding: 0;
  transition: all var(--transition-base);
}

/* 导航栏滚动样式 */
.header-scrolled {
  background-color: rgba(255, 255, 255, 0.95);
  backdrop-filter: blur(12px);
  box-shadow: var(--shadow-md);
  transition: all var(--transition-base);
}

/* Logo图片样式 */
.logo-image {
  max-height: 48px;
  width: auto;
  vertical-align: middle;
  transition: all var(--transition-base);
}

.header-scrolled .logo-image {
  max-height: 42px;
}

/* 导航链接样式 */
.nav-link {
  color: var(--text-primary);
  font-size: var(--font-size-base);
  font-weight: 600;
  transition: all var(--transition-base);
  padding: 0.5rem 1rem;
  border-radius: var(--radius-lg);
  display: inline-block;
  outline: none;
}

/* 导航链接活跃状态样式 */
.nav-link.is-active,
nav.md\:hidden a.is-active {
  color: var(--primary-color);
  background-color: rgba(59, 130, 246, 0.1);
}

/* 导航链接焦点样式 */
.nav-link:focus-visible,
nav.md\:hidden a:focus-visible {
  outline: 2px solid var(--primary-color);
  outline-offset: 2px;
  transition: all var(--transition-fast);
}

/* 透明背景导航栏链接样式 */
.header:not(.header-scrolled) .nav-link {
  color: var(--text-primary);
  text-shadow: 0 1px 2px rgba(0, 0, 0, 0.1);
}

.header:not(.header-scrolled) .nav-link:hover {
  color: var(--primary-color);
  background-color: rgba(255, 255, 255, 0.15);
  transform: translateY(-1px);
  box-shadow: 0 4px 12px rgba(59, 130, 246, 0.2);
}

.header:not(.header-scrolled) .nav-link.is-active {
  color: white;
  background-color: rgba(255, 255, 255, 0.2);
  backdrop-filter: blur(8px);
}

/* 白色背景导航栏链接样式 */
.header.header-scrolled .nav-link {
  color: var(--text-primary);
}

.header.header-scrolled .nav-link:hover {
  color: var(--primary-color);
  background-color: rgba(59, 130, 246, 0.1);
  transform: translateY(-1px);
  box-shadow: 0 4px 12px rgba(59, 130, 246, 0.15);
}

/* 移动端菜单按钮样式 */
button.md\:hidden {
  background: none;
  border: none;
  color: var(--text-primary);
  cursor: pointer;
  padding: 0.5rem;
  border-radius: var(--radius-md);
  transition: all var(--transition-base);
  backdrop-filter: blur(4px);
}

button.md\:hidden:hover {
  background-color: rgba(0, 0, 0, 0.08);
  transform: scale(1.05);
}

button.md\:hidden:active {
  transform: scale(0.95);
}

/* 移动端导航链接样式 */
nav.md\:hidden a {
  color: var(--text-primary);
  font-size: var(--font-size-lg);
  font-weight: 600;
  transition: all var(--transition-base);
  display: block;
  padding: 0.75rem 1.25rem;
  border-radius: var(--radius-lg);
  margin-bottom: 0.75rem;
  outline: none;
  background-color: transparent;
  border: 1px solid transparent;
}

nav.md\:hidden a:hover {
  color: var(--primary-color);
  background-color: rgba(59, 130, 246, 0.1);
  transform: translateX(4px) translateY(-1px);
  box-shadow: 0 4px 12px rgba(59, 130, 246, 0.15);
  border-color: rgba(59, 130, 246, 0.2);
}

nav.md\:hidden a.is-active {
  color: var(--primary-color);
  background-color: rgba(59, 130, 246, 0.1);
  border-color: rgba(59, 130, 246, 0.3);
}

/* 主要内容样式 */
.main {
  flex: 1;
  margin-top: 0;
  padding-top: 0;
}

/* 路由切换动画 */
.page-enter-active,
.page-leave-active {
  transition: all var(--transition-base);
}

.page-enter-from {
  opacity: 0;
  transform: translateY(10px);
}

.page-leave-to {
  opacity: 0;
  transform: translateY(-10px);
}

/* 加载指示器样式 */
.loading-indicator {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  height: 4px;
  background-color: var(--primary-color);
  z-index: 9999;
  opacity: 0;
  transform: scaleX(0);
  transform-origin: left center;
  animation: loading-indicator 0.3s ease-out forwards;
}

.loading-indicator::after {
  content: '';
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: linear-gradient(90deg, transparent, rgba(255, 255, 255, 0.6), transparent);
  animation: loading-shine 1s infinite;
}

@keyframes loading-indicator {
  0% {
    opacity: 0;
    transform: scaleX(0);
  }
  100% {
    opacity: 1;
    transform: scaleX(1);
  }
}

@keyframes loading-shine {
  0% {
    transform: translateX(-100%);
  }
  100% {
    transform: translateX(100%);
  }
}

/* 容器样式 */
.container {
  width: 100%;
  margin-right: auto;
  margin-left: auto;
}

.mx-auto {
  margin-right: auto;
  margin-left: auto;
}

.px-4 {
  padding-right: var(--spacing-md);
  padding-left: var(--spacing-md);
}

.sm\:px-6 {
  padding-right: var(--spacing-lg);
  padding-left: var(--spacing-lg);
}

.lg\:px-8 {
  padding-right: var(--spacing-xl);
  padding-left: var(--spacing-xl);
}

.flex {
  display: flex;
}

.items-center {
  align-items: center;
}

.justify-between {
  justify-content: space-between;
}

.h-20 {
  height: 5rem;
}

.hidden {
  display: none;
}

.md\:flex {
  display: flex;
}

.space-x-8 > * + * {
  margin-left: 2rem;
}

.space-x-6 > * + * {
  margin-left: 1.5rem;
}

.space-y-3 > * + * {
  margin-top: 0.75rem;
}

.mb-4 {
  margin-bottom: 1rem;
}

.md\:mb-0 {
  margin-bottom: 0;
}

.py-8 {
  padding-top: 2rem;
  padding-bottom: 2rem;
}

.py-2 {
  padding-top: 0.5rem;
  padding-bottom: 0.5rem;
}

.px-4 {
  padding-right: 1rem;
  padding-left: 1rem;
}

.rounded-md {
  border-radius: var(--radius-md);
}

.bg-white {
  background-color: var(--bg-primary);
}

.bg-bg-secondary {
  background-color: var(--bg-secondary);
}

.border-t {
  border-top: 1px solid var(--border-color);
}

/* 响应式导航 */
@media (max-width: 768px) {
  .md\:hidden {
    display: block;
  }
  
  .md\:flex {
    display: none;
  }
}
</style>
