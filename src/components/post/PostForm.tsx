import { styles } from '@/app/add/styles';
import { decodeToken, getToken } from '@/services/auth';
import { colors } from '@/styles/colors';
import React, { useEffect, useState } from 'react';
import { ActivityIndicator, Text as RNText, TextInput, TouchableOpacity, View } from 'react-native';

type Props = {
  initial?: { titulo?: string; conteudo?: string; autor?: string };
  onSubmit: (data: { titulo: string; conteudo: string; autor: string }) => Promise<void>;
  onCancel?: () => void;
};

export function PostForm({ initial, onSubmit, onCancel }: Props) {
  const [titulo, setTitulo] = useState(initial?.titulo ?? '');
  const [conteudo, setConteudo] = useState(initial?.conteudo ?? '');
  const [autor, setAutor] = useState(initial?.autor ?? '');
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    let mounted = true;
    (async () => {
      try {
        const token = await getToken();
        if (!token) return;
        const payload = decodeToken(token) as any;
        const derived = payload?.name ?? payload?.nome ?? (payload?.email ? String(payload.email).split('@')[0] : null);
        if (mounted && derived) setAutor(derived);
      } catch (e) {
        
      }
    })();
    return () => { mounted = false; };
  }, []);

  async function handleSave() {
    if (loading) return;
    setLoading(true);
    try {
      await onSubmit({ titulo, conteudo, autor });
    } finally {
      setLoading(false);
    }
  }

  return (
    <View>
      <TextInput
        value={titulo}
        onChangeText={setTitulo}
        placeholder="Título"
        placeholderTextColor={colors.gray[400]}
        style={[styles.title, { height: 48 }]}
        multiline
        numberOfLines={2}
      />
      <TextInput value={conteudo} onChangeText={setConteudo} placeholder="Conteúdo" placeholderTextColor={colors.gray[400]} style={styles.description} multiline numberOfLines={4} />
      <TextInput value={autor} onChangeText={setAutor} placeholder="Autor" placeholderTextColor={colors.gray[400]} style={[styles.author as any, { opacity: 0.8 }]} editable={false} />

      <TouchableOpacity onPress={handleSave} disabled={loading} style={styles.cta as any}>
        {loading ? <ActivityIndicator /> : <RNText style={styles.ctaText}>Salvar</RNText>}
      </TouchableOpacity>

      {onCancel && (
        <TouchableOpacity onPress={onCancel} style={styles.cta as any}>
          <RNText style={styles.ctaText}>Cancelar</RNText>
        </TouchableOpacity>
      )}
    </View>
  );
}
