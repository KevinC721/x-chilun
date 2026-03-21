<script setup>
// 首页组件
import { ref, onMounted, onUnmounted } from 'vue'
import { useRouter } from 'vue-router'

const router = useRouter()

// 轮播图数据
const bannerItems = [
  {
    title: '智能办公解决方案',
    description: '提高工作效率，简化日常任务',
    bgColor: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)'
  },
  {
    title: '数据安全与隐私保护',
    description: '全方位保障您的数据安全',
    bgColor: 'linear-gradient(135deg, #f093fb 0%, #f5576c 100%)'
  },
  {
    title: '云端协作平台',
    description: '随时随地，高效协作',
    bgColor: 'linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)'
  }
]

// 轮播图状态
const currentBannerIndex = ref(0)
const isBannerTransitioning = ref(false)
let bannerInterval = null

// 轮播图自动切换
const startBannerInterval = () => {
  bannerInterval = setInterval(() => {
    nextBanner()
  }, 5000)
}

// 轮播图手动切换
const goToBanner = (index) => {
  if (index === currentBannerIndex.value || isBannerTransitioning.value) return
  
  isBannerTransitioning.value = true
  currentBannerIndex.value = index
  
  // 重置过渡状态
  setTimeout(() => {
    isBannerTransitioning.value = false
  }, 500)
}

// 下一张轮播图
const nextBanner = () => {
  goToBanner((currentBannerIndex.value + 1) % bannerItems.length)
}

// 上一张轮播图
const prevBanner = () => {
  goToBanner((currentBannerIndex.value - 1 + bannerItems.length) % bannerItems.length)
}

// 生命周期钩子
onMounted(() => {
  startBannerInterval()
})

onUnmounted(() => {
  if (bannerInterval) {
    clearInterval(bannerInterval)
  }
})
</script>

<template>
  <div class="home-container">
    <!-- 轮播图部分 -->
    <section class="banner-section relative overflow-hidden">
      <!-- 轮播图内容 -->
      <div 
        class="banner-slider"
        :style="{ background: bannerItems[currentBannerIndex].bgColor }"
      >
        <div class="container mx-auto px-4 sm:px-6 lg:px-8 h-full">
          <div class="banner-content h-full flex flex-col items-center justify-center text-center text-white">
            <h1 class="banner-title mb-4 animate-fade-in-up">
              {{ bannerItems[currentBannerIndex].title }}
            </h1>
            <p class="banner-description mb-8 max-w-3xl animate-fade-in-up" style="animation-delay: 0.2s;">
              {{ bannerItems[currentBannerIndex].description }}
            </p>
            <button 
              class="btn-primary text-white px-8 py-3 rounded-full text-lg font-semibold shadow-lg hover:shadow-xl transition-all transform hover:-translate-y-1 animate-fade-in-up"
              style="animation-delay: 0.4s;"
              @click="router.push('/contact')"
            >
              了解更多
            </button>
          </div>
        </div>
      </div>
      
      <!-- 轮播图指示器 -->
      <div class="absolute bottom-6 left-0 right-0 flex justify-center space-x-3 z-10">
        <button 
          v-for="(item, index) in bannerItems" 
          :key="index"
          class="w-3 h-3 rounded-full transition-all duration-300 ease-in-out"
          :class="{
            'bg-white opacity-100 w-8': index === currentBannerIndex,
            'bg-white opacity-50 hover:opacity-80': index !== currentBannerIndex
          }"
          @click="goToBanner(index)"
        ></button>
      </div>
      
      <!-- 轮播图控制按钮 -->
      <button 
        class="absolute left-4 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-white/20 backdrop-blur-sm flex items-center justify-center text-white hover:bg-white/30 transition-all duration-300"
        @click="prevBanner"
      >
        <svg xmlns="http://www.w3.org/2000/svg" class="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 19l-7-7 7-7" />
        </svg>
      </button>
      <button 
        class="absolute right-4 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-white/20 backdrop-blur-sm flex items-center justify-center text-white hover:bg-white/30 transition-all duration-300"
        @click="nextBanner"
      >
        <svg xmlns="http://www.w3.org/2000/svg" class="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7" />
        </svg>
      </button>
    </section>

    <!-- 服务特点部分 -->
    <section class="features-section py-20 bg-bg-secondary">
      <div class="container mx-auto px-4 sm:px-6 lg:px-8">
        <div class="section-header text-center mb-16">
          <h2 class="text-4xl font-bold text-text-primary mb-4">我们的优势</h2>
          <p class="text-xl text-text-secondary max-w-3xl mx-auto">
            专业团队、技术创新、客户至上，为您提供优质的解决方案
          </p>
        </div>
        
        <div class="features-grid grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          <div 
            v-for="(feature, index) in [
              { icon: '💡', title: '专业团队', description: '拥有多年行业经验的专业团队，提供优质服务' },
              { icon: '🚀', title: '技术创新', description: '持续创新，采用最新技术，提供领先解决方案' },
              { icon: '🤝', title: '客户至上', description: '以客户为中心，提供个性化服务和支持' }
            ]" 
            :key="index"
            class="feature-card bg-white rounded-xl shadow-lg p-8 transition-all duration-300 hover:shadow-2xl hover:-translate-y-3 hover:rotate-1 animate-fade-in-up"
            :style="{ animationDelay: `${0.1 * index}s` }"
          >
            <div class="feature-icon w-16 h-16 rounded-full bg-primary-color/10 text-primary-color flex items-center justify-center text-2xl mb-6 transition-all duration-300 hover:scale-110 hover:bg-primary-color/20 hover:text-primary-color/90">
              {{ feature.icon }}
            </div>
            <h3 class="text-2xl font-bold text-text-primary mb-4 transition-colors duration-300 hover:text-primary-color">{{ feature.title }}</h3>
            <p class="text-text-secondary leading-relaxed">{{ feature.description }}</p>
          </div>
        </div>
      </div>
    </section>

    <!-- 客户反馈部分 -->
    <section class="testimonials-section py-20 bg-white">
      <div class="container mx-auto px-4 sm:px-6 lg:px-8">
        <div class="section-header text-center mb-16">
          <h2 class="text-4xl font-bold text-text-primary mb-4">客户评价</h2>
          <p class="text-xl text-text-secondary max-w-3xl mx-auto">
            听听我们的客户怎么说
          </p>
        </div>
        
        <div class="testimonials-grid grid grid-cols-1 md:grid-cols-2 gap-8 max-w-6xl mx-auto">
          <div 
            v-for="(testimonial, index) in [
              { name: '李先生', content: '小齿轮的产品改变了我的工作方式，效率提高了50%！', rating: 5 },
              { name: '张女士', content: '团队协作变得如此简单，感谢小齿轮提供的优秀解决方案。', rating: 5 }
            ]" 
            :key="index"
            class="testimonial-card bg-bg-secondary rounded-xl shadow-md p-8 transition-all duration-300 hover:shadow-xl hover:-translate-y-2 animate-fade-in-up"
            :style="{ animationDelay: `${0.2 * index}s` }"
          >
            <div class="stars text-warning-color text-2xl mb-4 flex gap-1">
              <span 
                v-for="i in 5" 
                :key="i"
                class="transition-all duration-300 hover:scale-125 hover:text-yellow-400"
              >★</span>
            </div>
            <p class="text-text-primary italic text-lg mb-6 leading-relaxed relative">
              <span class="before:content-['“'] after:content-['”'] before:text-4xl before:text-primary-color/20 before:absolute before:left-2 before:top-2 after:text-4xl after:text-primary-color/20 after:absolute after:right-2 after:bottom-2">
                {{ testimonial.content }}
              </span>
            </p>
            <div class="customer-name font-semibold text-primary-color transition-colors duration-300 hover:text-primary-hover">{{ testimonial.name }}</div>
          </div>
        </div>
      </div>
    </section>

    <!-- 联系我们CTA部分 -->
    <section class="cta-section py-20 bg-gradient-to-r from-primary-color to-secondary-color text-white relative overflow-hidden">
      <!-- 背景装饰 -->
      <div class="absolute inset-0 opacity-10">
        <div class="absolute top-10 left-10 w-64 h-64 bg-white rounded-full blur-3xl"></div>
        <div class="absolute bottom-10 right-10 w-80 h-80 bg-white rounded-full blur-3xl"></div>
      </div>
      
      <div class="container mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
        <h2 class="text-4xl font-bold mb-4 animate-fade-in-up">准备好提升您的工作效率了吗？</h2>
        <p class="text-xl mb-8 max-w-3xl mx-auto opacity-90 animate-fade-in-up" style="animation-delay: 0.1s;">
          立即联系我们，了解更多详情
        </p>
        <button class="btn-primary bg-white text-primary-color hover:bg-gray-100 px-10 py-4 rounded-full text-lg font-semibold shadow-xl transition-all transform hover:-translate-y-2 hover:scale-105 hover:shadow-2xl animate-fade-in-up" style="animation-delay: 0.2s;">
          联系我们
        </button>
      </div>
    </section>
  </div>
</template>

<style scoped>
.home-container {
  width: 100%;
  margin-top: 0;
  padding-top: 0;
}

/* 轮播图样式 */
.banner-section {
  height: 100vh;
  min-height: 600px;
  position: relative;
  overflow: hidden;
}

.banner-slider {
  height: 100%;
  width: 100%;
  transition: all var(--transition-slow);
  display: flex;
  align-items: center;
  justify-content: center;
  position: relative;
}

/* 轮播图内容样式 */
.banner-content {
  max-width: 1200px;
  margin: 0 auto;
  padding: 2rem;
}

.banner-title {
  font-size: 4rem;
  font-weight: 800;
  line-height: 1.1;
  margin-bottom: 1.5rem;
  color: white;
}

.banner-description {
  font-size: 1.5rem;
  margin-bottom: 2.5rem;
  opacity: 0.95;
  color: white;
  max-width: 800px;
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

.h-full {
  height: 100%;
}

.flex {
  display: flex;
}

.flex-col {
  flex-direction: column;
}

.items-center {
  align-items: center;
}

.justify-center {
  justify-content: center;
}

.text-center {
  text-align: center;
}

.text-white {
  color: white;
}

.mb-4 {
  margin-bottom: var(--spacing-md);
}

.mb-6 {
  margin-bottom: var(--spacing-lg);
}

.mb-8 {
  margin-bottom: var(--spacing-xl);
}

.mb-16 {
  margin-bottom: var(--spacing-3xl);
}

.max-w-3xl {
  max-width: 48rem;
}

.max-w-6xl {
  max-width: 72rem;
}

.px-8 {
  padding-right: var(--spacing-xl);
  padding-left: var(--spacing-xl);
}

.py-3 {
  padding-top: 0.75rem;
  padding-bottom: 0.75rem;
}

.py-4 {
  padding-top: 1rem;
  padding-bottom: 1rem;
}

.py-8 {
  padding-top: var(--spacing-xl);
  padding-bottom: var(--spacing-xl);
}

.py-20 {
  padding-top: var(--spacing-3xl);
  padding-bottom: var(--spacing-3xl);
}

.rounded-full {
  border-radius: var(--radius-full);
}

.rounded-xl {
  border-radius: var(--radius-xl);
}

.text-lg {
  font-size: var(--font-size-lg);
}

.text-xl {
  font-size: var(--font-size-xl);
}

.text-2xl {
  font-size: var(--font-size-2xl);
}

.text-4xl {
  font-size: var(--font-size-4xl);
}

.font-bold {
  font-weight: 700;
}

.font-semibold {
  font-weight: 600;
}

.shadow-lg {
  box-shadow: var(--shadow-lg);
}

.shadow-xl {
  box-shadow: var(--shadow-xl);
}

.bg-white {
  background-color: var(--bg-primary);
}

.bg-bg-secondary {
  background-color: var(--bg-secondary);
}

.bg-primary-color\/10 {
  background-color: rgba(59, 130, 246, 0.1);
}

.text-primary-color {
  color: var(--primary-color);
}

.text-text-primary {
  color: var(--text-primary);
}

.text-text-secondary {
  color: var(--text-secondary);
}

.text-warning-color {
  color: var(--warning-color);
}

.relative {
  position: relative;
}

.absolute {
  position: absolute;
}

.overflow-hidden {
  overflow: hidden;
}

.left-0 {
  left: 0;
}

.right-0 {
  right: 0;
}

.bottom-6 {
  bottom: 1.5rem;
}

.left-4 {
  left: 1rem;
}

.right-4 {
  right: 1rem;
}

.top-1\/2 {
  top: 50%;
}

.-translate-y-1\/2 {
  transform: translateY(-50%);
}

.z-10 {
  z-index: 10;
}

.w-3 {
  width: 0.75rem;
}

.h-3 {
  height: 0.75rem;
}

.w-8 {
  width: 2rem;
}

.w-10 {
  width: 2.5rem;
}

.h-10 {
  height: 2.5rem;
}

.w-16 {
  width: 4rem;
}

.h-16 {
  height: 4rem;
}

.space-x-3 > * + * {
  margin-left: 0.75rem;
}

.space-x-8 > * + * {
  margin-left: 2rem;
}

.grid {
  display: grid;
}

.grid-cols-1 {
  grid-template-columns: repeat(1, minmax(0, 1fr));
}

.md\:grid-cols-2 {
  grid-template-columns: repeat(2, minmax(0, 1fr));
}

.lg\:grid-cols-3 {
  grid-template-columns: repeat(3, minmax(0, 1fr));
}

.gap-8 {
  gap: 2rem;
}

.opacity-50 {
  opacity: 0.5;
}

.opacity-80 {
  opacity: 0.8;
}

.opacity-90 {
  opacity: 0.9;
}

.opacity-95 {
  opacity: 0.95;
}

.opacity-100 {
  opacity: 1;
}

.backdrop-blur-sm {
  backdrop-filter: blur(4px);
}

/* 动画效果 */
.animate-fade-in-up {
  animation: fadeInUp 0.8s ease-out forwards;
  opacity: 0;
  transform: translateY(20px);
}

@keyframes fadeInUp {
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

/* 响应式设计 */
@media (max-width: 768px) {
  .banner-title {
    font-size: 2.5rem;
  }
  
  .banner-description {
    font-size: 1.2rem;
  }
  
  .section-header h2 {
    font-size: 2.5rem;
  }
  
  .banner-section {
    height: auto;
    min-height: 500px;
  }
  
  .grid-cols-1 {
    grid-template-columns: 1fr;
  }
  
  .md\:grid-cols-2 {
    grid-template-columns: 1fr;
  }
  
  .lg\:grid-cols-3 {
    grid-template-columns: 1fr;
  }
}
</style>