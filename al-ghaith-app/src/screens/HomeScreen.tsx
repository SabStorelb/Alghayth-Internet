import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  SafeAreaView,
} from 'react-native';
import { useTranslation } from 'react-i18next';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { useSelector } from 'react-redux';
import { RootState } from '../store';
import Card from '../components/Card';
import Button from '../components/Button';
import Logo from '../components/Logo';
import {
  COLORS,
  SPACING,
  FONT_SIZES,
  FONT_WEIGHTS,
  BORDER_RADIUS,
  SHADOWS,
} from '../constants/theme';

interface HomeScreenProps {
  navigation: any;
}

const HomeScreen: React.FC<HomeScreenProps> = ({ navigation }) => {
  const { t } = useTranslation();
  const subscription = useSelector((state: RootState) => state.subscription.current);
  const isAuthenticated = useSelector((state: RootState) => state.auth.isAuthenticated);

  const quickServices = [
    { id: 1, icon: 'storefront', title: t('home.store'), color: COLORS.secondary },
    { id: 2, icon: 'help-circle', title: t('home.technicalSupport'), color: COLORS.accent },
    { id: 3, icon: 'star', title: t('home.loyaltyProgram'), color: COLORS.info },
  ];

  const handleServicePress = (serviceId: number) => {
    switch (serviceId) {
      case 1:
        navigation.navigate('Store');
        break;
      case 2:
        navigation.navigate('Support');
        break;
      case 3:
        navigation.navigate('Loyalty');
        break;
    }
  };

  return (
    <View style={styles.container}>
      {/* Header Section */}
      <LinearGradient
        colors={['#1E3A5F', '#2B5A7E', '#3D8B8F', '#4CAF8C']}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
        style={styles.header}
      >
        <SafeAreaView>
          <View style={styles.headerTop}>
            <View style={styles.logoSection}>
              <Logo size={50} />
            </View>
            <TouchableOpacity onPress={() => navigation.navigate('Account')}>
              <Ionicons name="person-circle" size={40} color={COLORS.white} />
            </TouchableOpacity>
          </View>

          <View style={styles.welcomeSection}>
            <Text style={styles.welcomeTitle}>مرحباً بكم في إنترنت الغيث</Text>
            <Text style={styles.welcomeSubtitle}>
              خدمات إنترنت سريعة وموثوقة لمنزلك وعملك
            </Text>
          </View>

          {!isAuthenticated && (
            <TouchableOpacity
              style={styles.signInButton}
              onPress={() => navigation.navigate('Login')}
            >
              <Text style={styles.signInButtonText}>
                سجل دخولك لإدارة باقة الإنترنت الخاصة بك
              </Text>
              <Ionicons name="arrow-forward" size={24} color={COLORS.white} />
            </TouchableOpacity>
          )}
        </SafeAreaView>
      </LinearGradient>

      <View style={styles.content}>
        {/* Products Section */}
        <View style={styles.section}>
            <Text style={styles.sectionTitle}>باقات الإنترنت المنزلي</Text>
            <View style={styles.productsContainer}>
              {/* باقة 25$ */}
              <TouchableOpacity 
                style={styles.productCard}
                onPress={() => navigation.navigate('PackageDetails', {
                  packageData: {
                    id: '1',
                    name: 'باقة منزلية',
                    price: '25$',
                    speed: '10 غيغا بالنهار',
                    type: 'home',
                    features: [
                      '10 غيغا سرعة عالية في النهار',
                      'سرعة غير محدودة في الليل',
                      'دعم فني 24/7',
                      'تركيب مجاني',
                      'راوتر WiFi مجاني',
                    ],
                    color1: '#1E3A5F',
                    color2: '#2B5A7E',
                  }
                })}
              >
                <LinearGradient
                  colors={['#1E3A5F', '#2B5A7E']}
                  style={styles.productGradient}
                >
                  <View style={styles.productContent}>
                    <Ionicons name="home" size={32} color={COLORS.white} />
                    <Text style={styles.productPrice}>25$</Text>
                    <Text style={styles.productSpeed}>10 غيغا بالنهار</Text>
                    <Text style={styles.productLabel}>باقة منزلية</Text>
                  </View>
                </LinearGradient>
              </TouchableOpacity>

              {/* باقة 30$ */}
              <TouchableOpacity 
                style={styles.productCard}
                onPress={() => navigation.navigate('PackageDetails', {
                  packageData: {
                    id: '2',
                    name: 'باقة منزلية',
                    price: '30$',
                    speed: '17 غيغا بالنهار',
                    type: 'home',
                    features: [
                      '17 غيغا سرعة عالية في النهار',
                      'سرعة غير محدودة في الليل',
                      'دعم فني 24/7',
                      'تركيب مجاني',
                      'راوتر WiFi مجاني',
                      'أولوية في الدعم الفني',
                    ],
                    color1: '#FF4D8D',
                    color2: '#E6447E',
                  }
                })}
              >
                <LinearGradient
                  colors={['#FF4D8D', '#E6447E']}
                  style={styles.productGradient}
                >
                  <View style={styles.productContent}>
                    <Ionicons name="home" size={32} color={COLORS.white} />
                    <Text style={styles.productPrice}>30$</Text>
                    <Text style={styles.productSpeed}>17 غيغا بالنهار</Text>
                    <Text style={styles.productLabel}>باقة منزلية</Text>
                  </View>
                </LinearGradient>
              </TouchableOpacity>

              {/* باقة 35$ */}
              <TouchableOpacity 
                style={styles.productCard}
                onPress={() => navigation.navigate('PackageDetails', {
                  packageData: {
                    id: '3',
                    name: 'باقة منزلية',
                    price: '35$',
                    speed: '20 غيغا بالنهار',
                    type: 'home',
                    features: [
                      '20 غيغا سرعة فائقة في النهار',
                      'سرعة غير محدودة في الليل',
                      'دعم فني 24/7',
                      'تركيب مجاني',
                      'راوتر WiFi مجاني',
                      'أولوية عالية في الدعم الفني',
                      'صيانة دورية مجانية',
                    ],
                    color1: '#FFB627',
                    color2: '#E6A322',
                  }
                })}
              >
                <LinearGradient
                  colors={['#FFB627', '#E6A322']}
                  style={styles.productGradient}
                >
                  <View style={styles.productContent}>
                    <Ionicons name="home" size={32} color={COLORS.white} />
                    <Text style={styles.productPrice}>35$</Text>
                    <Text style={styles.productSpeed}>20 غيغا بالنهار</Text>
                    <Text style={styles.productLabel}>باقة منزلية</Text>
                  </View>
                </LinearGradient>
              </TouchableOpacity>
            </View>
          </View>

          {/* Corporate Internet Section */}
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>إنترنت الشركات والمؤسسات</Text>
            <View style={styles.corporateContainer}>
              {/* باقة الشركات 50$ */}
              <TouchableOpacity 
                style={styles.corporateCard}
                onPress={() => navigation.navigate('PackageDetails', {
                  packageData: {
                    id: '4',
                    name: 'باقة الشركات',
                    price: '50$',
                    speed: 'إنترنت احترافي',
                    type: 'business',
                    features: [
                      'سرعة عالية غير محدودة',
                      'IP ثابت',
                      'دعم فني مخصص 24/7',
                      'تركيب احترافي مجاني',
                      'صيانة دورية شهرية',
                      'ضمان وقت التشغيل 99.9%',
                    ],
                    color1: '#4CAF50',
                    color2: '#45a049',
                  }
                })}
              >
                <LinearGradient
                  colors={['#4CAF50', '#45a049']}
                  style={styles.productGradient}
                >
                  <View style={styles.productContent}>
                    <Ionicons name="business" size={32} color={COLORS.white} />
                    <Text style={styles.productPrice}>50$</Text>
                    <Text style={styles.productSpeed}>إنترنت احترافي</Text>
                    <Text style={styles.productLabel}>باقة الشركات</Text>
                  </View>
                </LinearGradient>
              </TouchableOpacity>

              {/* باقة الشركات 100$ */}
              <TouchableOpacity 
                style={styles.corporateCard}
                onPress={() => navigation.navigate('PackageDetails', {
                  packageData: {
                    id: '5',
                    name: 'باقة المؤسسات',
                    price: '100$',
                    speed: 'إنترنت احترافي',
                    type: 'business',
                    features: [
                      'سرعة فائقة غير محدودة',
                      'IP ثابت',
                      'فريق دعم فني مخصص 24/7',
                      'تركيب احترافي متعدد النقاط',
                      'صيانة دورية أسبوعية',
                      'ضمان وقت التشغيل 99.99%',
                      'نسخ احتياطي تلقائي',
                      'مدير حساب مخصص',
                    ],
                    color1: '#2196F3',
                    color2: '#1976D2',
                  }
                })}
              >
                <LinearGradient
                  colors={['#2196F3', '#1976D2']}
                  style={styles.productGradient}
                >
                  <View style={styles.productContent}>
                    <Ionicons name="business" size={32} color={COLORS.white} />
                    <Text style={styles.productPrice}>100$</Text>
                    <Text style={styles.productSpeed}>إنترنت احترافي</Text>
                    <Text style={styles.productLabel}>باقة المؤسسات</Text>
                  </View>
                </LinearGradient>
              </TouchableOpacity>
            </View>
          </View>

          {/* Features Section with Icons */}
          <View style={styles.featuresSection}>
            <View style={styles.featureItem}>
              <View style={styles.featureIconContainer}>
                <Ionicons name="flash" size={40} color={COLORS.primary} />
              </View>
              <Text style={styles.featureTitle}>سرعة فائقة</Text>
              <Text style={styles.featureDescription}>إنترنت بسرعات عالية</Text>
            </View>

            <View style={styles.featureItem}>
              <View style={styles.featureIconContainer}>
                <Ionicons name="shield-checkmark" size={40} color={COLORS.success} />
              </View>
              <Text style={styles.featureTitle}>اتصال آمن</Text>
              <Text style={styles.featureDescription}>حماية متقدمة</Text>
            </View>

            <View style={styles.featureItem}>
              <View style={styles.featureIconContainer}>
                <Ionicons name="headset" size={40} color={COLORS.secondary} />
              </View>
              <Text style={styles.featureTitle}>دعم فني 24/7</Text>
              <Text style={styles.featureDescription}>خدمة على مدار الساعة</Text>
            </View>
          </View>

          {/* Decorative Background */}
          <View style={styles.decorativeSection}>
            <Ionicons name="wifi" size={80} color={COLORS.border} style={styles.decorativeIcon1} />
            <Ionicons name="server" size={60} color={COLORS.border} style={styles.decorativeIcon2} />
            <Ionicons name="globe-outline" size={70} color={COLORS.border} style={styles.decorativeIcon3} />
          </View>

          {/* Subscription Card */}
          {isAuthenticated && subscription && (
            <Card style={styles.subscriptionCard}>
              <View style={styles.cardHeader}>
                <Ionicons name="wifi" size={24} color={COLORS.primary} />
                <Text style={styles.cardTitle}>{t('home.subscription')}</Text>
              </View>

              <View style={styles.packageInfo}>
                <Text style={styles.packageName}>{subscription.packageName}</Text>
                <View style={styles.renewalInfo}>
                  <Ionicons name="calendar" size={16} color={COLORS.text.secondary} />
                  <Text style={styles.renewalText}>
                    {t('home.renewsOn')} {subscription.renewalDate}
                  </Text>
                </View>
              </View>

              <View style={styles.actionButtons}>
                <Button
                  title={t('home.renewSubscription')}
                  variant="primary"
                  size="small"
                  style={styles.actionButton}
                  onPress={() => {}}
                />
                <Button
                  title={t('home.upgradePlan')}
                  variant="outline"
                  size="small"
                  style={styles.actionButton}
                  onPress={() => {}}
                />
              </View>

              <TouchableOpacity style={styles.cancelButton}>
                <Text style={styles.cancelText}>{t('home.cancelSubscription')}</Text>
              </TouchableOpacity>
            </Card>
          )}
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  header: {
    paddingHorizontal: SPACING.lg,
    paddingBottom: SPACING.lg,
  },
  headerTop: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: SPACING.md,
  },
  logoSection: {
    flex: 1,
  },
  welcomeSection: {
    marginBottom: SPACING.md,
  },
  welcomeTitle: {
    fontSize: FONT_SIZES.xxxl,
    fontWeight: FONT_WEIGHTS.bold,
    color: COLORS.white,
    marginBottom: SPACING.xs,
    textAlign: 'right',
  },
  welcomeSubtitle: {
    fontSize: FONT_SIZES.lg,
    color: COLORS.white,
    opacity: 0.95,
    textAlign: 'right',
  },
  signInButton: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: COLORS.secondary,
    paddingVertical: SPACING.lg,
    paddingHorizontal: SPACING.xl,
    borderRadius: BORDER_RADIUS.md,
    ...SHADOWS.medium,
  },
  signInButtonText: {
    fontSize: FONT_SIZES.md,
    fontWeight: FONT_WEIGHTS.semibold,
    color: COLORS.white,
    flex: 1,
    textAlign: 'right',
    marginRight: SPACING.md,
  },
  content: {
    padding: SPACING.lg,
  },
  section: {
    marginBottom: SPACING.lg,
  },
  sectionTitle: {
    fontSize: FONT_SIZES.xl,
    fontWeight: FONT_WEIGHTS.bold,
    color: COLORS.text.primary,
    marginBottom: SPACING.md,
    textAlign: 'right',
  },
  productsContainer: {
    flexDirection: 'row-reverse',
    justifyContent: 'space-between',
    alignItems: 'center',
    gap: SPACING.sm,
  },
  productCard: {
    flex: 1,
    height: 130,
    borderRadius: BORDER_RADIUS.lg,
    overflow: 'hidden',
    ...SHADOWS.medium,
  },
  productGradient: {
    flex: 1,
    padding: SPACING.md,
    justifyContent: 'center',
  },
  productContent: {
    flex: 1,
    justifyContent: 'space-around',
    alignItems: 'center',
  },
  productTitle: {
    fontSize: FONT_SIZES.sm,
    fontWeight: FONT_WEIGHTS.bold,
    color: COLORS.white,
    textAlign: 'center',
  },
  productPrice: {
    fontSize: FONT_SIZES.xxl,
    fontWeight: FONT_WEIGHTS.bold,
    color: COLORS.white,
    textAlign: 'center',
  },
  productSpeed: {
    fontSize: FONT_SIZES.sm,
    fontWeight: FONT_WEIGHTS.medium,
    color: COLORS.white,
    textAlign: 'center',
    opacity: 0.95,
  },
  productLabel: {
    fontSize: FONT_SIZES.xs,
    fontWeight: FONT_WEIGHTS.medium,
    color: COLORS.white,
    textAlign: 'center',
    opacity: 0.85,
  },
  corporateContainer: {
    flexDirection: 'row-reverse',
    justifyContent: 'space-between',
    alignItems: 'center',
    gap: SPACING.md,
  },
  corporateCard: {
    flex: 1,
    height: 130,
    borderRadius: BORDER_RADIUS.lg,
    overflow: 'hidden',
    ...SHADOWS.medium,
  },
  subscriptionCard: {
    marginBottom: SPACING.lg,
  },
  cardHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: SPACING.md,
  },
  cardTitle: {
    fontSize: FONT_SIZES.lg,
    fontWeight: FONT_WEIGHTS.semibold,
    color: COLORS.text.primary,
    marginLeft: SPACING.sm,
  },
  packageInfo: {
    marginBottom: SPACING.lg,
  },
  packageName: {
    fontSize: FONT_SIZES.xl,
    fontWeight: FONT_WEIGHTS.bold,
    color: COLORS.text.primary,
    marginBottom: SPACING.sm,
  },
  renewalInfo: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  renewalText: {
    fontSize: FONT_SIZES.sm,
    color: COLORS.text.secondary,
    marginLeft: SPACING.xs,
  },
  actionButtons: {
    flexDirection: 'row',
    gap: SPACING.sm,
    marginBottom: SPACING.md,
  },
  actionButton: {
    flex: 1,
  },
  cancelButton: {
    alignItems: 'center',
    paddingVertical: SPACING.sm,
  },
  cancelText: {
    fontSize: FONT_SIZES.sm,
    color: COLORS.error,
    textDecorationLine: 'underline',
  },
  servicesScroll: {
    marginHorizontal: -SPACING.lg,
    paddingHorizontal: SPACING.lg,
  },
  servicesGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    gap: SPACING.md,
  },
  serviceCard: {
    width: 100,
    height: 100,
    backgroundColor: COLORS.white,
    borderRadius: BORDER_RADIUS.lg,
    padding: SPACING.md,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: SPACING.md,
    ...SHADOWS.medium,
  },
  serviceTitle: {
    fontSize: FONT_SIZES.xs,
    fontWeight: FONT_WEIGHTS.medium,
    color: COLORS.text.primary,
    textAlign: 'center',
    marginTop: SPACING.xs,
  },
  featuresSection: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    alignItems: 'center',
    marginVertical: SPACING.xl,
    paddingHorizontal: SPACING.sm,
  },
  featureItem: {
    alignItems: 'center',
    flex: 1,
  },
  featureIconContainer: {
    width: 70,
    height: 70,
    borderRadius: BORDER_RADIUS.round,
    backgroundColor: COLORS.white,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: SPACING.sm,
    ...SHADOWS.small,
  },
  featureTitle: {
    fontSize: FONT_SIZES.sm,
    fontWeight: FONT_WEIGHTS.semibold,
    color: COLORS.text.primary,
    textAlign: 'center',
    marginBottom: SPACING.xs,
  },
  featureDescription: {
    fontSize: FONT_SIZES.xs,
    color: COLORS.text.secondary,
    textAlign: 'center',
  },
  decorativeSection: {
    position: 'relative',
    height: 150,
    marginVertical: SPACING.lg,
    alignItems: 'center',
    justifyContent: 'center',
    overflow: 'hidden',
  },
  decorativeIcon1: {
    position: 'absolute',
    top: 20,
    right: 30,
    opacity: 0.1,
  },
  decorativeIcon2: {
    position: 'absolute',
    bottom: 30,
    left: 40,
    opacity: 0.15,
  },
  decorativeIcon3: {
    position: 'absolute',
    top: 50,
    left: '50%',
    opacity: 0.1,
  },
});

export default HomeScreen;
