import { Text, View } from 'react-native'
import React from 'react'
import { SafeAreaView } from 'react-native-safe-area-context'

const Settings = () => {
  return (
    <SafeAreaView className={`px-3 flex m-auto bg-white dark:bg-black h-full w-full`}>
        <View className={`h-full w-full flex justify-center items-center m-auto`}>
            <Text className={`text-white`}>Settings</Text>
        </View>
    </SafeAreaView>
  )
}

export default Settings