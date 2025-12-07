import React from 'react'
import { SafeAreaView } from 'react-native-safe-area-context'
import HomeScreen from '@/screens/HomeScreen'

const Home = () => {
  return (
    <SafeAreaView className={`px-3 flex m-auto bg-white dark:bg-black h-full w-full`}>
      <HomeScreen />
    </SafeAreaView>
  )
}

export default Home
