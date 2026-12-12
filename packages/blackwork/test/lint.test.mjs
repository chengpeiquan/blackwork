import assert from 'node:assert/strict'
import { spawnSync } from 'node:child_process'
import {
  mkdir,
  mkdtemp,
  readFile,
  rm,
  symlink,
  writeFile,
} from 'node:fs/promises'
import { createRequire } from 'node:module'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import test from 'node:test'
import { fileURLToPath } from 'node:url'

const root = fileURLToPath(new URL('../', import.meta.url))
const basslint = join(root, '../../node_modules/.bin/basslint')

test('exports the same standalone plugin for import and require', async () => {
  const plugin = await import('blackwork/lint')
  const commonjs = createRequire(import.meta.url)('blackwork/lint')
  for (const entry of [plugin.default, commonjs]) {
    assert.equal(entry.meta.name, 'blackwork')
    assert.equal(typeof entry.rules['prefer-controls'].create, 'function')
  }
})

const checkControls = async (context, jsx, rule = 'error') => {
  const cwd = await mkdtemp(join(tmpdir(), 'blackwork-lint-'))
  context.after(() => rm(cwd, { recursive: true, force: true }))
  await mkdir(join(cwd, 'node_modules'))
  await symlink(root, join(cwd, 'node_modules/blackwork'), 'junction')
  const config = {
    jsPlugins: ['blackwork/lint'],
    rules: { 'blackwork/prefer-controls': rule },
  }
  await writeFile(join(cwd, '.oxlintrc.json'), JSON.stringify(config))
  const file = join(cwd, 'Example.tsx')
  await writeFile(file, `export const Example = () => (<>${jsx}</>)`)
  const result = spawnSync(basslint, ['--fix', 'Example.tsx'], {
    cwd,
    encoding: 'utf8',
  })
  assert.ifError(result.error)
  const output = result.stdout + result.stderr
  const messages = output
    .split('\n')
    .filter((line) => line.includes('blackwork(prefer-controls)'))
  return {
    status: result.status,
    messages,
    output,
    code: await readFile(file, 'utf8'),
  }
}

test('recommends the matching controls without autofixing native JSX', async (context) => {
  const result = await checkControls(
    context,
    `
    <button /><dialog /><select /><table /><textarea />
    <input /><input type="date" /><input type="radio" />
    <input type={'CHECKBOX'} /><input type={\`range\`} />
    <input type="submit" /><input type="reset" /><input type="button" />
  `,
  )
  assert.equal(result.status, 1, result.output)
  assert.equal(result.messages.length, 13, result.output)
  for (const component of [
    'Button',
    'Dialog',
    'Select',
    'Table',
    'Textarea',
    'Input',
    'RadioGroup with RadioGroupItem',
    'Checkbox',
    'Slider',
  ]) {
    assert.ok(
      result.output.includes(`Use Blackwork ${component} instead`),
      result.output,
    )
  }
  assert.match(result.code, /<select \/>/u)
})

test('skips components, hidden inputs, and indeterminate input types', async (context) => {
  const result = await checkControls(
    context,
    `
    <Select /><UI.button /><input type="hidden" /><input type={kind} />
    <input type="radio" {...props} /><input {...props} /><a href="/" />
  `,
  )
  assert.equal(result.status, 0, result.output)
})

test('limits native exceptions to the specified tags and input types', async (context) => {
  const result = await checkControls(
    context,
    '<select /><input type="date" /><input {...props} type="radio" />',
    ['error', { allow: ['select', 'input[type=date]'] }],
  )
  assert.equal(result.status, 1, result.output)
  assert.equal(result.messages.length, 1, result.output)
  assert.match(result.messages[0], /RadioGroup/u)
})
