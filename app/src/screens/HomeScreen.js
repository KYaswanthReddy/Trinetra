import React from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { COLORS } from '../theme/colors';

export default function HomeScreen({ onNavigate }) {
  return (
    <View style={styles.container}>
      <Text style={styles.badge}>TRINETRA MOBILE · v0.1</Text>
      <Text style={styles.title}>Scan Any Object Live. Detect Any Image.</Text>
      <Text style={styles.subtitle}>
        Point your mobile camera at any physical object for real-time identification or pick
        an image from your gallery to classify its image type.
      </Text>

      <TouchableOpacity style={styles.primaryBtn} onPress={() => onNavigate('live')}>
        <Text style={styles.primaryText}>Start Live Object Scan</Text>
      </TouchableOpacity>

      <TouchableOpacity style={styles.secondaryBtn} onPress={() => onNavigate('upload')}>
        <Text style={styles.secondaryText}>Upload From Gallery</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.bgPrimary,
    padding: 24,
    justifyContent: 'center',
  },
  badge: {
    color: COLORS.accentCyan,
    fontSize: 12,
    fontWeight: '700',
    letterSpacing: 1.5,
    marginBottom: 12,
  },
  title: {
    color: COLORS.textPrimary,
    fontSize: 30,
    fontWeight: '700',
    lineHeight: 36,
    marginBottom: 14,
  },
  subtitle: {
    color: COLORS.textSecondary,
    fontSize: 15,
    lineHeight: 22,
    marginBottom: 28,
  },
  primaryBtn: {
    backgroundColor: COLORS.accentCyan,
    paddingVertical: 15,
    borderRadius: 12,
    alignItems: 'center',
    marginBottom: 12,
  },
  primaryText: {
    color: '#030712',
    fontWeight: '700',
    fontSize: 16,
  },
  secondaryBtn: {
    borderWidth: 1,
    borderColor: COLORS.border,
    backgroundColor: COLORS.bgCard,
    paddingVertical: 15,
    borderRadius: 12,
    alignItems: 'center',
  },
  secondaryText: {
    color: COLORS.textPrimary,
    fontWeight: '600',
    fontSize: 16,
  },
});
