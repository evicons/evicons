// Type-checked against the real `react-native` and `react-native-svg`, then bundled with
// `react-native-web` and rendered to markup by tools/test-consumer-rn.ts.
import { createRef } from 'react'
import { renderToStaticMarkup } from 'react-dom/server'
import { View } from 'react-native'
import type { Svg } from 'react-native-svg'
import { MarkerAc, PlugType2, StatusAvailable, type EvIconComponent, type EvIconProps } from '@evicons/react-native'
import ChargingStation from '@evicons/react-native/icons/charging-station'

const ref = createRef<Svg>()
const props: EvIconProps = { size: 20, color: '#16a34a', strokeWidth: 2, testID: 'plug', onLayout: () => {} }
const Icon: EvIconComponent = ChargingStation

// @ts-expect-error unknown props are rejected
const wrong = <PlugType2 nope="x" />
void wrong

console.log(
  renderToStaticMarkup(
    <View>
      <PlugType2 ref={ref} {...props} title="Type 2" />
      <StatusAvailable size={48} absoluteStrokeWidth style={{ margin: 4 }} />
      <MarkerAc fill="#16a34a" color="#fff" accessibilityLabel="AC charger" />
      <Icon />
    </View>,
  ),
)
