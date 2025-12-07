import { CustomButtonProps } from "@/types";
import { Text, View, TouchableOpacity } from "react-native";


export function Button({ title, style, onPress, children, textStyle }: CustomButtonProps) {
    return (
        <TouchableOpacity onPress={onPress}>
            <View className={`bg-success-500 px-4 py-2 rounded-xl flex flex-row justify-center items-center ${style}`} >
                {children}
                <Text className={`text-white text-xl ${textStyle}`}>{title}</Text>
            </View>
        </TouchableOpacity>
    );
}