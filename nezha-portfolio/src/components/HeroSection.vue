<script setup lang="ts">
import { ref, onMounted, onUnmounted } from 'vue';
import { useAppStore } from '../stores/app';
import { personalInfo } from '../data/portfolio';

const appStore = useAppStore();
const mounted = ref(false);
const embers = ref<Array<{ id: number; left: number; delay: number; duration: number; x: number }>>([]);
const lotusPetals = ref<Array<{ id: number; left: number; delay: number; duration: number; size: number }>>([]);

const displayName = appStore.isZh ? personalInfo.name : personalInfo.nameEn;
const displayTitle = appStore.isZh ? personalInfo.title : personalInfo.titleEn;
const displayTagline = appStore.isZh ? personalInfo.tagline : personalInfo.taglineEn;
const heroAvatar = personalInfo.heroImage;

onMounted(() => {
  mounted.value = true;

  for (let i = 0; i < 30; i++) {
    embers.value.push({
      id: i,
      left: Math.random() * 100,
      delay: Math.random() * 5,
      duration: 3 + Math.random() * 4,
      x: (Math.random() - 0.5) * 200
    });
  }

  for (let i = 0; i < 12; i++) {
    lotusPetals.value.push({
      id: i,
      left: Math.random() * 100,
      delay: Math.random() * 8,
      duration: 8 + Math.random() * 6,
      size: 15 + Math.random() * 20
    });
  }
});

onUnmounted(() => {
  embers.value = [];
  lotusPetals.value = [];
});

function scrollToAbout() {
  appStore.scrollToSection('about');
}
</script>

<template>
  <section id="home" class="nz-hero">
    <!-- 哪吒主题背景图 -->
    <div class="hero-bg-img"></div>

    <!-- 火焰光晕层 -->
    <div class="hero-flame-glow"></div>

    <!-- 渐变叠加 -->
    <div class="hero-overlay"></div>

    <!-- 火星粒子 -->
    <div class="ember-container">
      <div
        v-for="ember in embers"
        :key="'e-' + ember.id"
        class="ember"
        :style="{
          left: ember.left + '%',
          animationDelay: ember.delay + 's',
          animationDuration: ember.duration + 's',
          '--ember-x': ember.x + 'px'
        }"
      ></div>
    </div>

    <!-- 莲花飘落 -->
    <div class="lotus-container">
      <div
        v-for="petal in lotusPetals"
        :key="'l-' + petal.id"
        class="lotus-petal"
        :style="{
          left: petal.left + '%',
          animationDelay: petal.delay + 's',
          animationDuration: petal.duration + 's',
          '--petal-size': petal.size + 'px'
        }"
      >
        <svg viewBox="0 0 32 32" fill="none">
          <path d="M16 2 C18 8, 24 12, 30 14 C24 16, 18 20, 16 30 C14 20, 8 16, 2 14 C8 12, 14 8, 16 2 Z" fill="url(#petal-grad)" opacity="0.6"/>
          <defs>
            <linearGradient id="petal-grad" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stop-color="#C77DFF"/>
              <stop offset="100%" stop-color="#FF6B1A"/>
            </linearGradient>
          </defs>
        </svg>
      </div>
    </div>

    <!-- 乾坤圈装饰 -->
    <div class="cosmic-ring ring-1"></div>
    <div class="cosmic-ring ring-2"></div>
    <div class="cosmic-ring ring-3"></div>

    <!-- 中心内容 -->
    <div class="hero-content" :class="{ 'is-mounted': mounted }">
      <!-- 角色头像 -->
      <div class="hero-avatar-wrap">
        <div class="hero-avatar-ring"></div>
        <div class="hero-avatar-ring-2"></div>
        <div class="hero-avatar">
          <img
            :src="heroAvatar"
            alt="NeZha Avatar"
            class="avatar-img"
          />
          <div class="avatar-glow"></div>
        </div>
      </div>

      <!-- 标题 -->
      <h1 class="hero-title">
        <span class="title-char" v-for="(ch, i) in displayName" :key="i" :style="{ animationDelay: 0.5 + i * 0.08 + 's' }">{{ ch }}</span>
      </h1>

      <!-- 副标题 -->
      <div class="hero-subtitle">
        <span class="subtitle-bracket">[</span>
        <span class="subtitle-text">{{ displayTitle }}</span>
        <span class="subtitle-bracket">]</span>
      </div>

      <!-- 标语 -->
      <p class="hero-tagline">{{ displayTagline }}</p>

      <!-- 按钮 -->
      <div class="hero-actions">
        <button class="nezha-btn nezha-btn-primary" @click="scrollToAbout">
          <i class="fas fa-fire"></i>
          {{ appStore.isZh ? '进入我的世界' : 'Enter My World' }}
        </button>
        <a
          href="https://github.com/ctkqiang"
          target="_blank"
          rel="noopener noreferrer"
          class="nezha-btn nezha-btn-outline"
        >
          <i class="fab fa-github"></i>
          GitHub
        </a>
      </div>

      <!-- 状态栏 -->
      <div class="hero-stats">
        <div class="stat-item">
          <span class="stat-icon"><i class="fas fa-code"></i></span>
          <span class="stat-value">50+</span>
          <span class="stat-label">{{ appStore.isZh ? '项目' : 'Projects' }}</span>
        </div>
        <div class="stat-divider"></div>
        <div class="stat-item">
          <span class="stat-icon"><i class="fas fa-shield-alt"></i></span>
          <span class="stat-value">12+</span>
          <span class="stat-label">{{ appStore.isZh ? '年经验' : 'Years' }}</span>
        </div>
        <div class="stat-divider"></div>
        <div class="stat-item">
          <span class="stat-icon"><i class="fas fa-bug"></i></span>
          <span class="stat-value">2+2</span>
          <span class="stat-label">{{ appStore.isZh ? 'CVE/CNVD' : 'CVE/CNVD' }}</span>
        </div>
        <div class="stat-divider"></div>
        <div class="stat-item">
          <span class="stat-icon"><i class="fas fa-cloud"></i></span>
          <span class="stat-value">8</span>
          <span class="stat-label">{{ appStore.isZh ? '技术栈' : 'Stacks' }}</span>
        </div>
      </div>
    </div>

    <!-- 滚动提示 -->
    <div class="scroll-hint" @click="scrollToAbout">
      <span class="hint-text">{{ appStore.isZh ? '向下滚动' : 'Scroll Down' }}</span>
      <div class="hint-arrow">
        <i class="fas fa-chevron-down"></i>
      </div>
    </div>
  </section>
</template>

<style scoped>
@import '../styles/components/hero.css';
</style>
