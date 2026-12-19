import { KeyboardAvoidingView, Platform, ScrollView, StyleSheet, Text, View } from 'react-native'
import { LinearGradient } from 'expo-linear-gradient'
import { Ionicons } from '@expo/vector-icons'
import { SafeAreaView } from 'react-native-safe-area-context'
import { colors, radius } from '../theme'

// Gradient header + white sheet. Used by every auth screen so they all look the same.
export default function AuthScreen({ title, subtitle, children, compact, headerExtra }) {
  return (
    <View style={{ flex: 1, backgroundColor: colors.brand600 }}>
      <LinearGradient colors={[colors.brand900, colors.brand600, colors.brand500]} start={{ x: 0, y: 0 }} end={{ x: 1, y: 1 }} style={StyleSheet.absoluteFill} />
      <SafeAreaView edges={['top']} style={{ flex: 1 }}>
        <KeyboardAvoidingView style={{ flex: 1 }} behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
          <View style={[s.header, compact && { paddingBottom: 18 }]}>
            <View style={s.logoRow}>
              <View style={s.logo}><Ionicons name="bed-outline" size={22} color="#fff" /></View>
              <Text style={s.brand}>Hostel <Text style={{ color: colors.mint }}>Sewa</Text></Text>
            </View>
            {!compact && <Text style={s.tag}>Find a verified hostel near your college</Text>}
            {headerExtra}
          </View>
          <ScrollView style={s.sheet} contentContainerStyle={s.sheetContent} keyboardShouldPersistTaps="handled" showsVerticalScrollIndicator={false}>
            <Text style={s.title}>{title}</Text>
            {subtitle ? <Text style={s.subtitle}>{subtitle}</Text> : null}
            <View style={{ marginTop: 20 }}>{children}</View>
          </ScrollView>
        </KeyboardAvoidingView>
      </SafeAreaView>
    </View>
  )
}
const s = StyleSheet.create({
  header: { paddingHorizontal: 24, paddingTop: 18, paddingBottom: 30 },
  logoRow: { flexDirection: 'row', alignItems: 'center', gap: 10 },
  logo: { width: 40, height: 40, borderRadius: 12, backgroundColor: 'rgba(255,255,255,0.18)', alignItems: 'center', justifyContent: 'center' },
  brand: { fontSize: 22, fontWeight: '800', color: '#fff' },
  tag: { marginTop: 14, fontSize: 15, color: 'rgba(255,255,255,0.85)', lineHeight: 21 },
  sheet: { flex: 1, backgroundColor: '#fff', borderTopLeftRadius: radius.xl, borderTopRightRadius: radius.xl },
  sheetContent: { padding: 24, paddingBottom: 48 },
  title: { fontSize: 26, fontWeight: '800', color: colors.ink },
  subtitle: { marginTop: 6, fontSize: 14.5, color: colors.muted, lineHeight: 20 },
})
