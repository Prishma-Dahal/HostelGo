import { StyleSheet, Text, View } from 'react-native'
import { Ionicons } from '@expo/vector-icons'
import { passwordRules } from '../lib/validation'
import { colors } from '../theme'

const LEVELS = [
  { label: 'Too weak', color: '#EF4444' }, { label: 'Weak', color: '#F97316' }, { label: 'Fair', color: '#EAB308' },
  { label: 'Good', color: '#22C55E' }, { label: 'Strong', color: '#059669' },
]
export default function PasswordStrength({ value = '' }) {
  if (!value) return null
  const passed = passwordRules.filter((r) => r.test(value)).length
  const level = LEVELS[Math.max(0, passed - 1)]
  return (
    <View style={{ marginTop: -6, marginBottom: 16 }}>
      <View style={{ flexDirection: 'row', gap: 4 }}>
        {passwordRules.map((_, i) => <View key={i} style={[s.seg, { backgroundColor: i < passed ? level.color : colors.line }]} />)}
      </View>
      <Text style={{ marginTop: 6, fontSize: 12, fontWeight: '700', color: level.color }}>{level.label}</Text>
      <View style={{ marginTop: 6, gap: 3 }}>
        {passwordRules.map((r) => {
          const ok = r.test(value)
          return (
            <View key={r.id} style={{ flexDirection: 'row', alignItems: 'center', gap: 6 }}>
              <Ionicons name={ok ? 'checkmark-circle' : 'ellipse-outline'} size={14} color={ok ? colors.success : colors.faint} />
              <Text style={{ fontSize: 12, color: ok ? colors.success : colors.muted }}>{r.label}</Text>
            </View>
          )
        })}
      </View>
    </View>
  )
}
const s = StyleSheet.create({ seg: { flex: 1, height: 5, borderRadius: 3 } })
