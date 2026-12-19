import { useState } from 'react'
import { Pressable, StyleSheet, Text, View } from 'react-native'
import { Ionicons } from '@expo/vector-icons'
import { Controller, useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import AuthScreen from '../components/AuthScreen'
import Field from '../components/Field'
import Button from '../components/Button'
import Banner from '../components/Banner'
import PasswordStrength from '../components/PasswordStrength'
import { formatDobInput, getAge, registerSchema, stepFields } from '../lib/validation'
import { registerRequest } from '../api/auth'
import { colors, radius } from '../theme'

const GENDERS = [
  { id: 'male', label: 'Male', icon: 'male' },
  { id: 'female', label: 'Female', icon: 'female' },
  { id: 'other', label: 'Other', icon: 'person' },
]

function Steps({ step }) {
  return (
    <View style={{ flexDirection: 'row', gap: 8, marginTop: 16 }}>
      {['Account', 'About you'].map((l, i) => (
        <View key={l} style={{ flex: 1 }}>
          <View style={{ height: 4, borderRadius: 2, backgroundColor: i <= step ? colors.mint : 'rgba(255,255,255,0.3)' }} />
          <Text style={{ marginTop: 5, fontSize: 12, fontWeight: '700', color: i <= step ? '#fff' : 'rgba(255,255,255,0.6)' }}>{i + 1}. {l}</Text>
        </View>
      ))}
    </View>
  )
}

export default function RegisterScreen({ navigation }) {
  const [step, setStep] = useState(0)
  const [serverError, setServerError] = useState('')
  const { control, handleSubmit, watch, trigger, formState: { errors, isSubmitting } } = useForm({
    resolver: zodResolver(registerSchema), mode: 'onTouched',
    defaultValues: {
      fullName: '', email: '', phone: '', password: '', confirmPassword: '', dob: '', gender: undefined,
      college: '', guardianName: '', guardianPhone: '', acceptTerms: false,
    },
  })
  const v = watch()
  const age = getAge(v.dob)
  const isMinor = age !== null && age < 18

  const next = async () => { if (await trigger(stepFields[0])) setStep(1) }

  const onSubmit = async (values) => {
    setServerError('')
    try {
      const { pendingId } = await registerRequest(values)
      // never pass the password to the next screen
      navigation.navigate('VerifyOtp', {
        pendingId,
        values: { fullName: values.fullName, email: values.email, phone: values.phone, college: values.college },
      })
    } catch (e) {
      setServerError(e.message)
      setStep(0)
    }
  }

  const text = (name, props) => (
    <Controller control={control} name={name} render={({ field }) => (
      <Field value={field.value} onChangeText={field.onChange} onBlur={field.onBlur} error={errors[name]?.message} {...props} />
    )} />
  )

  return (
    <AuthScreen compact title={step === 0 ? 'Create your account' : 'Tell us about you'}
      subtitle={step === 0 ? 'Find safe, verified hostels near your college.' : 'This helps us show suitable hostels and keep you safe.'}
      headerExtra={<Steps step={step} />}>
      {serverError ? <Banner type="error" style={{ marginBottom: 16 }}>{serverError}</Banner> : null}

      {step === 0 && (
        <>
          {text('fullName', { label: 'Full name', icon: 'person-outline', placeholder: 'As on your ID', autoCapitalize: 'words' })}
          {text('email', { label: 'Email', icon: 'mail-outline', placeholder: 'you@example.com', keyboardType: 'email-address', autoComplete: 'email' })}
          {text('phone', { label: 'Mobile number', icon: 'call-outline', placeholder: '98XXXXXXXX', keyboardType: 'number-pad', maxLength: 10, hint: 'We will send a 6-digit code to verify it.' })}
          {text('password', { label: 'Password', icon: 'lock-closed-outline', placeholder: 'Create a strong password', secure: true })}
          <PasswordStrength value={v.password} />
          {text('confirmPassword', { label: 'Confirm password', icon: 'lock-closed-outline', placeholder: 'Re-enter your password', secure: true })}
          <Button title="Continue" onPress={next} icon={<Ionicons name="arrow-forward" size={18} color="#fff" />} />
        </>
      )}

      {step === 1 && (
        <>
          <Controller control={control} name="dob" render={({ field }) => (
            <Field label="Date of birth" icon="calendar-outline" placeholder="DD/MM/YYYY" keyboardType="number-pad" maxLength={10}
              value={field.value} onChangeText={(t) => field.onChange(formatDobInput(t))} onBlur={field.onBlur}
              hint={age !== null && age >= 0 && age < 120 ? `You are ${age} years old.` : undefined} error={errors.dob?.message} />
          )} />

          {/* Minor flow (supervisor feedback): guardian details are required under 18 */}
          {isMinor && (
            <View style={s.guardian}>
              <Banner type="warn" style={{ backgroundColor: 'transparent', padding: 0, marginBottom: 14 }}>
                You are under 18, so we need a parent or guardian contact for your safety.
              </Banner>
              {text('guardianName', { label: 'Guardian name', icon: 'people-outline', placeholder: 'Parent or guardian', autoCapitalize: 'words' })}
              {text('guardianPhone', { label: 'Guardian mobile', icon: 'call-outline', placeholder: '98XXXXXXXX', keyboardType: 'number-pad', maxLength: 10, style: { marginBottom: 4 } })}
            </View>
          )}

          <Text style={s.label}>Gender</Text>
          <Controller control={control} name="gender" render={({ field }) => (
            <View style={{ flexDirection: 'row', gap: 10 }}>
              {GENDERS.map((g) => {
                const on = field.value === g.id
                return (
                  <Pressable key={g.id} onPress={() => field.onChange(g.id)} style={[s.chip, on && s.chipOn]}>
                    <Ionicons name={g.icon} size={16} color={on ? '#fff' : colors.muted} />
                    <Text style={[s.chipText, on && { color: '#fff' }]}>{g.label}</Text>
                  </Pressable>
                )
              })}
            </View>
          )} />
          {errors.gender ? <Text style={s.err}>{errors.gender.message}</Text> : <Text style={s.hint}>Used to show boys, girls or mixed hostels only.</Text>}

          <View style={{ height: 16 }} />
          {text('college', { label: 'College or workplace', icon: 'school-outline', placeholder: 'e.g. Islington College', autoCapitalize: 'words' })}

          <Controller control={control} name="acceptTerms" render={({ field }) => (
            <Pressable onPress={() => field.onChange(!field.value)} style={{ flexDirection: 'row', gap: 10, alignItems: 'flex-start' }}>
              <Ionicons name={field.value ? 'checkbox' : 'square-outline'} size={22} color={field.value ? colors.brand600 : colors.faint} />
              <Text style={{ flex: 1, fontSize: 13.5, color: colors.text, lineHeight: 19 }}>
                I agree to the <Text style={s.linkText}>Terms of Use</Text> and <Text style={s.linkText}>Privacy Policy</Text>.
              </Text>
            </Pressable>
          )} />
          {errors.acceptTerms ? <Text style={[s.err, { marginTop: 6 }]}>{errors.acceptTerms.message}</Text> : null}

          <View style={{ flexDirection: 'row', gap: 12, marginTop: 22 }}>
            <Button variant="outline" title="Back" onPress={() => setStep(0)} />
            <Button style={{ flex: 1 }} title="Create account" loading={isSubmitting} onPress={handleSubmit(onSubmit)} />
          </View>
        </>
      )}

      <View style={s.bottom}>
        <Text style={{ color: colors.muted, fontSize: 14.5 }}>Already have an account? </Text>
        <Pressable onPress={() => navigation.navigate('Login')}><Text style={[s.linkText, { fontSize: 14.5 }]}>Log in</Text></Pressable>
      </View>
    </AuthScreen>
  )
}
const s = StyleSheet.create({
  label: { fontSize: 13.5, fontWeight: '600', color: colors.text, marginBottom: 8 },
  chip: { flex: 1, height: 48, borderRadius: radius.md, borderWidth: 1.5, borderColor: colors.line, flexDirection: 'row', gap: 6, alignItems: 'center', justifyContent: 'center' },
  chipOn: { backgroundColor: colors.brand600, borderColor: colors.brand600 },
  chipText: { fontSize: 14, fontWeight: '700', color: colors.text },
  guardian: { backgroundColor: colors.warnBg, borderColor: colors.warnLine, borderWidth: 1, borderRadius: radius.lg, padding: 14, marginBottom: 16 },
  err: { marginTop: 5, fontSize: 12.5, color: colors.danger, fontWeight: '500' },
  hint: { marginTop: 5, fontSize: 12.5, color: colors.muted },
  linkText: { color: colors.brand600, fontWeight: '700' },
  bottom: { flexDirection: 'row', justifyContent: 'center', marginTop: 24 },
})
