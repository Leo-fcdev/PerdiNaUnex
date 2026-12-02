import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { colors, fonts } from '../styles/theme';

interface LogoProps {
  variant?: 'light' | 'dark';
  size?: 'sm' | 'md' | 'lg';
  showTagline?: boolean;
}

export const Logo: React.FC<LogoProps> = ({
  variant = 'light',
  size = 'md',
  showTagline = false,
}) => {
  const isDarkBg = variant === 'dark';
  const textColor = isDarkBg ? colors.textOnNavy : colors.navy;
  const tagBg = isDarkBg ? colors.surface : colors.navy;
  const lineColor = isDarkBg ? colors.navy : colors.surface;

  const scale = size === 'sm' ? 0.85 : size === 'lg' ? 1.25 : 1;
  const fontSize = Math.round(20 * scale);

  return (
    <View style={styles.wrapper}>
      <View style={styles.row}>
        {/* Etiqueta inclinada inspirada no Figma PerdiNaUnex */}
        <View style={[styles.emblemContainer, { width: 32 * scale, height: 32 * scale }]}>
          <View
            style={[
              styles.limeLoop,
              {
                width: 14 * scale,
                height: 11 * scale,
                borderWidth: 2.5 * scale,
                top: 1 * scale,
                left: 1 * scale,
              },
            ]}
          />
          <View
            style={[
              styles.tagBody,
              {
                backgroundColor: tagBg,
                width: 21 * scale,
                height: 25 * scale,
                borderRadius: 5 * scale,
              },
            ]}
          >
            <View
              style={[
                styles.tagHole,
                {
                  backgroundColor: isDarkBg ? colors.navy : colors.surface,
                  width: 4 * scale,
                  height: 4 * scale,
                  borderRadius: 2 * scale,
                  marginBottom: 4 * scale,
                },
              ]}
            />
            <View
              style={[
                styles.tagLine,
                {
                  backgroundColor: lineColor,
                  width: 11 * scale,
                  height: 2.2 * scale,
                },
              ]}
            />
            <View
              style={[
                styles.tagLine,
                {
                  backgroundColor: lineColor,
                  width: 7 * scale,
                  height: 2.2 * scale,
                  marginTop: 2.5 * scale,
                  alignSelf: 'flex-start',
                  marginLeft: 5 * scale,
                },
              ]}
            />
          </View>
        </View>

        <Text style={[styles.wordmark, { fontSize, color: textColor }]}>
          <Text style={styles.bold}>Perdi</Text>
          <Text style={styles.regular}>Na</Text>
          <Text style={styles.bold}>Unex</Text>
        </Text>
      </View>

      {showTagline && (
        <Text
          style={[
            styles.tagline,
            { color: isDarkBg ? 'rgba(255,255,255,0.68)' : colors.textSecondary },
          ]}
        >
          Achados e perdidos do campus
        </Text>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  wrapper: {
    alignItems: 'flex-start',
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  emblemContainer: {
    justifyContent: 'center',
    alignItems: 'center',
    position: 'relative',
  },
  limeLoop: {
    position: 'absolute',
    borderColor: colors.lime,
    borderRadius: 10,
    borderBottomColor: 'transparent',
    borderRightColor: 'transparent',
    transform: [{ rotate: '-20deg' }],
    zIndex: 2,
  },
  tagBody: {
    alignItems: 'center',
    justifyContent: 'center',
    transform: [{ rotate: '-14deg' }],
    marginLeft: 4,
    marginTop: 3,
  },
  tagHole: {},
  tagLine: {
    borderRadius: 2,
  },
  wordmark: {
    letterSpacing: -0.4,
  },
  bold: {
    fontFamily: fonts.headingBold,
  },
  regular: {
    fontFamily: fonts.bodyRegular,
  },
  tagline: {
    fontFamily: fonts.bodyRegular,
    fontSize: 12,
    marginTop: 2,
  },
});
