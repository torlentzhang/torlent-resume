<script setup lang="ts">
/**
 * 单条要点。根节点是 li，由父级 ul 提供列表语义。
 * 样式（缩进 + 方点 + 正文口径）收在组件内，因为只有这里用得到；
 * 需要无方点的段落请直接写 <p>，不要复用本组件。
 */
defineProps<{
  text: string
}>()
</script>

<template>
  <li class="bullet">
    {{ text }}
  </li>
</template>

<style scoped>
.bullet {
  --at-apply: 'relative pl-3 text-xs text-ink-soft';
}

.bullet::before {
  --at-apply: 'content-[""] absolute left-0 top-[0.72em] w-[3px] h-[3px] bg-ink';
}
</style>
