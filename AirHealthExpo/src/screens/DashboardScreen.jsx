import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Dimensions,
  StatusBar,
  Animated,
  Platform,
} from 'react-native';

const {width, height} = Dimensions.get('window');

const DashboardScreen = () => {
  const [fadeAnim] = useState(new Animated.Value(0));
  const [slideAnim] = useState(new Animated.Value(50));
  const [pulseAnim] = useState(new Animated.Value(1));
  const [showProfileMenu, setShowProfileMenu] = useState(false);
  const [menuAnim] = useState(new Animated.Value(0));
  
  const currentHour = new Date().getHours();
  const greeting = currentHour < 12 ? 'Good morning' : currentHour < 18 ? 'Good afternoon' : 'Good evening';
  const greetingEmoji = currentHour < 12 ? '☀️' : currentHour < 18 ? '🌤️' : '🌙';
  
  const now = new Date();
  const currentDate = now.toLocaleDateString('en-US', { 
    weekday: 'long', 
    month: 'long', 
    day: 'numeric',
    year: 'numeric'
  });
  const currentTime = now.toLocaleTimeString('en-US', { 
    hour: '2-digit', 
    minute: '2-digit'
  });

  // Animation effects on mount
  useEffect(() => {
    Animated.parallel([
      Animated.timing(fadeAnim, {
        toValue: 1,
        duration: 1000,
        useNativeDriver: true,
      }),
      Animated.timing(slideAnim, {
        toValue: 0,
        duration: 800,
        useNativeDriver: true,
      }),
    ]).start();

    // Pulse animation loop
    Animated.loop(
      Animated.sequence([
        Animated.timing(pulseAnim, {
          toValue: 1.05,
          duration: 1000,
          useNativeDriver: true,
        }),
        Animated.timing(pulseAnim, {
          toValue: 1,
          duration: 1000,
          useNativeDriver: true,
        }),
      ])
    ).start();
  }, []);

  const toggleProfileMenu = () => {
    const toValue = showProfileMenu ? 0 : 1;
    setShowProfileMenu(!showProfileMenu);
    
    Animated.spring(menuAnim, {
      toValue,
      tension: 100,
      friction: 8,
      useNativeDriver: true,
    }).start();
  };

  const handleLogout = () => {
    setShowProfileMenu(false);
    Animated.timing(menuAnim, {
      toValue: 0,
      duration: 200,
      useNativeDriver: true,
    }).start();
    // Add your logout logic here
    console.log('Logging out...');
    // You can add navigation to login screen here
    // navigation.navigate('Login');
  };

  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor="#1A237E" />
      
      {/* Profile Dropdown Overlay - Fullscreen */}
      {showProfileMenu && (
        <>
          {/* Backdrop Overlay */}
          <TouchableOpacity 
            style={styles.dropdownBackdrop}
            activeOpacity={1}
            onPress={toggleProfileMenu}
          >
            <Animated.View 
              style={[
                styles.backdropOverlay,
                {
                  opacity: menuAnim.interpolate({
                    inputRange: [0, 1],
                    outputRange: [0, 0.5]
                  })
                }
              ]}
            />
          </TouchableOpacity>

          {/* Dropdown Menu */}
          <Animated.View 
            style={[
              styles.profileDropdown,
              {
                opacity: menuAnim,
                transform: [
                  {
                    translateY: menuAnim.interpolate({
                      inputRange: [0, 1],
                      outputRange: [-20, 0]
                    })
                  },
                  {
                    scale: menuAnim.interpolate({
                      inputRange: [0, 1],
                      outputRange: [0.9, 1]
                    })
                  }
                ]
              }
            ]}
          >
            {/* User Info Section */}
            <View style={styles.dropdownUserInfo}>
              <View style={styles.dropdownAvatar}>
                <Text style={styles.dropdownAvatarText}>A</Text>
              </View>
              <View style={styles.dropdownUserDetails}>
                <Text style={styles.dropdownUserName}>Admin User</Text>
                <Text style={styles.dropdownUserEmail}>admin@airhealth.com</Text>
              </View>
            </View>

            {/* Divider */}
            <View style={styles.dropdownDivider} />

            {/* Menu Items */}
            <TouchableOpacity 
              style={styles.dropdownItem}
              activeOpacity={0.7}
            >
              <Text style={styles.dropdownItemIcon}>👤</Text>
              <Text style={styles.dropdownItemText}>My Profile</Text>
            </TouchableOpacity>

            <TouchableOpacity 
              style={styles.dropdownItem}
              activeOpacity={0.7}
            >
              <Text style={styles.dropdownItemIcon}>⚙️</Text>
              <Text style={styles.dropdownItemText}>Settings</Text>
            </TouchableOpacity>

            <TouchableOpacity 
              style={styles.dropdownItem}
              activeOpacity={0.7}
            >
              <Text style={styles.dropdownItemIcon}>❤️</Text>
              <Text style={styles.dropdownItemText}>Health Data</Text>
            </TouchableOpacity>

            {/* Divider */}
            <View style={styles.dropdownDivider} />

            {/* Logout Button */}
            <TouchableOpacity 
              style={styles.logoutButton}
              onPress={handleLogout}
              activeOpacity={0.7}
            >
              <Text style={styles.logoutIcon}>🚪</Text>
              <Text style={styles.logoutText}>Logout</Text>
            </TouchableOpacity>
          </Animated.View>
        </>
      )}
      
      {/* Animated Hero Header */}
      <Animated.View 
        style={[
          styles.heroHeader,
          {
            opacity: fadeAnim,
            transform: [{ translateY: slideAnim }]
          }
        ]}
      >
        {/* Background Decorative Elements */}
        <View style={styles.headerDecoration1} />
        <View style={styles.headerDecoration2} />
        <View style={styles.headerDecoration3} />
        
        <View style={styles.headerContent}>
          {/* Top Row: Time & Profile */}
          <View style={styles.topRow}>
            <View style={styles.timeContainer}>
              <Text style={styles.timeText}>{currentTime}</Text>
              <Text style={styles.dateText}>{currentDate}</Text>
            </View>
            <TouchableOpacity 
              style={styles.profileButton}
              onPress={toggleProfileMenu}
              activeOpacity={0.8}
            >
              <View style={styles.profileImagePlaceholder}>
                <Text style={styles.profileInitial}>A</Text>
              </View>
              <View style={styles.notificationDot} />
            </TouchableOpacity>
          </View>

          {/* Greeting Section */}
          <View style={styles.greetingContainer}>
            <Text style={styles.greetingText}>{greetingEmoji} {greeting}, Alex</Text>
            <Text style={styles.greetingSubtext}>Your health ecosystem at a glance</Text>
          </View>

          {/* Quick Stats Row - Premium Design */}
          <View style={styles.quickStatsRow}>
            {/* Health Status Card */}
            <View style={[styles.quickStat, styles.quickStatGreen]}>
              {/* Gradient Background */}
              <View style={[styles.cardGradientBg, styles.gradientGreen]} />
              
              {/* Icon with Animation */}
              <View style={styles.cardIconWrapper}>
                <View style={[styles.iconGlowRing, styles.glowRingGreen]}>
                  <View style={[styles.iconMainCircle, styles.mainCircleGreen]}>
                    <Text style={styles.cardIconText}>✓</Text>
                  </View>
                </View>
              </View>
              
              {/* Content */}
              <View style={styles.cardTextContent}>
                <Text style={styles.cardLabelText}>HEALTH</Text>
                <Text style={[styles.cardValueText, styles.valueTextWhite]}>Good</Text>
              </View>
              
              {/* Decorative Elements */}
              <View style={[styles.cardShineEffect, styles.shineTopRight]} />
              <View style={[styles.cardBottomBar, styles.bottomBarGreen]} />
            </View>

            {/* Air Quality Card */}
            <View style={[styles.quickStat, styles.quickStatOrange]}>
              {/* Gradient Background */}
              <View style={[styles.cardGradientBg, styles.gradientOrange]} />
              
              {/* Icon with Animation */}
              <View style={styles.cardIconWrapper}>
                <View style={[styles.iconGlowRing, styles.glowRingOrange]}>
                  <View style={[styles.iconMainCircle, styles.mainCircleOrange]}>
                    <Text style={styles.cardIconText}>⚠</Text>
                  </View>
                </View>
              </View>
              
              {/* Content */}
              <View style={styles.cardTextContent}>
                <Text style={styles.cardLabelText}>AIR</Text>
                <Text style={[styles.cardValueText, styles.valueTextWhite]}>Moderate</Text>
              </View>
              
              {/* Decorative Elements */}
              <View style={[styles.cardShineEffect, styles.shineTopRight]} />
              <View style={[styles.cardBottomBar, styles.bottomBarOrange]} />
            </View>

            {/* Location Card */}
            <View style={[styles.quickStat, styles.quickStatBlue]}>
              {/* Gradient Background */}
              <View style={[styles.cardGradientBg, styles.gradientBlue]} />
              
              {/* Icon with Pulse Animation */}
              <View style={styles.cardIconWrapper}>
                <View style={[styles.iconGlowRing, styles.glowRingBlue]}>
                  <Animated.View style={[
                    styles.pulsatingRing, 
                    styles.pulseRingBlue,
                    { 
                      opacity: pulseAnim,
                      transform: [{ scale: pulseAnim.interpolate({
                        inputRange: [0, 1],
                        outputRange: [0.9, 1.3]
                      })}]
                    }
                  ]} />
                  <View style={[styles.iconMainCircle, styles.mainCircleBlue]}>
                    <Text style={styles.cardIconText}>📍</Text>
                  </View>
                </View>
              </View>
              
              {/* Content */}
              <View style={styles.cardTextContent}>
                <Text style={styles.cardLabelText}>LOCATION</Text>
                <Text style={[styles.cardValueText, styles.valueTextWhite]}>Active</Text>
              </View>
              
              {/* Decorative Elements */}
              <View style={[styles.cardShineEffect, styles.shineTopRight]} />
              <View style={[styles.cardBottomBar, styles.bottomBarBlue]} />
            </View>
          </View>
        </View>
      </Animated.View>

      <ScrollView 
        style={styles.scrollContainer} 
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
        bounces={true}
      >
        {/* Air Quality Index Component - Premium Design */}
        <Animated.View style={[styles.aqiContainer, { opacity: fadeAnim }]}>
          {/* Header Section */}
          <View style={styles.aqiHeader}>
            <View style={styles.aqiHeaderLeft}>
              <View style={styles.aqiIconWrapper}>
                <Text style={styles.aqiHeaderIcon}>🌫️</Text>
              </View>
              <View style={styles.aqiHeaderTextContainer}>
                <Text style={styles.aqiHeaderTitle}>Air Quality Index</Text>
                <View style={styles.aqiLocationRow}>
                  <Text style={styles.aqiLocationIcon}>📍</Text>
                  <Text style={styles.aqiLocationText}>Delhi NCR, India</Text>
                  <View style={styles.liveBadge}>
                    <View style={styles.liveDot} />
                    <Text style={styles.liveText}>LIVE</Text>
                  </View>
                </View>
              </View>
            </View>
            <TouchableOpacity style={styles.aqiRefreshButton} activeOpacity={0.7}>
              <Text style={styles.aqiRefreshIcon}>↻</Text>
            </TouchableOpacity>
          </View>

          {/* Main AQI Display */}
          <View style={styles.aqiMainSection}>
            {/* Large Circular AQI Meter */}
            <View style={styles.aqiMeterContainer}>
              <Animated.View style={[styles.aqiCircleOuter, { transform: [{ scale: pulseAnim }] }]}>
                <View style={styles.aqiCircleMiddle}>
                  <View style={styles.aqiCircleInner}>
                    <Text style={styles.aqiMainNumber}>82</Text>
                    <Text style={styles.aqiMainLabel}>AQI</Text>
                  </View>
                </View>
                {/* Glow effect rings */}
                <View style={styles.aqiGlowRing1} />
                <View style={styles.aqiGlowRing2} />
              </Animated.View>
              
              {/* Status Badge */}
              <View style={styles.aqiStatusBadge}>
                <Text style={styles.aqiStatusText}>MODERATE</Text>
                <Text style={styles.aqiStatusEmoji}>😐</Text>
              </View>
            </View>

            {/* Health Impact & Description */}
            <View style={styles.aqiDescriptionCard}>
              <View style={styles.aqiDescHeader}>
                <Text style={styles.aqiDescIcon}>⚕️</Text>
                <Text style={styles.aqiDescTitle}>Health Impact</Text>
              </View>
              <Text style={styles.aqiDescText}>
                Air quality is acceptable. However, sensitive groups may experience minor breathing discomfort.
              </Text>
              <View style={styles.aqiRecommendRow}>
                <View style={styles.aqiRecommendIcon}>
                  <Text style={styles.aqiRecommendEmoji}>😷</Text>
                </View>
                <Text style={styles.aqiRecommendText}>Mask recommended for sensitive groups</Text>
              </View>
            </View>
          </View>

          {/* Pollutants Grid - Compact */}
          <View style={styles.pollutantsSection}>
            <Text style={styles.pollutantsSectionTitle}>Air Pollutants</Text>
            <View style={styles.pollutantsGrid}>
              {/* PM2.5 */}
              <View style={[styles.pollutantCard, styles.pollutantDanger]}>
                <View style={styles.pollutantTopRow}>
                  <Text style={styles.pollutantLabel}>PM2.5</Text>
                  <Text style={styles.pollutantValueCompact}>35</Text>
                </View>
                <View style={styles.pollutantBar}>
                  <View style={[styles.pollutantBarFill, { width: '70%', backgroundColor: '#EF4444' }]} />
                </View>
                <View style={styles.pollutantBottomRow}>
                  <Text style={styles.pollutantUnit}>μg/m³</Text>
                  <View style={[styles.pollutantStatusDot, { backgroundColor: '#EF4444' }]} />
                </View>
              </View>

              {/* PM10 */}
              <View style={[styles.pollutantCard, styles.pollutantWarning]}>
                <View style={styles.pollutantTopRow}>
                  <Text style={styles.pollutantLabel}>PM10</Text>
                  <Text style={styles.pollutantValueCompact}>58</Text>
                </View>
                <View style={styles.pollutantBar}>
                  <View style={[styles.pollutantBarFill, { width: '55%', backgroundColor: '#FB923C' }]} />
                </View>
                <View style={styles.pollutantBottomRow}>
                  <Text style={styles.pollutantUnit}>μg/m³</Text>
                  <View style={[styles.pollutantStatusDot, { backgroundColor: '#FB923C' }]} />
                </View>
              </View>

              {/* O3 */}
              <View style={[styles.pollutantCard, styles.pollutantGood]}>
                <View style={styles.pollutantTopRow}>
                  <Text style={styles.pollutantLabel}>O₃</Text>
                  <Text style={styles.pollutantValueCompact}>42</Text>
                </View>
                <View style={styles.pollutantBar}>
                  <View style={[styles.pollutantBarFill, { width: '35%', backgroundColor: '#10B981' }]} />
                </View>
                <View style={styles.pollutantBottomRow}>
                  <Text style={styles.pollutantUnit}>ppb</Text>
                  <View style={[styles.pollutantStatusDot, { backgroundColor: '#10B981' }]} />
                </View>
              </View>

              {/* NO2 */}
              <View style={[styles.pollutantCard, styles.pollutantGood]}>
                <View style={styles.pollutantTopRow}>
                  <Text style={styles.pollutantLabel}>NO₂</Text>
                  <Text style={styles.pollutantValueCompact}>28</Text>
                </View>
                <View style={styles.pollutantBar}>
                  <View style={[styles.pollutantBarFill, { width: '30%', backgroundColor: '#10B981' }]} />
                </View>
                <View style={styles.pollutantBottomRow}>
                  <Text style={styles.pollutantUnit}>ppb</Text>
                  <View style={[styles.pollutantStatusDot, { backgroundColor: '#10B981' }]} />
                </View>
              </View>

              {/* SO2 */}
              <View style={[styles.pollutantCard, styles.pollutantGood]}>
                <View style={styles.pollutantTopRow}>
                  <Text style={styles.pollutantLabel}>SO₂</Text>
                  <Text style={styles.pollutantValueCompact}>12</Text>
                </View>
                <View style={styles.pollutantBar}>
                  <View style={[styles.pollutantBarFill, { width: '20%', backgroundColor: '#10B981' }]} />
                </View>
                <View style={styles.pollutantBottomRow}>
                  <Text style={styles.pollutantUnit}>ppb</Text>
                  <View style={[styles.pollutantStatusDot, { backgroundColor: '#10B981' }]} />
                </View>
              </View>

              {/* CO */}
              <View style={[styles.pollutantCard, styles.pollutantGood]}>
                <View style={styles.pollutantTopRow}>
                  <Text style={styles.pollutantLabel}>CO</Text>
                  <Text style={styles.pollutantValueCompact}>0.3</Text>
                </View>
                <View style={styles.pollutantBar}>
                  <View style={[styles.pollutantBarFill, { width: '15%', backgroundColor: '#10B981' }]} />
                </View>
                <View style={styles.pollutantBottomRow}>
                  <Text style={styles.pollutantUnit}>ppm</Text>
                  <View style={[styles.pollutantStatusDot, { backgroundColor: '#10B981' }]} />
                </View>
              </View>
            </View>
          </View>

          {/* AQI Scale Guide */}
          <View style={styles.aqiScaleSection}>
            <Text style={styles.aqiScaleTitle}>AQI Scale</Text>
            <View style={styles.aqiScaleBar}>
              <View style={[styles.aqiScaleSegment, { backgroundColor: '#10B981' }]} />
              <View style={[styles.aqiScaleSegment, { backgroundColor: '#FCD34D' }]} />
              <View style={[styles.aqiScaleSegment, { backgroundColor: '#FB923C' }]} />
              <View style={[styles.aqiScaleSegment, { backgroundColor: '#EF4444' }]} />
              <View style={[styles.aqiScaleSegment, { backgroundColor: '#991B1B' }]} />
              <View style={[styles.aqiScaleSegment, { backgroundColor: '#7C2D12' }]} />
            </View>
            <View style={styles.aqiScaleLabels}>
              <View style={styles.aqiScaleItem}>
                <View style={[styles.aqiScaleDot, { backgroundColor: '#10B981' }]} />
                <Text style={styles.aqiScaleText}>Good</Text>
              </View>
              <View style={styles.aqiScaleItem}>
                <View style={[styles.aqiScaleDot, { backgroundColor: '#FCD34D' }]} />
                <Text style={styles.aqiScaleText}>Fair</Text>
              </View>
              <View style={styles.aqiScaleItem}>
                <View style={[styles.aqiScaleDot, { backgroundColor: '#FB923C' }]} />
                <Text style={styles.aqiScaleText}>Moderate</Text>
              </View>
              <View style={styles.aqiScaleItem}>
                <View style={[styles.aqiScaleDot, { backgroundColor: '#EF4444' }]} />
                <Text style={styles.aqiScaleText}>Poor</Text>
              </View>
              <View style={styles.aqiScaleItem}>
                <View style={[styles.aqiScaleDot, { backgroundColor: '#991B1B' }]} />
                <Text style={styles.aqiScaleText}>V.Poor</Text>
              </View>
              <View style={styles.aqiScaleItem}>
                <View style={[styles.aqiScaleDot, { backgroundColor: '#7C2D12' }]} />
                <Text style={styles.aqiScaleText}>Hazard</Text>
              </View>
            </View>
          </View>

          {/* Last Updated */}
          <View style={styles.aqiFooter}>
            <Text style={styles.aqiFooterIcon}>🕐</Text>
            <Text style={styles.aqiFooterText}>Last updated: 5 minutes ago</Text>
          </View>
        </Animated.View>

        {/* Health Vitals Dashboard - Redesigned */}
        <Animated.View style={[styles.healthVitalsContainer, { opacity: fadeAnim }]}>
          {/* Header */}
          <View style={styles.healthHeader}>
            <View style={styles.healthHeaderLeft}>
              <View style={styles.healthIconWrapper}>
                <Text style={styles.healthHeaderIcon}>❤️</Text>
              </View>
              <View>
                <Text style={styles.healthHeaderTitle}>Health Vitals</Text>
                <View style={styles.healthSubtitleRow}>
                  <View style={styles.syncIndicator}>
                    <View style={styles.syncDot} />
                    <Text style={styles.syncText}>Synced 2m ago</Text>
                  </View>
                </View>
              </View>
            </View>
            <View style={styles.healthScoreBadge}>
              <Text style={styles.healthScoreNumber}>92</Text>
              <Text style={styles.healthScoreLabel}>SCORE</Text>
              <View style={styles.scoreBadge}>
                <Text style={styles.scoreBadgeText}>Excellent</Text>
              </View>
            </View>
          </View>

          {/* Primary Vitals - Large Cards */}
          <View style={styles.primaryVitalsGrid}>
            {/* Heart Rate */}
            <View style={[styles.primaryVitalCard, styles.vitalHeartRate]}>
              <View style={styles.primaryVitalHeader}>
                <View style={styles.vitalIconCircle}>
                  <Text style={styles.primaryVitalIcon}>❤️</Text>
                </View>
                <View style={styles.vitalTrendBadge}>
                  <Text style={styles.vitalTrendText}>+2</Text>
                  <Text style={styles.vitalTrendArrow}>↑</Text>
                </View>
              </View>
              <Text style={styles.primaryVitalValue}>72</Text>
              <Text style={styles.primaryVitalUnit}>BPM</Text>
              <Text style={styles.primaryVitalLabel}>Heart Rate</Text>
              <View style={styles.vitalProgressBar}>
                <View style={[styles.vitalProgressFill, { width: '72%', backgroundColor: '#EF4444' }]} />
              </View>
              <View style={styles.vitalRangeRow}>
                <Text style={styles.vitalRangeText}>60-100 normal</Text>
                <View style={[styles.vitalStatusDot, { backgroundColor: '#10B981' }]} />
              </View>
            </View>

            {/* Blood Oxygen */}
            <View style={[styles.primaryVitalCard, styles.vitalOxygen]}>
              <View style={styles.primaryVitalHeader}>
                <View style={styles.vitalIconCircle}>
                  <Text style={styles.primaryVitalIcon}>🫁</Text>
                </View>
                <View style={styles.vitalTrendBadge}>
                  <Text style={styles.vitalTrendText}>0</Text>
                  <Text style={styles.vitalTrendArrow}>→</Text>
                </View>
              </View>
              <Text style={styles.primaryVitalValue}>98</Text>
              <Text style={styles.primaryVitalUnit}>%</Text>
              <Text style={styles.primaryVitalLabel}>Blood Oxygen</Text>
              <View style={styles.vitalProgressBar}>
                <View style={[styles.vitalProgressFill, { width: '98%', backgroundColor: '#3B82F6' }]} />
              </View>
              <View style={styles.vitalRangeRow}>
                <Text style={styles.vitalRangeText}>95-100 normal</Text>
                <View style={[styles.vitalStatusDot, { backgroundColor: '#10B981' }]} />
              </View>
            </View>
          </View>

          {/* Secondary Vitals - Compact Grid */}
          <View style={styles.secondaryVitalsSection}>
            <Text style={styles.secondaryVitalsTitle}>Today's Activity</Text>
            <View style={styles.secondaryVitalsGrid}>
              {/* Steps */}
              <View style={styles.secondaryVitalCard}>
                <View style={styles.secondaryVitalTop}>
                  <View style={styles.secondaryIconWrapper}>
                    <Text style={styles.secondaryVitalIcon}>👟</Text>
                  </View>
                  <View style={styles.secondaryProgressCircle}>
                    <Text style={styles.secondaryProgressText}>62%</Text>
                  </View>
                </View>
                <Text style={styles.secondaryVitalValue}>6,247</Text>
                <Text style={styles.secondaryVitalLabel}>Steps</Text>
                <Text style={styles.secondaryVitalTarget}>Goal: 10,000</Text>
              </View>

              {/* Calories */}
              <View style={styles.secondaryVitalCard}>
                <View style={styles.secondaryVitalTop}>
                  <View style={styles.secondaryIconWrapper}>
                    <Text style={styles.secondaryVitalIcon}>�</Text>
                  </View>
                  <View style={styles.secondaryProgressCircle}>
                    <Text style={styles.secondaryProgressText}>76%</Text>
                  </View>
                </View>
                <Text style={styles.secondaryVitalValue}>1,890</Text>
                <Text style={styles.secondaryVitalLabel}>Calories</Text>
                <Text style={styles.secondaryVitalTarget}>Goal: 2,500</Text>
              </View>

              {/* Water */}
              <View style={styles.secondaryVitalCard}>
                <View style={styles.secondaryVitalTop}>
                  <View style={styles.secondaryIconWrapper}>
                    <Text style={styles.secondaryVitalIcon}>💧</Text>
                  </View>
                  <View style={styles.secondaryProgressCircle}>
                    <Text style={styles.secondaryProgressText}>48%</Text>
                  </View>
                </View>
                <Text style={styles.secondaryVitalValue}>1.2L</Text>
                <Text style={styles.secondaryVitalLabel}>Water</Text>
                <Text style={styles.secondaryVitalTarget}>Goal: 2.5L</Text>
              </View>

              {/* Sleep */}
              <View style={styles.secondaryVitalCard}>
                <View style={styles.secondaryVitalTop}>
                  <View style={styles.secondaryIconWrapper}>
                    <Text style={styles.secondaryVitalIcon}>😴</Text>
                  </View>
                  <View style={styles.secondaryProgressCircle}>
                    <Text style={styles.secondaryProgressText}>94%</Text>
                  </View>
                </View>
                <Text style={styles.secondaryVitalValue}>7.5h</Text>
                <Text style={styles.secondaryVitalLabel}>Sleep</Text>
                <Text style={styles.secondaryVitalTarget}>Goal: 8h</Text>
              </View>
            </View>
          </View>

          {/* Quick Action Button */}
          <TouchableOpacity style={styles.viewDetailsButton} activeOpacity={0.8}>
            <Text style={styles.viewDetailsIcon}>📊</Text>
            <Text style={styles.viewDetailsText}>View Detailed Health Report</Text>
            <Text style={styles.viewDetailsArrow}>→</Text>
          </TouchableOpacity>
        </Animated.View>

        {/* Smart Insights - Redesigned */}
        <Animated.View style={[styles.insightsContainer, { opacity: fadeAnim }]}>
          {/* Header */}
          <View style={styles.insightsHeader}>
            <View style={styles.insightsHeaderLeft}>
              <View style={styles.insightsIconWrapper}>
                <Text style={styles.insightsHeaderIcon}>🤖</Text>
              </View>
              <View>
                <Text style={styles.insightsHeaderTitle}>Smart Insights</Text>
                <View style={styles.insightsSubtitleRow}>
                  <Text style={styles.aiIndicator}>⚡</Text>
                  <Text style={styles.insightsSubtitle}>AI-powered recommendations</Text>
                </View>
              </View>
            </View>
            <View style={styles.insightsBadge}>
              <Text style={styles.insightsCount}>3</Text>
            </View>
          </View>

          {/* Insights Cards */}
          <View style={styles.insightsCardsContainer}>
            {/* High Priority */}
            <View style={[styles.insightCard, styles.insightCardHigh]}>
              <View style={styles.insightCardHeader}>
                <View style={styles.insightIconBadge}>
                  <Text style={styles.insightIcon}>🏃‍♂️</Text>
                </View>
                <View style={styles.insightPriorityBadge}>
                  <View style={[styles.priorityDot, { backgroundColor: '#EF4444' }]} />
                  <Text style={styles.insightPriorityText}>HIGH PRIORITY</Text>
                </View>
              </View>
              
              <Text style={styles.insightTitle}>Avoid Outdoor Exercise</Text>
              <Text style={styles.insightDescription}>
                PM2.5 levels will peak between 2-4 PM today. Air quality is unhealthy for sensitive groups. Consider indoor workouts or postpone until evening.
              </Text>
              
              <View style={styles.insightFooter}>
                <View style={styles.insightTimeRow}>
                  <Text style={styles.insightTimeIcon}>🕐</Text>
                  <Text style={styles.insightTimeText}>Peak: 2-4 PM</Text>
                </View>
                <TouchableOpacity style={styles.insightActionButton} activeOpacity={0.7}>
                  <Text style={styles.insightActionText}>View Details</Text>
                  <Text style={styles.insightActionArrow}>→</Text>
                </TouchableOpacity>
              </View>
            </View>

            {/* Medium Priority */}
            <View style={[styles.insightCard, styles.insightCardMedium]}>
              <View style={styles.insightCardHeader}>
                <View style={styles.insightIconBadge}>
                  <Text style={styles.insightIcon}>💧</Text>
                </View>
                <View style={styles.insightPriorityBadge}>
                  <View style={[styles.priorityDot, { backgroundColor: '#FB923C' }]} />
                  <Text style={styles.insightPriorityText}>MEDIUM</Text>
                </View>
              </View>
              
              <Text style={styles.insightTitle}>Increase Hydration</Text>
              <Text style={styles.insightDescription}>
                You're at 48% of your daily water goal. Drinking more water helps your body filter out pollutants and maintain optimal health.
              </Text>
              
              <View style={styles.insightProgressSection}>
                <View style={styles.insightProgressBar}>
                  <View style={[styles.insightProgressFill, { width: '48%', backgroundColor: '#3B82F6' }]} />
                </View>
                <Text style={styles.insightProgressText}>1.2L / 2.5L</Text>
              </View>
              
              <View style={styles.insightFooter}>
                <View style={styles.insightTimeRow}>
                  <Text style={styles.insightTimeIcon}>🎯</Text>
                  <Text style={styles.insightTimeText}>Target: 2.5L</Text>
                </View>
                <TouchableOpacity style={styles.insightActionButton} activeOpacity={0.7}>
                  <Text style={styles.insightActionText}>Log Water</Text>
                  <Text style={styles.insightActionArrow}>+</Text>
                </TouchableOpacity>
              </View>
            </View>

            {/* Wellness Tip */}
            <View style={[styles.insightCard, styles.insightCardInfo]}>
              <View style={styles.insightCardHeader}>
                <View style={styles.insightIconBadge}>
                  <Text style={styles.insightIcon}>😷</Text>
                </View>
                <View style={styles.insightPriorityBadge}>
                  <View style={[styles.priorityDot, { backgroundColor: '#8B5CF6' }]} />
                  <Text style={styles.insightPriorityText}>TIP</Text>
                </View>
              </View>
              
              <Text style={styles.insightTitle}>N95 Mask Recommended</Text>
              <Text style={styles.insightDescription}>
                When AQI exceeds 80, wearing an N95 or KN95 mask can filter out 95% of airborne particles, providing excellent protection.
              </Text>
              
              <View style={styles.insightFooter}>
                <View style={styles.insightBenefitRow}>
                  <View style={styles.benefitChip}>
                    <Text style={styles.benefitChipText}>95% Filter</Text>
                  </View>
                  <View style={styles.benefitChip}>
                    <Text style={styles.benefitChipText}>PM2.5 Protection</Text>
                  </View>
                </View>
              </View>
            </View>
          </View>

          {/* View All Button */}
          <TouchableOpacity style={styles.viewAllInsightsButton} activeOpacity={0.8}>
            <Text style={styles.viewAllInsightsText}>View All Insights</Text>
            <Text style={styles.viewAllInsightsArrow}>→</Text>
          </TouchableOpacity>
        </Animated.View>

        {/* Quick Actions - Redesigned */}
        <Animated.View style={[styles.quickActionsSection, { opacity: fadeAnim }]}>
          {/* Section Header */}
          <View style={styles.quickActionsHeader}>
            <View style={styles.quickActionsHeaderLeft}>
              <Text style={styles.quickActionsIcon}>⚡</Text>
              <Text style={styles.quickActionsTitle}>Quick Actions</Text>
            </View>
            <View style={styles.quickActionsBadge}>
              <Text style={styles.quickActionsBadgeText}>2</Text>
            </View>
          </View>

          {/* Action Cards */}
          <View style={styles.actionCardsContainer}>
            {/* Log Symptoms Card */}
            <TouchableOpacity style={styles.actionCardPrimary} activeOpacity={0.8}>
              <View style={styles.actionCardGradientOverlay} />
              
              <View style={styles.actionCardContent}>
                <View style={styles.actionCardHeader}>
                  <View style={styles.actionCardIconBadge}>
                    <Text style={styles.actionCardIcon}>🩺</Text>
                  </View>
                  <View style={styles.actionStatusBadge}>
                    <View style={styles.actionStatusDot} />
                    <Text style={styles.actionStatusText}>HEALTH</Text>
                  </View>
                </View>
                
                <View style={styles.actionCardBody}>
                  <Text style={styles.actionCardTitle}>Log Symptoms</Text>
                  <Text style={styles.actionCardDescription}>
                    Track how you feel today and monitor health patterns over time
                  </Text>
                  
                  <View style={styles.actionCardFooter}>
                    <View style={styles.actionFeatures}>
                      <View style={styles.actionFeatureChip}>
                        <Text style={styles.actionFeatureIcon}>📊</Text>
                        <Text style={styles.actionFeatureText}>Analytics</Text>
                      </View>
                      <View style={styles.actionFeatureChip}>
                        <Text style={styles.actionFeatureIcon}>📅</Text>
                        <Text style={styles.actionFeatureText}>Daily Log</Text>
                      </View>
                    </View>
                    
                    <View style={styles.actionCardButton}>
                      <Text style={styles.actionCardButtonText}>Start</Text>
                      <Text style={styles.actionCardButtonArrow}>→</Text>
                    </View>
                  </View>
                </View>
              </View>
            </TouchableOpacity>

            {/* Air Quality Map Card */}
            <TouchableOpacity style={styles.actionCardSecondary} activeOpacity={0.8}>
              <View style={styles.actionCardGradientOverlayAlt} />
              
              <View style={styles.actionCardContent}>
                <View style={styles.actionCardHeader}>
                  <View style={styles.actionCardIconBadgeAlt}>
                    <Text style={styles.actionCardIcon}>🗺️</Text>
                  </View>
                  <View style={styles.actionStatusBadgeAlt}>
                    <View style={styles.actionStatusDotAlt} />
                    <Text style={styles.actionStatusTextAlt}>AIR QUALITY</Text>
                  </View>
                </View>
                
                <View style={styles.actionCardBody}>
                  <Text style={styles.actionCardTitleAlt}>Air Quality Map</Text>
                  <Text style={styles.actionCardDescriptionAlt}>
                    Find clean areas nearby and plan your outdoor activities
                  </Text>
                  
                  <View style={styles.actionCardFooter}>
                    <View style={styles.actionFeatures}>
                      <View style={styles.actionFeatureChipAlt}>
                        <Text style={styles.actionFeatureIcon}>📍</Text>
                        <Text style={styles.actionFeatureTextAlt}>Live Data</Text>
                      </View>
                      <View style={styles.actionFeatureChipAlt}>
                        <Text style={styles.actionFeatureIcon}>🌍</Text>
                        <Text style={styles.actionFeatureTextAlt}>Nearby</Text>
                      </View>
                    </View>
                    
                    <View style={styles.actionCardButtonAlt}>
                      <Text style={styles.actionCardButtonTextAlt}>Explore</Text>
                      <Text style={styles.actionCardButtonArrowAlt}>→</Text>
                    </View>
                  </View>
                </View>
              </View>
            </TouchableOpacity>
          </View>
        </Animated.View>

        <View style={styles.footerSpacing} />
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F8FAFC',
  },
  heroHeader: {
    backgroundColor: '#3B82F6',
    paddingTop: 35,
    paddingBottom: 16,
    paddingHorizontal: 18,
    borderBottomLeftRadius: 28,
    borderBottomRightRadius: 28,
    position: 'relative',
    overflow: 'hidden',
    shadowColor: '#3B82F6',
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.3,
    shadowRadius: 16,
    elevation: 10,
  },
  headerDecoration1: {
    position: 'absolute',
    width: 200,
    height: 200,
    borderRadius: 100,
    backgroundColor: 'rgba(139, 92, 246, 0.1)',
    top: -50,
    right: -50,
  },
  headerDecoration2: {
    position: 'absolute',
    width: 150,
    height: 150,
    borderRadius: 75,
    backgroundColor: 'rgba(236, 72, 153, 0.1)',
    top: 100,
    left: -30,
  },
  headerDecoration3: {
    position: 'absolute',
    width: 100,
    height: 100,
    borderRadius: 50,
    backgroundColor: 'rgba(59, 130, 246, 0.1)',
    bottom: -20,
    right: 50,
  },
  headerContent: {
    position: 'relative',
    zIndex: 1,
  },
  topRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 14,
  },
  timeContainer: {
    flex: 1,
  },
  timeText: {
    fontSize: 13,
    fontWeight: '700',
    color: 'white',
    marginBottom: 2,
    letterSpacing: 0.4,
  },
  dateText: {
    fontSize: 9,
    color: 'rgba(255, 255, 255, 0.6)',
    fontWeight: '500',
  },
  profileButton: {
    position: 'relative',
  },
  profileImagePlaceholder: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: '#8B5CF6',
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 2,
    borderColor: 'rgba(255, 255, 255, 0.25)',
    shadowColor: '#8B5CF6',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.4,
    shadowRadius: 8,
    elevation: 6,
  },
  profileInitial: {
    fontSize: 18,
    fontWeight: 'bold',
    color: 'white',
  },
  notificationDot: {
    position: 'absolute',
    top: 1,
    right: 1,
    width: 10,
    height: 10,
    borderRadius: 5,
    backgroundColor: '#EF4444',
    borderWidth: 2,
    borderColor: '#1E293B',
  },
  greetingContainer: {
    marginBottom: 14,
  },
  greetingText: {
    fontSize: 22,
    fontWeight: '800',
    color: '#FFFFFF',
    marginBottom: 4,
    letterSpacing: -0.5,
  },
  greetingSubtext: {
    fontSize: 12,
    color: 'rgba(255, 255, 255, 0.9)',
    fontWeight: '600',
    letterSpacing: 0.2,
  },
  quickStatsRow: {
    flexDirection: 'row',
    gap: 10,
    marginTop: 16,
    paddingHorizontal: 2,
  },
  quickStat: {
    flex: 1,
    borderRadius: 20,
    paddingVertical: 12,
    paddingHorizontal: 8,
    position: 'relative',
    overflow: 'hidden',
    borderWidth: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.2,
    shadowRadius: 16,
    elevation: 10,
    minHeight: 115,
    justifyContent: 'space-between',
  },
  quickStatGreen: {
    backgroundColor: 'rgba(34, 197, 94, 0.92)',
    borderColor: 'rgba(255, 255, 255, 0.35)',
  },
  quickStatOrange: {
    backgroundColor: 'rgba(251, 146, 60, 0.92)',
    borderColor: 'rgba(255, 255, 255, 0.35)',
  },
  quickStatBlue: {
    backgroundColor: 'rgba(59, 130, 246, 0.92)',
    borderColor: 'rgba(255, 255, 255, 0.35)',
  },
  // Card Elements - Premium Design
  cardGradientBg: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    borderRadius: 22,
    opacity: 0.15,
  },
  gradientGreen: {
    backgroundColor: '#22C55E',
  },
  gradientOrange: {
    backgroundColor: '#FB923C',
  },
  gradientBlue: {
    backgroundColor: '#3B82F6',
  },
  cardIconWrapper: {
    alignItems: 'center',
    marginBottom: 8,
    marginTop: 0,
  },
  iconGlowRing: {
    width: 48,
    height: 48,
    borderRadius: 24,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 2,
    borderColor: 'rgba(255, 255, 255, 0.5)',
    backgroundColor: 'rgba(255, 255, 255, 0.12)',
  },
  glowRingGreen: {
    shadowColor: '#22C55E',
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.6,
    shadowRadius: 15,
    elevation: 8,
  },
  glowRingOrange: {
    shadowColor: '#FB923C',
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.6,
    shadowRadius: 15,
    elevation: 8,
  },
  glowRingBlue: {
    shadowColor: '#3B82F6',
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.6,
    shadowRadius: 15,
    elevation: 8,
  },
  iconMainCircle: {
    width: 36,
    height: 36,
    borderRadius: 18,
    alignItems: 'center',
    justifyContent: 'center',
  },
  mainCircleGreen: {
    backgroundColor: '#FFFFFF',
  },
  mainCircleOrange: {
    backgroundColor: '#FFFFFF',
  },
  mainCircleBlue: {
    backgroundColor: '#FFFFFF',
  },
  cardIconText: {
    fontSize: 16,
  },
  cardTextContent: {
    alignItems: 'center',
    paddingBottom: 2,
  },
  cardLabelText: {
    fontSize: 9,
    fontWeight: '800',
    letterSpacing: 1.3,
    marginBottom: 3,
    color: '#FFFFFF',
    textShadowColor: 'rgba(0, 0, 0, 0.35)',
    textShadowOffset: { width: 0, height: 1 },
    textShadowRadius: 3,
    textTransform: 'uppercase',
  },
  cardValueText: {
    fontSize: 14,
    fontWeight: '800',
    letterSpacing: 0.3,
  },
  valueTextWhite: {
    color: '#FFFFFF',
    textShadowColor: 'rgba(0, 0, 0, 0.3)',
    textShadowOffset: { width: 0, height: 1 },
    textShadowRadius: 2,
  },
  cardShineEffect: {
    position: 'absolute',
    width: 50,
    height: 50,
    borderRadius: 25,
    backgroundColor: 'rgba(255, 255, 255, 0.12)',
  },
  shineTopRight: {
    top: -15,
    right: -15,
  },
  cardBottomBar: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    height: 3.5,
    borderBottomLeftRadius: 20,
    borderBottomRightRadius: 20,
  },
  bottomBarGreen: {
    backgroundColor: 'rgba(255, 255, 255, 0.85)',
  },
  bottomBarOrange: {
    backgroundColor: 'rgba(255, 255, 255, 0.85)',
  },
  bottomBarBlue: {
    backgroundColor: 'rgba(255, 255, 255, 0.85)',
  },
  // Pulse Animation for Location
  pulsatingRing: {
    position: 'absolute',
    width: 48,
    height: 48,
    borderRadius: 24,
    borderWidth: 2,
  },
  pulseRingBlue: {
    borderColor: 'rgba(255, 255, 255, 0.5)',
  },
  scrollContainer: {
    flex: 1,
  },
  scrollContent: {
    padding: 18,
    paddingTop: 18,
    paddingBottom: 30,
  },
  // Air Quality Index Container
  aqiContainer: {
    marginBottom: 20,
    marginHorizontal: '2%',
    backgroundColor: '#FFFFFF',
    borderRadius: 24,
    padding: width * 0.045,
    borderWidth: 2,
    borderColor: '#E2E8F0',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.08,
    shadowRadius: 12,
    elevation: 8,
  },
  
  // Header Styles
  aqiHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 20,
  },
  aqiHeaderLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    flex: 1,
  },
  aqiIconWrapper: {
    width: width * 0.12,
    height: width * 0.12,
    borderRadius: width * 0.06,
    backgroundColor: '#DBEAFE',
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 2,
    borderColor: '#93C5FD',
  },
  aqiHeaderIcon: {
    fontSize: width * 0.06,
  },
  aqiHeaderTextContainer: {
    flex: 1,
  },
  aqiHeaderTitle: {
    fontSize: width * 0.04,
    fontWeight: '800',
    color: '#1E293B',
    letterSpacing: 0.3,
    marginBottom: 4,
  },
  aqiLocationRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    flexWrap: 'wrap',
  },
  aqiLocationIcon: {
    fontSize: width * 0.025,
  },
  aqiLocationText: {
    fontSize: width * 0.028,
    color: '#64748B',
    fontWeight: '600',
    letterSpacing: 0.2,
  },
  liveBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FEE2E2',
    paddingHorizontal: 6,
    paddingVertical: 2,
    borderRadius: 8,
    marginLeft: 4,
    gap: 3,
  },
  liveDot: {
    width: 5,
    height: 5,
    borderRadius: 2.5,
    backgroundColor: '#EF4444',
  },
  liveText: {
    fontSize: 8,
    fontWeight: '900',
    color: '#EF4444',
    letterSpacing: 0.5,
  },
  aqiRefreshButton: {
    width: width * 0.11,
    height: width * 0.11,
    borderRadius: width * 0.055,
    backgroundColor: '#DBEAFE',
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 1.5,
    borderColor: '#93C5FD',
  },
  aqiRefreshIcon: {
    fontSize: width * 0.055,
    color: '#3B82F6',
    fontWeight: 'bold',
  },
  
  // Main Section Styles
  aqiMainSection: {
    marginBottom: 20,
  },
  aqiMeterContainer: {
    alignItems: 'center',
    marginBottom: 20,
  },
  aqiCircleOuter: {
    width: width * 0.4,
    height: width * 0.4,
    borderRadius: width * 0.2,
    justifyContent: 'center',
    alignItems: 'center',
    position: 'relative',
  },
  aqiCircleMiddle: {
    width: width * 0.4,
    height: width * 0.4,
    borderRadius: width * 0.2,
    backgroundColor: '#FFF7ED',
    borderWidth: 3,
    borderColor: 'rgba(251, 146, 60, 0.4)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  aqiCircleInner: {
    width: width * 0.325,
    height: width * 0.325,
    borderRadius: width * 0.1625,
    backgroundColor: '#FFFFFF',
    borderWidth: 4,
    borderColor: '#FB923C',
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#FB923C',
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.4,
    shadowRadius: 12,
    elevation: 10,
  },
  aqiGlowRing1: {
    position: 'absolute',
    width: width * 0.45,
    height: width * 0.45,
    borderRadius: width * 0.225,
    borderWidth: 1,
    borderColor: 'rgba(251, 146, 60, 0.15)',
  },
  aqiGlowRing2: {
    position: 'absolute',
    width: width * 0.5,
    height: width * 0.5,
    borderRadius: width * 0.25,
    borderWidth: 1,
    borderColor: 'rgba(251, 146, 60, 0.08)',
  },
  aqiMainNumber: {
    fontSize: width * 0.12,
    fontWeight: '900',
    color: '#FB923C',
    letterSpacing: -2,
    textShadowColor: 'rgba(251, 146, 60, 0.3)',
    textShadowOffset: { width: 0, height: 2 },
    textShadowRadius: 8,
  },
  aqiMainLabel: {
    fontSize: width * 0.028,
    fontWeight: '800',
    color: 'rgba(251, 146, 60, 0.8)',
    letterSpacing: 1.5,
    marginTop: 4,
  },
  aqiStatusBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FB923C',
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 20,
    marginTop: 16,
    gap: 6,
    shadowColor: '#FB923C',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.4,
    shadowRadius: 8,
    elevation: 6,
  },
  aqiStatusText: {
    fontSize: 12,
    fontWeight: '900',
    color: 'white',
    letterSpacing: 1.2,
  },
  aqiStatusEmoji: {
    fontSize: 14,
  },
  
  // Description Card
  aqiDescriptionCard: {
    backgroundColor: '#F0F9FF',
    borderRadius: 16,
    padding: width * 0.035,
    borderWidth: 1.5,
    borderColor: '#BFDBFE',
  },
  aqiDescHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    marginBottom: 8,
  },
  aqiDescIcon: {
    fontSize: width * 0.04,
  },
  aqiDescTitle: {
    fontSize: width * 0.032,
    fontWeight: '700',
    color: '#3B82F6',
    letterSpacing: 0.3,
  },
  aqiDescText: {
    fontSize: width * 0.028,
    color: '#64748B',
    lineHeight: width * 0.042,
    marginBottom: 12,
    fontWeight: '500',
  },
  aqiRecommendRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    backgroundColor: '#DBEAFE',
    padding: 10,
    borderRadius: 12,
  },
  aqiRecommendIcon: {
    width: 28,
    height: 28,
    borderRadius: 14,
    backgroundColor: '#93C5FD',
    justifyContent: 'center',
    alignItems: 'center',
  },
  aqiRecommendEmoji: {
    fontSize: 14,
  },
  aqiRecommendText: {
    fontSize: 10,
    color: '#1E293B',
    fontWeight: '600',
    flex: 1,
    letterSpacing: 0.2,
  },
  
  // Pollutants Section
  pollutantsSection: {
    marginBottom: 20,
  },
  pollutantsSectionTitle: {
    fontSize: 14,
    fontWeight: '800',
    color: '#1E293B',
    marginBottom: 14,
    letterSpacing: 0.4,
  },
  pollutantsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: width * 0.02,
    justifyContent: 'space-between',
  },
  pollutantCard: {
    width: '48%',
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    padding: width * 0.03,
    borderWidth: 1.5,
    minWidth: 140,
    marginBottom: width * 0.02,
  },
  pollutantDanger: {
    borderColor: '#FCA5A5',
    backgroundColor: '#FEF2F2',
  },
  pollutantWarning: {
    borderColor: '#FDBA74',
    backgroundColor: '#FFF7ED',
  },
  pollutantGood: {
    borderColor: '#6EE7B7',
    backgroundColor: '#F0FDF4',
  },
  pollutantTopRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: width * 0.025,
  },
  pollutantLabel: {
    fontSize: width * 0.032,
    fontWeight: '900',
    color: '#1E293B',
    letterSpacing: 0.6,
  },
  pollutantValueCompact: {
    fontSize: width * 0.08,
    fontWeight: '900',
    color: '#1E293B',
    letterSpacing: -1,
  },
  pollutantBar: {
    height: width * 0.015,
    backgroundColor: '#E2E8F0',
    borderRadius: 3,
    overflow: 'hidden',
    marginBottom: width * 0.025,
  },
  pollutantBarFill: {
    height: '100%',
    borderRadius: 3,
  },
  pollutantBottomRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  pollutantUnit: {
    fontSize: width * 0.028,
    color: '#64748B',
    fontWeight: '700',
    letterSpacing: 0.3,
  },
  pollutantStatusDot: {
    width: width * 0.022,
    height: width * 0.022,
    borderRadius: width * 0.011,
  },
  
  // AQI Scale Section
  aqiScaleSection: {
    marginBottom: 16,
  },
  aqiScaleTitle: {
    fontSize: width * 0.032,
    fontWeight: '800',
    color: '#1E293B',
    marginBottom: 10,
    letterSpacing: 0.4,
  },
  aqiScaleBar: {
    height: width * 0.03,
    flexDirection: 'row',
    borderRadius: 6,
    overflow: 'hidden',
    marginBottom: 12,
  },
  aqiScaleSegment: {
    flex: 1,
  },
  aqiScaleLabels: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    flexWrap: 'wrap',
    gap: width * 0.02,
  },
  aqiScaleItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
  },
  aqiScaleDot: {
    width: width * 0.02,
    height: width * 0.02,
    borderRadius: width * 0.01,
  },
  aqiScaleText: {
    fontSize: width * 0.022,
    color: '#64748B',
    fontWeight: '600',
    letterSpacing: 0.2,
  },
  
  // Footer
  aqiFooter: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 6,
    paddingTop: 12,
    borderTopWidth: 1,
    borderTopColor: '#E2E8F0',
  },
  aqiFooterIcon: {
    fontSize: width * 0.03,
  },
  aqiFooterText: {
    fontSize: width * 0.025,
    color: '#94A3B8',
    fontWeight: '600',
    letterSpacing: 0.2,
  },
  trendModerate: {
    backgroundColor: '#FB923C',
  },
  trendUnhealthy: {
    backgroundColor: '#EF4444',
  },
  trendIndicator: {
    position: 'absolute',
    left: '65%',
    top: -2,
    width: 2,
    height: 12,
    backgroundColor: 'white',
  },
  // Health Vitals Container
  healthVitalsContainer: {
    marginBottom: 20,
    marginHorizontal: '2%',
    backgroundColor: '#FFFFFF',
    borderRadius: 24,
    padding: width * 0.045,
    borderWidth: 2,
    borderColor: '#E2E8F0',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.08,
    shadowRadius: 12,
    elevation: 8,
  },
  
  // Header Styles
  healthHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 20,
  },
  healthHeaderLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    flex: 1,
  },
  healthIconWrapper: {
    width: width * 0.12,
    height: width * 0.12,
    borderRadius: width * 0.06,
    backgroundColor: '#FEE2E2',
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 2,
    borderColor: '#FCA5A5',
  },
  healthHeaderIcon: {
    fontSize: width * 0.06,
  },
  healthHeaderTitle: {
    fontSize: width * 0.04,
    fontWeight: '800',
    color: '#1E293B',
    letterSpacing: 0.3,
    marginBottom: 4,
  },
  healthSubtitleRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  syncIndicator: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
  },
  syncDot: {
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: '#10B981',
  },
  syncText: {
    fontSize: width * 0.026,
    color: '#64748B',
    fontWeight: '600',
  },
  healthScoreBadge: {
    backgroundColor: '#F0FDF4',
    paddingHorizontal: 14,
    paddingVertical: 10,
    borderRadius: 16,
    alignItems: 'center',
    borderWidth: 1.5,
    borderColor: '#86EFAC',
  },
  healthScoreNumber: {
    fontSize: width * 0.07,
    fontWeight: '900',
    color: '#10B981',
    letterSpacing: -1,
  },
  healthScoreLabel: {
    fontSize: width * 0.022,
    color: 'rgba(16, 185, 129, 0.8)',
    fontWeight: '800',
    letterSpacing: 1,
    marginTop: 2,
  },
  scoreBadge: {
    backgroundColor: '#10B981',
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: 8,
    marginTop: 4,
  },
  scoreBadgeText: {
    fontSize: width * 0.02,
    fontWeight: '800',
    color: 'white',
    letterSpacing: 0.5,
  },
  
  // Primary Vitals (Large Cards)
  primaryVitalsGrid: {
    flexDirection: 'row',
    gap: width * 0.03,
    marginBottom: 20,
  },
  primaryVitalCard: {
    flex: 1,
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    padding: width * 0.035,
    borderWidth: 1.5,
  },
  vitalHeartRate: {
    borderColor: '#FCA5A5',
    backgroundColor: '#FEF2F2',
  },
  vitalOxygen: {
    borderColor: '#93C5FD',
    backgroundColor: '#EFF6FF',
  },
  primaryVitalHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  vitalIconCircle: {
    width: width * 0.1,
    height: width * 0.1,
    borderRadius: width * 0.05,
    backgroundColor: '#FFFFFF',
    justifyContent: 'center',
    alignItems: 'center',
  },
  primaryVitalIcon: {
    fontSize: width * 0.05,
  },
  vitalTrendBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#D1FAE5',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 10,
    gap: 2,
  },
  vitalTrendText: {
    fontSize: width * 0.025,
    fontWeight: '800',
    color: '#10B981',
  },
  vitalTrendArrow: {
    fontSize: width * 0.028,
    color: '#10B981',
  },
  primaryVitalValue: {
    fontSize: width * 0.1,
    fontWeight: '900',
    color: '#1E293B',
    letterSpacing: -2,
    marginBottom: 2,
  },
  primaryVitalUnit: {
    fontSize: width * 0.03,
    fontWeight: '700',
    color: '#64748B',
    letterSpacing: 1,
    marginBottom: 8,
  },
  primaryVitalLabel: {
    fontSize: width * 0.028,
    fontWeight: '600',
    color: '#64748B',
    marginBottom: 10,
  },
  vitalProgressBar: {
    height: width * 0.012,
    backgroundColor: '#E2E8F0',
    borderRadius: 4,
    overflow: 'hidden',
    marginBottom: 8,
  },
  vitalProgressFill: {
    height: '100%',
    borderRadius: 4,
  },
  vitalRangeRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  vitalRangeText: {
    fontSize: width * 0.022,
    color: '#94A3B8',
    fontWeight: '600',
  },
  vitalStatusDot: {
    width: width * 0.02,
    height: width * 0.02,
    borderRadius: width * 0.01,
  },
  
  // Secondary Vitals (Activity Grid)
  secondaryVitalsSection: {
    marginBottom: 16,
  },
  secondaryVitalsTitle: {
    fontSize: width * 0.032,
    fontWeight: '800',
    color: '#1E293B',
    marginBottom: 12,
    letterSpacing: 0.4,
  },
  secondaryVitalsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: width * 0.02,
    justifyContent: 'space-between',
  },
  secondaryVitalCard: {
    width: '48%',
    backgroundColor: '#F8FAFC',
    borderRadius: 14,
    padding: width * 0.03,
    borderWidth: 1.5,
    borderColor: '#E2E8F0',
  },
  secondaryVitalTop: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 10,
  },
  secondaryIconWrapper: {
    width: width * 0.08,
    height: width * 0.08,
    borderRadius: width * 0.04,
    backgroundColor: '#E2E8F0',
    justifyContent: 'center',
    alignItems: 'center',
  },
  secondaryVitalIcon: {
    fontSize: width * 0.04,
  },
  secondaryProgressCircle: {
    width: width * 0.08,
    height: width * 0.08,
    borderRadius: width * 0.04,
    backgroundColor: '#DBEAFE',
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 2,
    borderColor: '#3B82F6',
  },
  secondaryProgressText: {
    fontSize: width * 0.022,
    fontWeight: '900',
    color: '#3B82F6',
  },
  secondaryVitalValue: {
    fontSize: width * 0.055,
    fontWeight: '900',
    color: '#1E293B',
    letterSpacing: -1,
    marginBottom: 2,
  },
  secondaryVitalLabel: {
    fontSize: width * 0.026,
    fontWeight: '600',
    color: '#64748B',
    marginBottom: 4,
  },
  secondaryVitalTarget: {
    fontSize: width * 0.022,
    color: '#94A3B8',
    fontWeight: '600',
  },
  
  // View Details Button
  viewDetailsButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#DBEAFE',
    paddingVertical: 14,
    paddingHorizontal: 20,
    borderRadius: 14,
    gap: 8,
    borderWidth: 1.5,
    borderColor: '#93C5FD',
  },
  viewDetailsIcon: {
    fontSize: width * 0.04,
  },
  viewDetailsText: {
    fontSize: width * 0.032,
    fontWeight: '700',
    color: '#3B82F6',
    letterSpacing: 0.3,
  },
  viewDetailsArrow: {
    fontSize: width * 0.04,
    color: '#3B82F6',
    fontWeight: 'bold',
  },
  
  // Legacy Card Styles (for other sections)
  card: {
    backgroundColor: '#1E293B',
    borderRadius: 24,
    padding: 18,
    marginBottom: 18,
    marginHorizontal: '2%',
    borderWidth: 1.5,
    borderColor: 'rgba(255, 255, 255, 0.12)',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.2,
    shadowRadius: 12,
    elevation: 8,
  },
  cardHeaderRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 20,
  },
  cardHeaderLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    flex: 1,
  },
  iconBadge: {
    width: 52,
    height: 52,
    borderRadius: 26,
    backgroundColor: 'rgba(139, 92, 246, 0.18)',
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 2,
    borderColor: 'rgba(139, 92, 246, 0.3)',
    shadowColor: '#8B5CF6',
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.25,
    shadowRadius: 6,
    elevation: 4,
  },
  iconBadgePurple: {
    backgroundColor: 'rgba(139, 92, 246, 0.18)',
    borderColor: 'rgba(139, 92, 246, 0.3)',
    shadowColor: '#8B5CF6',
  },
  cardIconLarge: {
    fontSize: 26,
  },
  cardTitleLarge: {
    fontSize: 16,
    fontWeight: '800',
    color: 'white',
    marginBottom: 2,
    letterSpacing: 0.2,
  },
  cardSubtitle: {
    fontSize: 11,
    color: 'rgba(255, 255, 255, 0.55)',
    fontWeight: '500',
    letterSpacing: 0.3,
  },
  vitalCardPrimary: {
    borderTopColor: '#EF4444',
  },
  vitalCardSecondary: {
    borderTopColor: '#3B82F6',
  },
  vitalHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  vitalIcon: {
    fontSize: 24,
  },
  trendBadgeUp: {
    width: 24,
    height: 24,
    borderRadius: 12,
    backgroundColor: 'rgba(34, 197, 94, 0.2)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  trendBadgeStable: {
    width: 24,
    height: 24,
    borderRadius: 12,
    backgroundColor: 'rgba(59, 130, 246, 0.2)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  trendArrow: {
    fontSize: 14,
    fontWeight: 'bold',
    color: 'white',
  },
  vitalValue: {
    fontSize: 28,
    fontWeight: '900',
    color: 'white',
    marginBottom: 1,
    letterSpacing: -1,
  },
  vitalUnit: {
    fontSize: 10,
    color: 'rgba(255, 255, 255, 0.5)',
    marginBottom: 5,
    fontWeight: '600',
    letterSpacing: 0.5,
  },
  vitalLabel: {
    fontSize: 11,
    color: 'rgba(255, 255, 255, 0.75)',
    fontWeight: '700',
    marginBottom: 10,
    letterSpacing: 0.3,
  },
  vitalStatusBar: {
    height: 6,
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
    borderRadius: 3,
    overflow: 'hidden',
  },
  statusBarFill: {
    height: '100%',
    borderRadius: 3,
  },
  miniMetricsRow: {
    flexDirection: 'row',
    backgroundColor: 'rgba(15, 23, 42, 0.5)',
    borderRadius: 18,
    padding: 14,
    justifyContent: 'space-between',
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.08)',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 6,
    elevation: 3,
  },
  miniMetric: {
    alignItems: 'center',
    flex: 1,
  },
  miniMetricIcon: {
    fontSize: 20,
    marginBottom: 6,
  },
  miniMetricValue: {
    fontSize: 13,
    fontWeight: '800',
    color: 'white',
    marginBottom: 2,
    letterSpacing: 0.2,
  },
  miniMetricLabel: {
    fontSize: 9,
    color: 'rgba(255, 255, 255, 0.55)',
    fontWeight: '600',
    letterSpacing: 0.3,
  },
  // Smart Insights Section - Redesigned
  insightsContainer: {
    backgroundColor: '#FFFFFF',
    borderRadius: Math.max(width * 0.04, 16),
    padding: Math.max(width * 0.04, 16),
    marginBottom: Math.max(width * 0.04, 16),
    borderWidth: 2,
    borderColor: '#E2E8F0',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.08,
    shadowRadius: 12,
    elevation: 8,
  },
  insightsHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: Math.max(width * 0.04, 16),
  },
  insightsHeaderLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Math.max(width * 0.03, 12),
  },
  insightsIconWrapper: {
    width: Math.max(width * 0.11, 44),
    height: Math.max(width * 0.11, 44),
    backgroundColor: '#F3E8FF',
    borderRadius: Math.max(width * 0.025, 10),
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1.5,
    borderColor: '#C084FC',
  },
  insightsHeaderIcon: {
    fontSize: Math.max(width * 0.05, 20),
  },
  insightsHeaderTitle: {
    fontSize: Math.max(width * 0.045, 18),
    fontWeight: '700',
    color: '#1E293B',
  },
  insightsSubtitleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Math.max(width * 0.015, 6),
    marginTop: Math.max(width * 0.008, 3),
  },
  aiIndicator: {
    fontSize: Math.max(width * 0.028, 11),
  },
  insightsSubtitle: {
    fontSize: Math.max(width * 0.03, 12),
    color: '#8B5CF6',
    fontWeight: '600',
  },
  insightsBadge: {
    width: Math.max(width * 0.08, 32),
    height: Math.max(width * 0.08, 32),
    backgroundColor: '#F3E8FF',
    borderRadius: Math.max(width * 0.04, 16),
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1.5,
    borderColor: '#8B5CF6',
  },
  insightsCount: {
    fontSize: Math.max(width * 0.035, 14),
    fontWeight: '700',
    color: '#8B5CF6',
  },
  insightsCardsContainer: {
    gap: Math.max(width * 0.03, 12),
  },
  insightCard: {
    backgroundColor: '#F8FAFC',
    borderRadius: Math.max(width * 0.03, 12),
    padding: Math.max(width * 0.035, 14),
    borderWidth: 1.5,
    borderLeftWidth: 3,
  },
  insightCardHigh: {
    borderColor: '#FCA5A5',
    borderLeftColor: '#EF4444',
    backgroundColor: '#FEF2F2',
  },
  insightCardMedium: {
    borderColor: '#FDBA74',
    borderLeftColor: '#FB923C',
    backgroundColor: '#FFF7ED',
  },
  insightCardInfo: {
    borderColor: '#C084FC',
    borderLeftColor: '#8B5CF6',
    backgroundColor: '#F3E8FF',
  },
  insightCardHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: Math.max(width * 0.025, 10),
  },
  insightIconBadge: {
    width: Math.max(width * 0.11, 44),
    height: Math.max(width * 0.11, 44),
    backgroundColor: '#FFFFFF',
    borderRadius: Math.max(width * 0.025, 10),
    alignItems: 'center',
    justifyContent: 'center',
  },
  insightIcon: {
    fontSize: Math.max(width * 0.055, 22),
  },
  insightPriorityBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Math.max(width * 0.015, 6),
    backgroundColor: '#FFFFFF',
    paddingHorizontal: Math.max(width * 0.022, 9),
    paddingVertical: Math.max(width * 0.012, 5),
    borderRadius: Math.max(width * 0.012, 5),
  },
  priorityDot: {
    width: Math.max(width * 0.015, 6),
    height: Math.max(width * 0.015, 6),
    borderRadius: Math.max(width * 0.0075, 3),
  },
  insightPriorityText: {
    fontSize: Math.max(width * 0.024, 9.5),
    fontWeight: '700',
    color: '#64748B',
    letterSpacing: 0.8,
  },
  insightTitle: {
    fontSize: Math.max(width * 0.04, 16),
    fontWeight: '700',
    color: '#1E293B',
    marginBottom: Math.max(width * 0.02, 8),
  },
  insightDescription: {
    fontSize: Math.max(width * 0.032, 13),
    color: '#64748B',
    lineHeight: Math.max(width * 0.048, 19),
    marginBottom: Math.max(width * 0.03, 12),
  },
  insightProgressSection: {
    marginBottom: Math.max(width * 0.03, 12),
  },
  insightProgressBar: {
    height: Math.max(width * 0.02, 8),
    backgroundColor: '#E2E8F0',
    borderRadius: Math.max(width * 0.01, 4),
    overflow: 'hidden',
    marginBottom: Math.max(width * 0.015, 6),
  },
  insightProgressFill: {
    height: '100%',
    borderRadius: Math.max(width * 0.01, 4),
  },
  insightProgressText: {
    fontSize: Math.max(width * 0.028, 11),
    color: '#94A3B8',
    fontWeight: '600',
  },
  insightFooter: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingTop: Math.max(width * 0.025, 10),
    borderTopWidth: 1,
    borderTopColor: 'rgba(148, 163, 184, 0.1)',
  },
  insightTimeRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Math.max(width * 0.015, 6),
  },
  insightTimeIcon: {
    fontSize: Math.max(width * 0.03, 12),
  },
  insightTimeText: {
    fontSize: Math.max(width * 0.028, 11),
    color: '#94A3B8',
    fontWeight: '600',
  },
  insightActionButton: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Math.max(width * 0.012, 5),
    paddingHorizontal: Math.max(width * 0.025, 10),
    paddingVertical: Math.max(width * 0.015, 6),
    backgroundColor: '#F3E8FF',
    borderRadius: Math.max(width * 0.015, 6),
  },
  insightActionText: {
    fontSize: Math.max(width * 0.028, 11),
    fontWeight: '700',
    color: '#A78BFA',
  },
  insightActionArrow: {
    fontSize: Math.max(width * 0.032, 13),
    color: '#A78BFA',
    fontWeight: '700',
  },
  insightBenefitRow: {
    flexDirection: 'row',
    gap: Math.max(width * 0.02, 8),
  },
  benefitChip: {
    paddingHorizontal: Math.max(width * 0.025, 10),
    paddingVertical: Math.max(width * 0.012, 5),
    backgroundColor: '#F3E8FF',
    borderRadius: Math.max(width * 0.012, 5),
    borderWidth: 1,
    borderColor: '#C084FC',
  },
  benefitChipText: {
    fontSize: Math.max(width * 0.026, 10.5),
    color: '#A78BFA',
    fontWeight: '700',
  },
  viewAllInsightsButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: Math.max(width * 0.02, 8),
    paddingVertical: Math.max(width * 0.03, 12),
    marginTop: Math.max(width * 0.03, 12),
    backgroundColor: '#DBEAFE',
    borderRadius: Math.max(width * 0.025, 10),
    borderWidth: 1.5,
    borderColor: '#93C5FD',
  },
  viewAllInsightsText: {
    fontSize: Math.max(width * 0.035, 14),
    fontWeight: '700',
    color: '#3B82F6',
  },
  viewAllInsightsArrow: {
    fontSize: Math.max(width * 0.04, 16),
    color: '#3B82F6',
    fontWeight: '700',
  },
  // Quick Actions Section - Redesigned
  quickActionsSection: {
    marginBottom: Math.max(width * 0.04, 16),
  },
  quickActionsHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: Math.max(width * 0.04, 16),
    paddingHorizontal: Math.max(width * 0.01, 4),
  },
  quickActionsHeaderLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Math.max(width * 0.025, 10),
  },
  quickActionsIcon: {
    fontSize: Math.max(width * 0.06, 24),
  },
  quickActionsTitle: {
    fontSize: Math.max(width * 0.048, 19),
    fontWeight: '700',
    color: '#1E293B',
  },
  quickActionsBadge: {
    width: Math.max(width * 0.07, 28),
    height: Math.max(width * 0.07, 28),
    backgroundColor: '#D1FAE5',
    borderRadius: Math.max(width * 0.035, 14),
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1.5,
    borderColor: '#22C55E',
  },
  quickActionsBadgeText: {
    fontSize: Math.max(width * 0.032, 13),
    fontWeight: '700',
    color: '#22C55E',
  },
  actionCardsContainer: {
    gap: Math.max(width * 0.04, 16),
  },
  actionCardPrimary: {
    backgroundColor: '#22C55E',
    borderRadius: Math.max(width * 0.04, 16),
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.1)',
    shadowColor: '#22C55E',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.35,
    shadowRadius: 16,
    elevation: 10,
  },
  actionCardSecondary: {
    backgroundColor: '#FFFFFF',
    borderRadius: Math.max(width * 0.04, 16),
    overflow: 'hidden',
    borderWidth: 2,
    borderColor: '#3B82F6',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.08,
    shadowRadius: 12,
    elevation: 8,
  },
  actionCardGradientOverlay: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: 'rgba(0, 0, 0, 0.05)',
  },
  actionCardGradientOverlayAlt: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: 'rgba(59, 130, 246, 0.05)',
  },
  actionCardContent: {
    padding: Math.max(width * 0.04, 16),
  },
  actionCardHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: Math.max(width * 0.03, 12),
  },
  actionCardIconBadge: {
    width: Math.max(width * 0.13, 52),
    height: Math.max(width * 0.13, 52),
    backgroundColor: 'rgba(255, 255, 255, 0.25)',
    borderRadius: Math.max(width * 0.03, 12),
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 2,
    borderColor: 'rgba(255, 255, 255, 0.3)',
  },
  actionCardIconBadgeAlt: {
    width: Math.max(width * 0.13, 52),
    height: Math.max(width * 0.13, 52),
    backgroundColor: '#DBEAFE',
    borderRadius: Math.max(width * 0.03, 12),
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 2,
    borderColor: '#3B82F6',
  },
  actionCardIcon: {
    fontSize: Math.max(width * 0.065, 26),
  },
  actionStatusBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Math.max(width * 0.015, 6),
    backgroundColor: 'rgba(255, 255, 255, 0.25)',
    paddingHorizontal: Math.max(width * 0.025, 10),
    paddingVertical: Math.max(width * 0.012, 5),
    borderRadius: Math.max(width * 0.012, 5),
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.3)',
  },
  actionStatusBadgeAlt: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Math.max(width * 0.015, 6),
    backgroundColor: '#DBEAFE',
    paddingHorizontal: Math.max(width * 0.025, 10),
    paddingVertical: Math.max(width * 0.012, 5),
    borderRadius: Math.max(width * 0.012, 5),
    borderWidth: 1,
    borderColor: '#3B82F6',
  },
  actionStatusDot: {
    width: Math.max(width * 0.015, 6),
    height: Math.max(width * 0.015, 6),
    borderRadius: Math.max(width * 0.0075, 3),
    backgroundColor: '#FFFFFF',
  },
  actionStatusDotAlt: {
    width: Math.max(width * 0.015, 6),
    height: Math.max(width * 0.015, 6),
    borderRadius: Math.max(width * 0.0075, 3),
    backgroundColor: '#3B82F6',
  },
  actionStatusText: {
    fontSize: Math.max(width * 0.024, 9.5),
    fontWeight: '700',
    color: '#FFFFFF',
    letterSpacing: 0.8,
  },
  actionStatusTextAlt: {
    fontSize: Math.max(width * 0.024, 9.5),
    fontWeight: '700',
    color: '#3B82F6',
    letterSpacing: 0.8,
  },
  actionCardBody: {
    gap: Math.max(width * 0.025, 10),
  },
  actionCardTitle: {
    fontSize: Math.max(width * 0.048, 19),
    fontWeight: '800',
    color: '#FFFFFF',
    letterSpacing: 0.3,
  },
  actionCardTitleAlt: {
    fontSize: Math.max(width * 0.048, 19),
    fontWeight: '800',
    color: '#3B82F6',
    letterSpacing: 0.3,
  },
  actionCardDescription: {
    fontSize: Math.max(width * 0.032, 13),
    color: 'rgba(255, 255, 255, 0.9)',
    lineHeight: Math.max(width * 0.048, 19),
    fontWeight: '500',
  },
  actionCardDescriptionAlt: {
    fontSize: Math.max(width * 0.032, 13),
    color: '#64748B',
    lineHeight: Math.max(width * 0.048, 19),
    fontWeight: '500',
  },
  actionCardFooter: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginTop: Math.max(width * 0.02, 8),
    paddingTop: Math.max(width * 0.03, 12),
    borderTopWidth: 1,
    borderTopColor: 'rgba(255, 255, 255, 0.2)',
  },
  actionFeatures: {
    flexDirection: 'row',
    gap: Math.max(width * 0.02, 8),
  },
  actionFeatureChip: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Math.max(width * 0.012, 5),
    paddingHorizontal: Math.max(width * 0.022, 9),
    paddingVertical: Math.max(width * 0.012, 5),
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
    borderRadius: Math.max(width * 0.012, 5),
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.3)',
  },
  actionFeatureChipAlt: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Math.max(width * 0.012, 5),
    paddingHorizontal: Math.max(width * 0.022, 9),
    paddingVertical: Math.max(width * 0.012, 5),
    backgroundColor: '#DBEAFE',
    borderRadius: Math.max(width * 0.012, 5),
    borderWidth: 1,
    borderColor: 'rgba(59, 130, 246, 0.3)',
  },
  actionFeatureIcon: {
    fontSize: Math.max(width * 0.028, 11),
  },
  actionFeatureText: {
    fontSize: Math.max(width * 0.026, 10.5),
    fontWeight: '700',
    color: '#FFFFFF',
  },
  actionFeatureTextAlt: {
    fontSize: Math.max(width * 0.026, 10.5),
    fontWeight: '700',
    color: '#3B82F6',
  },
  actionCardButton: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Math.max(width * 0.015, 6),
    paddingHorizontal: Math.max(width * 0.03, 12),
    paddingVertical: Math.max(width * 0.018, 7),
    backgroundColor: 'rgba(255, 255, 255, 0.25)',
    borderRadius: Math.max(width * 0.018, 7),
    borderWidth: 1.5,
    borderColor: 'rgba(255, 255, 255, 0.4)',
  },
  actionCardButtonAlt: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Math.max(width * 0.015, 6),
    paddingHorizontal: Math.max(width * 0.03, 12),
    paddingVertical: Math.max(width * 0.018, 7),
    backgroundColor: 'rgba(59, 130, 246, 0.2)',
    borderRadius: Math.max(width * 0.018, 7),
    borderWidth: 1.5,
    borderColor: '#3B82F6',
  },
  actionCardButtonText: {
    fontSize: Math.max(width * 0.032, 13),
    fontWeight: '800',
    color: '#FFFFFF',
  },
  actionCardButtonTextAlt: {
    fontSize: Math.max(width * 0.032, 13),
    fontWeight: '800',
    color: '#3B82F6',
  },
  actionCardButtonArrow: {
    fontSize: Math.max(width * 0.038, 15),
    fontWeight: '700',
    color: '#FFFFFF',
  },
  actionCardButtonArrowAlt: {
    fontSize: Math.max(width * 0.038, 15),
    fontWeight: '700',
    color: '#3B82F6',
  },
  footerSpacing: {
    height: Platform.OS === 'ios' ? 110 : 95,
  },
  
  // Profile Dropdown Overlay Styles
  dropdownBackdrop: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    zIndex: 998,
  },
  backdropOverlay: {
    flex: 1,
    backgroundColor: '#000000',
  },
  
  // Profile Dropdown Styles
  profileDropdown: {
    position: 'absolute',
    top: 70,
    right: 16,
    width: 300,
    backgroundColor: '#FFFFFF',
    borderRadius: 18,
    padding: 10,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.15,
    shadowRadius: 20,
    elevation: 15,
    borderWidth: 2,
    borderColor: '#E2E8F0',
    zIndex: 999,
  },
  dropdownUserInfo: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 14,
    backgroundColor: '#F3E8FF',
    borderRadius: 14,
    marginBottom: 10,
    borderWidth: 1.5,
    borderColor: '#C084FC',
    shadowColor: '#8B5CF6',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 6,
    elevation: 3,
  },
  dropdownAvatar: {
    width: 50,
    height: 50,
    borderRadius: 25,
    backgroundColor: '#8B5CF6',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
    borderWidth: 2.5,
    borderColor: '#A78BFA',
    shadowColor: '#8B5CF6',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.3,
    shadowRadius: 6,
    elevation: 6,
  },
  dropdownAvatarText: {
    fontSize: 22,
    fontWeight: '900',
    color: 'white',
    letterSpacing: 0.5,
  },
  dropdownUserDetails: {
    flex: 1,
  },
  dropdownUserName: {
    fontSize: 15,
    fontWeight: '700',
    color: '#1E293B',
    marginBottom: 4,
    letterSpacing: 0.3,
  },
  dropdownUserEmail: {
    fontSize: 11,
    color: '#64748B',
    fontWeight: '500',
    letterSpacing: 0.2,
  },
  dropdownDivider: {
    height: 1,
    backgroundColor: '#E2E8F0',
    marginVertical: 8,
  },
  dropdownItem: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 14,
    borderRadius: 12,
    backgroundColor: '#F8FAFC',
    marginVertical: 3,
    borderWidth: 1.5,
    borderColor: '#E2E8F0',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 2,
    elevation: 1,
  },
  dropdownItemIcon: {
    fontSize: 19,
    marginRight: 12,
    width: 26,
    textAlign: 'center',
  },
  dropdownItemText: {
    fontSize: 13,
    fontWeight: '600',
    color: '#1E293B',
    letterSpacing: 0.3,
  },
  logoutButton: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 14,
    borderRadius: 12,
    backgroundColor: '#FEE2E2',
    marginTop: 6,
    borderWidth: 1.5,
    borderColor: '#FCA5A5',
    shadowColor: '#EF4444',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.15,
    shadowRadius: 4,
    elevation: 3,
  },
  logoutIcon: {
    fontSize: 19,
    marginRight: 12,
    width: 26,
    textAlign: 'center',
  },
  logoutText: {
    fontSize: 13,
    fontWeight: '700',
    color: '#FF6B6B',
    letterSpacing: 0.4,
    textShadowColor: 'rgba(239, 68, 68, 0.3)',
    textShadowOffset: { width: 0, height: 1 },
    textShadowRadius: 2,
  },
});

export default DashboardScreen;
