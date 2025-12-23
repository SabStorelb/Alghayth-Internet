import React from 'react';
import { View, StyleSheet, ViewProps } from 'react-native';
import { COLORS, BORDER_RADIUS, SHADOWS, SPACING } from '../constants/theme';

interface CardProps extends ViewProps {
  children: React.ReactNode;
  padding?: number;
}

const Card: React.FC<CardProps> = ({ children, padding = SPACING.md, style, ...props }) => {
  return (
    <View style={[styles.card, { padding }, style]} {...props}>
      {children}
    </View>
  );
};

const styles = StyleSheet.create({
  card: {
    backgroundColor: COLORS.card,
    borderRadius: BORDER_RADIUS.lg,
    ...SHADOWS.medium,
  },
});

export default Card;
