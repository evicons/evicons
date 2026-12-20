import type { ForwardRefExoticComponent, RefAttributes } from 'react'
import type { Svg, SvgProps } from 'react-native-svg'

// Mirrored from tools/ on purpose: this package must stay self-contained.
export type IconNode = Array<
  [tag: 'path' | 'circle' | 'rect' | 'line' | 'polyline' | 'ellipse', attrs: Record<string, string>]
>

export interface EvIconProps extends Omit<SvgProps, 'title' | 'strokeWidth'> {
  /** Width and height. Default 24. */
  size?: number | string
  /** Colour of the strokes and of the solid bolt. Default `#000`. */
  color?: SvgProps['color']
  /** Stroke width. Default 1.5. */
  strokeWidth?: number | string
  /** Keep the stroke at `strokeWidth` points regardless of icon size. Default false. */
  absoluteStrokeWidth?: boolean
  /** Accessible name, read by screen readers as the label of an image. */
  title?: string
}

export type EvIconComponent = ForwardRefExoticComponent<EvIconProps & RefAttributes<Svg>>
