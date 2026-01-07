import { deleteUser, getUsers, updateUser } from '@/services/api';
import { getToken, isProfessorToken } from '@/services/auth';
import { colors } from '@/styles/colors';
import type { User } from '@/types/api';
import { MaterialIcons } from '@expo/vector-icons';
import React from 'react';
import { ActivityIndicator, Alert, FlatList, Modal, Pressable, StyleSheet, Text, TextInput, View } from 'react-native';

const styles = StyleSheet.create({
  modal: {
    position: 'absolute',
    top: 0,
    bottom: 0,
    left: 0,
    width: '100%',
    backgroundColor: colors.gray[100],
    paddingHorizontal: 18,
    paddingTop: 36,
    borderTopRightRadius: 22,
    borderBottomRightRadius: 22,
  },
  headerRow: { flexDirection: 'row', alignItems: 'center', marginBottom: 12 },
  title: { fontSize: 20, fontWeight: '600', color: colors.gray[900], marginLeft: 6 },
  filterRow: { flexDirection: 'row', marginBottom: 12 },
  filterBtn: { paddingVertical: 6, paddingHorizontal: 12, borderRadius: 8, backgroundColor: 'transparent', borderWidth: 1, borderColor: colors.gray[300] },
  filterBtnActive: { backgroundColor: colors.red[900] },
  filterText: { color: colors.gray[600], fontWeight: '500' },
  filterTextActive: { color: '#fff' },
  userRow: { flexDirection: 'row', alignItems: 'center', paddingVertical: 12, borderBottomWidth: 1, borderBottomColor: colors.gray[200] },
  userName: { color: colors.gray[900], fontSize: 16, fontWeight: '600' },
  userEmail: { color: colors.gray[600], fontSize: 13 },
  userProfile: { color: colors.gray[500], fontSize: 12, marginLeft: 8, textTransform: 'capitalize' },
  empty: { color: colors.gray[600], textAlign: 'center', marginTop: 20 },
  error: { color: 'red', textAlign: 'center', marginTop: 20 },
});

type Props = {
  visible: boolean;
  onClose: () => void;
};

export function ModalUsers({ visible, onClose }: Props) {
  const [loading, setLoading] = React.useState(false);
  const [users, setUsers] = React.useState<User[]>([]);
  const [filter, setFilter] = React.useState<'all' | 'aluno' | 'professor'>('all');
  const [error, setError] = React.useState<string | null>(null);
  const [editingUser, setEditingUser] = React.useState<User | null>(null);
  const [editNome, setEditNome] = React.useState('');
  const [editEmail, setEditEmail] = React.useState('');
  const [editSenha, setEditSenha] = React.useState('');
  const [editLoading, setEditLoading] = React.useState(false);
  const [deleteLoadingId, setDeleteLoadingId] = React.useState<string | null>(null);

  React.useEffect(() => {
    let mounted = true;
    (async () => {
      if (!visible) return;

      const token = await getToken();
      if (!token || !isProfessorToken(token)) {
        Alert.alert('Acesso negado', 'Apenas professores podem acessar a lista administrativa');
        onClose();
        return;
      }

      try {
        setLoading(true);
        setError(null);
        const perfil = filter === 'all' ? undefined : (filter as 'aluno' | 'professor');
        const data = await getUsers(token, perfil);
        if (mounted) setUsers(data as User[]);
      } catch (err: any) {
        if (mounted) setError(err.message ?? 'Erro ao buscar usuários');
      } finally {
        if (mounted) setLoading(false);
      }
    })();

    return () => { mounted = false; };
  }, [visible, filter]);

  return (
    <Modal transparent visible={visible} onRequestClose={onClose} animationType="slide">
      <View style={styles.modal}>
        <View style={styles.headerRow}>
          <Pressable onPress={onClose} style={{ padding: 6 }}>
            <MaterialIcons name="keyboard-arrow-left" size={32} color={colors.red[900]} />
          </Pressable>
          <Text style={styles.title}>Lista de usuários</Text>
        </View>

        <View style={styles.filterRow}>
          <Pressable onPress={() => setFilter('all')} style={[styles.filterBtn, filter === 'all' ? styles.filterBtnActive : null]}>
            <Text style={[styles.filterText, filter === 'all' ? styles.filterTextActive : null]}>Todos</Text>
          </Pressable>
          <Pressable onPress={() => setFilter('aluno')} style={[styles.filterBtn, filter === 'aluno' ? styles.filterBtnActive : null]}>
            <Text style={[styles.filterText, filter === 'aluno' ? styles.filterTextActive : null]}>Alunos</Text>
          </Pressable>
          <Pressable onPress={() => setFilter('professor')} style={[styles.filterBtn, filter === 'professor' ? styles.filterBtnActive : null]}>
            <Text style={[styles.filterText, filter === 'professor' ? styles.filterTextActive : null]}>Professores</Text>
          </Pressable>
        </View>

        {loading ? (
          <ActivityIndicator size="large" color={colors.red[900]} />
        ) : error ? (
          <Text style={styles.error}>{error}</Text>
        ) : (
          <FlatList
            data={users}
            keyExtractor={(i) => i.id}
            renderItem={({ item }) => (
              <Pressable onPress={async () => {
                const token = await getToken();
                if (!token || !isProfessorToken(token)) {
                  Alert.alert('Acesso negado', 'Apenas professores podem editar usuários');
                  return;
                }
                setEditingUser(item);
                setEditNome(item.nome);
                setEditEmail(item.email);
                setEditSenha('');
              }} style={styles.userRow}>
                <View style={{ flex: 1 }}>
                  <Text style={styles.userName}>{item.nome}</Text>
                  <Text style={styles.userEmail}>{item.email}</Text>
                </View>
                <View style={{ flexDirection: 'row', alignItems: 'center' }}>
                  <Pressable onPress={async () => {
                    const token = await getToken();
                    if (!token || !isProfessorToken(token)) {
                      Alert.alert('Acesso negado', 'Apenas professores podem editar usuários');
                      return;
                    }
                    setEditingUser(item);
                    setEditNome(item.nome);
                    setEditEmail(item.email);
                    setEditSenha('');
                  }} accessibilityLabel={`Editar ${item.nome}`} style={{ marginLeft: 8 }}>
                    <MaterialIcons name="edit" size={20} color={colors.red[900]} />
                  </Pressable>

                  <Pressable onPress={async () => {
                    const token = await getToken();
                    if (!token || !isProfessorToken(token)) {
                      Alert.alert('Acesso negado', 'Apenas professores podem excluir usuários');
                      return;
                    }

                    const isWeb = typeof window !== 'undefined' && typeof window.confirm === 'function';

                    async function doDelete() {
                      try {
                        setDeleteLoadingId(item.id);
                        await deleteUser(token as string, item.id);
                        Alert.alert('Sucesso', 'Usuário excluído');
                        const perfil = filter === 'all' ? undefined : (filter as 'aluno' | 'professor');
                        const fresh = await getUsers(token as string, perfil);
                        setUsers(fresh as User[]);
                      } catch (err: any) {
                        Alert.alert('Erro', err?.message ?? 'Falha ao excluir usuário');
                      } finally {
                        setDeleteLoadingId(null);
                      }
                    }

                    if (isWeb) {
                      const ok = window.confirm(`Deseja realmente excluir o usuário ${item.nome}?`);
                      if (ok) doDelete();
                      return;
                    }

                    Alert.alert(
                      'Confirmar exclusão',
                      `Deseja realmente excluir o usuário ${item.nome}?`,
                      [
                        { text: 'Cancelar', style: 'cancel' },
                        { text: 'Excluir', style: 'destructive', onPress: doDelete },
                      ]
                    );
                  }} style={{ marginLeft: 8 }} accessibilityLabel={`Excluir ${item.nome}`}>
                    {deleteLoadingId === item.id ? (
                      <ActivityIndicator size="small" color={colors.red[900]} />
                    ) : (
                      <MaterialIcons name="delete" size={20} color={colors.red[900]} />
                    )}
                  </Pressable>
                </View>
              </Pressable>
            )}
            ListEmptyComponent={() => <Text style={styles.empty}>Nenhum usuário encontrado</Text>}
          />
        )}
        {/* Edit user modal */}
        <Modal transparent visible={Boolean(editingUser)} onRequestClose={() => setEditingUser(null)} animationType="slide">
          <View style={styles.modal}>
            <View style={{ paddingTop: 12 }}>
              <View style={styles.headerRow}>
                <Pressable onPress={() => setEditingUser(null)} style={{ padding: 6 }}>
                  <MaterialIcons name="keyboard-arrow-left" size={32} color={colors.red[900]} />
                </Pressable>
                <Text style={styles.title}>Editar usuário</Text>
              </View>

              <View style={{ marginTop: 12 }}>
                <Text style={{ marginBottom: 6, color: colors.gray[600] }}>Nome</Text>
                <TextInput value={editNome} onChangeText={setEditNome} style={{ padding: 8, borderWidth: 1, borderColor: colors.gray[200], borderRadius: 8, marginBottom: 12 }} />

                <Text style={{ marginBottom: 6, color: colors.gray[600] }}>Email</Text>
                <TextInput value={editEmail} onChangeText={setEditEmail} keyboardType="email-address" autoCapitalize="none" style={{ padding: 8, borderWidth: 1, borderColor: colors.gray[200], borderRadius: 8, marginBottom: 12 }} />

                <Text style={{ marginBottom: 6, color: colors.gray[600] }}>Senha (nova senha)</Text>
                <TextInput value={editSenha} onChangeText={setEditSenha} secureTextEntry style={{ padding: 8, borderWidth: 1, borderColor: colors.gray[200], borderRadius: 8, marginBottom: 12 }} />

                <View style={{ flexDirection: 'row', gap: 12 }}>
                  <Pressable onPress={() => setEditingUser(null)} style={{ flex: 1, padding: 12, borderRadius: 8, backgroundColor: '#eee', alignItems: 'center' }}>
                    <Text>Cancelar</Text>
                  </Pressable>
                  <Pressable onPress={async () => {
                    if (!editingUser) return;
                    if (!editNome.trim() || !editEmail.trim() || !editSenha.trim()) {
                      Alert.alert('Erro', 'Preencha nome, email e senha');
                      return;
                    }

                    const token = await getToken();
                    if (!token || !isProfessorToken(token)) {
                      Alert.alert('Acesso negado', 'Apenas professores podem editar usuários');
                      setEditingUser(null);
                      return;
                    }

                    try {
                      setEditLoading(true);
                      await updateUser(token, editingUser.id, { nome: editNome.trim(), email: editEmail.trim(), senha: editSenha });
                      Alert.alert('Sucesso', 'Usuário atualizado');
                      const perfil = filter === 'all' ? undefined : (filter as 'aluno' | 'professor');
                      const fresh = await getUsers(token, perfil);
                      setUsers(fresh as User[]);
                      setEditingUser(null);
                    } catch (err: any) {
                      Alert.alert('Erro', err?.message ?? 'Falha ao atualizar usuário');
                    } finally {
                      setEditLoading(false);
                    }
                  }} style={{ flex: 1, padding: 12, borderRadius: 8, backgroundColor: colors.red[900], alignItems: 'center' }}>
                    {editLoading ? <ActivityIndicator color="#fff" /> : <Text style={{ color: '#fff' }}>Salvar</Text>}
                  </Pressable>
                </View>
              </View>
            </View>
          </View>
        </Modal>
      </View>
    </Modal>
  );
}

export default ModalUsers;
