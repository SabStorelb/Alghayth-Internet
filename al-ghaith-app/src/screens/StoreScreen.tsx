import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  Image,
  TouchableOpacity,
  SafeAreaView,
} from 'react-native';
import { useTranslation } from 'react-i18next';
import { Ionicons } from '@expo/vector-icons';
import { useSelector, useDispatch } from 'react-redux';
import { RootState } from '../store';
import { addToCart } from '../store/slices/storeSlice';
import Card from '../components/Card';
import Button from '../components/Button';
import {
  COLORS,
  SPACING,
  FONT_SIZES,
  FONT_WEIGHTS,
  BORDER_RADIUS,
} from '../constants/theme';

// Mock data - replace with real data from Firebase
const mockProducts = [
  {
    id: '1',
    name: 'WiFi Router AC1200',
    description: 'High-speed dual-band router',
    price: 45,
    image: 'https://via.placeholder.com/150',
    category: 'Hardware',
  },
  {
    id: '2',
    name: 'Ethernet Cable 10m',
    description: 'Cat6 high-quality cable',
    price: 8,
    image: 'https://via.placeholder.com/150',
    category: 'Accessories',
  },
  {
    id: '3',
    name: 'WiFi Extender',
    description: 'Boost your WiFi signal',
    price: 25,
    image: 'https://via.placeholder.com/150',
    category: 'Hardware',
  },
  {
    id: '4',
    name: 'Smart TV Box',
    description: '4K streaming device',
    price: 55,
    image: 'https://via.placeholder.com/150',
    category: 'Entertainment',
  },
];

interface StoreScreenProps {
  navigation: any;
}

const StoreScreen: React.FC<StoreScreenProps> = ({ navigation }) => {
  const { t } = useTranslation();
  const dispatch = useDispatch();
  const cart = useSelector((state: RootState) => state.store.cart);

  const handleAddToCart = (product: any) => {
    dispatch(addToCart(product));
  };

  const renderProduct = ({ item }: any) => (
    <Card style={styles.productCard}>
      <View style={styles.productImageContainer}>
        <Ionicons name="cube" size={80} color={COLORS.primary} />
      </View>
      <View style={styles.productInfo}>
        <Text style={styles.productName}>{item.name}</Text>
        <Text style={styles.productDescription}>{item.description}</Text>
        <View style={styles.productFooter}>
          <Text style={styles.productPrice}>${item.price}</Text>
          <Button
            title={t('store.addToCart')}
            size="small"
            onPress={() => handleAddToCart(item)}
          />
        </View>
      </View>
    </Card>
  );

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>{t('store.title')}</Text>
        <TouchableOpacity
          style={styles.cartButton}
          onPress={() => navigation.navigate('Cart')}
        >
          <Ionicons name="cart" size={24} color={COLORS.primary} />
          {cart.length > 0 && (
            <View style={styles.badge}>
              <Text style={styles.badgeText}>{cart.length}</Text>
            </View>
          )}
        </TouchableOpacity>
      </View>

      <FlatList
        data={mockProducts}
        renderItem={renderProduct}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.list}
        showsVerticalScrollIndicator={false}
      />
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: SPACING.lg,
    paddingVertical: SPACING.md,
    backgroundColor: COLORS.white,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 3,
    elevation: 3,
  },
  title: {
    fontSize: FONT_SIZES.xxl,
    fontWeight: FONT_WEIGHTS.bold,
    color: COLORS.text.primary,
  },
  cartButton: {
    position: 'relative',
  },
  badge: {
    position: 'absolute',
    top: -8,
    right: -8,
    backgroundColor: COLORS.secondary,
    borderRadius: BORDER_RADIUS.round,
    width: 20,
    height: 20,
    justifyContent: 'center',
    alignItems: 'center',
  },
  badgeText: {
    color: COLORS.white,
    fontSize: FONT_SIZES.xs,
    fontWeight: FONT_WEIGHTS.bold,
  },
  list: {
    padding: SPACING.lg,
  },
  productCard: {
    marginBottom: SPACING.md,
    flexDirection: 'row',
  },
  productImageContainer: {
    width: 100,
    height: 100,
    backgroundColor: COLORS.primary + '10',
    borderRadius: BORDER_RADIUS.md,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: SPACING.md,
  },
  productInfo: {
    flex: 1,
    justifyContent: 'space-between',
  },
  productName: {
    fontSize: FONT_SIZES.lg,
    fontWeight: FONT_WEIGHTS.semibold,
    color: COLORS.text.primary,
    marginBottom: SPACING.xs,
  },
  productDescription: {
    fontSize: FONT_SIZES.sm,
    color: COLORS.text.secondary,
    marginBottom: SPACING.sm,
  },
  productFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  productPrice: {
    fontSize: FONT_SIZES.xl,
    fontWeight: FONT_WEIGHTS.bold,
    color: COLORS.primary,
  },
});

export default StoreScreen;
