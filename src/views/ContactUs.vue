<script setup>
// 联系我们页面组件
import { ref } from 'vue'

// 表单数据
const formData = ref({
  name: '',
  email: '',
  message: ''
})

// 提交状态
const isSubmitting = ref(false)
const submitSuccess = ref(false)

// 表单验证
const validateForm = () => {
  if (!formData.value.name || !formData.value.email || !formData.value.message) {
    alert('请填写所有必填字段')
    return false
  }
  
  // 简单的邮箱验证
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
  if (!emailRegex.test(formData.value.email)) {
    alert('请输入有效的邮箱地址')
    return false
  }
  
  return true
}

// 提交表单
const submitForm = () => {
  if (!validateForm()) return
  
  isSubmitting.value = true
  
  // 模拟API请求
  setTimeout(() => {
    isSubmitting.value = false
    submitSuccess.value = true
    
    // 重置表单
    formData.value = {
      name: '',
      email: '',
      message: ''
    }
    
    // 5秒后重置成功状态
    setTimeout(() => {
      submitSuccess.value = false
    }, 5000)
  }, 1500)
}

// 联系信息
const contactInfo = {
  address: '江苏省苏州市吴中区木渎镇木东路15号6幢2楼201室',
  phone: '暂无',
  email: 'xchilun@163.com',
  workingHours: '周一至周五: 9:00 - 18:00'
}
</script>

<template>
  <div class="contact-us-container py-20 bg-bg-secondary">
    <!-- 页面头部 -->
    <section class="contact-header text-center mb-20">
      <div class="container mx-auto px-4 sm:px-6 lg:px-8">
        <h1 class="text-4xl font-bold text-text-primary mb-6 animate-fade-in-up">联系我们</h1>
        <p class="text-xl text-text-secondary max-w-3xl mx-auto animate-fade-in-up" style="animation-delay: 0.2s;">
          如有任何问题或需求，请随时与我们联系
        </p>
      </div>
    </section>
    
    <!-- 联系内容 -->
    <div class="container mx-auto px-4 sm:px-6 lg:px-8">
      <div class="contact-content grid grid-cols-1 lg:grid-cols-2 gap-12">
        <!-- 联系表单 -->
        <div 
          class="contact-form bg-white rounded-xl shadow-lg p-8 transition-all duration-300 hover:shadow-xl animate-fade-in-up"
          style="animation-delay: 0.3s;"
        >
          <h3 class="text-2xl font-bold text-text-primary mb-8">发送消息</h3>
          
          <!-- 成功消息 -->
          <div v-if="submitSuccess" class="success-message bg-green-50 text-green-700 p-6 rounded-lg mb-8 text-center border border-green-200">
            <svg xmlns="http://www.w3.org/2000/svg" class="h-12 w-12 text-green-500 mx-auto mb-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7" />
            </svg>
            <h4 class="text-xl font-semibold mb-2">提交成功！</h4>
            <p>感谢您的留言！我们会尽快与您联系。</p>
          </div>
          
          <!-- 表单 -->
          <form @submit.prevent="submitForm" v-else>
            <div class="form-group mb-6">
              <label for="name" class="block text-sm font-medium text-text-primary mb-2">姓名 *</label>
              <input
                type="text"
                id="name"
                v-model="formData.name"
                placeholder="请输入您的姓名"
                required
                class="w-full px-4 py-3 rounded-lg border border-border-color focus:border-primary-color focus:ring-2 focus:ring-primary-color/20 transition-all duration-300 outline-none bg-bg-secondary"
              />
            </div>
            
            <div class="form-group mb-6">
              <label for="email" class="block text-sm font-medium text-text-primary mb-2">邮箱 *</label>
              <input
                type="email"
                id="email"
                v-model="formData.email"
                placeholder="请输入您的邮箱"
                required
                class="w-full px-4 py-3 rounded-lg border border-border-color focus:border-primary-color focus:ring-2 focus:ring-primary-color/20 transition-all duration-300 outline-none bg-bg-secondary"
              />
            </div>
            
            <div class="form-group mb-8">
              <label for="message" class="block text-sm font-medium text-text-primary mb-2">留言内容 *</label>
              <textarea
                id="message"
                v-model="formData.message"
                rows="6"
                placeholder="请输入您的留言"
                required
                class="w-full px-4 py-3 rounded-lg border border-border-color focus:border-primary-color focus:ring-2 focus:ring-primary-color/20 transition-all duration-300 outline-none bg-bg-secondary resize-none"
              ></textarea>
            </div>
            
            <button 
              type="submit" 
              class="btn-primary w-full py-3 px-6 rounded-lg text-lg font-semibold transition-all duration-300 hover:shadow-xl hover:-translate-y-1"
              :disabled="isSubmitting"
            >
              <span v-if="isSubmitting" class="flex items-center justify-center">
                <svg class="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                  <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"></circle>
                  <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                </svg>
                发送中...
              </span>
              <span v-else>发送留言</span>
            </button>
          </form>
        </div>
        
        <!-- 联系信息 -->
        <div 
          class="contact-info bg-white rounded-xl shadow-lg p-8 transition-all duration-300 hover:shadow-xl animate-fade-in-up"
          style="animation-delay: 0.5s;"
        >
          <h3 class="text-2xl font-bold text-text-primary mb-8">联系方式</h3>
          
          <div class="info-items space-y-8">
            <div class="info-item flex items-start space-x-4">
              <div class="info-icon w-12 h-12 rounded-full bg-primary-color/10 text-primary-color flex items-center justify-center text-xl">
                <svg xmlns="http://www.w3.org/2000/svg" class="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                </svg>
              </div>
              <div class="info-content">
                <h4 class="text-lg font-semibold text-text-primary mb-2">地址</h4>
                <p class="text-text-secondary">{{ contactInfo.address }}</p>
              </div>
            </div>
            
            <div class="info-item flex items-start space-x-4">
              <div class="info-icon w-12 h-12 rounded-full bg-primary-color/10 text-primary-color flex items-center justify-center text-xl">
                <svg xmlns="http://www.w3.org/2000/svg" class="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                </svg>
              </div>
              <div class="info-content">
                <h4 class="text-lg font-semibold text-text-primary mb-2">电话</h4>
                <p class="text-text-secondary">{{ contactInfo.phone }}</p>
              </div>
            </div>
            
            <div class="info-item flex items-start space-x-4">
              <div class="info-icon w-12 h-12 rounded-full bg-primary-color/10 text-primary-color flex items-center justify-center text-xl">
                <svg xmlns="http://www.w3.org/2000/svg" class="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                </svg>
              </div>
              <div class="info-content">
                <h4 class="text-lg font-semibold text-text-primary mb-2">邮箱</h4>
                <p class="text-text-secondary">{{ contactInfo.email }}</p>
              </div>
            </div>
            
            <div class="info-item flex items-start space-x-4">
              <div class="info-icon w-12 h-12 rounded-full bg-primary-color/10 text-primary-color flex items-center justify-center text-xl">
                <svg xmlns="http://www.w3.org/2000/svg" class="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <div class="info-content">
                <h4 class="text-lg font-semibold text-text-primary mb-2">工作时间</h4>
                <p class="text-text-secondary">{{ contactInfo.workingHours }}</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped>
/* 基础容器样式 */
.contact-us-container {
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

.text-4xl {
  font-size: var(--font-size-4xl);
}

.font-bold {
  font-weight: 700;
}

.font-semibold {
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

/* 背景色 */
.bg-bg-secondary {
  background-color: var(--bg-secondary);
}

.bg-white {
  background-color: var(--bg-primary);
}

.bg-primary-color\/10 {
  background-color: rgba(59, 130, 246, 0.1);
}

.bg-green-50 {
  background-color: rgba(16, 185, 129, 0.1);
}

.text-green-700 {
  color: #059669;
}

.text-green-500 {
  color: #10b981;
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

.gap-12 {
  gap: 3rem;
}

/* 卡片样式 */
.rounded-xl {
  border-radius: var(--radius-xl);
}

.shadow-lg {
  box-shadow: var(--shadow-lg);
}

.shadow-xl {
  box-shadow: var(--shadow-xl);
}

.p-6 {
  padding: var(--spacing-lg);
}

.p-8 {
  padding: var(--spacing-xl);
}

/* 弹性布局 */
.flex {
  display: flex;
}

.items-start {
  align-items: flex-start;
}

.items-center {
  align-items: center;
}

.justify-center {
  justify-content: center;
}

.space-x-4 > * + * {
  margin-left: 1rem;
}

.space-y-8 > * + * {
  margin-top: 2rem;
}

/* 表单样式 */
.w-full {
  width: 100%;
}

.px-4 {
  padding-right: var(--spacing-md);
  padding-left: var(--spacing-md);
}

.py-3 {
  padding-top: 0.75rem;
  padding-bottom: 0.75rem;
}

.py-6 {
  padding-top: var(--spacing-lg);
  padding-bottom: var(--spacing-lg);
}

.rounded-lg {
  border-radius: var(--radius-lg);
}

.border {
  border: 1px solid var(--border-color);
}

.border-border-color {
  border-color: var(--border-color);
}

.border-green-200 {
  border-color: rgba(16, 185, 129, 0.2);
}

.focus\:border-primary-color:focus {
  border-color: var(--primary-color);
}

.focus\:ring-2:focus {
  box-shadow: 0 0 0 2px rgba(59, 130, 246, 0.2);
}

.focus\:ring-primary-color\/20:focus {
  box-shadow: 0 0 0 2px rgba(59, 130, 246, 0.2);
}

.outline-none {
  outline: none;
}

.resize-none {
  resize: none;
}

/* 图标样式 */
.w-12 {
  width: 3rem;
}

.h-12 {
  height: 3rem;
}

.w-6 {
  width: 1.5rem;
}

.h-6 {
  height: 1.5rem;
}

.text-xl {
  font-size: var(--font-size-xl);
}

/* 动画效果 */
.animate-fade-in-up {
  animation: fadeInUp 0.8s ease-out forwards;
  opacity: 0;
  transform: translateY(20px);
}

.animate-spin {
  animation: spin 1s linear infinite;
}

@keyframes fadeInUp {
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

@keyframes spin {
  from {
    transform: rotate(0deg);
  }
  to {
    transform: rotate(360deg);
  }
}

/* 响应式设计 */
@media (max-width: 1024px) {
  .lg\:grid-cols-2 {
    grid-template-columns: 1fr;
  }
}

@media (max-width: 768px) {
  .contact-us-container {
    padding: var(--spacing-xl) var(--spacing-md);
  }
  
  .text-4xl {
    font-size: var(--font-size-3xl);
  }
  
  .text-2xl {
    font-size: var(--font-size-xl);
  }
  
  .gap-12 {
    gap: var(--spacing-xl);
  }
}
</style>