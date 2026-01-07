import { Input } from '@/components/input';
import { registerUser } from '@/services/api';
import { getToken, isProfessorToken } from '@/services/auth';
import { colors } from '@/styles/colors';
import { MaterialIcons } from '@expo/vector-icons';
import { router } from 'expo-router';
import React from 'react';
import { Alert, Pressable, Text, TouchableOpacity, View } from 'react-native';
import { styles } from '../register/styles';

export default function Register() {
  const [nome, setNome] = React.useState('');
  const [email, setEmail] = React.useState('');
  const [senha, setSenha] = React.useState('');
  const [perfil, setPerfil] = React.useState<'professor' | 'aluno'>('aluno');
  const [showPassword, setShowPassword] = React.useState(false);

  React.useEffect(() => {
    (async () => {
      try {
        if (router.canGoBack && !router.canGoBack()) {
          router.replace('/' as unknown as any);
          return;
        }
      } catch (e) {
      }
      const token = await getToken();
      if (!token || !isProfessorToken(token)) {
        Alert.alert('Acesso negado', 'Apenas professores podem acessar esta página');
        try { if (router.canGoBack && router.canGoBack()) router.back(); else router.replace('/' as unknown as any); } catch (e) { /* ignore */ }
      }
    })();
  }, []);

  async function handleSubmit() {
    if (!nome.trim() || !email.trim() || !senha.trim()) {
      Alert.alert('Erro', 'Por favor preencha todos os campos');
      return;
    }

    try {
      await registerUser({ nome, email, senha, perfil });
  Alert.alert('Sucesso', 'Usuário registrado');
  try { if (router.canGoBack && router.canGoBack()) router.back(); else router.replace('/' as unknown as any); } catch (e) { /* ignore */ }
    } catch (err: any) {
      Alert.alert('Erro', err?.message ?? 'Falha ao registrar usuário');
    }
  }

  return (
    <View style={styles.modal}>
      <View style={styles.modalContent}>
        <View style={styles.modalHeader}>
          <View style={styles.iconRow}>
            <Pressable>
              <TouchableOpacity onPress={() => { if (router.canGoBack && router.canGoBack()) router.back(); else router.replace('/' as unknown as any); }}>
                <MaterialIcons name="keyboard-arrow-left" size={32} color={colors.red[900]} />
              </TouchableOpacity>
            </Pressable>

            <Text style={styles.title}>Novo usuário</Text>

            <Pressable>
              <TouchableOpacity onPress={handleSubmit}>
                <MaterialIcons name="save" size={32} color={colors.red[900]} />
              </TouchableOpacity>
            </Pressable>
          </View>

          <View style={styles.form}>
            <Text style={styles.label}>Nome</Text>
            <View style={styles.inputWrapper}>
              <MaterialIcons name="person" size={18} color={colors.gray[400]} />
              <Input
                value={nome}
                onChangeText={setNome}
                placeholder="Nome completo"
                placeholderTextColor={colors.gray[100]}
                style={styles.textInput}
              />
            </View>

            <Text style={styles.label}>Email</Text>
            <View style={styles.inputWrapper}>
              <MaterialIcons name="email" size={18} color={colors.gray[400]} />
              <Input
                value={email}
                onChangeText={setEmail}
                placeholder="seuemail@exemplo.com"
                placeholderTextColor={colors.gray[100]}
                keyboardType="email-address"
                autoCapitalize="none"
                autoCorrect={false}
                style={styles.textInput}
              />
            </View>

            <Text style={styles.label}>Senha</Text>
            <View style={styles.inputWrapper}>
              <MaterialIcons name="lock" size={18} color={colors.gray[400]} />
              <Input
                value={senha}
                onChangeText={setSenha}
                placeholder="Sua senha"
                placeholderTextColor={colors.gray[100]}
                secureTextEntry={!showPassword}
                style={styles.textInput}
              />
              <Pressable onPress={() => setShowPassword((s) => !s)} style={styles.eyeBtn}>
                <MaterialIcons name={showPassword ? 'visibility-off' : 'visibility'} size={18} color={colors.gray[300]} />
              </Pressable>
            </View>

            <View style={styles.roleRow}>
              <TouchableOpacity
                onPress={() => setPerfil('aluno')}
              >
                <Text style={{ color: perfil === 'aluno' ? colors.red[900] : '#666' }}>Aluno</Text>
              </TouchableOpacity>

              <TouchableOpacity
                onPress={() => setPerfil('professor')}
              >
                <Text style={{ color: perfil === 'professor' ? colors.red[900] : '#666' }}>Professor</Text>
              </TouchableOpacity>
            </View>
           
          </View>

        </View>
      </View>
    </View>
  );
}
