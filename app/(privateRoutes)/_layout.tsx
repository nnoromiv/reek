import MaterialIcons from '@expo/vector-icons/MaterialIcons';
import { Tabs } from 'expo-router';

export default function PrivateLayout() {
    return (
        <Tabs
            screenOptions={{
                tabBarShowLabel: true,
                tabBarItemStyle: {
                    width: '100%',
                    height: '100%',
                    justifyContent: 'center',
                    alignItems: 'center'
                },
                tabBarStyle: {
                    backgroundColor: 'white',
                    borderRadius: 50,
                    marginHorizontal: 20,
                    marginBottom: 36,
                    height: 52,
                    position: 'absolute',
                    overflow: 'hidden',
                    borderWidth: 1,
                    borderColor: '#E5E7EB',
                    shadowColor: '#000',
                    shadowOffset: {
                        width: 0,
                        height: 5,
                    },
                    shadowOpacity: 0.1,
                    shadowRadius: 10,
                    elevation: 3,
                }
            }}
        >
            <Tabs.Screen 
                name="home"
                options={{
                    headerShown: false,
                    tabBarLabel: 'Home',
                    tabBarActiveTintColor: 'black',
                    tabBarIcon: ({ focused }) => (
                        <>
                            { focused ? (
                                <MaterialIcons name="home-mini" size={24} color="black" />
                            ) : (
                                <MaterialIcons name="home-mini" size={24} color="grey" />
                            )}
                        </>
                    ),
                }}
            />

            <Tabs.Screen 
                name="settings"
                options={{
                    headerShown: false,
                    tabBarLabel: 'Settings',
                    tabBarActiveTintColor: 'black',
                    tabBarIcon: ({ focused }) => (
                        <>
                            { focused ? (
                                <MaterialIcons name="settings" size={24} color="black" />
                            ) : (
                                <MaterialIcons name="settings" size={24} color="grey" />
                            )}
                        </>
                    ),
                }}
                
            />

            <Tabs.Screen 
                name="profile"
                options={{
                    headerShown: false,
                    tabBarLabel: 'Profile',
                    tabBarActiveTintColor: 'black',
                    tabBarIcon: ({ focused }) => (
                        <>
                            { focused ? (
                                <MaterialIcons name="person-2" size={24} color="black" />
                            ) : (
                                <MaterialIcons name="person-2" size={24} color="grey" />
                            )}
                        </>
                    ),
                }}
            />
        </Tabs>
    )
}
