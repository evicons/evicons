// @vitest-environment jsdom
import { createRef, type ReactElement } from 'react'
import { render as rtlRender } from '@testing-library/react'
import { afterEach, expect, test } from 'vitest'
import { Platform } from 'react-native'
import { createEvIcon } from '../src/create-ev-icon.js'

const TestRing = createEvIcon('TestRing', 'test-ring', [
  ['circle', { cx: '12', cy: '12', r: '9' }],
  ['path', { d: 'M12 8v8', fill: 'currentColor' }],
])
afterEach(() => {
  ;(Platform as { OS: string }).OS = 'ios'
})

const propsOf = (el: Element) => JSON.parse(el.getAttribute('data-props')!) as Record<string, unknown>
const render = (el: ReactElement) => {
  const svg = rtlRender(el).container.firstElementChild!
  return { svg, props: propsOf(svg), children: [...svg.children].map((c) => ({ tag: c.tagName.toLowerCase(), props: propsOf(c) })) }
}

test('defaults', () => {
  const { svg, props, children } = render(<TestRing />)
  expect(svg.tagName.toLowerCase()).toBe('rn-svg')
  expect(props).toMatchObject({
    width: 24,
    height: 24,
    viewBox: '0 0 24 24',
    fill: 'none',
    stroke: 'currentColor',
    strokeWidth: 1.5,
    strokeLinecap: 'round',
    strokeLinejoin: 'round',
    color: '#000',
  })
  expect(children).toEqual([
    { tag: 'rn-circle', props: { cx: '12', cy: '12', r: '9' } },
    { tag: 'rn-path', props: { d: 'M12 8v8', fill: 'currentColor' } },
  ])
})

test('size, color, strokeWidth, passthrough, ref', () => {
  const ref = createRef<never>()
  const { svg, props } = render(<TestRing ref={ref} size={16} color="#16a34a" strokeWidth={2} testID="ring" />)
  expect(props).toMatchObject({ width: 16, height: 16, color: '#16a34a', strokeWidth: 2, testID: 'ring' })
  expect(ref.current).toBe(svg)
})

test('falsy props', () => {
  const { props } = render(<TestRing strokeWidth={0} size={undefined} />)
  expect(props).toMatchObject({ strokeWidth: 0, width: 24 })
})

test('fill colours the shapes that have no fill of their own', () => {
  const { props, children } = render(<TestRing fill="#16a34a" color="#fff" />)
  expect(props).toMatchObject({ fill: '#16a34a', color: '#fff', stroke: 'currentColor' })
  expect(children[1]!.props.fill).toBe('currentColor')
})

test('hidden from screen readers without a name', () => {
  const { props } = render(<TestRing />)
  expect(props).toMatchObject({ accessibilityElementsHidden: true, importantForAccessibility: 'no-hide-descendants' })
  expect(props).not.toHaveProperty('accessible')
  expect(props).not.toHaveProperty('accessibilityRole')
  expect(props).not.toHaveProperty('accessibilityLabel')
})

test('title names the icon as an image', () => {
  const { props } = render(<TestRing title="Charging" />)
  expect(props).toMatchObject({ accessible: true, accessibilityRole: 'image', accessibilityLabel: 'Charging' })
  expect(props).not.toHaveProperty('accessibilityElementsHidden')
  expect(props).not.toHaveProperty('importantForAccessibility')
  expect(props).not.toHaveProperty('title')
})

test('on the web the hidden state is aria-hidden and no native-only prop is passed', () => {
  ;(Platform as { OS: string }).OS = 'web'
  const hidden = render(<TestRing />).props
  expect(hidden['aria-hidden']).toBe(true)
  expect(hidden).not.toHaveProperty('accessibilityElementsHidden')
  expect(hidden).not.toHaveProperty('importantForAccessibility')
  const named = render(<TestRing title="Charging" />).props
  expect(named).toMatchObject({ accessibilityRole: 'image', accessibilityLabel: 'Charging' })
  expect(named).not.toHaveProperty('accessible')
  expect(named).not.toHaveProperty('aria-hidden')
})

test('accessibilityLabel and aria-label win over title', () => {
  expect(render(<TestRing title="T" accessibilityLabel="Label" />).props).toMatchObject({
    accessible: true,
    accessibilityRole: 'image',
    accessibilityLabel: 'Label',
  })
  expect(render(<TestRing title="T" aria-label="Aria" />).props).toMatchObject({
    accessible: true,
    accessibilityRole: 'image',
    accessibilityLabel: 'Aria',
    'aria-label': 'Aria',
  })
})

test('explicit accessibility props override', () => {
  const { props } = render(<TestRing title="T" accessible={false} accessibilityRole="none" />)
  expect(props).toMatchObject({ accessible: false, accessibilityRole: 'none' })
  expect(render(<TestRing importantForAccessibility="auto" />).props.importantForAccessibility).toBe('auto')
})

test('children come after the shapes', () => {
  const Extra = () => <i />
  const svg = rtlRender(
    <TestRing>
      <Extra />
    </TestRing>,
  ).container.firstElementChild!
  expect([...svg.children].map((c) => c.tagName.toLowerCase())).toEqual(['rn-circle', 'rn-path', 'i'])
})

test('absolute stroke scales the stroke for a numeric size', () => {
  const { props, children } = render(<TestRing size={48} absoluteStrokeWidth />)
  expect(props.strokeWidth).toBe(0.75)
  for (const c of children) expect(c.props).not.toHaveProperty('vectorEffect')
  expect(render(<TestRing size="12" strokeWidth="2" absoluteStrokeWidth />).props.strokeWidth).toBe(4)
})

test('absolute stroke falls back to the vector effect for other sizes', () => {
  const { props, children } = render(<TestRing size="100%" absoluteStrokeWidth />)
  expect(props).toMatchObject({ width: '100%', strokeWidth: 1.5 })
  for (const c of children) expect(c.props.vectorEffect).toBe('non-scaling-stroke')
})

test('no scaling by default', () => {
  const { props, children } = render(<TestRing size={48} />)
  expect(props.strokeWidth).toBe(1.5)
  for (const c of children) expect(c.props).not.toHaveProperty('vectorEffect')
})

test('display name', () => expect(TestRing.displayName).toBe('TestRing'))
