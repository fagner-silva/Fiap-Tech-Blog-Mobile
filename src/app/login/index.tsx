import { login } from '@/services/api';
import { decodeToken, saveToken } from '@/services/auth';
import { colors } from "@/styles/colors";
import { MaterialIcons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import React, { useState } from "react";
import { Alert, Image, KeyboardAvoidingView, Platform, Pressable, Text, TextInput, View } from "react-native";
import { styles } from "./styles";




export default function LoginScreen() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);

  async function handleLogin() {
    if (loading) return;
  try {
      setLoading(true);
    const res = await login(email, password);
    const token = res.token;
    const payload = decodeToken(token);

    if (!payload) {
      Alert.alert('Erro', 'Token inválido');
      return;
    }

    await saveToken(token);
    try {
      router.replace('/' as unknown as any);
    } catch (e) {
      router.push('/' as unknown as any);
    }
    } catch (err: any) {
    Alert.alert('Erro', err.message ?? 'Falha no login');
    } finally {
      setLoading(false);
  }
}

  return (
  <KeyboardAvoidingView
    style={styles.container}
    behavior={Platform.OS === "ios" ? "padding" : undefined}
  >
    <View style={styles.content}>

      <Image
        source={require("@/assets/logo_v1.png")}
        style={styles.logo}
        resizeMode="contain"
      />

    
      <View style={styles.form}>

        <Text style={styles.label}>Email</Text>
        <View style={styles.inputWrapper}>
          <MaterialIcons name="email" size={18} color={colors.gray[400]} />
          <TextInput
            value={email}
            onChangeText={setEmail}
            placeholder="seuemail@exemplo.com"
            placeholderTextColor={colors.gray[100]}
            keyboardType="email-address"
            autoCapitalize="none"
            autoCorrect={false}
            style={styles.input}
          />
        </View>

        <Text style={styles.label}>Senha</Text>
        <View style={styles.inputWrapper}>
          <MaterialIcons name="lock" size={18} color={colors.gray[400]} />
          <TextInput
            value={password}
            onChangeText={setPassword}
            placeholder="Sua senha"
            placeholderTextColor={colors.gray[100]}
            secureTextEntry={!showPassword}
            style={styles.input}
          />
          <Pressable
            onPress={() => setShowPassword(v => !v)}
            hitSlop={10}
            style={styles.eyeBtn}
          >
            <MaterialIcons
              name={showPassword ? "visibility-off" : "visibility"}
              size={18}
              color={colors.gray[300]}
            />
          </Pressable>
        </View>

        <Pressable style={styles.primaryBtn} onPress={handleLogin} disabled={loading}>
          {loading ? (
            <Text style={styles.primaryBtnText}>Entrando...</Text>
          ) : (
            <Text style={styles.primaryBtnText}>Entrar</Text>
          )}
        </Pressable>

        <Pressable style={styles.secondaryBtn} onPress={() => router.back()}>
          <Text style={styles.secondaryBtnText}>Voltar</Text>
        </Pressable>
      </View>
    </View>
  </KeyboardAvoidingView>
);
}