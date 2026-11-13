<script setup lang="ts">
/**
 * 版块内的一个条目：条目头 + 可选概述 + 要点列表。
 * 教育 / 工作 / 项目 / 作品集共用这一种渲染，数据结构由 SectionItem 统一。
 *
 * 要点有两种形态：平铺的 items，或带引导词分组的 groups
 * （如「工作职责」「工作成果」），有 groups 时按分组渲染。
 */
import type { SectionItem } from '@/types'
import SectionItemHead from './SectionItemHead.vue'
import Bullet from './Bullet.vue'

defineProps<{
  item: SectionItem
}>()
</script>

<template>
  <div class="section-item-block">
    <SectionItemHead
      :title="item.title"
      :subtitle="item.subtitle"
      :period="item.period"
      :location="item.location"
      :url="item.url"
      :tags="item.tags"
      :tech-stack="item.techStack"
    />

    <!-- 概述：段落，不是列表项，因此不用 Bullet（Bullet 会带方点）。
         引导词与分组引导词同一套样式。 -->
    <div v-if="item.description" class="mt-1">
      <p v-if="item.descriptionLabel" class="text-xs font-bold text-ink">
        {{ item.descriptionLabel }}
      </p>
      <p class="pl-3 text-xs leading-relaxed text-ink-soft">{{ item.description }}</p>
    </div>

    <!-- 带引导词的分组（工作职责 / 工作成果） -->
    <template v-if="item.groups?.length">
      <div v-for="group in item.groups" :key="group.label" class="mt-1">
        <p class="text-xs font-bold text-ink">{{ group.label }}</p>
        <ul class="mt-0.5 space-y-1">
          <Bullet v-for="(text, index) in group.items" :key="index" :text="text" />
        </ul>
      </div>
    </template>

    <!-- 平铺形态 -->
    <ul v-else-if="item.items.length" class="mt-1 space-y-1">
      <Bullet v-for="(text, index) in item.items" :key="index" :text="text" />
    </ul>
  </div>
</template>

<style scoped>
/* 条目之间的间距 */
.section-item-block {
  --at-apply: 'mt-3';
}
</style>
