// Test double for `react-native-svg`: every component renders a DOM element that carries its
// props as JSON, so that the tests can read exactly what the icon passes on.
import { createElement, forwardRef, type ReactNode } from 'react'

const double = (tag: string) =>
  forwardRef<HTMLElement, { children?: ReactNode }>(function Double({ children, ...props }, ref) {
    return createElement(`rn-${tag}`, { ref, 'data-props': JSON.stringify(props) }, children)
  })

export const Svg = double('svg')
export const Path = double('path')
export const Circle = double('circle')
export const Rect = double('rect')
export const Line = double('line')
export const Polyline = double('polyline')
export const Ellipse = double('ellipse')
