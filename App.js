import { useMemo, useState } from 'react';
import {
  SafeAreaView,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
  TextInput,
  useWindowDimensions
} from 'react-native';
import { StatusBar } from 'expo-status-bar';
import { LinearGradient } from 'expo-linear-gradient';
import * as LocalAuthentication from 'expo-local-authentication';
import { GlassCard } from './src/components/GlassCard';
import { appModes, localeText, sections } from './src/data/features';

const localeKeys = ['km', 'en', 'cn'];

export default function App() {
  const [locale, setLocale] = useState('km');
  const [walletConnected, setWalletConnected] = useState(false);
  const [bioStatus, setBioStatus] = useState('Not verified');
  const [message, setMessage] = useState('ជំរាបសួរ! Welcome to KrongKH FutureLink.');
  const { width } = useWindowDimensions();

  const isTablet = width >= 800;
  const text = useMemo(() => localeText[locale], [locale]);

  const onBiometric = async () => {
    const hasHardware = await LocalAuthentication.hasHardwareAsync();
    const enrolled = await LocalAuthentication.isEnrolledAsync();

    if (!hasHardware || !enrolled) {
      setBioStatus('Biometric unavailable on this device');
      return;
    }

    const result = await LocalAuthentication.authenticateAsync({
      promptMessage: 'Unlock KrongKH FutureLink'
    });

    setBioStatus(result.success ? 'Verified ✅' : 'Verification failed');
  };

  const onTranslatePreview = () => {
    setMessage((prev) => `${prev}\n[AI Context] Respectful Khmer tone + global clarity applied.`);
  };

  return (
    <LinearGradient colors={['#02030a', '#081427', '#11193d']} style={styles.root}>
      <SafeAreaView style={styles.safeArea}>
        <StatusBar style="light" />
        <ScrollView contentContainerStyle={[styles.container, isTablet && styles.containerTablet]}>
          <Text style={styles.header}>{text.title}</Text>
          <Text style={styles.subtitle}>{text.subtitle}</Text>

          <View style={styles.localeRow}>
            {localeKeys.map((key) => (
              <TouchableOpacity
                key={key}
                style={[styles.localeBtn, locale === key && styles.localeBtnActive]}
                onPress={() => setLocale(key)}
              >
                <Text style={styles.localeText}>{key.toUpperCase()}</Text>
              </TouchableOpacity>
            ))}
          </View>

          <GlassCard title="Kh-ID Identity Gateway">
            <View style={styles.actionRow}>
              <TouchableOpacity
                style={styles.actionBtn}
                onPress={() => setWalletConnected((prev) => !prev)}
              >
                <Text style={styles.actionBtnText}>{text.connect}</Text>
              </TouchableOpacity>
              <TouchableOpacity style={styles.actionBtnSecondary} onPress={onBiometric}>
                <Text style={styles.actionBtnText}>{text.biometric}</Text>
              </TouchableOpacity>
            </View>
            <Text style={styles.bodyText}>
              Wallet Status: {walletConnected ? 'Connected to Kh-ID DID' : 'Not connected'}
            </Text>
            <Text style={styles.bodyText}>Biometric Status: {bioStatus}</Text>
          </GlassCard>

          <GlassCard title="AI Cultural Translator">
            <TextInput
              multiline
              style={styles.textInput}
              value={message}
              onChangeText={setMessage}
              placeholder={text.translatorPlaceholder}
              placeholderTextColor="#92a0d1"
            />
            <TouchableOpacity style={styles.actionBtn} onPress={onTranslatePreview}>
              <Text style={styles.actionBtnText}>Preview Cultural Translation</Text>
            </TouchableOpacity>
          </GlassCard>

          <GlassCard title="FutureLink Core Features">
            {sections.map((section) => (
              <View key={section.id} style={styles.sectionBlock}>
                <Text style={styles.sectionTitle}>{section.title}</Text>
                {section.items.map((item) => (
                  <Text key={item} style={styles.bullet}>
                    • {item}
                  </Text>
                ))}
              </View>
            ))}
          </GlassCard>

          <GlassCard title="Practical Modes">
            {appModes.map((mode) => (
              <View key={mode.title} style={styles.modeBox}>
                <Text style={styles.modeTitle}>{mode.title}</Text>
                <Text style={styles.bodyText}>{mode.desc}</Text>
              </View>
            ))}
            <Text style={styles.footerText}>
              Tech Path: React Native + Web3 SDK for mobile, Unity/Unreal scenes for immersive AR/VR.
            </Text>
          </GlassCard>
        </ScrollView>
      </SafeAreaView>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1 },
  safeArea: { flex: 1 },
  container: {
    padding: 16,
    paddingBottom: 48,
    maxWidth: 1080,
    width: '100%',
    alignSelf: 'center'
  },
  containerTablet: {
    paddingHorizontal: 36
  },
  header: {
    color: '#e6f7ff',
    fontSize: 28,
    fontWeight: '800'
  },
  subtitle: {
    color: '#9fb0e8',
    marginTop: 6,
    marginBottom: 16,
    lineHeight: 20
  },
  localeRow: {
    flexDirection: 'row',
    gap: 10,
    marginBottom: 12
  },
  localeBtn: {
    paddingVertical: 8,
    paddingHorizontal: 14,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#4f6ea7',
    backgroundColor: 'rgba(16, 37, 74, 0.45)'
  },
  localeBtnActive: {
    borderColor: '#88f0ff',
    backgroundColor: 'rgba(68, 151, 255, 0.36)'
  },
  localeText: { color: '#dff4ff', fontWeight: '600' },
  actionRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 10,
    marginBottom: 10
  },
  actionBtn: {
    borderRadius: 12,
    paddingVertical: 10,
    paddingHorizontal: 14,
    backgroundColor: '#3f72ff'
  },
  actionBtnSecondary: {
    borderRadius: 12,
    paddingVertical: 10,
    paddingHorizontal: 14,
    backgroundColor: '#2f536b'
  },
  actionBtnText: {
    color: '#ffffff',
    fontWeight: '700'
  },
  bodyText: {
    color: '#cae0ff',
    lineHeight: 19,
    marginBottom: 6
  },
  textInput: {
    minHeight: 88,
    borderRadius: 12,
    borderColor: '#4665b9',
    borderWidth: 1,
    marginBottom: 10,
    color: '#dbe9ff',
    padding: 12,
    backgroundColor: 'rgba(24, 31, 67, 0.62)'
  },
  sectionBlock: {
    marginBottom: 10,
    borderBottomWidth: 1,
    borderBottomColor: 'rgba(122, 154, 219, 0.25)',
    paddingBottom: 8
  },
  sectionTitle: {
    color: '#ddf0ff',
    fontWeight: '700',
    marginBottom: 4
  },
  bullet: {
    color: '#c3d8ff',
    marginBottom: 3
  },
  modeBox: {
    borderWidth: 1,
    borderColor: 'rgba(146, 170, 226, 0.45)',
    padding: 10,
    borderRadius: 12,
    marginBottom: 8,
    backgroundColor: 'rgba(7, 20, 49, 0.45)'
  },
  modeTitle: {
    color: '#e8f2ff',
    fontWeight: '700',
    marginBottom: 4
  },
  footerText: {
    marginTop: 6,
    color: '#9ac0ff',
    fontStyle: 'italic'
  }
});
