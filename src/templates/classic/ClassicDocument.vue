<script setup lang="ts">
/**
 * 经典单栏·分页文档。
 *
 * 一个 <A4> 就是一张纸，页数由这里的模板显式决定（手动分页）。
 * 纸张尺寸、内边距、白底、裁切、打印分页都在 A4.vue 内，本组件不管。
 *
 * 版块标题直接写 <h2 class="section-title">，版块内的条目交给 SectionItem。
 * 版块级样式（标题、版块间距）收在本组件的 scoped style 里，只有这个模板用到。
 *
 * 这是唯一读取 resumeData 的地方，版块组件只收 props。
 */
import { resumeData } from '@/data'
import {
  educationToItems,
  workToItems,
  projectToItems,
  portfolioToItems,
} from '@/data/toSectionItem'
import Bullet from './blocks/Bullet.vue'
import Profile from './blocks/Profile.vue'
import SectionItem from './blocks/SectionItem.vue'

const {
  personalInfo,
  personalSkills,
  advantages,
  education,
  workExperience,
  projects,
  portfolio,
  languages,
} = resumeData

// 数据是构建期常量，直接转换，不需要 computed
const educationItems = educationToItems(education)
const workItems = workToItems(workExperience)
const projectItems = projectToItems(projects)
const portfolioItems = portfolioToItems(portfolio)
</script>

<template>
  <!-- 三页强制一行：nowrap 不换行，每张 A4 用 shrink-0 保持 210mm 不被压缩；
       屏幕态容器横向滚动，打印时恢复纵向流动 -->
  <div
    class="flex items-start gap-12 overflow-x-auto print:block print:overflow-visible print:gap-0"
  >
    <!-- 第 1 页：个人信息 + 专业技能 + 个人优势 + 工作经历 + 教育背景（含语言能力） -->
    <A4>
      <header>
        <Profile :info="personalInfo" />
      </header>

      <section v-if="personalSkills.length" class="section-block">
        <h2 class="section-title">专业技能</h2>
        <ul class="mt-2 space-y-1">
          <Bullet v-for="(text, index) in personalSkills" :key="index" :text="text" />
        </ul>
      </section>

      <section v-if="advantages.length" class="section-block">
        <h2 class="section-title">个人优势</h2>
        <ul class="mt-2 space-y-1">
          <Bullet v-for="(text, index) in advantages" :key="index" :text="text" />
        </ul>
      </section>

      <section v-if="workItems.length" class="section-block">
        <h2 class="section-title">工作经历</h2>
        <SectionItem v-for="item in workItems" :key="item.title" :item="item" />
      </section>

      <section v-if="educationItems.length" class="section-block">
        <h2 class="section-title">教育背景</h2>
        <SectionItem v-for="item in educationItems" :key="item.title" :item="item" />
        <p
          v-for="(item, index) in languages"
          :key="index"
          class="mt-1 text-xs leading-relaxed text-gray-700"
        >
          <span class="font-bold text-gray-900">{{ item.name }}（{{ item.level }}）</span>
          <span v-if="item.description">：{{ item.description }}</span>
        </p>
      </section>
    </A4>

    <!-- 第 2 页：项目经历（前两个） -->
    <A4>
      <section v-if="projectItems.length">
        <h2 class="section-title">项目经历</h2>
        <SectionItem v-for="item in projectItems.slice(0, 2)" :key="item.title" :item="item" />
      </section>
    </A4>

    <!-- 第 3 页：项目经历（续）+ 作品集（第 1 条） -->
    <A4>
      <section v-if="projectItems.length > 2">
        <h2 class="section-title">项目经历（续）</h2>
        <SectionItem v-for="item in projectItems.slice(2)" :key="item.title" :item="item" />
      </section>

      <section v-if="portfolioItems.length" class="section-block">
        <h2 class="section-title">作品集</h2>
        <SectionItem :item="portfolioItems[0]" />
      </section>
    </A4>

    <!-- 第 4 页：作品集（续） -->
    <A4>
      <section v-if="portfolioItems.length > 1">
        <h2 class="section-title">作品集（续）</h2>
        <SectionItem v-for="item in portfolioItems.slice(1)" :key="item.title" :item="item" />
      </section>
    </A4>
  </div>
</template>

<style scoped>
/* 版块标题：加粗 + 下边框，打印时不许落在页尾 */
.section-title {
  --at-apply: 'pb-[5px] border-b border-rule text-base font-bold tracking-title text-gray-900 print:break-after-avoid print:break-inside-avoid';
}

/* 版块之间的间距 */
.section-block {
  --at-apply: 'mt-[22px]';
}
</style>
