import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  SafeAreaView,
  Linking,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import Card from '../components/Card';
import {
  COLORS,
  SPACING,
  FONT_SIZES,
  FONT_WEIGHTS,
  BORDER_RADIUS,
  SHADOWS,
} from '../constants/theme';

interface SelfMaintenanceScreenProps {
  navigation: any;
}

interface Step {
  id: number;
  title: string;
  description: string;
  icon: string;
}

interface Problem {
  id: number;
  title: string;
  icon: keyof typeof Ionicons.glyphMap;
  color: string;
  steps: Step[];
}

const SelfMaintenanceScreen: React.FC<SelfMaintenanceScreenProps> = ({ navigation }) => {
  const [expandedProblem, setExpandedProblem] = useState<number | null>(null);

  const problems: Problem[] = [
    {
      id: 1,
      title: 'لا يوجد اتصال بالإنترنت',
      icon: 'wifi-outline',
      color: COLORS.error,
      steps: [
        {
          id: 1,
          title: 'تحقق من كابل الإنترنت',
          description: 'تأكد من أن كابل الإنترنت متصل بشكل صحيح بالمودم والجهاز',
          icon: 'cable',
        },
        {
          id: 2,
          title: 'أعد تشغيل المودم',
          description: 'افصل المودم من الكهرباء لمدة 30 ثانية ثم أعد توصيله',
          icon: 'power',
        },
        {
          id: 3,
          title: 'تحقق من أضواء المودم',
          description: 'يجب أن تكون الأضواء على المودم مضاءة باللون الأخضر',
          icon: 'bulb',
        },
        {
          id: 4,
          title: 'أعد الاتصال بشبكة WiFi',
          description: 'احذف الشبكة من جهازك وأعد الاتصال بها مرة أخرى',
          icon: 'sync',
        },
      ],
    },
    {
      id: 2,
      title: 'الإنترنت بطيء جداً',
      icon: 'speedometer-outline',
      color: COLORS.warning,
      steps: [
        {
          id: 1,
          title: 'أغلق البرامج غير المستخدمة',
          description: 'أغلق التطبيقات والبرامج التي تستهلك الإنترنت في الخلفية',
          icon: 'apps',
        },
        {
          id: 2,
          title: 'تحقق من عدد الأجهزة المتصلة',
          description: 'قلل عدد الأجهزة المتصلة بالشبكة في نفس الوقت',
          icon: 'phone-portrait',
        },
        {
          id: 3,
          title: 'اقترب من المودم',
          description: 'كلما كنت أقرب من المودم، كانت السرعة أفضل',
          icon: 'locate',
        },
        {
          id: 4,
          title: 'غير موقع المودم',
          description: 'ضع المودم في مكان مفتوح بعيداً عن الجدران والأجهزة الإلكترونية',
          icon: 'home',
        },
      ],
    },
    {
      id: 3,
      title: 'لا أستطيع الاتصال بشبكة WiFi',
      icon: 'wifi',
      color: COLORS.info,
      steps: [
        {
          id: 1,
          title: 'تحقق من كلمة المرور',
          description: 'تأكد من إدخال كلمة مرور الشبكة بشكل صحيح',
          icon: 'key',
        },
        {
          id: 2,
          title: 'أعد تشغيل WiFi على جهازك',
          description: 'أطفئ WiFi وأعد تشغيله على هاتفك أو جهازك',
          icon: 'refresh',
        },
        {
          id: 3,
          title: 'انسَ الشبكة وأعد الاتصال',
          description: 'احذف الشبكة من الشبكات المحفوظة وحاول الاتصال من جديد',
          icon: 'trash',
        },
        {
          id: 4,
          title: 'أعد تشغيل المودم',
          description: 'افصل المودم من الكهرباء لمدة 30 ثانية',
          icon: 'power',
        },
      ],
    },
    {
      id: 4,
      title: 'نسيت كلمة مرور WiFi',
      icon: 'lock-closed-outline',
      color: COLORS.secondary,
      steps: [
        {
          id: 1,
          title: 'ابحث على ملصق المودم',
          description: 'كلمة المرور الافتراضية موجودة على ملصق خلف أو أسفل المودم',
          icon: 'document-text',
        },
        {
          id: 2,
          title: 'تحقق من الأجهزة المتصلة',
          description: 'إذا كان جهاز متصل، يمكنك رؤية كلمة المرور من إعدادات الشبكة',
          icon: 'eye',
        },
        {
          id: 3,
          title: 'اتصل بالدعم الفني',
          description: 'فريق الدعم يمكنه مساعدتك في استعادة كلمة المرور',
          icon: 'headset',
        },
      ],
    },
    {
      id: 5,
      title: 'أضواء المودم حمراء أو وامضة',
      icon: 'alert-circle-outline',
      color: COLORS.error,
      steps: [
        {
          id: 1,
          title: 'افصل وأعد التوصيل',
          description: 'افصل جميع الكابلات وأعد توصيلها بإحكام',
          icon: 'git-compare',
        },
        {
          id: 2,
          title: 'انتظر 5 دقائق',
          description: 'أحياناً يحتاج المودم وقتاً لإعادة الاتصال بالشبكة',
          icon: 'time',
        },
        {
          id: 3,
          title: 'تحقق من الكابل الخارجي',
          description: 'تأكد من أن الكابل القادم من الخارج سليم ومتصل',
          icon: 'git-network',
        },
        {
          id: 4,
          title: 'اتصل بالدعم الفني',
          description: 'قد تكون المشكلة من الشبكة الخارجية وتحتاج لفني',
          icon: 'call',
        },
      ],
    },
  ];

  const toggleProblem = (problemId: number) => {
    setExpandedProblem(expandedProblem === problemId ? null : problemId);
  };

  const contactSupport = () => {
    const message = 'مرحباً، جربت خطوات الصيانة الذاتية ولكن المشكلة مازالت موجودة';
    const url = `https://wa.me/70351344?text=${encodeURIComponent(message)}`;
    
    Linking.openURL(url).catch(() => {
      alert('تأكد من تثبيت تطبيق واتساب على جهازك');
    });
  };

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView showsVerticalScrollIndicator={false}>
        {/* Header */}
        <View style={styles.header}>
          <TouchableOpacity 
            style={styles.backButton}
            onPress={() => navigation.goBack()}
          >
            <Ionicons name="arrow-forward" size={24} color={COLORS.text.primary} />
          </TouchableOpacity>
          <Text style={styles.headerTitle}>الصيانة الذاتية</Text>
          <View style={styles.placeholder} />
        </View>

        <View style={styles.content}>
          {/* Info Banner */}
          <Card style={styles.infoBanner}>
            <View style={styles.infoBannerContent}>
              <Ionicons name="information-circle" size={24} color={COLORS.info} />
              <Text style={styles.infoBannerText}>
                اتبع الخطوات أدناه لحل المشكلة بنفسك بسهولة
              </Text>
            </View>
          </Card>

          {/* Problems List */}
          {problems.map((problem) => (
            <Card key={problem.id} style={styles.problemCard}>
              <TouchableOpacity
                style={styles.problemHeader}
                onPress={() => toggleProblem(problem.id)}
              >
                <View style={styles.problemHeaderRight}>
                  <View style={[styles.problemIcon, { backgroundColor: problem.color + '15' }]}>
                    <Ionicons name={problem.icon} size={28} color={problem.color} />
                  </View>
                  <Text style={styles.problemTitle}>{problem.title}</Text>
                </View>
                <Ionicons
                  name={expandedProblem === problem.id ? 'chevron-up' : 'chevron-down'}
                  size={24}
                  color={COLORS.text.secondary}
                />
              </TouchableOpacity>

              {expandedProblem === problem.id && (
                <View style={styles.stepsContainer}>
                  {problem.steps.map((step, index) => (
                    <View key={step.id} style={styles.stepItem}>
                      <View style={styles.stepNumber}>
                        <Text style={styles.stepNumberText}>{index + 1}</Text>
                      </View>
                      <View style={styles.stepContent}>
                        <Text style={styles.stepTitle}>{step.title}</Text>
                        <Text style={styles.stepDescription}>{step.description}</Text>
                      </View>
                    </View>
                  ))}
                </View>
              )}
            </Card>
          ))}

          {/* Contact Support Card */}
          <Card style={styles.supportCard}>
            <Ionicons name="headset" size={32} color={COLORS.primary} />
            <Text style={styles.supportTitle}>لم تحل المشكلة؟</Text>
            <Text style={styles.supportDescription}>
              لا تقلق! فريق الدعم الفني جاهز لمساعدتك
            </Text>
            <TouchableOpacity
              style={styles.supportButton}
              onPress={contactSupport}
            >
              <Ionicons name="logo-whatsapp" size={20} color={COLORS.white} />
              <Text style={styles.supportButtonText}>تواصل مع الدعم الفني</Text>
            </TouchableOpacity>
          </Card>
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
  infoBanner: {
    marginBottom: SPACING.lg,
    backgroundColor: COLORS.info + '10',
    borderRightWidth: 4,
    borderRightColor: COLORS.info,
  },
  infoBannerContent: {
    flexDirection: 'row-reverse',
    alignItems: 'center',
  },
  infoBannerText: {
    flex: 1,
    fontSize: FONT_SIZES.md,
    color: COLORS.text.primary,
    marginRight: SPACING.md,
    textAlign: 'right',
  },
  problemCard: {
    marginBottom: SPACING.md,
  },
  problemHeader: {
    flexDirection: 'row-reverse',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  problemHeaderRight: {
    flexDirection: 'row-reverse',
    alignItems: 'center',
    flex: 1,
  },
  problemIcon: {
    width: 50,
    height: 50,
    borderRadius: BORDER_RADIUS.md,
    justifyContent: 'center',
    alignItems: 'center',
    marginLeft: SPACING.md,
  },
  problemTitle: {
    flex: 1,
    fontSize: FONT_SIZES.md,
    fontWeight: FONT_WEIGHTS.semibold,
    color: COLORS.text.primary,
    textAlign: 'right',
  },
  stepsContainer: {
    marginTop: SPACING.lg,
    paddingTop: SPACING.lg,
    borderTopWidth: 1,
    borderTopColor: COLORS.border,
  },
  stepItem: {
    flexDirection: 'row-reverse',
    marginBottom: SPACING.lg,
  },
  stepNumber: {
    width: 32,
    height: 32,
    borderRadius: BORDER_RADIUS.round,
    backgroundColor: COLORS.primary,
    justifyContent: 'center',
    alignItems: 'center',
    marginLeft: SPACING.md,
  },
  stepNumberText: {
    fontSize: FONT_SIZES.md,
    fontWeight: FONT_WEIGHTS.bold,
    color: COLORS.white,
  },
  stepContent: {
    flex: 1,
  },
  stepTitle: {
    fontSize: FONT_SIZES.md,
    fontWeight: FONT_WEIGHTS.semibold,
    color: COLORS.text.primary,
    marginBottom: SPACING.xs,
    textAlign: 'right',
  },
  stepDescription: {
    fontSize: FONT_SIZES.sm,
    color: COLORS.text.secondary,
    textAlign: 'right',
    lineHeight: 20,
  },
  supportCard: {
    marginTop: SPACING.xl,
    alignItems: 'center',
    paddingVertical: SPACING.xl,
  },
  supportTitle: {
    fontSize: FONT_SIZES.xl,
    fontWeight: FONT_WEIGHTS.bold,
    color: COLORS.text.primary,
    marginTop: SPACING.md,
    marginBottom: SPACING.sm,
    textAlign: 'center',
  },
  supportDescription: {
    fontSize: FONT_SIZES.md,
    color: COLORS.text.secondary,
    textAlign: 'center',
    marginBottom: SPACING.lg,
  },
  supportButton: {
    flexDirection: 'row-reverse',
    alignItems: 'center',
    backgroundColor: '#25D366',
    paddingVertical: SPACING.md,
    paddingHorizontal: SPACING.xl,
    borderRadius: BORDER_RADIUS.md,
    ...SHADOWS.medium,
  },
  supportButtonText: {
    fontSize: FONT_SIZES.md,
    fontWeight: FONT_WEIGHTS.semibold,
    color: COLORS.white,
    marginRight: SPACING.sm,
  },
});

export default SelfMaintenanceScreen;
