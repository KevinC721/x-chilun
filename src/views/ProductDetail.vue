<script setup>
// 产品详情页面组件
import { ref } from 'vue'

// 产品数据
const product = ref({
  name: '小齿轮智能助手',
  description: '一款高效、智能的个人助手软件，帮助您管理日常任务、安排日程、提醒重要事项。',
  features: [
    '智能任务管理',
    '个性化日程安排',
    '语音助手功能',
    '跨设备同步',
    '数据分析与报表'
  ],
  price: '¥299/年',
  details: '小齿轮智能助手采用先进的人工智能技术，能够学习用户习惯，提供个性化的服务体验。支持多平台使用，包括手机、平板和电脑，数据实时同步，让您随时随地都能管理自己的事务。'
})
</script>

<template>
  <div class="product-detail-container py-20 bg-bg-secondary">
    <div class="container mx-auto px-4 sm:px-6 lg:px-8">
      <!-- 产品头部 -->
      <div class="product-header bg-white rounded-xl shadow-lg p-8 mb-12 animate-fade-in-up">
        <div class="flex flex-col md:flex-row justify-between items-center">
          <h1 class="text-4xl font-bold text-text-primary mb-6 md:mb-0">{{ product.name }}</h1>
          <div class="price-tag bg-gradient-to-r from-primary-color to-secondary-color text-white px-8 py-3 rounded-full text-2xl font-bold shadow-lg">
            {{ product.price }}
          </div>
        </div>
      </div>
      
      <!-- 产品内容 -->
      <div class="product-content grid grid-cols-1 lg:grid-cols-2 gap-12">
        <!-- 产品描述 -->
        <div class="product-description bg-white rounded-xl shadow-lg p-8 transition-all duration-300 hover:shadow-xl animate-fade-in-up" style="animation-delay: 0.2s;">
          <h2 class="text-2xl font-bold text-text-primary mb-6">产品介绍</h2>
          <p class="text-text-secondary text-lg mb-6 leading-relaxed">{{ product.description }}</p>
          <p class="text-text-secondary text-lg leading-relaxed">{{ product.details }}</p>
        </div>
        
        <!-- 产品功能 -->
        <div class="product-features bg-white rounded-xl shadow-lg p-8 transition-all duration-300 hover:shadow-xl animate-fade-in-up" style="animation-delay: 0.4s;">
          <h3 class="text-2xl font-bold text-text-primary mb-8">核心功能</h3>
          <ul class="space-y-4">
            <li v-for="(feature, index) in product.features" :key="index" class="feature-item flex items-start space-x-4 animate-fade-in-up" :style="{ animationDelay: `${0.5 + index * 0.1}s` }">
              <div class="feature-icon w-10 h-10 rounded-full bg-primary-color/10 text-primary-color flex items-center justify-center text-xl font-bold flex-shrink-0 mt-1">
                ✓
              </div>
              <span class="text-text-secondary text-lg">{{ feature }}</span>
            </li>
          </ul>
        </div>
      </div>
      
      <!-- 行动号召 -->
      <div class="product-cta flex flex-col sm:flex-row justify-center gap-6 mt-16 animate-fade-in-up" style="animation-delay: 0.6s;">
        <button class="btn-primary px-12 py-4 rounded-lg text-xl font-semibold shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-1">
          立即购买
        </button>
        <button class="btn-secondary px-12 py-4 rounded-lg text-xl font-semibold shadow-md hover:shadow-lg transition-all duration-300 hover:-translate-y-1">
          免费试用
        </button>
      </div>
    </div>
  </div>
</template>

<style scoped>
/* 基础容器样式 */
.product-detail-container {
  width: 100%;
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

.py-20 {
  padding-top: var(--spacing-3xl);
  padding-bottom: var(--spacing-3xl);
}

.mb-6 {
  margin-bottom: var(--spacing-lg);
}

.mb-8 {
  margin-bottom: var(--spacing-xl);
}

.mb-12 {
  margin-bottom: var(--spacing-3xl);
}

.mt-6 {
  margin-top: var(--spacing-lg);
}

.mt-8 {
  margin-top: var(--spacing-xl);
}

.mt-16 {
  margin-top: var(--spacing-4xl, 4rem);
}

/* 网格布局 */
.grid {
  display: grid;
}

.grid-cols-1 {
  grid-template-columns: repeat(1, minmax(0, 1fr));
}

.lg\:grid-cols-2 {
  grid-template-columns: repeat(2, minmax(0, 1fr));
}

.gap-4 {
  gap: 1rem;
}

.gap-6 {
  gap: 1.5rem;
}

.gap-12 {
  gap: 3rem;
}

/* 弹性布局 */
.flex {
  display: flex;
}

.flex-col {
  flex-direction: column;
}

.sm\:flex-row {
  flex-direction: row;
}

.justify-between {
  justify-content: space-between;
}

.justify-center {
  justify-content: center;
}

.items-center {
  align-items: center;
}

.items-start {
  align-items: flex-start;
}

.flex-shrink-0 {
  flex-shrink: 0;
}

.space-y-4 > * + * {
  margin-top: 1rem;
}

/* 卡片样式 */
.bg-white {
  background-color: var(--bg-primary);
}

.bg-bg-secondary {
  background-color: var(--bg-secondary);
}

.rounded-xl {
  border-radius: var(--radius-xl);
}

.shadow-lg {
  box-shadow: var(--shadow-lg);
}

.shadow-xl {
  box-shadow: var(--shadow-xl);
}

.shadow-md {
  box-shadow: var(--shadow-md);
}

.p-8 {
  padding: var(--spacing-xl);
}

/* 渐变背景 */
.bg-gradient-to-r {
  background-image: linear-gradient(to right, var(--primary-color), var(--secondary-color));
}

/* 文本样式 */
.text-text-primary {
  color: var(--text-primary);
}

.text-text-secondary {
  color: var(--text-secondary);
}

.text-primary-color {
  color: var(--primary-color);
}

.text-white {
  color: white;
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

.leading-relaxed {
  line-height: 1.75;
}

/* 按钮样式 */
.px-8 {
  padding-right: var(--spacing-xl);
  padding-left: var(--spacing-xl);
}

.py-3 {
  padding-top: 0.75rem;
  padding-bottom: 0.75rem;
}

.px-12 {
  padding-right: var(--spacing-3xl, 3rem);
  padding-left: var(--spacing-3xl, 3rem);
}

.py-4 {
  padding-top: 1rem;
  padding-bottom: 1rem;
}

.rounded-full {
  border-radius: var(--radius-full);
}

.rounded-lg {
  border-radius: var(--radius-lg);
}

/* 图标样式 */
.w-10 {
  width: 2.5rem;
}

.h-10 {
  height: 2.5rem;
}

.w-10 {
  width: 2.5rem;
}

.h-10 {
  height: 2.5rem;
}

.bg-primary-color\/10 {
  background-color: rgba(59, 130, 246, 0.1);
}

/* 过渡动画 */
.transition-all {
  transition: all var(--transition-base);
}

.duration-300 {
  transition-duration: 300ms;
}

.hover\:shadow-xl:hover {
  box-shadow: var(--shadow-xl);
}

.hover\:shadow-lg:hover {
  box-shadow: var(--shadow-lg);
}

.hover\:-translate-y-1:hover {
  transform: translateY(-0.25rem);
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
@media (max-width: 1024px) {
  .lg\:grid-cols-2 {
    grid-template-columns: 1fr;
  }
}

@media (max-width: 768px) {
  .text-4xl {
    font-size: var(--font-size-3xl);
  }
  
  .text-2xl {
    font-size: var(--font-size-xl);
  }
  
  .flex-col {
    flex-direction: column;
  }
  
  .md\:flex-row {
    flex-direction: column;
  }
  
  .md\:mb-0 {
    margin-bottom: var(--spacing-md);
  }
  
  .sm\:flex-row {
    flex-direction: column;
  }
  
  .px-8 {
    padding-right: var(--spacing-lg);
    padding-left: var(--spacing-lg);
  }
  
  .px-12 {
    padding-right: var(--spacing-xl);
    padding-left: var(--spacing-xl);
  }
}
</style>