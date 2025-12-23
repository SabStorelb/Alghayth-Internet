import React from 'react';
import { View, StyleSheet, ViewStyle } from 'react-native';
import Svg, { Path, Circle, Line, Text as SvgText, G, Defs, LinearGradient, Stop } from 'react-native-svg';

interface LogoProps {
  size?: number;
  style?: ViewStyle;
}

const Logo: React.FC<LogoProps> = ({ size = 120, style }) => {
  const scale = size / 120; // Base size is 120

  return (
    <View style={[styles.container, { width: size, height: size }, style]}>
      <Svg width={size} height={size} viewBox="0 0 200 200">
        <Defs>
          <LinearGradient id="wifiGradient" x1="0%" y1="0%" x2="100%" y2="100%">
            <Stop offset="0%" stopColor="#4CAF50" />
            <Stop offset="100%" stopColor="#8BC34A" />
          </LinearGradient>
        </Defs>

        {/* WiFi Icon - Green arcs */}
        <G transform="translate(100, 60)">
          {/* Outer arc */}
          <Path
            d="M -45 0 A 45 45 0 0 1 45 0"
            fill="none"
            stroke="url(#wifiGradient)"
            strokeWidth="12"
            strokeLinecap="round"
          />
          {/* Middle arc */}
          <Path
            d="M -30 5 A 30 30 0 0 1 30 5"
            fill="none"
            stroke="url(#wifiGradient)"
            strokeWidth="12"
            strokeLinecap="round"
          />
          {/* Inner arc */}
          <Path
            d="M -15 10 A 15 15 0 0 1 15 10"
            fill="none"
            stroke="url(#wifiGradient)"
            strokeWidth="12"
            strokeLinecap="round"
          />
        </G>

        {/* Phone Icon - Green */}
        <G transform="translate(165, 40)">
          <Path
            d="M 0 0 Q 5 5 0 10 L -10 0 Q -5 -5 0 0"
            fill="#4CAF50"
            stroke="#4CAF50"
            strokeWidth="2"
          />
          <Path
            d="M 5 15 Q 10 20 5 25"
            fill="none"
            stroke="#4CAF50"
            strokeWidth="3"
            strokeLinecap="round"
          />
        </G>

        {/* Text GHAITH */}
        <SvgText
          x="100"
          y="110"
          fontSize="42"
          fontWeight="bold"
          fill="white"
          textAnchor="middle"
          fontFamily="Arial"
        >
          GHAITH
        </SvgText>

        {/* Text AL-BOUSTANI */}
        <SvgText
          x="100"
          y="140"
          fontSize="18"
          fontWeight="600"
          fill="#4CAF50"
          textAnchor="middle"
          fontFamily="Arial"
        >
          AL-BOUSTANI
        </SvgText>

        {/* Phone Number */}
        <SvgText
          x="100"
          y="160"
          fontSize="16"
          fontWeight="bold"
          fill="#4CAF50"
          textAnchor="middle"
          fontFamily="Arial"
        >
          70351344
        </SvgText>

        {/* Circuit Lines decoration */}
        <G transform="translate(100, 165)">
          {/* Horizontal line */}
          <Line x1="-40" y1="0" x2="-10" y2="0" stroke="#00BCD4" strokeWidth="2" />
          <Line x1="10" y1="0" x2="40" y2="0" stroke="#00BCD4" strokeWidth="2" />
          
          {/* Vertical lines */}
          <Line x1="-30" y1="0" x2="-30" y2="15" stroke="#00BCD4" strokeWidth="1.5" />
          <Line x1="-20" y1="0" x2="-20" y2="12" stroke="#00BCD4" strokeWidth="1.5" />
          <Line x1="-10" y1="0" x2="-10" y2="10" stroke="#00BCD4" strokeWidth="1.5" />
          <Line x1="0" y1="0" x2="0" y2="18" stroke="#00BCD4" strokeWidth="1.5" />
          <Line x1="10" y1="0" x2="10" y2="10" stroke="#00BCD4" strokeWidth="1.5" />
          <Line x1="20" y1="0" x2="20" y2="12" stroke="#00BCD4" strokeWidth="1.5" />
          <Line x1="30" y1="0" x2="30" y2="15" stroke="#00BCD4" strokeWidth="1.5" />
          
          {/* Dots */}
          <Circle cx="-30" cy="15" r="2" fill="#00BCD4" />
          <Circle cx="-20" cy="12" r="2" fill="#00BCD4" />
          <Circle cx="-10" cy="10" r="2" fill="#00BCD4" />
          <Circle cx="0" cy="18" r="2" fill="#00BCD4" />
          <Circle cx="10" cy="10" r="2" fill="#00BCD4" />
          <Circle cx="20" cy="12" r="2" fill="#00BCD4" />
          <Circle cx="30" cy="15" r="2" fill="#00BCD4" />
        </G>
      </Svg>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    justifyContent: 'center',
    alignItems: 'center',
  },
});

export default Logo;
