import type { Education, PortfolioProject, Project, SectionItem, WorkExperience } from '@/types'

/**
 * 把各版块的原始数据结构映射为模板统一使用的 SectionItem。
 *
 * 转换放在数据层而不是模板里，有两个原因：
 * 1. 「要点如何合并」属于数据语义，不该由模板决定
 * 2. 原始结构保持原样（company / school / name…），default 模板与数据文件不受影响
 */

export function educationToItems(list: Education[]): SectionItem[] {
  return list.map((edu) => ({
    title: edu.school,
    subtitle: edu.major,
    period: edu.period,
    location: edu.location,
    items: edu.highlights,
  }))
}

export function workToItems(list: WorkExperience[]): SectionItem[] {
  return list.map((work) => {
    const groups: { label: string; items: string[] }[] = []
    if (work.responsibilities.length)
      groups.push({ label: '工作职责', items: work.responsibilities })
    if (work.achievements.length) groups.push({ label: '工作成果', items: work.achievements })

    return {
      title: work.company,
      subtitle: work.position,
      period: work.period,
      location: work.location,
      // 职责与成果各自成组；groups 优先于 items 渲染
      items: [],
      groups,
    }
  })
}

export function projectToItems(list: Project[]): SectionItem[] {
  return list.map((project) => {
    const groups: { label: string; items: string[] }[] = []
    if (project.responsibilities.length) {
      groups.push({ label: '核心职责', items: project.responsibilities })
    }
    if (project.highlights.length) {
      groups.push({ label: '项目亮点', items: project.highlights })
    }
    if (project.achievements.length) {
      groups.push({ label: '项目成果', items: project.achievements })
    }

    return {
      title: project.name,
      period: project.period,
      description: project.description,
      descriptionLabel: '项目背景',
      tags: project.tags,
      techStack: project.techStack,
      items: [],
      groups,
    }
  })
}

export function portfolioToItems(list: PortfolioProject[]): SectionItem[] {
  return list.map((project) => ({
    title: project.name,
    period: project.period,
    description: project.description,
    descriptionLabel: '项目介绍',
    tags: project.tags,
    techStack: project.techStack,
    url: project.url,
    items: [],
    groups: [{ label: '项目亮点', items: project.highlights }],
  }))
}
