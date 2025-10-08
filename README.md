# 🌫️ Air Quality & Health Monitoring App

<div align="center">

![Version](https://img.shields.io/badge/version-1.0.0-blue.svg)
![React Native](https://img.shields.io/badge/React%20Native-0.81.4-61DAFB.svg)
![Expo](https://img.shields.io/badge/Expo-~54.0.12-000020.svg)
![Platform](https://img.shields.io/badge/platform-iOS%20%7C%20Android-lightgrey.svg)
![License](https://img.shields.io/badge/license-MIT-green.svg)

**A comprehensive cross-platform mobile application for monitoring air quality and tracking personal health metrics to understand environmental impacts on your wellbeing.**

[Features](#-features) • [Quick Start](#-quick-start) • [Installation](#-installation) • [Screens](#-screens-overview) • [Contributing](#-contributing)

</div>

---

## 📋 Table of Contents

- [Overview](#-overview)
- [Features](#-features)
- [Technology Stack](#️-technology-stack)
- [Prerequisites](#-prerequisites)
- [Quick Start](#-quick-start)
- [Installation](#-installation)
- [Running the App](#-running-the-app)
- [Project Structure](#-project-structure)
- [Screens Overview](#-screens-overview)
- [Configuration](#-configuration)
- [Building for Production](#-building-for-production)
- [Troubleshooting](#-troubleshooting)
- [Contributing](#-contributing)
- [License](#-license)
- [Contact](#-contact)

---

## 🌟 Overview

The **Air Quality & Health Monitoring App** is a modern React Native mobile application built with Expo. It helps users monitor air quality and track how environmental factors affect their health through an intuitive interface.

### 🎯 Purpose
- Monitor air quality levels in real-time
- Track personal health metrics and symptoms
- Correlate health data with environmental conditions
- Receive timely alerts for poor air quality
- Make data-driven decisions about outdoor activities

### 👥 Target Users
- 🏙️ Urban residents
- 🫁 People with respiratory conditions
- ❤️ Individuals with cardiovascular issues
- 👶 Parents with children
- 🏃 Athletes
- 🏛️ Environmental agencies

---

## ✨ Features

### 🏠 Dashboard Screen
- **Personalized Greetings** - Time-based welcome messages
- **Quick Health Stats** - Heart Rate, Lung Capacity, Activity, Sleep
- **Health Timeline** - Recent events and trends
- **AQI Overview** - Current air quality status
- **Premium Blue Theme** (#3B82F6)

### 🌫️ Air Quality Screen
- **Real-time AQI** - Color-coded air quality index
- **Interactive Map** - 5 location markers with pulsing animations
- **Zoom Controls** - +/− buttons and current location
- **AQI Legend** - Good/Moderate/Unhealthy/Hazardous
- **Timeframe Selector** - 24h, 7d, 30d views
- **Premium Orange Theme** (#FB923C)

### ❤️ My Health Screen
- **Health Score** - Circular meter (0-100)
- **Vital Signs** - Heart Rate, Blood Pressure, O2, Steps
- **Symptom Logger** - 8 symptoms with multi-select
- **7-Day Trends** - Visual progress tracking
- **Recent Logs** - Timeline with AQI correlation
- **Premium Purple Theme** (#8B5CF6)

### 🔔 Alerts Screen
- **Summary Cards** - Critical/Warning/Info counts
- **Active Alerts** - High AQI warnings, health patterns
- **Alert History** - Timeline with color-coded dots
- **Preferences** - Toggle alerts by category
- **Sensitivity** - High/Medium/Low settings
- **Premium Red Theme** (#EF4444)

### ⚙️ Settings Screen
- **Profile Management** - Avatar, name, age, conditions
- **Device Sync** - Apple Watch, Health App
- **Location Settings** - Auto or manual location
- **Privacy Controls** - Data sharing, download, delete
- **App Preferences** - Dark mode, notifications, language
- **Support** - Help center, feedback
- **Premium Gray Theme** (#64748B)

---

## 🛠️ Technology Stack

| Category | Technology | Version |
|----------|-----------|---------|
| **Framework** | React Native | 0.81.4 |
| **Platform** | Expo | ~54.0.12 |
| **UI Library** | React | 19.1.0 |
| **Language** | TypeScript | ~5.9.2 |
| **Navigation** | React Navigation | ^7.1.18 |
| **Icons** | Expo Vector Icons | ^15.0.2 |
| **Animations** | Animated API | Built-in |

---

## 📋 Prerequisites

### Required Software

1. **Node.js** v18.0.0+ - [Download](https://nodejs.org/)
2. **Git** - [Download](https://git-scm.com/)
3. **Expo CLI** (optional) - `npm install -g expo-cli`

### For iOS Development (macOS only)
- Xcode - Latest from Mac App Store
- iOS Simulator
- Command Line Tools: `xcode-select --install`

### For Android Development
- Android Studio
- Android SDK (API 33+)
- Android Emulator
- Java JDK

### For Quick Testing
- **Expo Go** app on your phone
  - [iOS App Store](https://apps.apple.com/app/expo-go/id982107779)
  - [Google Play](https://play.google.com/store/apps/details?id=host.exp.exponent)

---

## 🚀 Quick Start

```bash
# Clone the repository
git clone https://github.com/Ankit500ak/environment-mobile-app.git

# Navigate to project
cd environment-mobile-app/AirHealthExpo

# Install dependencies
npm install

# Start development server
npm start

# Run on simulator/emulator
npm run ios      # iOS (macOS only)
npm run android  # Android
npm run web      # Web browser (preview)
```

---

## 📦 Installation

### Step-by-Step Guide

#### 1. Clone Repository
```bash
git clone https://github.com/Ankit500ak/environment-mobile-app.git
cd environment-mobile-app/AirHealthExpo
```

#### 2. Install Dependencies
```bash
npm install
# or
yarn install
```

This installs:
- React Native & Expo
- Navigation libraries
- UI components
- TypeScript definitions

**Time**: 2-5 minutes

#### 3. Verify Installation
```bash
npm list --depth=0
npx expo --version
```

#### 4. Clear Cache (if needed)
```bash
npm cache clean --force
npx expo start -c
```

---

## 🏃 Running the App

### Method 1: Expo Go (Easiest ⭐)

1. Install **Expo Go** on your phone
2. Run `npm start`
3. Scan QR code with phone camera (iOS) or Expo Go (Android)
4. App loads in 10-30 seconds

### Method 2: iOS Simulator
```bash
npm run ios
# or
npx expo start --ios
```

### Method 3: Android Emulator
```bash
# Start emulator in Android Studio first
npm run android
# or
npx expo start --android
```

### Method 4: Web Preview
```bash
npm run web
```

### Development Options
```bash
npx expo start -c      # Clear cache
npx expo start --tunnel # Remote access
npx expo start --lan    # Local network
```

---

## 📁 Project Structure

```
environment-mobile-app/
│
├── AirHealthExpo/              # Main Expo project
│   ├── App.tsx                 # Navigation setup (228 lines)
│   ├── package.json            # Dependencies
│   ├── app.json                # Expo config
│   ├── tsconfig.json           # TypeScript config
│   │
│   ├── src/screens/            # All screen components
│   │   ├── DashboardScreen.jsx # 2800+ lines
│   │   ├── AirQualityScreen.jsx # 1269 lines
│   │   ├── MyHealthScreen.jsx  # 34KB
│   │   ├── AlertsScreen.jsx    # 617 lines
│   │   └── SettingsScreen.jsx  # 621 lines
│   │
│   ├── assets/                 # Images & icons
│   │   ├── icon.png
│   │   ├── splash-icon.png
│   │   ├── adaptive-icon.png
│   │   └── favicon.png
│   │
│   └── README.md               # Detailed docs
│
├── android/                    # Android native code
├── .github/                    # GitHub configs
├── .vscode/                    # VS Code settings
├── README.md                   # This file
└── .gitignore                  # Git ignore rules
```

**Stats**:
- 11,400+ lines of code
- 44 committed files
- 5 main screens
- 50+ UI components

---

## 🎨 Screens Overview

### 🏠 Dashboard (2800+ lines)
- Dynamic greeting header
- 4 health stat cards
- Health timeline
- AQI summary
- Fade/slide animations

### 🌫️ Air Quality (1269 lines)
- Pulsing AQI display
- Interactive map (5 markers)
- Zoom controls
- Color-coded legend
- Timeframe selector

### ❤️ My Health (34KB)
- Health score meter
- 4 vital signs
- 8-symptom logger
- 7-day trends
- AQI correlation

### 🔔 Alerts (617 lines)
- 3 summary cards
- Active alerts list
- History timeline
- Preference toggles
- Sensitivity settings

### ⚙️ Settings (621 lines)
- Profile editor
- Device sync (2 devices)
- Location settings
- Privacy controls
- App preferences

---

## 🔧 Configuration

### `app.json`
```json
{
  "expo": {
    "name": "AirHealthExpo",
    "version": "1.0.0",
    "orientation": "portrait",
    "icon": "./assets/icon.png"
  }
}
```

### Environment Variables (`.env`)
```bash
API_BASE_URL=https://api.airquality.com
API_KEY=your_api_key
APP_ENV=development
```

---

## 📦 Building for Production

### iOS Build
```bash
# Install EAS CLI
npm install -g eas-cli

# Build for iOS
eas build --platform ios

# For App Store
eas build --platform ios --profile production
```

### Android Build
```bash
# APK for testing
eas build --platform android --profile preview

# AAB for Play Store
eas build --platform android --profile production
```

Requirements:
- Apple Developer Account (iOS)
- Google Play Developer Account (Android)
- EAS configuration (`eas.json`)

---

## 🐛 Troubleshooting

### Metro Bundler Won't Start
```bash
npx kill-port 8081
npx expo start -c
```

### Dependencies Not Installing
```bash
rm -rf node_modules package-lock.json
npm cache clean --force
npm install
```

### iOS Simulator Issues
```bash
sudo xcode-select -s /Applications/Xcode.app/Contents/Developer
open -a Simulator
```

### Android Build Fails
```bash
export ANDROID_HOME=$HOME/Library/Android/sdk
cd android && ./gradlew clean
```

### Expo Go Can't Connect
```bash
npx expo start --tunnel
# or
npx expo start --lan
```

### More Help
- [Expo Docs](https://docs.expo.dev)
- [React Native Docs](https://reactnative.dev)
- [GitHub Issues](https://github.com/Ankit500ak/environment-mobile-app/issues)

---

## 🤝 Contributing

### How to Contribute

1. **Fork** the repository
2. **Clone** your fork
3. **Create** feature branch: `git checkout -b feature/amazing`
4. **Make** changes and test
5. **Commit**: `git commit -m "Add amazing feature"`
6. **Push**: `git push origin feature/amazing`
7. **Open** Pull Request

### Code Standards
- ✅ Use ES6+ syntax
- ✅ Functional components with hooks
- ✅ TypeScript for new files
- ✅ Add comments
- ✅ Test on iOS & Android

---

## 📄 License

MIT License - See LICENSE file for details

Copyright (c) 2025 Air Health Expo

---

## 📞 Contact

- **GitHub**: [Ankit500ak/environment-mobile-app](https://github.com/Ankit500ak/environment-mobile-app)
- **Issues**: [Report bugs](https://github.com/Ankit500ak/environment-mobile-app/issues)
- **Maintainer**: [@Ankit500ak](https://github.com/Ankit500ak)

---

## 🙏 Acknowledgments

Built with:
- [React Native](https://reactnative.dev/)
- [Expo](https://expo.dev/)
- [React Navigation](https://reactnavigation.org/)
- [TypeScript](https://www.typescriptlang.org/)

---

## 📊 Project Stats

- **Lines of Code**: 11,400+
- **Files**: 44 committed
- **Screens**: 5 main screens
- **Components**: 50+ UI
- **Animations**: 15+ interactions
- **Platforms**: iOS, Android, Web

---

## 📅 Changelog

### v1.0.0 (October 2025)
- ✨ Initial release
- 🏠 Dashboard screen
- 🌫️ Air quality monitoring
- ❤️ Health tracking
- 🔔 Alert system
- ⚙️ Settings screen
- 🎨 Premium theme
- 📱 Cross-platform support

---

<div align="center">

### ⭐ Star this repo if you find it helpful!

**Made with ❤️ for a healthier world**

[⬆ Back to Top](#-air-quality--health-monitoring-app)

*Last Updated: October 8, 2025*

</div>
