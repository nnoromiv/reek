import { Provider } from "react-redux";
import { GluestackUIProvider } from "@/components/ui/gluestack-ui-provider";
import { ThemeProvider, DarkTheme, DefaultTheme } from "@react-navigation/native";
import { ReekProviderProps } from "@/types";

export default function ReekProvider({ children, reduxStore, colorMode }: ReekProviderProps) {
  const navTheme = colorMode === "dark" ? DarkTheme : DefaultTheme;

  return (
    <Provider store={reduxStore}>
      <GluestackUIProvider mode={colorMode === "dark" ? "dark" : "light"}>        
        <ThemeProvider value={navTheme}>
          {children}
        </ThemeProvider>
      </GluestackUIProvider>
    </Provider>
  );
}
