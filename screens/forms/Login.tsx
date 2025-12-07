import { Button, ButtonText } from "@/components/ui/button";
import { FormControl } from "@/components/ui/form-control";
import { EyeIcon, EyeOffIcon, LockIcon, MailIcon } from "@/components/ui/icon";
import { Input, InputField, InputIcon, InputSlot } from "@/components/ui/input";
import { VStack } from "@/components/ui/vstack";
import { validateEmail } from "@/helper";
import { useState } from "react";
import { ActivityIndicator, Platform, Text } from "react-native";

const LoginForm = () => {
  const [showPassword, setShowPassword] = useState(false);

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [emailTouched, setEmailTouched] = useState(false);

  const handleState = () => setShowPassword(prev => !prev);

  const handleSubmit = () => {
    setIsLoading(true);

    console.log("EMAIL:", email);
    console.log("PASSWORD:", password);

    setTimeout(() => {
      setIsLoading(false);
    }
      , 2000);

  };

  const emailValid = validateEmail(email);
  const canSubmit = emailValid && password.length > 0 && !isLoading;

  return (
    <FormControl className="w-full">
      <VStack className="gap-4">
        <Input
          isInvalid={emailTouched && !emailValid}
          className='text-white border border-typography-200 rounded-2xl px-4 py-2 w-full mb-4 bg-transparent-50 h-20'>
          <InputSlot className="pl-3">
            <InputIcon as={MailIcon} />
          </InputSlot>
          <InputField
            type="text"
            placeholder='Email'
            keyboardType="email-address"
            value={email}
            onChangeText={(t) => {
              setEmail(t);
              if (!emailTouched) setEmailTouched(true);
            }} className='text-white text-2xl placeholder-shown:text-grey'
          />
        </Input>

        <Input className='text-white border border-typography-200 rounded-2xl px-4 py-2 w-full mb-4 bg-transparent-50 h-20'>
          <InputSlot className="pl-3">
            <InputIcon as={LockIcon} />
          </InputSlot>
          <InputField
            type={showPassword ? 'text' : 'password'}
            placeholder='Password'
            value={password}
            onChangeText={setPassword}
            className='text-white text-2xl placeholder-shown:text-grey'
          />
          <InputSlot className="pr-3" onPress={handleState}>
            <InputIcon as={showPassword ? EyeIcon : EyeOffIcon} />
          </InputSlot>
        </Input>

        <Text className="text-grey text-lg underline w-full text-right">Forgot Password?</Text>

        <Button
          disabled={!canSubmit}
          onPress={handleSubmit}
          className="ml-auto w-full h-20 bg-black dark:bg-white rounded-2xl disabled:opacity-30"
        >
          {
            isLoading ? <ActivityIndicator className="ml-2" animating={isLoading} color={Platform.OS === "ios" ? "black" : "white"} /> : null
          }
          <ButtonText className='text-2xl text-white dark:text-black'>Login</ButtonText>
        </Button>
      </VStack>
    </FormControl>
  );
}

export default LoginForm;