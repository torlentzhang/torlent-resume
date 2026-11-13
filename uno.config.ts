import { defineConfig, presetWind3, transformerDirectives } from 'unocss'

/**
 * UnoCSS 配置 —— 本项目样式的唯一入口。
 *
 * 约定：
 * 1. 不覆盖 presetWind3 的任何 theme 键。需要自定义就新增独立命名（ink / rule / paper 等），
 *    绝不改 text-sm、p-4 这类预设工具类的含义。
 * 2. 纸张尺寸、内边距只在这里定义，style.scss 不再持有 --a4-* 变量。
 * 3. shortcut 只提炼「大量复用」或「新建模板一定会用」的样式。单点样式写在组件里：
 *    组件内复用的用 <style scoped> 里的 --at-apply，只用一次的直写工具类。
 */
export default defineConfig({
  presets: [presetWind3()],

  // 支持在 <style scoped> 里用 --at-apply 复用工具类
  transformers: [transformerDirectives()],

  theme: {
    // 纸张几何：210×297mm，内边距上下 12mm、左右 18mm
    width: { a4: '210mm' },
    height: { a4: '297mm' },
    // p-* / m-* / gap-* 查的都是 theme.spacing。
    // 值是「上下 左右」的简写形式，因此只有 p-a4、m-a4 这类完整属性可用；
    // px-a4 / py-a4 / mt-a4 等单边类会生成非法的单边简写并静默失效，不要使用。
    spacing: { a4: '12mm 18mm' },

    colors: {
      // classic 的黑白灰层级：只在多处复用时才放这里，单点用色写在组件内
      ink: {
        DEFAULT: '#111', // 标题、bullet 点
        soft: '#333', // 正文
        faint: '#777', // 元信息、头像占位
        hint: '#888', // 联系行标签、标签行
      },
      rule: {
        DEFAULT: '#d4d4d4', // 版块标题下边线、头像描边
      },
      paper: '#ffffff', // 纸张底色
    },

    boxShadow: {
      paper: '0 12px 32px rgba(0, 0, 0, .12)',
    },

    letterSpacing: {
      title: '0.14em',
      name: '0.04em',
      role: '0.06em',
    },
  },

  shortcuts: [
    // ---------- 纸张 ----------
    // 一张 A4：尺寸 / 内边距 / 白底 / 裁切 / 打印分页。新模板必用。
    // 内容溢出直接裁掉，由作者控制内容量。
    {
      'a4-sheet':
        'w-a4 h-a4 shrink-0 p-a4 bg-paper overflow-hidden box-border print:[&:not(:last-child)]:break-after-page',
    },

    // ---------- 版块 ----------
    [
      'section-title',
      'pb-[5px] border-b border-rule text-base font-bold tracking-title text-gray-900 print:break-after-avoid print:break-inside-avoid',
    ],
    ['section-block', 'mt-[22px]'],

    // ---------- 条目 ----------
    ['section-item-block', 'mt-3'],

    // ---------- 内容 ----------
    // 项目符号用 before: 伪元素；400+ 条要点复用
    [
      'bullet',
      [
        'relative pl-3 text-xs text-ink-soft',
        'before:content-[""] before:absolute before:left-0 before:top-[0.72em]',
        'before:w-[3px] before:h-[3px] before:bg-ink',
      ].join(' '),
    ],
  ],
})
