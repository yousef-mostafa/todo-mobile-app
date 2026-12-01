import { useEffect, useMemo, useState } from "react";
import { LinearGradient } from "expo-linear-gradient";
import {
  Animated,
  Button,
  Easing,
  KeyboardAvoidingView,
  Linking,
  Modal,
  Platform,
  Pressable,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";

import { createAddModalStyles } from "@/assets/styles/addModal.styles";
import useAudio from "@/hooks/useAudio";
import useSpeechLang from "@/hooks/useSpeechLang";
import useTheme from "@/hooks/useTheme";

import FontAwesome6 from "@expo/vector-icons/FontAwesome6";

interface Props {
  visible: boolean;
  onClose: () => void;
  onSaveTranscript: (text: string) => void;
}

const WAVEFORM_HEIGHTS = [12, 22, 34, 18, 28, 38, 26, 16, 32, 20, 14];

const VoiceRecordingModal = ({ visible, onClose, onSaveTranscript }: Props) => {
  const { colors } = useTheme();
  const { speechLanguages, currentSpeechLang, setCurrentSpeechLang } =
    useSpeechLang();
  const [seconds, setSeconds] = useState(0);
  const [editedTranscript, setEditedTranscript] = useState("");
  const [hasEditedTranscript, setHasEditedTranscript] = useState(false);

  const audio = useAudio();
  const transcript = hasEditedTranscript ? editedTranscript : audio.transcript;

  const styles = useMemo(() => createAddModalStyles(colors), [colors]);

  const [barAnims] = useState(() =>
    WAVEFORM_HEIGHTS.map((h) => new Animated.Value(6 / h)),
  );
  const [waveOpacity] = useState(() => new Animated.Value(0.3));

  useEffect(() => {
    let timer: ReturnType<typeof setInterval>;
    if (visible && audio.isListening) {
      timer = setInterval(() => {
        setSeconds((s) => s + 1);
      }, 1000);
    }
    return () => clearInterval(timer);
  }, [visible, audio.isListening]);

  useEffect(() => {
    if (visible && audio.isListening) {
      const opacityAnim = Animated.timing(waveOpacity, {
        toValue: 0.9,
        duration: 200,
        useNativeDriver: true,
      });
      opacityAnim.start();

      const waveAnimations = barAnims.map((anim, i) =>
        Animated.sequence([
          Animated.delay(i * 75),
          Animated.loop(
            Animated.sequence([
              Animated.timing(anim, {
                toValue: 1,
                duration: 380,
                easing: Easing.inOut(Easing.sin),
                useNativeDriver: true,
              }),
              Animated.timing(anim, {
                toValue: 0.3,
                duration: 380,
                easing: Easing.inOut(Easing.sin),
                useNativeDriver: true,
              }),
            ]),
          ),
        ]),
      );

      waveAnimations.forEach((anim) => anim.start());

      return () => {
        opacityAnim.stop();
        // waveAnimations.forEach((anim) => anim.stop());
      };
    }

    const resetAnim = Animated.parallel([
      Animated.timing(waveOpacity, {
        toValue: 0.3,
        duration: 200,
        useNativeDriver: true,
      }),
      ...barAnims.map((anim, i) =>
        Animated.timing(anim, {
          toValue: 6 / WAVEFORM_HEIGHTS[i],
          duration: 200,
          useNativeDriver: true,
        }),
      ),
    ]);
    resetAnim.start();

    return () => {
      resetAnim.stop();
    };
  }, [visible, audio.isListening, barAnims, waveOpacity]);

  const handleClose = () => {
    audio.stopListening();
    setSeconds(0);
    onClose();
  };

  const toggleRecording = async () => {
    if (audio.isListening) {
      audio.stopListening();
      return;
    }

    setSeconds(0);
    setEditedTranscript("");
    setHasEditedTranscript(false);
    await audio.startListening();
  };

  const handleDone = () => {
    if (transcript.trim()) {
      onSaveTranscript(transcript.trim());
    }
    handleClose();
  };

  const formattedTime = `00:${seconds < 10 ? `0${seconds}` : seconds}`;

  return (
    <Modal
      transparent
      animationType="slide"
      visible={visible}
      onRequestClose={handleClose}
    >
      <KeyboardAvoidingView
        behavior={Platform.OS === "ios" ? "padding" : "height"}
        style={styles.backdrop}
      >
        <Pressable onPress={handleClose}>
          <Pressable
            style={styles.sheetContainer}
            onPress={(e) => e.stopPropagation()}
          >
            {/* Sheet Handle */}
            <View style={{ alignItems: "center", flex: 1, marginBottom: 8 }}>
              <View style={styles.handleBar} />
            </View>

            {audio.permanentlyDenied ? (
              <View>
                <Text>
                  Microphone access is disabled. Enable it in Settings to record
                  audio.
                </Text>
                <Button
                  title="Open Settings"
                  onPress={() => Linking.openSettings()}
                />
              </View>
            ) : (
              <>
                {/* Header Row */}
                <View style={styles.headerRow}>
                  <View>
                    <Text style={styles.title}>Task Input</Text>
                    <Text style={styles.subtitle}>
                      Create tasks automatically using your voice
                    </Text>
                  </View>
                  <TouchableOpacity
                    activeOpacity={0.8}
                    style={styles.closeButton}
                    onPress={onClose}
                  >
                    <FontAwesome6
                      color={colors.textSecondary}
                      name="xmark"
                      size={16}
                    />
                  </TouchableOpacity>
                </View>

                {/* speech to text */}
                <View style={styles.speechContainer}>
                  <View style={styles.timerPill}>
                    <View
                      style={[
                        styles.timerDot,
                        {
                          backgroundColor: audio.isListening
                            ? colors.danger
                            : colors.textSecondary,
                        },
                      ]}
                    />
                    <Text style={styles.timerText}>{formattedTime} </Text>
                  </View>

                  {/* Waveform Bars in Emerald */}
                  <View style={styles.waveformRow}>
                    {WAVEFORM_HEIGHTS.map((h, i) => (
                      <Animated.View
                        key={i}
                        style={[
                          styles.waveformBar,
                          {
                            height: h,
                            opacity: waveOpacity,
                            transform: [{ scaleY: barAnims[i] }],
                          },
                        ]}
                      />
                    ))}
                  </View>

                  {/* Pulsing Microphone Button in Emerald */}
                  <View style={styles.micButtonWrapper}>
                    <View
                      style={[
                        styles.micPulseRing,
                        { opacity: audio.isListening ? 0.8 : 0.2 },
                      ]}
                    />
                    <TouchableOpacity
                      activeOpacity={0.8}
                      onPress={toggleRecording}
                    >
                      <LinearGradient
                        colors={colors.gradients.primary}
                        style={styles.micButton}
                      >
                        <FontAwesome6
                          color="#ffffff"
                          name={
                            audio.isListening
                              ? "microphone"
                              : "microphone-slash"
                          }
                          size={30}
                        />
                      </LinearGradient>
                    </TouchableOpacity>
                  </View>

                  {/* Language */}
                  <View style={styles.languageRow}>
                    <Text style={styles.previewLabel}>Language:</Text>

                    <View style={styles.langWrapper}>
                      {speechLanguages.map((item) => {
                        const active = currentSpeechLang === item.key;
                        return (
                          <TouchableOpacity
                            key={item.key}
                            style={[
                              styles.languageButton,
                              active && styles.languageButtonActive,
                            ]}
                            onPress={() => setCurrentSpeechLang(item.key)}
                          >
                            <Text
                              style={[
                                styles.languageText,
                                active && styles.languageTextActive,
                              ]}
                            >
                              {item.label}
                            </Text>
                          </TouchableOpacity>
                        );
                      })}
                    </View>
                  </View>
                </View>

                {/* Transcript Preview Box */}
                <View style={styles.previewCard}>
                  <Text style={styles.previewLabel}>Todo Text</Text>
                  <TextInput
                    multiline
                    placeholder="Speaking or Typing..."
                    placeholderTextColor={colors.textSecondary}
                    style={styles.previewInput}
                    value={transcript}
                    onChangeText={(text) => {
                      setEditedTranscript(text);
                      setHasEditedTranscript(true);
                    }}
                  />
                </View>

                {/* Error */}
                {audio.error && (
                  <View style={styles.errorContainer}>
                    <Text accessibilityRole="alert" style={styles.errorText}>
                      {audio.error}
                    </Text>
                  </View>
                )}

                {/* Bottom Action */}
                <View style={styles.action}>
                  <TouchableOpacity
                    activeOpacity={0.7}
                    style={[styles.actionBtn, styles.cancelButton]}
                    onPress={handleClose}
                  >
                    <Text style={styles.cancelText}>Cancel</Text>
                  </TouchableOpacity>

                  <TouchableOpacity
                    activeOpacity={0.8}
                    style={{ flex: 1 }}

                    onPress={handleDone}
                  >
                    <LinearGradient
                      colors={colors.gradients.primary}
                      style={styles.actionBtn}
                    >
                      <FontAwesome6 color="#ffffff" name="check" size={18} />
                      <Text style={styles.doneText}>Add Task</Text>
                    </LinearGradient>
                  </TouchableOpacity>
                </View>
              </>
            )}
          </Pressable>
        </Pressable>
      </KeyboardAvoidingView>
    </Modal>
  );
};

export default VoiceRecordingModal;
