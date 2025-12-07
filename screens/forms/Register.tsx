import { Button, ButtonText } from "@/components/ui/button";
import { FormControl } from "@/components/ui/form-control";
import { EyeIcon, EyeOffIcon, LockIcon, MailIcon } from "@/components/ui/icon";
import { Input, InputField, InputIcon, InputSlot } from "@/components/ui/input";
import { VStack } from "@/components/ui/vstack";
import { validateEmail } from "@/helper";
import { useState } from "react";
import { ActivityIndicator, Platform } from "react-native";

const RegisterForm = () => {
  const [showPassword, setShowPassword] = useState(false);

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  const [isLoading, setIsLoading] = useState(false);

  const togglePasswordVisibility = () => setShowPassword(prev => !prev);

  const isEmailInvalid = email.length > 0 && !validateEmail(email);
  const isPasswordWeak = password.length > 0 && password.length < 6;
  const doPasswordsMismatch =
    confirmPassword.length > 0 && password !== confirmPassword;

  const isFormInvalid =
    !email ||
    !validateEmail(email) ||
    !password ||
    password.length < 6 ||
    !confirmPassword ||
    password !== confirmPassword ||
    isLoading;

  const handleSubmit = () => {
    setIsLoading(true);

    console.log("EMAIL:", email);
    console.log("PASSWORD:", password);
    console.log("CONFIRM PASSWORD:", confirmPassword);

    setTimeout(() => setIsLoading(false), 2000);
  };

  return (
    <FormControl className="w-full">
      <VStack className="gap-4">

        {/* Email */}
        <Input
          isInvalid={isEmailInvalid}
          className="text-white border border-typography-200 rounded-2xl px-4 py-2 w-full mb-4 bg-transparent-50 h-20"
        >
          <InputSlot className="pl-3">
            <InputIcon as={MailIcon} />
          </InputSlot>
          <InputField
            type="text"
            placeholder="Email"
            value={email}
            onChangeText={setEmail}
            className="text-white text-2xl placeholder-shown:text-grey"
          />
        </Input>

        {/* Password */}
        <Input
          isInvalid={isPasswordWeak}
          className="text-white border border-typography-200 rounded-2xl px-4 py-2 w-full mb-4 bg-transparent-50 h-20"
        >
          <InputSlot className="pl-3">
            <InputIcon as={LockIcon} />
          </InputSlot>
          <InputField
            type={showPassword ? "text" : "password"}
            placeholder="Password"
            value={password}
            onChangeText={setPassword}
            className="text-white text-2xl placeholder-shown:text-grey"
          />
          <InputSlot className="pr-3" onPress={togglePasswordVisibility}>
            <InputIcon as={showPassword ? EyeIcon : EyeOffIcon} />
          </InputSlot>
        </Input>

        {/* Confirm Password */}
        <Input
          isInvalid={doPasswordsMismatch}
          className="text-white border border-typography-200 rounded-2xl px-4 py-2 w-full mb-4 bg-transparent-50 h-20"
        >
          <InputSlot className="pl-3">
            <InputIcon as={LockIcon} />
          </InputSlot>
          <InputField
            type={showPassword ? "text" : "password"}
            placeholder="Confirm Password"
            value={confirmPassword}
            onChangeText={setConfirmPassword}
            className="text-white text-2xl placeholder-shown:text-grey"
          />
        </Input>

        {/* Register Button */}
        <Button
          disabled={isFormInvalid}
          onPress={handleSubmit}
          className="ml-auto w-full h-20 bg-black dark:bg-white rounded-2xl disabled:opacity-30 flex flex-row items-center justify-center"
        >
          {isLoading ? (
            <ActivityIndicator
              className="mr-2"
              animating={isLoading}
              color={Platform.OS === "ios" ? "black" : "white"}
            />
          ) : null}

          <ButtonText className="text-2xl text-white dark:text-black">
            Register
          </ButtonText>
        </Button>
      </VStack>
    </FormControl>
  );
};

export default RegisterForm;