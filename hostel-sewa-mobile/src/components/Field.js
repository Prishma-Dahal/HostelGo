import { forwardRef, useState } from 'react'
import { Pressable, StyleSheet, Text, TextInput, View } from 'react-native'
import { Ionicons } from '@expo/vector-icons'
import { colors, radius } from '../theme'

// Works with react-hook-form's <Controller>: pass value/onChangeText/onBlur/error.
const Field = forwardRef(function Field({ label, icon, error, hint, secure, style, ...props }, ref) {
  const [focus, setFocus] = useState(false)
  const [hidden, setHidden] = useState(!!secure)
  return (
    <View style={[{ marginBottom: 16 }, style]}>
      {label ? <Text style={s.label}>{label}</Text> : null}
      <View style={[s.box, focus && s.focus, !!error && s.err]}>
        {icon ? <Ionicons name={icon} size={19} color={focus ? colors.brand600 : colors.faint} /> : null}
        <TextInput
          ref={ref} placeholderTextColor={colors.faint} style={s.input}
          secureTextEntry={hidden} autoCapitalize="none"
          onFocus={() => setFocus(true)}
          {...props}
          onBlur={(e) => { setFocus(false); props.onBlur && props.onBlur(e) }}
        />
        {secure ? (
          <Pressable onPress={() => setHidden((h) => !h)} hitSlop={10}>
            <Ionicons name={hidden ? 'eye-outline' : 'eye-off-outline'} size={20} color={colors.faint} />
          </Pressable>
        ) : null}
      </View>
      {error ? <Text style={s.errText}>{error}</Text> : hint ? <Text style={s.hint}>{hint}</Text> : null}
    </View>
  )
})
export default Field

const s = StyleSheet.create({
  label: { fontSize: 13.5, fontWeight: '600', color: colors.text, marginBottom: 6 },
  box: { flexDirection: 'row', alignItems: 'center', gap: 10, height: 52, borderRadius: radius.md, borderWidth: 1.5, borderColor: colors.line, backgroundColor: '#fff', paddingHorizontal: 14 },
  focus: { borderColor: colors.brand500, backgroundColor: colors.brand50 },
  err: { borderColor: colors.danger, backgroundColor: colors.dangerBg },
  input: { flex: 1, fontSize: 15.5, color: colors.ink, height: '100%', outlineStyle: 'none' },
  errText: { marginTop: 5, fontSize: 12.5, color: colors.danger, fontWeight: '500' },
  hint: { marginTop: 5, fontSize: 12.5, color: colors.muted },
})
