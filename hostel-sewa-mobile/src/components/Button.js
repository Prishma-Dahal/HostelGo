import { ActivityIndicator, Pressable, StyleSheet, Text } from 'react-native'
import { colors, radius } from '../theme'

export default function Button({ title, onPress, loading, variant = 'primary', icon, disabled, style }) {
  const primary = variant === 'primary'
  return (
    <Pressable
      onPress={onPress} disabled={loading || disabled}
      style={({ pressed }) => [s.base, primary ? s.primary : s.outline, (pressed || disabled) && { opacity: 0.85 }, style]}
    >
      {loading ? <ActivityIndicator color={primary ? '#fff' : colors.brand600} /> : (
        <>
          <Text style={[s.text, { color: primary ? '#fff' : colors.text }]}>{title}</Text>
          {icon}
        </>
      )}
    </Pressable>
  )
}
const s = StyleSheet.create({
  base: { height: 52, borderRadius: radius.md, flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 8, paddingHorizontal: 18 },
  primary: { backgroundColor: colors.brand600, shadowColor: colors.brand600, shadowOpacity: 0.3, shadowRadius: 12, shadowOffset: { width: 0, height: 6 }, elevation: 4 },
  outline: { backgroundColor: '#fff', borderWidth: 1.5, borderColor: colors.line },
  text: { fontSize: 15.5, fontWeight: '700' },
})
