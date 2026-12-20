// Test double for `react-native`: the tests switch `Platform.OS` to check the web branch;
// `View` and `Text` let the documentation examples render.
import { createElement, type ReactNode } from 'react'

export const Platform: { OS: string } = { OS: 'ios' }
export const View = ({ children }: { children?: ReactNode }) => createElement('rn-view', null, children)
export const Text = ({ children }: { children?: ReactNode }) => createElement('rn-text', null, children)
