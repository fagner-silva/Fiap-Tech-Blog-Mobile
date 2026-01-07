import { PostForm } from '@/components/post/PostForm';
import { inactivatePost, updatePost } from '@/services/api';
import { decodeToken, getToken, isProfessorToken } from '@/services/auth';
import { colors } from "@/styles/colors";
import { Post as PostType } from '@/types/api';
import { MaterialIcons } from "@expo/vector-icons";
import React from 'react';
import { Alert, Modal, Pressable, ScrollView, Text, View } from "react-native";
import { styles } from "./styles";

type ModalProps = {
    visible: boolean;
    onClose: () => void;
    post?: PostType | null;
    onSaved?: (post: PostType) => void;
};

export function ModalPost({ visible, onClose, post, onSaved }: ModalProps) {
    const [editing, setEditing] = React.useState(false);
    const [isProfessor, setIsProfessor] = React.useState(false);
    const [userName, setUserName] = React.useState<string | null>(null);

    
    React.useEffect(() => {
        let mounted = true;
        (async () => {
            if (!visible) return;
            const token = await getToken();
            const payload = token ? (decodeToken as any ? (decodeToken as any)(token) : null) : null;
            const derivedName = payload?.name ?? payload?.nome ?? (payload?.email ? String(payload.email).split('@')[0] : null);
            if (mounted) setUserName(derivedName);
            if (mounted) {
                const prof = Boolean(token && (isProfessorToken as any)(token));
                setIsProfessor(prof);
            }
        })();
        return () => { mounted = false };
    }, [visible]);

    React.useEffect(() => {
    }, [editing]);

    function handleEditPress() {
        setEditing(true);
    }

    async function handleInactivate() {
        const token = await getToken();
        

        if (!token) {
            Alert.alert('Acesso negado', 'Apenas professores podem excluir posts');
            return;
        }

        if (!isProfessorToken(token)) {
            Alert.alert('Acesso negado', 'Apenas professores podem excluir posts');
            return;
        }

        const isWeb = typeof window !== 'undefined' && typeof window.confirm === 'function';

        const tokenStr = token as string;

        async function doInactivate() {
            try {
                await inactivatePost(tokenStr, String(post?.id ?? ''));
                Alert.alert('Sucesso', 'Post excluído com sucesso');
                onSaved?.(post as PostType);
                onClose();
            } catch (err: any) {
                console.error('ModalPost: inactivate failed', err);
                Alert.alert('Erro', err?.message ?? 'Falha ao excluir post');
            }
        }

        if (isWeb) {
            const ok = window.confirm('Deseja realmente excluir este post?');
            if (ok) doInactivate();
            return;
        }

        Alert.alert(
            'Confirmar exclusão',
            'Deseja realmente excluir este post?',
            [
                { text: 'Cancelar', style: 'cancel' },
                {
                    text: 'Excluir',
                    style: 'destructive',
                    onPress: doInactivate,
                }
            ]
        );
    }

    async function handleSubmitEdit(data: { titulo: string; conteudo: string; autor: string }) {
        const token = await getToken();
        if (!token || !isProfessorToken(token)) {
            Alert.alert('Acesso negado', 'Apenas professores podem editar posts');
            return;
        }

        try {
            const updated = await updatePost(token, String(post?.id ?? post?.id ?? ''), data as any);
            onSaved?.(updated);
            setEditing(false);
            Alert.alert('Sucesso', 'Post atualizado');
        } catch (err: any) {
            Alert.alert('Erro', err.message ?? 'Falha ao atualizar post');
        }
    }

    return (
        <Modal transparent visible={visible} onRequestClose={onClose} animationType="slide">
            <View style={styles.modal}>
                <View style={styles.modalContent}>

                    <View style={styles.modalHeader}>
                        <View style={styles.iconRow}>
                            <Pressable onPress={onClose}>
                                <MaterialIcons name="keyboard-arrow-left" size={32} color={colors.red[900]} />
                            </Pressable>

                                                        {isProfessor && !editing && (
                                                            <>
                                                                <Pressable
                                                                    onPress={handleEditPress}
                                                                    hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}
                                                                    accessibilityLabel="Editar post"
                                                                    accessibilityRole="button"
                                                                    style={{ flexDirection: 'row', alignItems: 'center', marginRight: 12 }}
                                                                >
                                                                    <MaterialIcons name="edit-document" size={32} color={colors.red[900]} />
                                                                    <Text style={{ marginLeft: 6, color: colors.red[900], fontWeight: '600' }}>Editar</Text>
                                                                </Pressable>

                                                                <Pressable
                                                                    onPress={handleInactivate}
                                                                    hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}
                                                                    accessibilityLabel="Excluir post"
                                                                    accessibilityRole="button"
                                                                    style={{ flexDirection: 'row', alignItems: 'center' }}
                                                                >
                                                                    <MaterialIcons name="delete" size={32} color={colors.red[900]} />
                                                                    <Text style={{ marginLeft: 6, color: colors.red[900], fontWeight: '600' }}>Excluir</Text>
                                                                </Pressable>
                                                            </>
                                                        )}
                        </View>

                        {editing ? (
                           
                            <Text style={styles.titleEdit}>Editar post</Text>
                        ) : (
                            <>
                                <Text style={styles.title} numberOfLines={2}>{post?.title ?? '—'}</Text>
                                <Text style={styles.author} numberOfLines={1}>Published by: {post?.author ?? '—'}</Text>
                            </>
                        )}
                    </View>

                    {editing ? (
                        <PostForm
                            initial={{ titulo: post?.title, conteudo: post?.description, autor: post?.author ?? userName ?? '' }}
                            onSubmit={handleSubmitEdit}
                            onCancel={() => setEditing(false)}
                        />
                    ) : (
                        <ScrollView style={styles.description}>
                            <Text style={styles.description}>{post?.description ?? '—'}</Text>
                        </ScrollView>
                    )}

                </View>
            </View>
        </Modal>
    );
}