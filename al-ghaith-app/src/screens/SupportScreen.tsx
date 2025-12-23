import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TextInput,
  TouchableOpacity,
  SafeAreaView,
  Alert,
  Linking,
} from 'react-native';
import { useTranslation } from 'react-i18next';
import { Ionicons } from '@expo/vector-icons';
import { useSelector } from 'react-redux';
import { RootState } from '../store';
import Card from '../components/Card';
import Button from '../components/Button';
import {
  COLORS,
  SPACING,
  FONT_SIZES,
  FONT_WEIGHTS,
  BORDER_RADIUS,
  SHADOWS,
} from '../constants/theme';

interface SupportScreenProps {
  navigation?: any;
}

const SupportScreen: React.FC<SupportScreenProps> = ({ navigation }) => {
  const { t } = useTranslation();
  const user = useSelector((state: RootState) => state.auth.user);
  const subscription = useSelector((state: RootState) => state.subscription.current);

  const openWhatsApp = () => {
    const userName = (user as any)?.name || 'عميل جديد';
    const userRegion = (user as any)?.region || 'عكار';
    const userPackage = subscription?.packageName || 'لا توجد باقة';
    
    const message = `مرحباً، أنا ${userName}\nالمنطقة: ${userRegion}\nالباقة: ${userPackage}\n\nأحتاج إلى مساعدة`;
    const url = `https://wa.me/70351344?text=${encodeURIComponent(message)}`;
    
    Linking.openURL(url).catch(() => {
      Alert.alert('تنبيه', 'تأكد من تثبيت تطبيق واتساب على جهازك');
    });
  };

  const openSelfMaintenance = () => {
    if (navigation) {
      navigation.navigate('SelfMaintenance');
    }
  };

  const openTechnicalSupport = () => {
    Alert.alert(
      'طلب دعم فني',
      'سيتم تحويلك إلى فريق الدعم الفني المتخصص',
      [
        { text: 'إلغاء', style: 'cancel' },
        { text: 'اتصال', onPress: openWhatsApp }
      ]
    );
  };

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView showsVerticalScrollIndicator={false}>
        {/* Header */}
        <View style={styles.header}>
          <TouchableOpacity 
            style={styles.backButton}
            onPress={() => navigation?.goBack()}
          >
            <Ionicons name="arrow-forward" size={24} color={COLORS.text.primary} />
          </TouchableOpacity>
          <Text style={styles.headerTitle}>تواصل معنا</Text>
          <View style={styles.placeholder} />
        </View>

        <View style={styles.content}>
          {/* Live Chat via WhatsApp Card */}
          <Card style={styles.card}>
            <TouchableOpacity 
              style={styles.cardContent}
              onPress={openWhatsApp}
            >
              <View style={[styles.iconContainer, { backgroundColor: '#D4E8ED' }]}>
                <Ionicons name="logo-whatsapp" size={40} color="#4CAF8C" />
              </View>
              <View style={styles.cardTextSection}>
                <Text style={styles.cardTitle}>محادثة مباشرة عبر واتساب</Text>
                <Text style={styles.cardDescription}>
                  تواصل معنا فوراً للحصول على الدعم الفني
                </Text>
              </View>
              <Ionicons name="chevron-back" size={24} color={COLORS.text.secondary} />
            </TouchableOpacity>
          </Card>

          {/* Self Maintenance Card */}
          <Card style={styles.card}>
            <TouchableOpacity 
              style={styles.cardContent}
              onPress={openSelfMaintenance}
            >
              <View style={[styles.iconContainer, { backgroundColor: '#D4E8ED' }]}>
                <Ionicons name="construct" size={40} color="#2B5A7E" />
              </View>
              <View style={styles.cardTextSection}>
                <Text style={styles.cardTitle}>الصيانة الذاتية</Text>
                <Text style={styles.cardDescription}>
                  حل المشاكل الشائعة بنفسك خطوة بخطوة
                </Text>
              </View>
              <Ionicons name="chevron-back" size={24} color={COLORS.text.secondary} />
            </TouchableOpacity>
          </Card>

          {/* Technical Support Card */}
          <Card style={styles.card}>
            <TouchableOpacity 
              style={styles.cardContent}
              onPress={openTechnicalSupport}
            >
              <View style={[styles.iconContainer, { backgroundColor: '#D4E8ED' }]}>
                <Ionicons name="headset" size={40} color="#3D8B8F" />
              </View>
              <View style={styles.cardTextSection}>
                <Text style={styles.cardTitle}>طلب دعم فني متخصص</Text>
                <Text style={styles.cardDescription}>
                  في حال عدم وجود حل في الصيانة الذاتية
                </Text>
              </View>
              <Ionicons name="chevron-back" size={24} color={COLORS.text.secondary} />
            </TouchableOpacity>
          </Card>

          {/* Additional Contact Info */}
          <View style={styles.infoSection}>
            <Text style={styles.infoTitle}>معلومات الاتصال</Text>
            
            <View style={styles.infoRow}>
              <Ionicons name="call" size={20} color={COLORS.primary} />
              <Text style={styles.infoText}>70 351 344</Text>
            </View>

            <View style={styles.infoRow}>
              <Ionicons name="mail" size={20} color={COLORS.primary} />
              <Text style={styles.infoText}>support@alghaith.com</Text>
            </View>

            <View style={styles.infoRow}>
              <Ionicons name="time" size={20} color={COLORS.primary} />
              <Text style={styles.infoText}>متاح 24/7 على مدار الساعة</Text>
            </View>
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  header: {
    flexDirection: 'row-reverse',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: SPACING.lg,
    paddingVertical: SPACING.md,
    backgroundColor: COLORS.white,
    ...SHADOWS.small,
  },
  backButton: {
    padding: SPACING.sm,
  },
  headerTitle: {
    fontSize: FONT_SIZES.xl,
    fontWeight: FONT_WEIGHTS.bold,
    color: COLORS.text.primary,
  },
  placeholder: {
    width: 40,
  },
  content: {
    padding: SPACING.lg,
  },
  card: {
    marginBottom: SPACING.md,
  },
  cardContent: {
    flexDirection: 'row-reverse',
    alignItems: 'center',
    padding: SPACING.sm,
  },
  iconContainer: {
    width: 70,
    height: 70,
    borderRadius: BORDER_RADIUS.lg,
    backgroundColor: '#25D366' + '15',
    justifyContent: 'center',
    alignItems: 'center',
    marginLeft: SPACING.md,
  },
  cardTextSection: {
    flex: 1,
    marginRight: SPACING.md,
  },
  cardTitle: {
    fontSize: FONT_SIZES.lg,
    fontWeight: FONT_WEIGHTS.bold,
    color: COLORS.text.primary,
    marginBottom: SPACING.xs,
    textAlign: 'right',
  },
  cardDescription: {
    fontSize: FONT_SIZES.sm,
    color: COLORS.text.secondary,
    textAlign: 'right',
    lineHeight: 20,
  },
  infoSection: {
    marginTop: SPACING.xl,
    padding: SPACING.lg,
    backgroundColor: COLORS.white,
    borderRadius: BORDER_RADIUS.lg,
  },
  infoTitle: {
    fontSize: FONT_SIZES.lg,
    fontWeight: FONT_WEIGHTS.bold,
    color: COLORS.text.primary,
    marginBottom: SPACING.lg,
    textAlign: 'right',
  },
  infoRow: {
    flexDirection: 'row-reverse',
    alignItems: 'center',
    marginBottom: SPACING.md,
  },
  infoText: {
    fontSize: FONT_SIZES.md,
    color: COLORS.text.primary,
    marginRight: SPACING.md,
    textAlign: 'right',
  },
});

export default SupportScreen;
