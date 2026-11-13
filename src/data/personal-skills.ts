import type { PersonalSkills } from '@/types'

/**
 * 占位/演示数据。
 * 真实简历数据放在 src/mydata/ 并已加入 .gitignore，通过 VITE_USE_REAL_DATA 切换。
 */
export const personalSkills: PersonalSkills = [
  '熟练使用 TypeScript，熟悉泛型、类型守卫与工具类型',
  '熟练使用 Vue 3 / React 全家桶，熟悉 Composition API 与 Hooks',
  '熟悉 Next.js、Nuxt，有服务端渲染（SSR）与同构应用实践',
  '熟悉 Element Plus、Ant Design 等组件库，有组件库建设经验',
  '熟悉 Node.js 服务端开发，使用 NestJS、Express 编写 RESTful 接口',
  '熟练使用 ECharts、D3 等可视化库，有复杂图表联动开发经验',
  '熟练使用 Webpack、Vite 进行构建配置与性能优化',
  '熟悉单元测试与端到端测试，使用 Vitest、Playwright 维护用例',
  '熟悉 Docker、Kubernetes 与 CI/CD 自动化部署流程',
]
