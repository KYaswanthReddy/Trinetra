import React, { useState } from 'react';
import { Image, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import * as ImagePicker from 'expo-image-picker';
import { COLORS } from '../theme/colors';
import { detectUploadedImage } from '../services/api';

export default function UploadImageScreen({ onBack }) {
  const [imageUri, setImageUri] = useState(null);
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);

  async function pickAndAnalyze() {
    const picker = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ['images'],
      quality: 0.85,
    });
    if (picker.canceled || !picker.assets?.[0]) return;

    const asset = picker.assets[0];
    setImageUri(asset.uri);
    setLoading(true);
    try {
      const detection = await detectUploadedImage(asset.uri, asset.fileName || 'upload.jpg');
      setResult(detection);
    } catch (err) {
      setResult({ image_type: `Backend unreachable (${err.message})`, confidence: 0 });
    } finally {
      setLoading(false);
    }
  }

  return (
    <View style={styles.container}>
      <Text style={styles.heading}>Upload &amp; Classify Image</Text>
      {imageUri ? <Image source={{ uri: imageUri }} style={styles.preview} /> : null}

      {result ? (
        <View style={styles.card}>
          <Text style={styles.label}>Detected Type</Text>
          <Text style={styles.value}>{result.image_type}</Text>
          <Text style={styles.meta}>
            Confidence: {Math.round((result.confidence || 0) * 100)}%
          </Text>
        </View>
      ) : null}

      <TouchableOpacity style={styles.btn} onPress={pickAndAnalyze}>
        <Text style={styles.btnText}>{loading ? 'Analyzing...' : 'Pick Image from Library'}</Text>
      </TouchableOpacity>

      <TouchableOpacity style={styles.backBtn} onPress={onBack}>
        <Text style={styles.backText}>Back to Home</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: COLORS.bgPrimary, padding: 24, justifyContent: 'center' },
  heading: { color: COLORS.textPrimary, fontSize: 24, fontWeight: '700', marginBottom: 16 },
  preview: { width: '100%', height: 220, borderRadius: 12, marginBottom: 16 },
  card: {
    backgroundColor: COLORS.bgCard,
    borderWidth: 1,
    borderColor: COLORS.border,
    borderRadius: 12,
    padding: 16,
    marginBottom: 16,
  },
  label: { color: COLORS.accentCyan, fontSize: 12, textTransform: 'uppercase' },
  value: { color: COLORS.textPrimary, fontSize: 18, fontWeight: '700', marginTop: 4 },
  meta: { color: COLORS.textSecondary, marginTop: 4 },
  btn: {
    backgroundColor: COLORS.accentCyan,
    paddingVertical: 14,
    borderRadius: 12,
    alignItems: 'center',
    marginBottom: 10,
  },
  btnText: { color: '#030712', fontWeight: '700', fontSize: 15 },
  backBtn: { paddingVertical: 12, alignItems: 'center' },
  backText: { color: COLORS.textSecondary, fontWeight: '600' },
});
