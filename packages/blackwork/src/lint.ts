interface AttributeValue {
  type: string
  value?: unknown
  expression?: AttributeValue
  quasis?: { value: { cooked: string | null } }[]
}

interface OpeningElement {
  name: { type: string; name?: string }
  attributes: {
    type: string
    name?: { name: string }
    value?: AttributeValue | null
  }[]
}

interface RuleContext {
  options: readonly unknown[]
  report: (diagnostic: { node: OpeningElement; message: string }) => void
}

const controls = new Map([
  ['button', 'Button'],
  ['dialog', 'Dialog'],
  ['select', 'Select'],
  ['table', 'Table'],
  ['textarea', 'Textarea'],
])

const inputControls = new Map([
  ['button', 'Button'],
  ['submit', 'Button'],
  ['reset', 'Button'],
  ['checkbox', 'Checkbox'],
  ['radio', 'RadioGroup with RadioGroupItem'],
  ['range', 'Slider'],
])

const getInputType = ({ attributes }: OpeningElement) => {
  for (let index = attributes.length - 1; index >= 0; index--) {
    const attribute = attributes[index]
    if (attribute.type === 'JSXSpreadAttribute') return null
    if (attribute.name?.name !== 'type') continue

    const value = attribute.value?.expression ?? attribute.value
    if (value?.type === 'TemplateLiteral' && value.quasis?.length === 1) {
      return value.quasis[0].value.cooked?.toLowerCase() ?? null
    }
    return typeof value?.value === 'string' ? value.value.toLowerCase() : null
  }
  return 'text'
}

const preferControls = {
  meta: {
    type: 'suggestion' as const,
    docs: {
      description: 'Prefer Blackwork components for native JSX controls.',
    },
    schema: [
      {
        type: 'object' as const,
        properties: {
          allow: {
            type: 'array' as const,
            items: { type: 'string' as const },
            uniqueItems: true,
          },
        },
        additionalProperties: false,
      },
    ],
  },
  create(context: RuleContext) {
    const [options] = context.options
    const allowed = new Set<string>(
      options &&
        typeof options === 'object' &&
        'allow' in options &&
        Array.isArray(options.allow)
        ? options.allow
        : [],
    )
    return {
      JSXOpeningElement(node: OpeningElement) {
        const tag = node.name.name
        if (node.name.type !== 'JSXIdentifier' || !tag || allowed.has(tag)) {
          return
        }

        let component = controls.get(tag)
        let control = `<${tag}>`
        if (tag === 'input') {
          const type = getInputType(node)
          if (
            type === null ||
            type === 'hidden' ||
            allowed.has(`input[type=${type}]`)
          ) {
            return
          }
          component = inputControls.get(type) ?? 'Input'
          control = `<input type="${type}">`
        }
        if (component) {
          context.report({
            node,
            message: `Use Blackwork ${component} instead of native ${control}.`,
          })
        }
      },
    }
  },
}

export default {
  meta: { name: 'blackwork' },
  rules: { 'prefer-controls': preferControls },
}
