// Minimal stand-in for the types of `react-native` and `react-native-svg`, used only to compile this package inside
// the monorepo, where React Native is not installed. It is not published: the built `.d.ts` files
// import the real packages. `npm run test:consumer-rn` compiles and renders the packed
// package against the real `react-native` and `react-native-svg`.
declare module 'react-native' {
  export const Platform: { OS: 'ios' | 'android' | 'web' | 'windows' | 'macos' }
}

declare module 'react-native-svg' {
  import type { Component, ReactNode } from 'react'

  export interface SvgProps {
    width?: number | string
    height?: number | string
    viewBox?: string
    color?: string
    title?: string
    fill?: string
    stroke?: string
    strokeWidth?: number | string
    strokeLinecap?: 'butt' | 'square' | 'round'
    strokeLinejoin?: 'miter' | 'bevel' | 'round'
    accessible?: boolean
    accessibilityLabel?: string
    accessibilityRole?: 'image' | 'none'
    accessibilityElementsHidden?: boolean
    importantForAccessibility?: 'auto' | 'yes' | 'no' | 'no-hide-descendants'
    'aria-label'?: string
    'aria-hidden'?: boolean
    testID?: string
    children?: ReactNode
  }
  export class Svg extends Component<SvgProps> {}
  export class Path extends Component<Record<string, unknown>> {}
  export class Circle extends Component<Record<string, unknown>> {}
  export class Rect extends Component<Record<string, unknown>> {}
  export class Line extends Component<Record<string, unknown>> {}
  export class Polyline extends Component<Record<string, unknown>> {}
  export class Ellipse extends Component<Record<string, unknown>> {}
}
