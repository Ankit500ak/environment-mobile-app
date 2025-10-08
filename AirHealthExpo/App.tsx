import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { StatusBar } from 'expo-status-bar';
import { View, StyleSheet, Platform } from 'react-native';
import { BlurView } from 'expo-blur';

// Import screens
import DashboardScreen from './src/screens/DashboardScreen';
import AirQualityScreen from './src/screens/AirQualityScreen';
import MyHealthScreen from './src/screens/MyHealthScreen';
import AlertsScreen from './src/screens/AlertsScreen';
import SettingsScreen from './src/screens/SettingsScreen';

const Tab = createBottomTabNavigator();

// Custom tab bar icon with badge and glassmorphism
const CustomTabBarIcon = ({ focused, iconName, color, badgeCount }: any) => {
  return (
    <View style={tabStyles.iconContainer}>
      {focused && (
        <View style={tabStyles.focusedBackground}>
          <BlurView intensity={20} tint="dark" style={tabStyles.blurContainer}>
            <View style={tabStyles.activeGlow} />
          </BlurView>
        </View>
      )}
      <Ionicons 
        name={iconName} 
        size={focused ? 28 : 24} 
        color={color}
        style={focused ? tabStyles.iconFocused : tabStyles.icon}
      />
      {badgeCount > 0 && (
        <View style={tabStyles.badge}>
          <View style={tabStyles.badgePulse} />
        </View>
      )}
    </View>
  );
};

export default function App() {
  return (
    <SafeAreaProvider>
      <NavigationContainer>
        <Tab.Navigator
          screenOptions={({ route }) => ({
            tabBarIcon: ({ focused, color, size }) => {
              let iconName: keyof typeof Ionicons.glyphMap;
              let badgeCount = 0;

              if (route.name === 'Dashboard') {
                iconName = focused ? 'home' : 'home-outline';
              } else if (route.name === 'AirQuality') {
                iconName = focused ? 'cloud' : 'cloud-outline';
              } else if (route.name === 'MyHealth') {
                iconName = focused ? 'heart' : 'heart-outline';
              } else if (route.name === 'Alerts') {
                iconName = focused ? 'notifications' : 'notifications-outline';
                badgeCount = 3; // Example: 3 new alerts
              } else if (route.name === 'Settings') {
                iconName = focused ? 'settings' : 'settings-outline';
              } else {
                iconName = 'help-outline';
              }

              return <CustomTabBarIcon focused={focused} iconName={iconName} color={color} badgeCount={badgeCount} />;
            },
            tabBarActiveTintColor: '#22C55E',
            tabBarInactiveTintColor: '#94A3B8',
            tabBarStyle: {
              backgroundColor: 'rgba(30, 41, 59, 0.85)',
              borderTopWidth: 0,
              height: Platform.OS === 'ios' ? 88 : 75,
              paddingBottom: Platform.OS === 'ios' ? 28 : 12,
              paddingTop: 12,
              paddingHorizontal: 8,
              position: 'absolute',
              elevation: 0,
              shadowColor: '#000',
              shadowOffset: { width: 0, height: -4 },
              shadowOpacity: 0.3,
              shadowRadius: 16,
              borderTopLeftRadius: 24,
              borderTopRightRadius: 24,
            },
            tabBarBackground: () => (
              <BlurView 
                intensity={80} 
                tint="dark" 
                style={{
                  ...StyleSheet.absoluteFillObject,
                  backgroundColor: 'rgba(15, 23, 42, 0.7)',
                  borderTopLeftRadius: 24,
                  borderTopRightRadius: 24,
                  overflow: 'hidden',
                  borderTopWidth: 1,
                  borderLeftWidth: 1,
                  borderRightWidth: 1,
                  borderColor: 'rgba(148, 163, 184, 0.15)',
                }}
              />
            ),
            tabBarLabelStyle: {
              fontSize: 10,
              fontWeight: '700',
              letterSpacing: 0.4,
              marginTop: -2,
            },
            tabBarItemStyle: {
              paddingVertical: 6,
            },
            headerShown: false,
          })}
        >
          <Tab.Screen
            name="Dashboard"
            component={DashboardScreen}
            options={{
              tabBarLabel: 'Home',
            }}
          />
          <Tab.Screen
            name="AirQuality"
            component={AirQualityScreen}
            options={{
              tabBarLabel: 'Air Quality',
            }}
          />
          <Tab.Screen
            name="MyHealth"
            component={MyHealthScreen}
            options={{
              tabBarLabel: 'My Health',
            }}
          />
          <Tab.Screen
            name="Alerts"
            component={AlertsScreen}
            options={{
              tabBarLabel: 'Alerts',
            }}
          />
          <Tab.Screen
            name="Settings"
            component={SettingsScreen}
            options={{
              tabBarLabel: 'Settings',
            }}
          />
        </Tab.Navigator>
      </NavigationContainer>
      <StatusBar style="light" />
    </SafeAreaProvider>
  );
}

const tabStyles = StyleSheet.create({
  iconContainer: {
    alignItems: 'center',
    justifyContent: 'center',
    width: 62,
    height: 46,
    position: 'relative',
  },
  focusedBackground: {
    position: 'absolute',
    width: 58,
    height: 42,
    borderRadius: 16,
    overflow: 'hidden',
  },
  blurContainer: {
    flex: 1,
    backgroundColor: 'rgba(34, 197, 94, 0.15)',
    borderRadius: 16,
    borderWidth: 1,
    borderColor: 'rgba(34, 197, 94, 0.25)',
  },
  activeGlow: {
    flex: 1,
    backgroundColor: 'rgba(34, 197, 94, 0.08)',
    shadowColor: '#22C55E',
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.5,
    shadowRadius: 8,
    elevation: 6,
  },
  icon: {
    opacity: 0.65,
  },
  iconFocused: {
    opacity: 1,
    transform: [{ scale: 1.08 }],
    textShadowColor: 'rgba(34, 197, 94, 0.6)',
    textShadowOffset: { width: 0, height: 0 },
    textShadowRadius: 10,
  },
  badge: {
    position: 'absolute',
    top: 4,
    right: 10,
    width: 10,
    height: 10,
    borderRadius: 5,
    backgroundColor: '#EF4444',
    borderWidth: 2,
    borderColor: 'rgba(15, 23, 42, 0.9)',
    zIndex: 10,
    shadowColor: '#EF4444',
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.8,
    shadowRadius: 6,
    elevation: 8,
  },
  badgePulse: {
    position: 'absolute',
    width: 10,
    height: 10,
    borderRadius: 5,
    backgroundColor: '#EF4444',
    opacity: 0.5,
  },
});
