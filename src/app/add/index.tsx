import { PostForm } from '@/components/post/PostForm';
import { createPost } from '@/services/api';
import { getToken, isProfessorToken } from '@/services/auth';
import { colors } from "@/styles/colors";
import { MaterialIcons } from "@expo/vector-icons";
import { router } from "expo-router";
import React from 'react';
import { ActivityIndicator, Alert, Pressable, Text, TouchableOpacity, View } from "react-native";
import { styles } from "./styles";
type addProps = {
    visible: boolean;
    onClose: () => void;
}

export default function Add({visible, onClose}: addProps) {
        const [saving, setSaving] = React.useState(false);

        React.useEffect(() => {
                (async () => {
            try {
                if (router.canGoBack && !router.canGoBack()) {
                    router.replace('/' as unknown as any);
                    return;
                }
            } catch (e) {
                // ignore
            }
                        const token = await getToken();
            if (!token || !isProfessorToken(token)) {
                Alert.alert('Acesso negado', 'Apenas professores podem acessar esta página');
                try { if (router.canGoBack && router.canGoBack()) router.back(); else router.replace('/' as unknown as any); } catch (e) { /* ignore */ }
                return;
            }

                        
                })();
        }, []);

        async function handleCreate(data: { titulo: string; conteudo: string; autor: string }) {
            const token = await getToken();
            if (!token || !isProfessorToken(token)) {
                Alert.alert('Acesso negado', 'Apenas professores podem criar posts');
                return;
            }

            try {
                setSaving(true);
                await createPost(token, data);
                Alert.alert('Sucesso', 'Post criado');
                try { router.replace('/' as unknown as any); } catch (e) { if (router.canGoBack && router.canGoBack()) router.back(); }
            } catch (err: any) {
                Alert.alert('Erro', err?.message ?? 'Falha ao criar post');
            } finally {
                setSaving(false);
            }
        }

    return (
        <View style={styles.modal}>
            <View style={styles.modalContent}>

                <View style={styles.modalHeader}>
                    <View style={styles.iconRow}>

                        <Pressable >
                             <TouchableOpacity onPress={() => { if (router.canGoBack && router.canGoBack()) router.back(); else router.replace('/' as unknown as any); }}>
                            <MaterialIcons name="keyboard-arrow-left" size={32} color={colors.red[900]} />
                            </TouchableOpacity>
                        </Pressable>

                        <Text> Novo Post</Text>
                        <Pressable >
                            <TouchableOpacity>
                                <MaterialIcons name="save" size={32} color={colors.red[900]} />
                            </TouchableOpacity>
                        </Pressable>

                                        </View>
                                        <PostForm onSubmit={handleCreate} onCancel={() => { if (router.canGoBack && router.canGoBack()) router.back(); else router.replace('/' as unknown as any); }} />
                                </View>
                                {saving ? (
                                    <View style={{ padding: 12 }}>
                                        <ActivityIndicator color={colors.red[900]} />
                                    </View>
                                ) : null}
               
            </View>
        </View>
    );
}