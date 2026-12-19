import { useState } from 'react'
import { Pressable, Text, View } from 'react-native'
import { Ionicons } from '@expo/vector-icons'
import { Controller, useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import AuthScreen from '../components/AuthScreen'
import Field from '../components/Field'
import Button from '../components/Button'
import Banner from '../components/Banner'
import { forgotSchema } from '../lib/validation'
import { forgotRequest } from '../api/auth'
import { colors } from '../theme'

export default function ForgotPasswordScreen({ navigation }) {
  const [sent, setSent] = useState(false)
  const [error, setError] = useState('')
  const { control, handleSubmit, formState: { errors, isSubmitting } } = useForm({
    resolver: zodResolver(forgotSchema), defaultValues: { identifier: '' },
  })
  const onSubmit = async (values) => {
    setError('')
    try { await forgotRequest(values); setSent(true) } catch (e) { setError(e.message) }
  }

  return (
    <AuthScreen compact title={sent ? 'Check your messages' : 'Reset your password'}
      subtitle={sent ? 'If an account exists, we have sent you a reset link or code.' : 'Enter your email or mobile number and we will send you a way to reset it.'}>
      {sent ? (
        <View style={{ alignItems: 'center', gap: 16 }}>
          <View style={{ width: 72, height: 72, borderRadius: 22, backgroundColor: colors.successBg, alignItems: 'center', justifyContent: 'center' }}>
            <Ionicons name="mail-open-outline" size={34} color={colors.success} />
          </View>
          <Button title="Back to log in" onPress={() => navigation.navigate('Login')} style={{ alignSelf: 'stretch' }} />
        </View>
      ) : (
        <>
          {error ? <Banner type="error" style={{ marginBottom: 16 }}>{error}</Banner> : null}
          <Controller control={control} name="identifier" render={({ field }) => (
            <Field label="Email or mobile number" icon="person-outline" placeholder="you@example.com or 98XXXXXXXX" keyboardType="email-address"
              value={field.value} onChangeText={field.onChange} onBlur={field.onBlur} error={errors.identifier?.message} />
          )} />
          <Button title="Send reset link" loading={isSubmitting} onPress={handleSubmit(onSubmit)} />
          <Pressable onPress={() => navigation.goBack()} style={{ marginTop: 20, alignItems: 'center' }}>
            <Text style={{ color: colors.brand600, fontWeight: '700' }}>Back to log in</Text>
          </Pressable>
        </>
      )}
    </AuthScreen>
  )
}
