# Air Health Monitor - React Native App

## Project Overview
A React Native mobile application for air quality and health monitoring with real-time AQI data, health tracking, and personalized insights.

## Features
- 🏠 **Dashboard**: Overview of health and air quality data
- 🌫️ **Air Quality**: Real-time AQI monitoring and forecasts  
- ❤️ **My Health**: Health vitals and symptom tracking
- 🔔 **Alerts**: Customizable notifications and warnings
- ⚙️ **Settings**: Profile management and device sync

## Quick Start (Web Preview)

Since React Native requires Android Studio/Xcode setup, you can preview the app using Expo:

### Option 1: Run with Expo (Recommended for quick preview)
```bash
npm install -g expo-cli
npx create-expo-app --template blank-typescript
cd your-app
npm start
```

### Option 2: React Native CLI (Full native development)
```bash
# Install dependencies
npm install

# For Android (requires Android Studio)
npx react-native run-android

# For iOS (requires Xcode - macOS only)
npx react-native run-ios
```

## Current Status
✅ Project structure created  
✅ Navigation setup complete  
✅ All 5 main screens implemented  
✅ Dependencies installed  
⚠️ Native platform setup required

## Next Steps
1. **Install Android Studio** for Android development
2. **Install Xcode** (macOS) for iOS development  
3. **Set up emulator/device** for testing
4. **Run platform-specific setup commands**

## Alternative: Web Demo
You can also convert this to a React web app for immediate testing:
```bash
npx create-react-app air-health-web
# Copy components and adapt for web
```

## Dependencies
- React Native 0.72.6
- React Navigation 6.x
- React Native Vector Icons
- React Native Safe Area Context

## Project Structure
```
src/
├── screens/
│   ├── DashboardScreen.jsx    # Main overview screen
│   ├── AirQualityScreen.jsx   # AQI data and maps
│   ├── MyHealthScreen.jsx     # Health tracking
│   ├── AlertsScreen.jsx       # Notifications
│   └── SettingsScreen.jsx     # User preferences
├── components/                # Reusable components
└── types/                     # Type definitions
```

## Troubleshooting
- **Metro bundler stuck**: Try `npx react-native start --reset-cache`
- **Android build issues**: Ensure Android SDK is properly configured
- **iOS build issues**: Check Xcode and iOS Simulator setup

For immediate development, consider using Expo or creating a web version first.