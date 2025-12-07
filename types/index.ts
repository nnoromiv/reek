import { Store, UnknownAction } from "@reduxjs/toolkit";
import { ReactNode } from "react";
import { ColorSchemeName } from "react-native";

export interface ReekProviderProps {
    children: React.ReactNode;
    colorMode: ColorSchemeName,
    reduxStore: Store<unknown, UnknownAction, unknown>
}

export interface CustomButtonProps {
    children?: ReactNode
    title: string
    style?: any,
    textStyle?: any
    onPress?: () => void
};
