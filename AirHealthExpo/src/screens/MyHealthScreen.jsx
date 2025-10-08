import React, {useState, useEffect} from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  TextInput,
  Dimensions,
  Animated,
  Platform,
} from 'react-native';

const {width, height} = Dimensions.get('window');

// Premium My Health Screen - Health tracking & symptom logging
const MyHealthScreen = () => {
  const [symptomText, setSymptomText] = useState('');
  const [selectedSymptoms, setSelectedSymptoms] = useState([]);
  const [fadeAnim] = useState(new Animated.Value(0));
  const [slideAnim] = useState(new Animated.Value(30));

  useEffect(() => {
    Animated.parallel([
      Animated.timing(fadeAnim, {
        toValue: 1,
        duration: 800,
        useNativeDriver: true,
      }),
      Animated.timing(slideAnim, {
        toValue: 0,
        duration: 600,
        useNativeDriver: true,
      }),
    ]).start();
  }, []);

  const toggleSymptom = (symptom) => {
    if (selectedSymptoms.includes(symptom)) {
      setSelectedSymptoms(selectedSymptoms.filter(s => s !== symptom));
    } else {
      setSelectedSymptoms([...selectedSymptoms, symptom]);
    }
  };

  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <View style={styles.headerTop}>
          <View style={styles.headerLeft}>
            <Text style={styles.headerTitle}>My Health</Text>
            <View style={styles.dateRow}>
              <Text style={styles.dateIcon}>📅</Text>
              <Text style={styles.dateText}>Tuesday, Oct 8, 2025</Text>
            </View>
          </View>
          <TouchableOpacity style={styles.profileButton} activeOpacity={0.7}>
            <Text style={styles.profileIcon}>👤</Text>
          </TouchableOpacity>
        </View>
      </View>

      <ScrollView 
        style={styles.scrollView}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {/* Health Score Card */}
        <Animated.View style={[styles.healthScoreCard, { opacity: fadeAnim, transform: [{ translateY: slideAnim }] }]}>
          <View style={styles.scoreHeader}>
            <View style={styles.scoreIconWrapper}>
              <Text style={styles.scoreIcon}>💪</Text>
            </View>
            <View style={styles.scoreInfo}>
              <Text style={styles.scoreLabel}>Health Score</Text>
              <Text style={styles.scoreSubtitle}>Based on your vitals & activity</Text>
            </View>
          </View>
          
          <View style={styles.scoreCircleContainer}>
            <View style={styles.scoreCircle}>
              <View style={styles.scoreCircleRing1} />
              <View style={styles.scoreCircleRing2} />
              <View style={styles.scoreCircleCenter}>
                <Text style={styles.scoreValue}>87</Text>
                <Text style={styles.scorePercentage}>%</Text>
              </View>
            </View>
            <View style={styles.scoreBadge}>
              <Text style={styles.scoreBadgeText}>Excellent</Text>
              <Text style={styles.scoreBadgeEmoji}>🎉</Text>
            </View>
          </View>

          <View style={styles.scoreDescription}>
            <View style={styles.scoreDescIcon}>
              <Text style={styles.scoreDescEmoji}>✨</Text>
            </View>
            <Text style={styles.scoreDescText}>
              Your health is in great shape! Keep maintaining your routine and monitoring air quality.
            </Text>
          </View>
        </Animated.View>

        {/* Today's Vitals */}
        <Animated.View style={[styles.vitalsCard, { opacity: fadeAnim }]}>
          <View style={styles.sectionHeader}>
            <View style={styles.sectionHeaderLeft}>
              <View style={styles.sectionIconWrapper}>
                <Text style={styles.sectionIcon}>❤️</Text>
              </View>
              <Text style={styles.sectionTitle}>Today's Vitals</Text>
            </View>
            <TouchableOpacity style={styles.syncButton} activeOpacity={0.7}>
              <Text style={styles.syncIcon}>🔄</Text>
              <Text style={styles.syncText}>Sync</Text>
            </TouchableOpacity>
          </View>
          <View style={styles.vitalsGrid}>
            <TouchableOpacity style={[styles.vitalItem, { borderLeftColor: '#EF4444' }]} activeOpacity={0.7}>
              <View style={styles.vitalIconWrapper}>
                <Text style={styles.vitalIcon}>❤️</Text>
              </View>
              <Text style={styles.vitalValue}>72</Text>
              <Text style={styles.vitalUnit}>bpm</Text>
              <Text style={styles.vitalLabel}>Heart Rate</Text>
              <View style={[styles.vitalStatus, { backgroundColor: '#DCFCE7' }]}>
                <Text style={[styles.vitalStatusText, { color: '#16A34A' }]}>Normal</Text>
              </View>
            </TouchableOpacity>

            <TouchableOpacity style={[styles.vitalItem, { borderLeftColor: '#3B82F6' }]} activeOpacity={0.7}>
              <View style={styles.vitalIconWrapper}>
                <Text style={styles.vitalIcon}>🩺</Text>
              </View>
              <Text style={styles.vitalValue}>120/80</Text>
              <Text style={styles.vitalUnit}>mmHg</Text>
              <Text style={styles.vitalLabel}>Blood Pressure</Text>
              <View style={[styles.vitalStatus, { backgroundColor: '#DCFCE7' }]}>
                <Text style={[styles.vitalStatusText, { color: '#16A34A' }]}>Optimal</Text>
              </View>
            </TouchableOpacity>

            <TouchableOpacity style={[styles.vitalItem, { borderLeftColor: '#06B6D4' }]} activeOpacity={0.7}>
              <View style={styles.vitalIconWrapper}>
                <Text style={styles.vitalIcon}>🫁</Text>
              </View>
              <Text style={styles.vitalValue}>98</Text>
              <Text style={styles.vitalUnit}>%</Text>
              <Text style={styles.vitalLabel}>Oxygen Level</Text>
              <View style={[styles.vitalStatus, { backgroundColor: '#DCFCE7' }]}>
                <Text style={[styles.vitalStatusText, { color: '#16A34A' }]}>Excellent</Text>
              </View>
            </TouchableOpacity>

            <TouchableOpacity style={[styles.vitalItem, { borderLeftColor: '#8B5CF6' }]} activeOpacity={0.7}>
              <View style={styles.vitalIconWrapper}>
                <Text style={styles.vitalIcon}>👟</Text>
              </View>
              <Text style={styles.vitalValue}>6,247</Text>
              <Text style={styles.vitalUnit}>steps</Text>
              <Text style={styles.vitalLabel}>Daily Steps</Text>
              <View style={[styles.vitalStatus, { backgroundColor: '#FEF3C7' }]}>
                <Text style={[styles.vitalStatusText, { color: '#CA8A04' }]}>Goal: 10k</Text>
              </View>
            </TouchableOpacity>
          </View>
        </Animated.View>

        {/* Symptom Tracker */}
        <Animated.View style={[styles.symptomCard, { opacity: fadeAnim }]}>
          <View style={styles.sectionHeader}>
            <View style={styles.sectionHeaderLeft}>
              <View style={styles.sectionIconWrapper}>
                <Text style={styles.sectionIcon}>📝</Text>
              </View>
              <Text style={styles.sectionTitle}>Log Symptoms</Text>
            </View>
            <TouchableOpacity style={styles.historyButton} activeOpacity={0.7}>
              <Text style={styles.historyButtonText}>History</Text>
              <Text style={styles.historyButtonIcon}>📋</Text>
            </TouchableOpacity>
          </View>

          <View style={styles.symptomButtons}>
            {['Cough', 'Fatigue', 'Breathlessness', 'Headache', 'Sore Throat', 'Dizziness', 'Chest Pain', 'Eye Irritation'].map((symptom) => (
              <TouchableOpacity 
                key={symptom}
                style={[
                  styles.symptomButton,
                  selectedSymptoms.includes(symptom) && styles.symptomButtonActive
                ]}
                activeOpacity={0.7}
                onPress={() => toggleSymptom(symptom)}
              >
                <Text style={[
                  styles.symptomButtonText,
                  selectedSymptoms.includes(symptom) && styles.symptomButtonTextActive
                ]}>
                  {symptom}
                </Text>
                {selectedSymptoms.includes(symptom) && (
                  <Text style={styles.symptomCheck}>✓</Text>
                )}
              </TouchableOpacity>
            ))}
          </View>

          <TextInput
            style={styles.symptomInput}
            placeholder="Add notes about your symptoms..."
            placeholderTextColor="#94A3B8"
            value={symptomText}
            onChangeText={setSymptomText}
            multiline
          />

          <TouchableOpacity style={styles.logButton} activeOpacity={0.8}>
            <Text style={styles.logButtonIcon}>✅</Text>
            <Text style={styles.logButtonText}>Log Today's Symptoms</Text>
          </TouchableOpacity>
        </Animated.View>

        {/* Health Trends */}
        <Animated.View style={[styles.trendsCard, { opacity: fadeAnim }]}>
          <View style={styles.sectionHeader}>
            <View style={styles.sectionHeaderLeft}>
              <View style={styles.sectionIconWrapper}>
                <Text style={styles.sectionIcon}>�</Text>
              </View>
              <Text style={styles.sectionTitle}>7-Day Trends</Text>
            </View>
            <TouchableOpacity style={styles.viewAllButton} activeOpacity={0.7}>
              <Text style={styles.viewAllText}>View All</Text>
              <Text style={styles.viewAllArrow}>→</Text>
            </TouchableOpacity>
          </View>

          <View style={styles.trendsGrid}>
            <View style={styles.trendItem}>
              <View style={styles.trendHeader}>
                <View style={styles.trendIconWrapper}>
                  <Text style={styles.trendEmoji}>💓</Text>
                </View>
                <View style={styles.trendInfo}>
                  <Text style={styles.trendLabel}>Heart Rate</Text>
                  <Text style={styles.trendSubtext}>Average BPM</Text>
                </View>
              </View>
              <View style={styles.trendBar}>
                <View style={[styles.trendFill, {width: '75%', backgroundColor: '#22C55E'}]} />
              </View>
              <View style={styles.trendFooter}>
                <Text style={styles.trendValue}>74 bpm</Text>
                <View style={[styles.trendBadge, { backgroundColor: '#DCFCE7' }]}>
                  <Text style={[styles.trendBadgeText, { color: '#16A34A' }]}>Normal</Text>
                </View>
              </View>
            </View>

            <View style={styles.trendItem}>
              <View style={styles.trendHeader}>
                <View style={styles.trendIconWrapper}>
                  <Text style={styles.trendEmoji}>😴</Text>
                </View>
                <View style={styles.trendInfo}>
                  <Text style={styles.trendLabel}>Sleep</Text>
                  <Text style={styles.trendSubtext}>Quality Score</Text>
                </View>
              </View>
              <View style={styles.trendBar}>
                <View style={[styles.trendFill, {width: '60%', backgroundColor: '#FB923C'}]} />
              </View>
              <View style={styles.trendFooter}>
                <Text style={styles.trendValue}>6.2 hrs</Text>
                <View style={[styles.trendBadge, { backgroundColor: '#FFF7ED' }]}>
                  <Text style={[styles.trendBadgeText, { color: '#EA580C' }]}>Fair</Text>
                </View>
              </View>
            </View>

            <View style={styles.trendItem}>
              <View style={styles.trendHeader}>
                <View style={styles.trendIconWrapper}>
                  <Text style={styles.trendEmoji}>🏃</Text>
                </View>
                <View style={styles.trendInfo}>
                  <Text style={styles.trendLabel}>Activity</Text>
                  <Text style={styles.trendSubtext}>Daily Average</Text>
                </View>
              </View>
              <View style={styles.trendBar}>
                <View style={[styles.trendFill, {width: '85%', backgroundColor: '#22C55E'}]} />
              </View>
              <View style={styles.trendFooter}>
                <Text style={styles.trendValue}>8,524 steps</Text>
                <View style={[styles.trendBadge, { backgroundColor: '#DCFCE7' }]}>
                  <Text style={[styles.trendBadgeText, { color: '#16A34A' }]}>Great</Text>
                </View>
              </View>
            </View>
          </View>
        </Animated.View>

        {/* Recent Health Log */}
        <Animated.View style={[styles.historyCard, { opacity: fadeAnim }]}>
          <View style={styles.sectionHeader}>
            <View style={styles.sectionHeaderLeft}>
              <View style={styles.sectionIconWrapper}>
                <Text style={styles.sectionIcon}>📋</Text>
              </View>
              <Text style={styles.sectionTitle}>Recent Logs</Text>
            </View>
            <TouchableOpacity style={styles.viewAllButton} activeOpacity={0.7}>
              <Text style={styles.viewAllText}>See All</Text>
              <Text style={styles.viewAllArrow}>→</Text>
            </TouchableOpacity>
          </View>

          <View style={styles.historyList}>
            <TouchableOpacity style={styles.historyItem} activeOpacity={0.7}>
              <View style={styles.historyLeft}>
                <View style={[styles.historyDateBadge, { backgroundColor: '#DBEAFE' }]}>
                  <Text style={styles.historyDay}>07</Text>
                  <Text style={styles.historyMonth}>OCT</Text>
                </View>
              </View>
              <View style={styles.historyContent}>
                <Text style={styles.historySymptom}>Mild cough, fatigue</Text>
                <View style={styles.historyAQIRow}>
                  <View style={[styles.historyAQIDot, { backgroundColor: '#FB923C' }]} />
                  <Text style={styles.historyNote}>AQI: 95 (Moderate)</Text>
                </View>
              </View>
              <Text style={styles.historyArrow}>›</Text>
            </TouchableOpacity>

            <TouchableOpacity style={styles.historyItem} activeOpacity={0.7}>
              <View style={styles.historyLeft}>
                <View style={[styles.historyDateBadge, { backgroundColor: '#DCFCE7' }]}>
                  <Text style={styles.historyDay}>06</Text>
                  <Text style={styles.historyMonth}>OCT</Text>
                </View>
              </View>
              <View style={styles.historyContent}>
                <Text style={styles.historySymptom}>No symptoms</Text>
                <View style={styles.historyAQIRow}>
                  <View style={[styles.historyAQIDot, { backgroundColor: '#22C55E' }]} />
                  <Text style={styles.historyNote}>AQI: 42 (Good)</Text>
                </View>
              </View>
              <Text style={styles.historyArrow}>›</Text>
            </TouchableOpacity>

            <TouchableOpacity style={styles.historyItem} activeOpacity={0.7}>
              <View style={styles.historyLeft}>
                <View style={[styles.historyDateBadge, { backgroundColor: '#FEE2E2' }]}>
                  <Text style={styles.historyDay}>05</Text>
                  <Text style={styles.historyMonth}>OCT</Text>
                </View>
              </View>
              <View style={styles.historyContent}>
                <Text style={styles.historySymptom}>Headache, eye irritation</Text>
                <View style={styles.historyAQIRow}>
                  <View style={[styles.historyAQIDot, { backgroundColor: '#EF4444' }]} />
                  <Text style={styles.historyNote}>AQI: 156 (Unhealthy)</Text>
                </View>
              </View>
              <Text style={styles.historyArrow}>›</Text>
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
  header: {
    backgroundColor: '#8B5CF6',
    paddingTop: Platform.OS === 'ios' ? 50 : 40,
    paddingBottom: Math.max(width * 0.05, 20),
    paddingHorizontal: Math.max(width * 0.045, 18),
    borderBottomLeftRadius: Math.max(width * 0.07, 28),
    borderBottomRightRadius: Math.max(width * 0.07, 28),
    shadowColor: '#8B5CF6',
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.3,
    shadowRadius: 16,
    elevation: 10,
  },
  headerTop: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
  },
  headerLeft: {
    flex: 1,
  },
  headerTitle: {
    fontSize: Math.max(width * 0.07, 28),
    fontWeight: '800',
    color: '#FFFFFF',
    marginBottom: Math.max(width * 0.015, 6),
    letterSpacing: 0.5,
  },
  dateRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Math.max(width * 0.015, 6),
  },
  dateIcon: {
    fontSize: Math.max(width * 0.04, 16),
  },
  dateText: {
    fontSize: Math.max(width * 0.035, 14),
    color: 'rgba(255, 255, 255, 0.9)',
    fontWeight: '600',
  },
  profileButton: {
    width: Math.max(width * 0.11, 44),
    height: Math.max(width * 0.11, 44),
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
    borderRadius: Math.max(width * 0.055, 22),
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1.5,
    borderColor: 'rgba(255, 255, 255, 0.3)',
  },
  profileIcon: {
    fontSize: Math.max(width * 0.055, 22),
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    paddingTop: Math.max(width * 0.04, 16),
    paddingBottom: Math.max(width * 0.05, 20),
  },
  // Health Score Card
  healthScoreCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: Math.max(width * 0.06, 24),
    padding: Math.max(width * 0.045, 18),
    marginHorizontal: '2%',
    marginBottom: Math.max(width * 0.04, 16),
    borderWidth: 1.5,
    borderColor: '#E2E8F0',
    borderLeftWidth: 5,
    borderLeftColor: '#8B5CF6',
    shadowColor: '#64748B',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.08,
    shadowRadius: 12,
    elevation: 4,
  },
  scoreHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Math.max(width * 0.03, 12),
    marginBottom: Math.max(width * 0.04, 16),
  },
  scoreIconWrapper: {
    width: Math.max(width * 0.13, 52),
    height: Math.max(width * 0.13, 52),
    backgroundColor: '#F3E8FF',
    borderRadius: Math.max(width * 0.065, 26),
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 2,
    borderColor: '#DDD6FE',
  },
  scoreIcon: {
    fontSize: Math.max(width * 0.065, 26),
  },
  scoreInfo: {
    flex: 1,
  },
  scoreLabel: {
    fontSize: Math.max(width * 0.045, 18),
    fontWeight: '800',
    color: '#0F172A',
    letterSpacing: 0.3,
    marginBottom: Math.max(width * 0.005, 2),
  },
  scoreSubtitle: {
    fontSize: Math.max(width * 0.03, 12),
    color: '#64748B',
    fontWeight: '600',
  },
  scoreCircleContainer: {
    alignItems: 'center',
    marginBottom: Math.max(width * 0.04, 16),
  },
  scoreCircle: {
    width: Math.max(width * 0.45, 180),
    height: Math.max(width * 0.45, 180),
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: Math.max(width * 0.035, 14),
    position: 'relative',
  },
  scoreCircleRing1: {
    position: 'absolute',
    width: '100%',
    height: '100%',
    borderRadius: Math.max(width * 0.225, 90),
    borderWidth: 1,
    borderColor: 'rgba(139, 92, 246, 0.15)',
  },
  scoreCircleRing2: {
    position: 'absolute',
    width: '85%',
    height: '85%',
    borderRadius: Math.max(width * 0.19, 76),
    backgroundColor: '#F9FAFB',
    borderWidth: 4,
    borderColor: '#8B5CF6',
    shadowColor: '#8B5CF6',
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.3,
    shadowRadius: 12,
    elevation: 8,
  },
  scoreCircleCenter: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  scoreValue: {
    fontSize: Math.max(width * 0.18, 72),
    fontWeight: '900',
    color: '#8B5CF6',
    letterSpacing: -2,
  },
  scorePercentage: {
    fontSize: Math.max(width * 0.06, 24),
    fontWeight: '800',
    color: '#8B5CF6',
    opacity: 0.7,
  },
  scoreBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Math.max(width * 0.015, 6),
    backgroundColor: '#8B5CF6',
    paddingHorizontal: Math.max(width * 0.04, 16),
    paddingVertical: Math.max(width * 0.02, 8),
    borderRadius: Math.max(width * 0.05, 20),
    shadowColor: '#8B5CF6',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.4,
    shadowRadius: 8,
    elevation: 6,
  },
  scoreBadgeText: {
    fontSize: Math.max(width * 0.032, 13),
    fontWeight: '900',
    color: '#FFFFFF',
    letterSpacing: 1,
  },
  scoreBadgeEmoji: {
    fontSize: Math.max(width * 0.035, 14),
  },
  scoreDescription: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: Math.max(width * 0.025, 10),
    backgroundColor: '#F0FDFA',
    padding: Math.max(width * 0.035, 14),
    borderRadius: Math.max(width * 0.04, 16),
    borderWidth: 1.5,
    borderColor: '#99F6E4',
  },
  scoreDescIcon: {
    width: Math.max(width * 0.09, 36),
    height: Math.max(width * 0.09, 36),
    backgroundColor: '#CCFBF1',
    borderRadius: Math.max(width * 0.045, 18),
    alignItems: 'center',
    justifyContent: 'center',
  },
  scoreDescEmoji: {
    fontSize: Math.max(width * 0.045, 18),
  },
  scoreDescText: {
    flex: 1,
    fontSize: Math.max(width * 0.03, 12),
    color: '#115E59',
    fontWeight: '600',
    lineHeight: Math.max(width * 0.045, 18),
  },
  // Section Header
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: Math.max(width * 0.04, 16),
  },
  sectionHeaderLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Math.max(width * 0.025, 10),
  },
  sectionIconWrapper: {
    width: Math.max(width * 0.11, 44),
    height: Math.max(width * 0.11, 44),
    backgroundColor: '#F0F9FF',
    borderRadius: Math.max(width * 0.055, 22),
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1.5,
    borderColor: '#BAE6FD',
  },
  sectionIcon: {
    fontSize: Math.max(width * 0.055, 22),
  },
  sectionTitle: {
    fontSize: Math.max(width * 0.045, 18),
    fontWeight: '800',
    color: '#0F172A',
    letterSpacing: 0.3,
  },
  // Vitals Card
  vitalsCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: Math.max(width * 0.06, 24),
    padding: Math.max(width * 0.045, 18),
    marginHorizontal: '2%',
    marginBottom: Math.max(width * 0.04, 16),
    borderWidth: 1.5,
    borderColor: '#E2E8F0',
    shadowColor: '#64748B',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.08,
    shadowRadius: 12,
    elevation: 4,
  },
  syncButton: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Math.max(width * 0.012, 5),
    backgroundColor: '#DBEAFE',
    paddingHorizontal: Math.max(width * 0.03, 12),
    paddingVertical: Math.max(width * 0.015, 6),
    borderRadius: Math.max(width * 0.04, 16),
    borderWidth: 1.5,
    borderColor: '#93C5FD',
  },
  syncIcon: {
    fontSize: Math.max(width * 0.032, 13),
  },
  syncText: {
    fontSize: Math.max(width * 0.028, 11),
    fontWeight: '800',
    color: '#1E40AF',
    letterSpacing: 0.3,
  },
  vitalsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: Math.max(width * 0.03, 12),
  },
  vitalItem: {
    width: '48%',
    backgroundColor: '#F8FAFC',
    padding: Math.max(width * 0.035, 14),
    borderRadius: Math.max(width * 0.04, 16),
    borderWidth: 1.5,
    borderColor: '#E2E8F0',
    borderLeftWidth: 4,
    alignItems: 'center',
  },
  vitalIconWrapper: {
    width: Math.max(width * 0.14, 56),
    height: Math.max(width * 0.14, 56),
    backgroundColor: '#FFFFFF',
    borderRadius: Math.max(width * 0.07, 28),
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: Math.max(width * 0.025, 10),
    borderWidth: 2,
    borderColor: '#E2E8F0',
    shadowColor: '#64748B',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 6,
    elevation: 3,
  },
  vitalIcon: {
    fontSize: Math.max(width * 0.07, 28),
  },
  vitalValue: {
    fontSize: Math.max(width * 0.055, 22),
    fontWeight: '900',
    color: '#0F172A',
    marginTop: Math.max(width * 0.01, 4),
    letterSpacing: -0.5,
  },
  vitalUnit: {
    fontSize: Math.max(width * 0.028, 11),
    color: '#64748B',
    fontWeight: '700',
    marginTop: Math.max(width * 0.005, 2),
  },
  vitalLabel: {
    fontSize: Math.max(width * 0.028, 11),
    color: '#475569',
    fontWeight: '800',
    marginTop: Math.max(width * 0.015, 6),
    marginBottom: Math.max(width * 0.015, 6),
    textAlign: 'center',
    letterSpacing: 0.3,
  },
  vitalStatus: {
    paddingHorizontal: Math.max(width * 0.025, 10),
    paddingVertical: Math.max(width * 0.01, 4),
    borderRadius: Math.max(width * 0.03, 12),
  },
  vitalStatusText: {
    fontSize: Math.max(width * 0.024, 9.5),
    fontWeight: '800',
    letterSpacing: 0.5,
  },
  // Symptom Card
  symptomCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: Math.max(width * 0.06, 24),
    padding: Math.max(width * 0.045, 18),
    marginHorizontal: '2%',
    marginBottom: Math.max(width * 0.04, 16),
    borderWidth: 1.5,
    borderColor: '#E2E8F0',
    shadowColor: '#64748B',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.08,
    shadowRadius: 12,
    elevation: 4,
  },
  historyButton: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Math.max(width * 0.012, 5),
    backgroundColor: '#FEF3C7',
    paddingHorizontal: Math.max(width * 0.03, 12),
    paddingVertical: Math.max(width * 0.015, 6),
    borderRadius: Math.max(width * 0.04, 16),
    borderWidth: 1.5,
    borderColor: '#FDE68A',
  },
  historyButtonText: {
    fontSize: Math.max(width * 0.028, 11),
    fontWeight: '800',
    color: '#92400E',
    letterSpacing: 0.3,
  },
  historyButtonIcon: {
    fontSize: Math.max(width * 0.032, 13),
  },
  symptomButtons: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: Math.max(width * 0.02, 8),
    marginBottom: Math.max(width * 0.04, 16),
  },
  symptomButton: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Math.max(width * 0.015, 6),
    backgroundColor: '#F1F5F9',
    paddingHorizontal: Math.max(width * 0.03, 12),
    paddingVertical: Math.max(width * 0.02, 8),
    borderRadius: Math.max(width * 0.04, 16),
    borderWidth: 1.5,
    borderColor: '#E2E8F0',
  },
  symptomButtonActive: {
    backgroundColor: '#DBEAFE',
    borderColor: '#3B82F6',
  },
  symptomButtonText: {
    fontSize: Math.max(width * 0.03, 12),
    fontWeight: '700',
    color: '#475569',
    letterSpacing: 0.2,
  },
  symptomButtonTextActive: {
    color: '#1E40AF',
    fontWeight: '800',
  },
  symptomCheck: {
    fontSize: Math.max(width * 0.032, 13),
    color: '#3B82F6',
    fontWeight: 'bold',
  },
  symptomInput: {
    backgroundColor: '#F8FAFC',
    borderWidth: 1.5,
    borderColor: '#E2E8F0',
    borderRadius: Math.max(width * 0.04, 16),
    padding: Math.max(width * 0.035, 14),
    marginBottom: Math.max(width * 0.04, 16),
    minHeight: Math.max(height * 0.1, 80),
    fontSize: Math.max(width * 0.032, 13),
    color: '#0F172A',
    textAlignVertical: 'top',
    fontWeight: '600',
  },
  logButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: Math.max(width * 0.02, 8),
    backgroundColor: '#22C55E',
    paddingVertical: Math.max(width * 0.035, 14),
    borderRadius: Math.max(width * 0.05, 20),
    shadowColor: '#22C55E',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.35,
    shadowRadius: 10,
    elevation: 6,
  },
  logButtonIcon: {
    fontSize: Math.max(width * 0.045, 18),
  },
  logButtonText: {
    color: '#FFFFFF',
    fontSize: Math.max(width * 0.038, 15),
    fontWeight: '900',
    letterSpacing: 0.5,
  },
  // Trends Card
  trendsCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: Math.max(width * 0.06, 24),
    padding: Math.max(width * 0.045, 18),
    marginHorizontal: '2%',
    marginBottom: Math.max(width * 0.04, 16),
    borderWidth: 1.5,
    borderColor: '#E2E8F0',
    shadowColor: '#64748B',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.08,
    shadowRadius: 12,
    elevation: 4,
  },
  viewAllButton: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Math.max(width * 0.012, 5),
    backgroundColor: '#E0F2FE',
    paddingHorizontal: Math.max(width * 0.03, 12),
    paddingVertical: Math.max(width * 0.02, 8),
    borderRadius: Math.max(width * 0.04, 16),
    borderWidth: 1.5,
    borderColor: '#7DD3FC',
  },
  viewAllText: {
    fontSize: Math.max(width * 0.03, 12),
    fontWeight: '800',
    color: '#0369A1',
    letterSpacing: 0.3,
  },
  viewAllArrow: {
    fontSize: Math.max(width * 0.032, 13),
    color: '#0369A1',
    fontWeight: 'bold',
  },
  trendsGrid: {
    gap: Math.max(width * 0.03, 12),
  },
  trendItem: {
    backgroundColor: '#F8FAFC',
    padding: Math.max(width * 0.035, 14),
    borderRadius: Math.max(width * 0.04, 16),
    borderWidth: 1.5,
    borderColor: '#E2E8F0',
  },
  trendHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Math.max(width * 0.025, 10),
    marginBottom: Math.max(width * 0.025, 10),
  },
  trendIconWrapper: {
    width: Math.max(width * 0.11, 44),
    height: Math.max(width * 0.11, 44),
    backgroundColor: '#FFFFFF',
    borderRadius: Math.max(width * 0.055, 22),
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1.5,
    borderColor: '#E2E8F0',
  },
  trendEmoji: {
    fontSize: Math.max(width * 0.055, 22),
  },
  trendInfo: {
    flex: 1,
  },
  trendLabel: {
    fontSize: Math.max(width * 0.035, 14),
    fontWeight: '800',
    color: '#0F172A',
    letterSpacing: 0.3,
    marginBottom: Math.max(width * 0.005, 2),
  },
  trendSubtext: {
    fontSize: Math.max(width * 0.026, 10.5),
    color: '#64748B',
    fontWeight: '600',
  },
  trendBar: {
    height: Math.max(width * 0.02, 8),
    backgroundColor: '#E2E8F0',
    borderRadius: Math.max(width * 0.01, 4),
    overflow: 'hidden',
    marginBottom: Math.max(width * 0.025, 10),
    borderWidth: 1,
    borderColor: '#CBD5E1',
  },
  trendFill: {
    height: '100%',
    borderRadius: Math.max(width * 0.01, 4),
  },
  trendFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  trendValue: {
    fontSize: Math.max(width * 0.032, 13),
    fontWeight: '800',
    color: '#0F172A',
    letterSpacing: 0.2,
  },
  trendBadge: {
    paddingHorizontal: Math.max(width * 0.025, 10),
    paddingVertical: Math.max(width * 0.01, 4),
    borderRadius: Math.max(width * 0.03, 12),
  },
  trendBadgeText: {
    fontSize: Math.max(width * 0.024, 9.5),
    fontWeight: '800',
    letterSpacing: 0.5,
  },
  // History Card
  historyCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: Math.max(width * 0.06, 24),
    padding: Math.max(width * 0.045, 18),
    marginHorizontal: '2%',
    marginBottom: Math.max(width * 0.04, 16),
    borderWidth: 1.5,
    borderColor: '#E2E8F0',
    shadowColor: '#64748B',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.08,
    shadowRadius: 12,
    elevation: 4,
  },
  historyList: {
    gap: Math.max(width * 0.025, 10),
  },
  historyItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Math.max(width * 0.03, 12),
    backgroundColor: '#F8FAFC',
    padding: Math.max(width * 0.035, 14),
    borderRadius: Math.max(width * 0.04, 16),
    borderWidth: 1.5,
    borderColor: '#E2E8F0',
  },
  historyLeft: {
    alignItems: 'center',
  },
  historyDateBadge: {
    width: Math.max(width * 0.13, 52),
    height: Math.max(width * 0.13, 52),
    borderRadius: Math.max(width * 0.03, 12),
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1.5,
    borderColor: 'rgba(0, 0, 0, 0.1)',
  },
  historyDay: {
    fontSize: Math.max(width * 0.045, 18),
    fontWeight: '900',
    color: '#0F172A',
    letterSpacing: -0.5,
  },
  historyMonth: {
    fontSize: Math.max(width * 0.024, 9.5),
    fontWeight: '800',
    color: '#64748B',
    letterSpacing: 0.5,
    marginTop: Math.max(width * 0.005, 2),
  },
  historyContent: {
    flex: 1,
    gap: Math.max(width * 0.01, 4),
  },
  historySymptom: {
    fontSize: Math.max(width * 0.035, 14),
    fontWeight: '800',
    color: '#0F172A',
    letterSpacing: 0.2,
  },
  historyAQIRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Math.max(width * 0.015, 6),
  },
  historyAQIDot: {
    width: Math.max(width * 0.025, 10),
    height: Math.max(width * 0.025, 10),
    borderRadius: Math.max(width * 0.0125, 5),
    borderWidth: 2,
    borderColor: '#FFFFFF',
  },
  historyNote: {
    fontSize: Math.max(width * 0.028, 11),
    color: '#64748B',
    fontWeight: '700',
    letterSpacing: 0.2,
  },
  historyArrow: {
    fontSize: Math.max(width * 0.065, 26),
    color: '#CBD5E1',
    fontWeight: '300',
  },
  footerSpacing: {
    height: Platform.OS === 'ios' ? 110 : 95,
  },
});

export default MyHealthScreen;