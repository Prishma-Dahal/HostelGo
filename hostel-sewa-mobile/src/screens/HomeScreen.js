import { Text, View } from 'react-native'
import { Ionicons } from '@expo/vector-icons'
import { SafeAreaView } from 'react-native-safe-area-context'
import Button from '../components/Button'
import Banner from '../components/Banner'
import { useAuth } from '../context/AuthContext'
import { colors } from '../theme'

// Placeholder: build your real student screens here (search, hostel details, bookings, saved).
export default function HomeScreen() {
  const { session, signOut } = useAuth()
  const user = session?.user
  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: colors.bg, padding: 24 }}>
      <View style={{ flex: 1, alignItems: 'center', justifyContent: 'center', gap: 14 }}>
        <View style={{ width: 72, height: 72, borderRadius: 22, backgroundColor: colors.brand50, alignItems: 'center', justifyContent: 'center' }}>
          <Ionicons name="home" size={32} color={colors.brand600} />
        </View>
        <Text style={{ fontSize: 24, fontWeight: '800', color: colors.ink }}>{user ? `Hi, ${user.name.split(' ')[0]}!` : 'Welcome, guest'}</Text>
        {user ? <Text style={{ color: colors.muted }}>{user.college}</Text> : <Banner type="info">Create an account to book visits and save hostels.</Banner>}
        <Banner type="success">Login works. Next: hostel search, details and booking screens.</Banner>
      </View>
      <Button variant="outline" title={user ? 'Log out' : 'Back to log in'} onPress={signOut} />
    </SafeAreaView>
  )
}
