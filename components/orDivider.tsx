import { Text, View } from "react-native";

interface OrDividerProps {
    text?: string;
}

export function OrDivider({ text = "Or" }: OrDividerProps) {
  return (
    <View className="my-5 w-full flex-row items-center">
      {/* Left line */}
      <View className="flex-1 h-[1px] bg-gray-300 dark:bg-gray-600" />

      {/* Text */}
      <Text className="px-3 text-black dark:text-white font-semibold text-center">
        {text}
      </Text>

      {/* Right line */}
      <View className="flex-1 h-[1px] bg-gray-300 dark:bg-gray-600" />
    </View>
  );
}