import { emailRegex } from "@/constants";

export const validateEmail = (value: string) => {
    return emailRegex.test(value);
};