<script setup>
// 关于我们页面组件
import { ref } from 'vue'

// 公司信息
const companyInfo = {
  history: '小齿轮成立于2018年，是一家专注于智能软件研发的科技公司。',
  vision: '成为行业领先的智能解决方案提供商，为用户创造更美好的数字生活。',
  mission: '通过创新的技术和优质的服务，帮助用户提高工作效率，简化生活。',
  values: ['创新', '诚信', '卓越', '合作', '用户至上']
}

// 团队成员
const teamMembers = [
  {
    name: '张经理',
    position: '创始人 & CEO',
    bio: '拥有10年互联网行业经验，曾任职于知名科技公司。'
  },
  {
    name: '李工程师',
    position: '技术总监',
    bio: '资深软件架构师，专注于人工智能和大数据分析。'
  },
  {
    name: '王设计师',
    position: 'UI/UX 主管',
    bio: '专注于用户体验设计，追求简洁、高效的界面。'
  }
]
</script>

<template>
  <div class="about-us-container py-20">
    <!-- 页面头部 -->
    <section class="about-header text-center mb-20">
      <div class="container mx-auto px-4 sm:px-6 lg:px-8">
        <h1 class="text-4xl font-bold text-text-primary mb-6 animate-fade-in-up">关于小齿轮</h1>
        <p class="text-xl text-text-secondary max-w-3xl mx-auto animate-fade-in-up" style="animation-delay: 0.2s;">
          {{ companyInfo.history }}
        </p>
      </div>
    </section>
    
    <!-- 公司信息 -->
    <section class="company-info mb-20">
      <div class="container mx-auto px-4 sm:px-6 lg:px-8">
        <div class="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div 
            class="info-card bg-white rounded-xl shadow-lg p-8 transition-all duration-300 hover:shadow-xl hover:-translate-y-2 animate-fade-in-up"
            style="animation-delay: 0.3s;"
          >
            <h3 class="text-2xl font-bold text-text-primary mb-4">我们的愿景</h3>
            <p class="text-text-secondary">{{ companyInfo.vision }}</p>
          </div>
          
          <div 
            class="info-card bg-white rounded-xl shadow-lg p-8 transition-all duration-300 hover:shadow-xl hover:-translate-y-2 animate-fade-in-up"
            style="animation-delay: 0.4s;"
          >
            <h3 class="text-2xl font-bold text-text-primary mb-4">我们的使命</h3>
            <p class="text-text-secondary">{{ companyInfo.mission }}</p>
          </div>
          
          <div 
            class="info-card bg-white rounded-xl shadow-lg p-8 transition-all duration-300 hover:shadow-xl hover:-translate-y-2 animate-fade-in-up"
            style="animation-delay: 0.5s;"
          >
            <h3 class="text-2xl font-bold text-text-primary mb-4">核心价值观</h3>
            <div class="values-list flex flex-wrap gap-3 mt-6">
              <span 
                v-for="(value, index) in companyInfo.values" 
                :key="index" 
                class="value-item bg-primary-color/10 text-primary-color px-5 py-2 rounded-full text-sm font-medium transition-all duration-300 hover:bg-primary-color/20"
              >
                {{ value }}
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
    
    <!-- 团队成员 -->
    <section class="team-section">
      <div class="container mx-auto px-4 sm:px-6 lg:px-8">
        <h2 class="text-3xl font-bold text-text-primary text-center mb-16 animate-fade-in-up">我们的团队</h2>
        
        <div class="team-grid grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
          <div 
            v-for="(member, index) in teamMembers" 
            :key="index"
            class="team-card bg-white rounded-xl shadow-lg p-8 transition-all duration-300 hover:shadow-xl hover:-translate-y-2 animate-fade-in-up"
            :style="{ animationDelay: `${0.3 + index * 0.1}s` }"
          >
            <div class="team-avatar w-20 h-20 rounded-full bg-gradient-to-br from-primary-color to-secondary-color text-white flex items-center justify-center text-3xl font-bold mb-6 mx-auto">
              {{ member.name.charAt(0) }}
            </div>
            <h3 class="text-2xl font-bold text-text-primary mb-2 text-center">{{ member.name }}</h3>
            <p class="position text-primary-color font-medium mb-4 text-center">{{ member.position }}</p>
            <p class="bio text-text-secondary text-center">{{ member.bio }}</p>
          </div>
        </div>
      </div>
    </section>
  </div>
</template>

<style scoped>
/* 基础容器样式 */
.about-us-container {
  width: 100%;
  background-color: var(--bg-secondary);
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

.mb-16 {
  margin-bottom: var(--spacing-3xl);
}

.mb-20 {
  margin-bottom: var(--spacing-3xl);
}

.max-w-3xl {
  max-width: 48rem;
}

.text-center {
  text-align: center;
}

.text-2xl {
  font-size: var(--font-size-2xl);
}

.text-3xl {
  font-size: var(--font-size-3xl);
}

.text-4xl {
  font-size: var(--font-size-4xl);
}

.font-bold {
  font-weight: 700;
}

.font-medium {
  font-weight: 600;
}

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

/* 网格布局 */
.grid {
  display: grid;
}

.grid-cols-1 {
  grid-template-columns: repeat(1, minmax(0, 1fr));
}

.md\:grid-cols-2 {
  grid-template-columns: repeat(2, minmax(0, 1fr));
}

.md\:grid-cols-3 {
  grid-template-columns: repeat(3, minmax(0, 1fr));
}

.lg\:grid-cols-3 {
  grid-template-columns: repeat(3, minmax(0, 1fr));
}

.gap-3 {
  gap: 0.75rem;
}

.gap-8 {
  gap: 2rem;
}

.gap-10 {
  gap: 2.5rem;
}

/* 卡片样式 */
.bg-white {
  background-color: var(--bg-primary);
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

.p-8 {
  padding: var(--spacing-xl);
}

/* 渐变背景 */
.bg-gradient-to-br {
  background-image: linear-gradient(to bottom right, var(--primary-color), var(--secondary-color));
}

/* 弹性布局 */
.flex {
  display: flex;
}

.flex-wrap {
  flex-wrap: wrap;
}

.items-center {
  align-items: center;
}

.justify-center {
  justify-content: center;
}

.mx-auto {
  margin-right: auto;
  margin-left: auto;
}

.mb-2 {
  margin-bottom: 0.5rem;
}

.mb-4 {
  margin-bottom: var(--spacing-md);
}

.mb-6 {
  margin-bottom: var(--spacing-lg);
}

/* 价值观标签样式 */
.bg-primary-color\/10 {
  background-color: rgba(59, 130, 246, 0.1);
}

.bg-primary-color\/20 {
  background-color: rgba(59, 130, 246, 0.2);
}

.px-5 {
  padding-right: 1.25rem;
  padding-left: 1.25rem;
}

.py-2 {
  padding-top: 0.5rem;
  padding-bottom: 0.5rem;
}

.rounded-full {
  border-radius: var(--radius-full);
}

.text-sm {
  font-size: var(--font-size-sm);
}

/* 团队头像样式 */
.w-20 {
  width: 5rem;
}

.h-20 {
  height: 5rem;
}

.text-3xl {
  font-size: var(--font-size-3xl);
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

.hover\:-translate-y-2:hover {
  transform: translateY(-0.5rem);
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
  .about-us-container {
    padding: var(--spacing-xl) var(--spacing-md);
  }
  
  .text-4xl {
    font-size: var(--font-size-3xl);
  }
  
  .text-3xl {
    font-size: var(--font-size-2xl);
  }
  
  .text-2xl {
    font-size: var(--font-size-xl);
  }
  
  .grid-cols-1 {
    grid-template-columns: 1fr;
  }
  
  .md\:grid-cols-2 {
    grid-template-columns: 1fr;
  }
  
  .md\:grid-cols-3 {
    grid-template-columns: 1fr;
  }
  
  .lg\:grid-cols-3 {
    grid-template-columns: 1fr;
  }
}
</style>