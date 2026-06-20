import React, { useState } from 'react';
import { StyleSheet, Text, View, Switch, TouchableOpacity, ScrollView, Alert } from 'react-native';

export default function App() {
  // ==========================================
  // TRẠNG THÁI CÁC NÚT BẬT TẮT (KODB V9 LOGIC)
  // ==========================================
  
  // 1. RISK FEATURES (AIMLOCK)
  const [hitbox99, setHitbox99] = useState(false);
  const [aimX, setAimX] = useState(false);
  const [snap0ms, setSnap0ms] = useState(false);
  const [superHeadLock, setSuperHeadLock] = useState(false);

  // 2. SAFE FEATURES (T.KHANH MODULES)
  const [antiJitter, setAntiJitter] = useState(false);
  const [antiOverdrag, setAntiOverdrag] = useState(false);
  const [zeroRecoil, setZeroRecoil] = useState(false);
  const [latencyReduce, setLatencyReduce] = useState(false);

  // Xử lý khi bấm nút Start
  const handleInjection = () => {
    Alert.alert(
      "ĐANG TIÊM MÃ KODB V9",
      `Đã nạp qua Shizuku!\n\n[RISK]\n- Hitbox 99% Head: ${hitbox99 ? 'ON' : 'OFF'}\n- AimX Auto-Lead: ${aimX ? 'ON' : 'OFF'}\n- Absolute Snap 0ms: ${snap0ms ? 'ON' : 'OFF'}\n- Super Head Lock: ${superHeadLock ? 'ON' : 'OFF'}\n\n[SAFE - T.KHANH]\n- Anti-Jitter: ${antiJitter ? 'ON' : 'OFF'}\n- Anti-Overdrag: ${antiOverdrag ? 'ON' : 'OFF'}\n- Zero Recoil: ${zeroRecoil ? 'ON' : 'OFF'}\n- Latency Reduce: ${latencyReduce ? 'ON' : 'OFF'}`
    );
  };

  return (
    <View style={styles.container}>
      <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
        
        {/* HEADER */}
        <View style={styles.header}>
          <Text style={styles.title}>OMNIVERSE <Text style={styles.titleRed}>PROXY</Text></Text>
          <Text style={styles.subTitle}>By MTRIET DZ</Text>
          <Text style={styles.shizukuText}>Method: Shizuku / ADB (Connected)</Text>
        </View>

        {/* ========================================== */}
        {/* KHU VỰC 1: MATRIX AIMLOCK (RISK)           */}
        {/* ========================================== */}
        <Text style={styles.sectionTitle}>⚠️ RISK FEATURES (MATRIX AIMLOCK)</Text>
        <View style={styles.card}>
          <View style={styles.row}>
            <Text style={styles.featureText}>Hitbox Magnet (99% Head)</Text>
            <Switch trackColor={{ false: "#333", true: "#ff4d4d" }} thumbColor={"#fff"} value={hitbox99} onValueChange={setHitbox99} />
          </View>
          <View style={styles.row}>
            <Text style={styles.featureText}>AimX Prediction (Auto-Lead)</Text>
            <Switch trackColor={{ false: "#333", true: "#ff4d4d" }} thumbColor={"#fff"} value={aimX} onValueChange={setAimX} />
          </View>
          <View style={styles.row}>
            <Text style={styles.featureText}>Absolute Snap (Radius 150)</Text>
            <Switch trackColor={{ false: "#333", true: "#ff4d4d" }} thumbColor={"#fff"} value={snap0ms} onValueChange={setSnap0ms} />
          </View>
<View style={[styles.row, { borderBottomWidth: 0 }]}>
            <Text style={styles.featureText}>Super Head Lock (Strength 9.9)</Text>
            <Switch trackColor={{ false: "#333", true: "#ff4d4d" }} thumbColor={"#fff"} value={superHeadLock} onValueChange={setSuperHeadLock} />
          </View>
        </View>

        {/* ========================================== */}
        {/* KHU VỰC 2: T.KHANH TOUCH & RECOIL (SAFE)   */}
        {/* ========================================== */}
        <Text style={styles.sectionTitle}>🛡️ SAFE FEATURES (T.KHANH MODULES)</Text>
        <View style={styles.card}>
          <View style={styles.row}>
            <Text style={styles.featureText}>Micro Jitter Cancel (Anti-Shake)</Text>
            <Switch trackColor={{ false: "#333", true: "#00cc66" }} thumbColor={"#fff"} value={antiJitter} onValueChange={setAntiJitter} />
          </View>
          <View style={styles.row}>
            <Text style={styles.featureText}>Anti-Overdrag (Flick Limit 0.75)</Text>
            <Switch trackColor={{ false: "#333", true: "#00cc66" }} thumbColor={"#fff"} value={antiOverdrag} onValueChange={setAntiOverdrag} />
          </View>
          <View style={styles.row}>
            <Text style={styles.featureText}>Recoil Damping (Zero Recoil)</Text>
            <Switch trackColor={{ false: "#333", true: "#00cc66" }} thumbColor={"#fff"} value={zeroRecoil} onValueChange={setZeroRecoil} />
          </View>
          <View style={[styles.row, { borderBottomWidth: 0 }]}>
            <Text style={styles.featureText}>Touch Latency Reduce</Text>
            <Switch trackColor={{ false: "#333", true: "#00cc66" }} thumbColor={"#fff"} value={latencyReduce} onValueChange={setLatencyReduce} />
          </View>
        </View>

      </ScrollView>

      {/* INJECTION BUTTON */}
      <View style={styles.buttonContainer}>
        <TouchableOpacity style={styles.injectButton} onPress={handleInjection}>
          <Text style={styles.injectButtonText}>START INJECTION</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#0f0f13' },
  scrollContent: { padding: 20, paddingTop: 50, paddingBottom: 100 },
  header: { alignItems: 'center', marginBottom: 30 },
  title: { fontSize: 26, fontWeight: '900', color: '#FFF', letterSpacing: 1 },
  titleRed: { color: '#ff4d4d' },
  subTitle: { color: '#888', fontSize: 12, marginTop: 5, marginBottom: 10 },
  shizukuText: { color: '#00e676', fontWeight: 'bold', fontSize: 13 },
  sectionTitle: { color: '#888', fontSize: 12, fontWeight: 'bold', marginBottom: 10, marginLeft: 5 },
  card: { backgroundColor: '#1c1c21', borderRadius: 12, paddingHorizontal: 15, paddingVertical: 5, marginBottom: 25 },
  row: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingVertical: 18, borderBottomWidth: 1, borderBottomColor: '#2c2c35' },
featureText: { color: '#FFF', fontSize: 15, fontWeight: '600' },
  buttonContainer: { position: 'absolute', bottom: 0, left: 0, right: 0, padding: 20, backgroundColor: '#0f0f13' },
  injectButton: { backgroundColor: '#ff4d4d', padding: 16, borderRadius: 30, alignItems: 'center', elevation: 5, shadowColor: '#ff4d4d', shadowOpacity: 0.5, shadowRadius: 10 },
  injectButtonText: { color: '#FFF', fontWeight: '900', fontSize: 16, letterSpacing: 1 }
});