import { Text, View } from 'react-native'
import { Ionicons } from '@expo/vector-icons'
import { colors, radius } from '../theme'

const T = {
  error: { bg: colors.dangerBg, fg: colors.danger, icon: 'alert-circle' },
  info: { bg: colors.brand50, fg: colors.brand700, icon: 'shield-checkmark' },
  warn: { bg: colors.warnBg, fg: colors.warn, icon: 'people' },
  success: { bg: colors.successBg, fg: colors.success, icon: 'checkmark-circle' },
}
export default function Banner({ type = 'info', children, style }) {
  const t = T[type]
  return (
    <View style={[{ flexDirection: 'row', gap: 10, backgroundColor: t.bg, borderRadius: radius.md, padding: 13, alignItems: 'flex-start' }, style]}>
      <Ionicons name={t.icon} size={19} color={t.fg} style={{ marginTop: 1 }} />
      <Text style={{ flex: 1, color: t.fg, fontSize: 13.5, lineHeight: 19, fontWeight: '500' }}>{children}</Text>
    </View>
  )
}
