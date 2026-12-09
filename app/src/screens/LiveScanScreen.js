import React, { useRef, useState } from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { CameraView, useCameraPermissions } from 'expo-camera';
import { COLORS } from '../theme/colors';
import { detectLiveFrame } from '../services/api';

export default function LiveScanScreen({ onBack }) {
  const [permission, requestPermission] = useCameraPermissions();
  const [result, setResult] = useState(null);
  const [scanning, setScanning] = useState(false);
  const cameraRef = useRef(null);

  async function handleCapture() {
    if (!cameraRef.current || scanning) return;
    setScanning(true);
    try {
      const photo = await cameraRef.current.takePictureAsync({ quality: 0.7 });
      const detection = await detectLiveFrame(photo.uri);
      setResult(detection);
    } catch (err) {
      setResult({ image_type: `Error: ${err.message}`, confidence: 0 });
    } finally {
      setScanning(false);
    }
  }

  if (!permission?.granted) {
    return (
      <View style={styles.center}>
        <Text style={styles.info}>Camera permission is required for live scanning.</Text>
        <TouchableOpacity style={styles.btn} onPress={requestPermission}>
          <Text style={styles.btnText}>Grant Camera Permission</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.linkBtn} onPress={onBack}>
          <Text style={styles.linkText}>Back to Home</Text>
        </TouchableOpacity>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <CameraView ref={cameraRef} style={styles.camera} facing="back" />
      <View style={styles.hud}>
        <Text style={styles.hudTitle}>
          {result ? `${result.image_type} (${Math.round((result.confidence || 0) * 100)}%)` : 'Point at an object'}
        </Text>
        <View style={styles.row}>
          <TouchableOpacity style={styles.btn} onPress={handleCapture}>
            <Text style={styles.btnText}>{scanning ? 'Scanning...' : 'Scan Frame'}</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.linkBtn} onPress={onBack}>
            <Text style={styles.linkText}>Home</Text>
          </TouchableOpacity>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: COLORS.bgPrimary },
  camera: { flex: 1 },
  center: {
    flex: 1,
    backgroundColor: COLORS.bgPrimary,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 24,
  },
  info: { color: COLORS.textSecondary, marginBottom: 16, textAlign: 'center' },
  hud: {
    padding: 20,
    backgroundColor: COLORS.bgCard,
    borderTopWidth: 1,
    borderColor: COLORS.border,
  },
  hudTitle: { color: COLORS.textPrimary, fontSize: 16, fontWeight: '600', marginBottom: 12 },
  row: { flexDirection: 'row', gap: 12, alignItems: 'center' },
  btn: {
    backgroundColor: COLORS.accentCyan,
    paddingHorizontal: 20,
    paddingVertical: 12,
    borderRadius: 10,
  },
  btnText: { color: '#030712', fontWeight: '700' },
  linkBtn: { paddingHorizontal: 16, paddingVertical: 12 },
  linkText: { color: COLORS.textSecondary, fontWeight: '600' },
});
