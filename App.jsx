import React from 'react';
import {NavigationContainer} from '@react-navigation/native';
import {createBottomTabNavigator} from '@react-navigation/bottom-tabs';
import {SafeAreaProvider} from 'react-native-safe-area-context';
import Icon from 'react-native-vector-icons/MaterialIcons';

// Import screens
import DashboardScreen from './src/screens/DashboardScreen';
import AirQualityScreen from './src/screens/AirQualityScreen';
import MyHealthScreen from './src/screens/MyHealthScreen';
import AlertsScreen from './src/screens/AlertsScreen';
import SettingsScreen from './src/screens/SettingsScreen';

const Tab = createBottomTabNavigator();

const App = () => {
  return (
    <SafeAreaProvider>
      <NavigationContainer>
        <Tab.Navigator
          screenOptions={({route}) => ({
            tabBarIcon: ({focused, color, size}) => {
              let iconName;

              if (route.name === 'Dashboard') {
                iconName = focused ? 'home' : 'home';
              } else if (route.name === 'AirQuality') {
                iconName = focused ? 'air' : 'air';
              } else if (route.name === 'MyHealth') {
                iconName = focused ? 'favorite' : 'favorite-border';
              } else if (route.name === 'Alerts') {
                iconName = focused ? 'notifications' : 'notifications-none';
              } else if (route.name === 'Settings') {
                iconName = focused ? 'settings' : 'settings';
              }

              return <Icon name={iconName} size={size} color={color} />;
            },
            tabBarActiveTintColor: '#2E8B57',
            tabBarInactiveTintColor: 'gray',
            tabBarStyle: {
              backgroundColor: 'white',
              borderTopWidth: 1,
              borderTopColor: '#E0E0E0',
              height: 60,
              paddingBottom: 5,
              paddingTop: 5,
            },
            headerStyle: {
              backgroundColor: '#2E8B57',
            },
            headerTintColor: 'white',
            headerTitleStyle: {
              fontWeight: 'bold',
            },
          })}
        >
          <Tab.Screen
            name="Dashboard"
            component={DashboardScreen}
            options={{
              title: '🏠 Dashboard',
              headerTitle: 'Air Health Monitor',
            }}
          />
          <Tab.Screen
            name="AirQuality"
            component={AirQualityScreen}
            options={{
              title: '🌫️ Air Quality',
              headerTitle: 'Air Quality',
            }}
          />
          <Tab.Screen
            name="MyHealth"
            component={MyHealthScreen}
            options={{
              title: '❤️ My Health',
              headerTitle: 'My Health',
            }}
          />
          <Tab.Screen
            name="Alerts"
            component={AlertsScreen}
            options={{
              title: '🔔 Alerts',
              headerTitle: 'Alerts',
            }}
          />
          <Tab.Screen
            name="Settings"
            component={SettingsScreen}
            options={{
              title: '⚙️ Settings',
              headerTitle: 'Settings',
            }}
          />
        </Tab.Navigator>
      </NavigationContainer>
    </SafeAreaProvider>
  );
};

export default App;