import { Button } from '@/components/button'
import React from 'react'
import { Linking, Text, View } from 'react-native'

const HomeScreen = () => {
    return (
        <View className={`bg-transparent h-full w-full justify-center`}>
            <Text className={`p-3 font-bold text-black dark:text-white text-2xl`}>Hello Nnorom</Text>

            <View className={`items-center m-auto`}>
                <Button title='Visit Github' style={`px-6 py-2`} onPress={() => Linking.openURL('https://github.com/nnoromiv')} />
            </View>
        </View>
    )
}

export default HomeScreen