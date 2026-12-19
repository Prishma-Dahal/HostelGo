import { useEffect, useState } from 'react'
import { Pressable, Text, View } from 'react-native'
import { Ionicons } from '@expo/vector-icons'
import AuthScreen from '../components/AuthScreen'
import OtpInput from '../components/OtpInput'
import Button from '../components/Button'
import Banner from '../components/Banner'
import { MOCK_OTP, resendOtpRequest, verifyOtpRequest } from '../api/auth'
import { useAuth } from '../context/AuthContext'
import { colors } from '../theme'

const USE_MOCK = process.env.EXPO_PUBLIC_USE_MOCK === 'true'

export default function VerifyOtpScreen({ route, navigation }) {
  const { pendingId, values } = route.params
  const { signIn } = useAuth()
  const [otp, setOtp] = useState('')
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)
  const [seconds, setSeconds] = useState(30)

  useEffect(() => {
    if (seconds <= 0) return
    const t = setTimeout(() => setSeconds((s) => s - 1), 1000)
    return () => clearTimeout(t)
  }, [seconds])

  const verify = async () => {
    if (otp.length !== 6) return setError('Enter the 6-digit code.')
    setError(''); setLoading(true)
    try {
      await signIn(await verifyOtpRequest({ pendingId, otp, values }))
    } catch (e) {
      setError(e.message); setLoading(false)
    }
  }
  const resend = async () => {
    setSeconds(30); setOtp(''); setError('')
    try { await resendOtpRequest({ pendingId }) } catch (e) { setError(e.message) }
  }

  return (
    <AuthScreen compact title="Verify your number" subtitle={`We sent a 6-digit code to +977 ${values.phone}. Enter it below.`}>
      <OtpInput value={otp} onChange={(t) => { setOtp(t); setError('') }} error={error} />
      {error ? <Text style={{ color: colors.danger, marginTop: 10, fontSize: 13, fontWeight: '500' }}>{error}</Text> : null}

      {USE_MOCK ? <Banner type="info" style={{ marginTop: 18 }}>Demo mode: the code is {MOCK_OTP}.</Banner> : null}

      <View style={{ marginTop: 24 }}>
        <Button title="Verify and continue" loading={loading} onPress={verify} icon={<Ionicons name="checkmark" size={18} color="#fff" />} />
      </View>

      <View style={{ flexDirection: 'row', justifyContent: 'center', marginTop: 22 }}>
        {seconds > 0 ? (
          <Text style={{ color: colors.muted, fontSize: 14 }}>Resend code in 0:{String(seconds).padStart(2, '0')}</Text>
        ) : (
          <Pressable onPress={resend}><Text style={{ color: colors.brand600, fontWeight: '700', fontSize: 14.5 }}>Resend code</Text></Pressable>
        )}
      </View>
      <Pressable onPress={() => navigation.goBack()} style={{ marginTop: 16, alignItems: 'center' }}>
        <Text style={{ color: colors.muted, fontSize: 13.5 }}>Wrong number? Go back</Text>
      </Pressable>
    </AuthScreen>
  )
}
