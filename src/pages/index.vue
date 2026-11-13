<script setup lang="ts">
import { DEFAULT_TEMPLATE_ID, getResumeTemplate, resumeTemplates } from '@/templates/registry'
import type { ResumeTemplate } from '@/types'

const activeTemplateId = ref(DEFAULT_TEMPLATE_ID)
const activeTemplate = computed<ResumeTemplate>(() => getResumeTemplate(activeTemplateId.value))

const isExporting = ref(false)

function exportToPdf() {
  isExporting.value = true
  window.print()
  setTimeout(() => {
    isExporting.value = false
  }, 1000)
}
</script>

<template>
  <div class="min-h-screen py-12 px-8 overflow-x-auto print:p-0 print:overflow-visible">
    <div class="no-print mb-8 flex items-center justify-center gap-3">
      <select
        v-model="activeTemplateId"
        class="px-4 py-3 border border-gray-300 rounded-lg bg-white text-sm text-gray-700 focus:border-blue-600 focus:outline-none"
      >
        <option v-for="template in resumeTemplates" :key="template.id" :value="template.id">
          {{ template.name }}
        </option>
      </select>
      <button
        :disabled="isExporting"
        class="px-6 py-3 bg-blue-600 text-white rounded-lg font-medium hover:bg-blue-700 disabled:opacity-50 transition-colors"
        @click="exportToPdf"
      >
        {{ isExporting ? '导出中...' : '导出 PDF' }}
      </button>
    </div>

    <!-- 版式由各模板自己决定：classic 横排、default 纵向堆叠 -->
    <component :is="activeTemplate.flow" v-if="activeTemplate.flow" />
    <template v-else>
      <component
        :is="page"
        v-for="(page, index) in activeTemplate.pages ?? []"
        :key="`${activeTemplate.id}-${index}`"
      />
    </template>
  </div>
</template>

<style scoped>
@media print {
  .min-h-screen {
    min-height: auto;
  }

  .no-print {
    display: none;
  }
}
</style>
