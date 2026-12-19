import { useRef } from 'react'
import { Pressable, StyleSheet, Text, TextInput, View } from 'react-native'
import { colors, radius } from '../theme'

// One hidden input + 6 visible boxes. Supports paste and the Android/iOS SMS autofill suggestion.
export default function OtpInput({ value, onChange, length = 6, error }) {
  const ref = useRef(null)
  return (
    <Pressable onPress={() => ref.current?.focus()}>
      <View style={{ flexDirection: 'row', justifyContent: 'space-between' }}>
        {Array.from({ length }).map((_, i) => {
          const active = i === value.length
          return (
            <View key={i} style={[s.box, active && s.active, !!error && s.err, value[i] && s.filled]}>
              <Text style={s.digit}>{value[i] || ''}</Text>
            </View>
          )
        })}
      </View>
      <TextInput
        ref={ref} value={value} autoFocus keyboardType="number-pad" maxLength={length}
        textContentType="oneTimeCode" autoComplete="sms-otp"
        onChangeText={(t) => onChange(t.replace(/\D/g, '').slice(0, length))}
        style={{ position: 'absolute', opacity: 0, height: 1, width: 1 }}
      />
    </Pressable>
  )
}
const s = StyleSheet.create({
  box: { width: 46, height: 56, borderRadius: radius.md, borderWidth: 1.5, borderColor: colors.line, alignItems: 'center', justifyContent: 'center', backgroundColor: '#fff' },
  active: { borderColor: colors.brand500, backgroundColor: colors.brand50 },
  filled: { borderColor: colors.brand200, backgroundColor: colors.brand50 },
  err: { borderColor: colors.danger, backgroundColor: colors.dangerBg },
  digit: { fontSize: 22, fontWeight: '800', color: colors.ink },
})
