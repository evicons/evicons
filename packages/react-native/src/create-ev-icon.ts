import { createElement, forwardRef, type ComponentType } from 'react'
import { Platform } from 'react-native'
import { Circle, Ellipse, Line, Path, Polyline, Rect, Svg } from 'react-native-svg'
import type { EvIconComponent, EvIconProps, IconNode } from './types.js'

const SHAPES: Record<IconNode[number][0], ComponentType<any>> = {
  path: Path,
  circle: Circle,
  rect: Rect,
  line: Line,
  polyline: Polyline,
  ellipse: Ellipse,
}

// `fileName` is unused here; the signature is shared with @evicons/react and @evicons/vue,
// so that all three packages are built from the same generated icon modules.
export function createEvIcon(displayName: string, _fileName: string, node: IconNode): EvIconComponent {
  const Icon = forwardRef<Svg, EvIconProps>(function EvIcon(props, ref) {
    const { size, color, strokeWidth, absoluteStrokeWidth = false, title, children, ...rest } = props
    const px = size ?? 24
    const width = strokeWidth ?? 1.5

    // A numeric size lets the stroke be scaled exactly; other sizes (such as "100%") fall back to
    // the SVG vector effect, which react-native-svg supports on the shapes.
    const scale = absoluteStrokeWidth && Number(px) > 0 ? 24 / Number(px) : undefined
    const scaled = scale !== undefined && Number.isFinite(Number(width) * scale)
    const vectorEffect = absoluteStrokeWidth && !scaled

    // On iOS and Android react-native-svg hands the classic accessibility props to the native view.
    // Its web implementation only maps the label and the role, so the hidden state is ARIA there.
    const label = rest.accessibilityLabel ?? rest['aria-label'] ?? title
    const web = Platform.OS === 'web'
    const accessibility =
      label != null
        ? { ...(web ? null : { accessible: true }), accessibilityRole: 'image' as const, accessibilityLabel: label }
        : web
          ? { 'aria-hidden': true }
          : { accessibilityElementsHidden: true, importantForAccessibility: 'no-hide-descendants' as const }

    return createElement(
      Svg,
      {
        width: px,
        height: px,
        viewBox: '0 0 24 24',
        fill: 'none',
        stroke: 'currentColor',
        strokeWidth: scaled ? Number(width) * scale! : width,
        strokeLinecap: 'round',
        strokeLinejoin: 'round',
        color: color ?? '#000',
        ref,
        ...accessibility,
        ...rest,
      },
      ...node.map(([tag, attrs], i) =>
        createElement(SHAPES[tag], vectorEffect ? { key: i, ...attrs, vectorEffect: 'non-scaling-stroke' } : { key: i, ...attrs }),
      ),
      children,
    )
  })
  Icon.displayName = displayName
  return Icon
}
