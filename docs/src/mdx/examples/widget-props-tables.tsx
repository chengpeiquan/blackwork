'use client'

import { PropsTable } from '../components/props-table'

export const WidgetLanguagePropsTable = () => (
  <PropsTable
    title="LanguageToggle"
    rows={[
      {
        name: 'options',
        type: 'LanguageToggleOption | LanguageToggleOption[]',
        required: true,
        description:
          'One option renders a button. An array renders a dropdown.',
        descriptionZh: '传入单个选项时显示按钮，传入数组时显示下拉菜单。',
      },
      {
        name: 'defaultValue',
        type: 'string',
        description: 'Current locale. Used to pick the trigger icon.',
        descriptionZh: '当前语言，用于选择触发器图标。',
      },
      {
        name: 'title',
        type: 'string',
        description: 'Tooltip on the trigger.',
        descriptionZh: '触发按钮的提示文字。',
      },
      {
        name: 'ariaLabel',
        type: 'string',
        description: 'Accessible name. Falls back to title.',
        descriptionZh: '无障碍名称，默认使用 title。',
      },
    ]}
  />
)

export const WidgetSocialPropsTable = () => (
  <PropsTable
    title="SocialLink"
    rows={[
      {
        name: 'type',
        type: '"github" | "x" | "twitter" | "instagram" | "zhihu" | "rss"',
        required: true,
        description: 'Built-in brand mark. Other types render nothing.',
        descriptionZh: '内置品牌图标，其他类型不会显示内容。',
      },
      {
        name: 'link',
        type: 'string',
        required: true,
        description: 'Destination URL. Opens in a new tab.',
        descriptionZh: '目标 URL，会在新标签页打开。',
      },
      {
        name: 'label',
        type: 'string',
        description: 'Tooltip. Defaults to the brand name.',
        descriptionZh: '提示文字，默认使用品牌名称。',
      },
      {
        name: 'ariaLabel',
        type: 'string',
        description: 'Accessible name. Defaults to Visit {label} in a new tab.',
        descriptionZh: '无障碍名称，默认是 Visit {label} in a new tab。',
      },
    ]}
  />
)

export const WidgetScrollPropsTable = () => (
  <PropsTable
    title="ScrollToTop"
    rows={[
      {
        name: 'title',
        type: 'string',
        description: 'Tooltip on the button.',
        descriptionZh: '按钮的提示文字。',
      },
      {
        name: 'ariaLabel',
        type: 'string',
        description: 'Accessible name for the icon-only button.',
        descriptionZh: '纯图标按钮的无障碍名称。',
      },
      {
        name: 'variant',
        type: 'Button variant',
        defaultValue: '"ghost"',
        description: 'Passed through to Button.',
        descriptionZh: '原样传给 Button。',
      },
    ]}
  />
)

export const WidgetSearchPropsTable = () => (
  <PropsTable
    title="SearchInput"
    rows={[
      {
        name: 'placeholder',
        type: 'string',
        defaultValue: '"Search..."',
        description: 'Native input placeholder.',
        descriptionZh: '输入框的占位文字。',
      },
      {
        name: 'inputRef',
        type: 'RefObject<HTMLInputElement>',
        description: 'Ref for the inner input.',
        descriptionZh: '内部 input 的 ref。',
      },
      {
        name: 'inputClassName',
        type: 'string',
        description: 'Classes for the inner input.',
        descriptionZh: '内部 input 元素的类名。',
      },
      {
        name: 'searchIconClassName',
        type: 'string',
        description: 'Classes for the search icon.',
        descriptionZh: '搜索图标的类名。',
      },
    ]}
  />
)

export const WidgetTypographyPropsTable = () => (
  <PropsTable
    title="Heading"
    rows={[
      {
        name: 'level',
        type: '1 | 2 | 3 | 4',
        defaultValue: '1',
        description: 'Renders h1 through h4 with the matching type scale.',
        descriptionZh: '显示 h1 至 h4，并使用对应的字号层级。',
      },
    ]}
  />
)
