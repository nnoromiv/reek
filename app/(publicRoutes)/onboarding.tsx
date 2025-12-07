import { GestureResponderEvent, ImageBackground, KeyboardAvoidingView, Platform, ScrollView, Text, View } from 'react-native'
import React, { useState } from 'react'
import bgImage from '@/assets/images/onboarding.jpg'
import { Button, ButtonText } from '@/components/ui/button'
import { Lineicons } from '@lineiconshq/react-native-lineicons';
import { GoogleOutlined, FacebookOutlined, AppleBrandOutlined } from '@lineiconshq/free-icons';
import { OrDivider } from '@/components/orDivider'
import LoginForm from '@/screens/forms/Login'
import RegisterForm from '@/screens/forms/Register'

const Onboarding = () => {
  const [activeTab, setActiveTab] = useState<'login' | 'register'>('login');

  const toggleForm = (e: GestureResponderEvent, tab: 'login' | 'register') => {
    e.preventDefault();
    setActiveTab(tab);
  }

  return (
    <KeyboardAvoidingView
      behavior={Platform.OS === "ios" ? "padding" : "height"}
      className='flex-1 bg-black'
    >
      <ScrollView
        contentContainerStyle={{ flexGrow: 1 }}
        keyboardShouldPersistTaps="handled"
      >
        <View className={`flex m-auto bg-black h-full w-full`}>
          <ImageBackground source={bgImage} className={`w-full h-[300px]`}>
            {/* Overlay */}
            <View
              className={`absolute inset-0 bg-black opacity-90`}
            />

            <View className={`h-full w-full px-5 flex justify-end pb-5 gap-4`}>
              <Text className={`text-white font-bold text-5xl`}>
                Go ahead and set up your account
              </Text>
              <Text className={`text-gray-300 text-xl`}>
                Enjoy the best experience
              </Text>
            </View>
          </ImageBackground>

          <View className={`p-5 mt-4 overflow-hidden rounded-t-[30px] justify-center items-center flex-1 bg-typography-100 dark:bg-dark-surface h-full w-full`} >
            
            <View className="flex flex-row justify-between items-center w-full bg-typography-50 h-14 rounded-full mb-5 gap-4">
              <Button
                variant="solid"
                onPress={(e) => toggleForm(e, 'login')}
                className={`h-full w-1/2 ${activeTab === "login" ? "rounded-full bg-black dark:bg-white" : "bg-transparent"}`}
              >
                <ButtonText
                  className={`${activeTab === "login" ? "text-white dark:text-black" : "text-grey"}`}
                >
                  Login
                </ButtonText>
              </Button>

              <Button
                variant="solid"
                onPress={(e) => { toggleForm(e, 'register') }}
                className={`h-full w-1/2 ${activeTab === "register" ? "rounded-full bg-black dark:!bg-white" : "bg-transparent "}`}
              >
                <ButtonText
                  className={`${activeTab === "register" ? "text-white dark:text-black" : "text-grey"}`}
                >
                  Register
                </ButtonText>
              </Button>
            </View>

            {activeTab === "login" ? <LoginForm /> : <RegisterForm />}

            <OrDivider />

            <View className="w-full justify-center items-center mt-1 flex flex-row gap-7">
              <Lineicons icon={FacebookOutlined} size={32} strokeWidth={2} color='grey' />
              <Lineicons icon={AppleBrandOutlined} size={32} strokeWidth={2} color='grey'/>
              <Lineicons icon={GoogleOutlined} size={32} strokeWidth={2} color='grey' />
            </View>
          </View>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  )
}

export default Onboarding