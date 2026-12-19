import { useState } from 'react'
import { Pressable, StyleSheet, Text, View } from 'react-native'
import { Ionicons } from '@expo/vector-icons'
import { Controller, useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import AuthScreen from '../components/AuthScreen'
import Field from '../components/Field'
import Button from '../components/Button'
import Banner from '../components/Banner'
import { loginSchema } from '../lib/validation'
import { loginRequest } from '../api/auth'
import { useAuth } from '../context/AuthContext'
import { colors } from '../theme'

const USE_MOCK = process.env.EXPO_PUBLIC_USE_MOCK === 'true'

export default function LoginScreen({ navigation }) {
  const { signIn, continueAsGuest } = useAuth()
  const [serverError, setServerError] = useState('')
  const { control, handleSubmit, setValue, formState: { errors, isSubmitting } } = useForm({
    resolver: zodResolver(loginSchema), defaultValues: { identifier: '', password: '' },
  })

  const onSubmit = async (values) => {
    setServerError('')
    try {
      await signIn(await loginRequest(values)) // navigation switches to Home automatically
    } catch (e) {
      setServerError(e.message)
    }
  }

  return (
    <AuthScreen title="Welcome back" subtitle="Log in to continue your hostel search.">
      {serverError ? <Banner type="error" style={{ marginBottom: 16 }}>{serverError}</Banner> : null}

      <Controller control={control} name="identifier" render={({ field }) => (
        <Field label="Email or mobile number" icon="person-outline" placeholder="you@example.com or 98XXXXXXXX"
          keyboardType="email-address" autoComplete="username" value={field.value} onChangeText={field.onChange}
          onBlur={field.onBlur} error={errors.identifier?.message} />
      )} />
      <Controller control={control} name="password" render={({ field }) => (
        <Field label="Password" icon="lock-closed-outline" placeholder="Enter your password" secure autoComplete="current-password"
          value={field.value} onChangeText={field.onChange} onBlur={field.onBlur} error={errors.password?.message} />
      )} />

      <Pressable onPress={() => navigation.navigate('ForgotPassword')} style={{ alignSelf: 'flex-end', marginTop: -4, marginBottom: 18 }}>
        <Text style={s.link}>Forgot password?</Text>
      </Pressable>

      <Button title="Log in" loading={isSubmitting} onPress={handleSubmit(onSubmit)}
        icon={<Ionicons name="arrow-forward" size={18} color="#fff" />} />

      {USE_MOCK ? (
        <Pressable style={s.demo} onPress={() => { setValue('identifier', 'student@hostelsewa.com'); setValue('password', 'Password@123') }}>
          <Ionicons name="sparkles" size={14} color={colors.brand700} />
          <Text style={s.demoText}>Demo mode: fill student credentials</Text>
        </Pressable>
      ) : null}

      <View style={s.divider}><View style={s.line} /><Text style={s.or}>OR</Text><View style={s.line} /></View>

      <Button variant="outline" title="Browse hostels as guest" onPress={continueAsGuest}
        icon={<Ionicons name="search-outline" size={18} color={colors.text} />} />

      <View style={s.trust}>
        <Ionicons name="shield-checkmark" size={16} color={colors.success} />
        <Text style={s.trustText}>Only admin-verified hostels are shown to students</Text>
      </View>

      <View style={s.bottom}>
        <Text style={{ color: colors.muted, fontSize: 14.5 }}>New to Hostel Sewa? </Text>
        <Pressable onPress={() => navigation.navigate('Register')}><Text style={[s.link, { fontSize: 14.5 }]}>Create account</Text></Pressable>
      </View>
    </AuthScreen>
  )
}
const s = StyleSheet.create({
  link: { color: colors.brand600, fontWeight: '700', fontSize: 13.5 },
  demo: { marginTop: 12, flexDirection: 'row', gap: 6, alignItems: 'center', justifyContent: 'center', paddingVertical: 11, borderRadius: 12, borderWidth: 1, borderStyle: 'dashed', borderColor: colors.brand200, backgroundColor: colors.brand50 },
  demoText: { color: colors.brand700, fontWeight: '700', fontSize: 12.5 },
  divider: { flexDirection: 'row', alignItems: 'center', gap: 12, marginVertical: 20 },
  line: { flex: 1, height: 1, backgroundColor: colors.line },
  or: { color: colors.faint, fontSize: 12, fontWeight: '700' },
  trust: { flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 6, marginTop: 20 },
  trustText: { fontSize: 12.5, color: colors.muted },
  bottom: { flexDirection: 'row', justifyContent: 'center', marginTop: 22 },
})
