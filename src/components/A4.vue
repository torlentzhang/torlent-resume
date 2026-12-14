<script setup lang="ts">
/**
 * 一张 A4 纸。
 *
 * 样式全部来自 uno.config.ts 的 `a4-sheet`：尺寸 210×297mm、内边距 12mm 18mm、
 * 白底，以及打印时「非末页强制分页」。组件内没有 style 块。
 *
 * 裁切交给内层内容盒（h-full w-full overflow-hidden）：它的尺寸正好是扣掉
 * padding 后的内容区（174×273mm），内容超出内容区即被裁，而非超出纸张才裁。
 */
withDefaults(
  defineProps<{
    /** 关闭内边距，用于整版出血的设计 */
    padding?: boolean
  }>(),
  { padding: true },
)
</script>

<template>
  <div class="a4-sheet" :class="{ 'p-0': !padding }">
    <div class="h-full w-full overflow-hidden">
      <slot />
    </div>
  </div>
</template>
