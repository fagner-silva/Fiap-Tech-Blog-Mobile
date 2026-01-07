import { decodeToken, getToken, isProfessorToken, logout } from '@/services/auth';
import { MaterialIcons } from "@expo/vector-icons";
import { router } from 'expo-router';
import React, { useEffect, useRef } from "react";
import {
  Animated,
  Modal,
  Pressable,
  SafeAreaView,
  Text,
  TouchableOpacity,
  View
} from "react-native";
import { styles } from "./styles";

type Props = {
  visible: boolean;
  onClose: () => void;
  user?: {
    name: string;
    email: string;
  };
  onAddArticle?: () => void;
  onYourArticles?: () => void;
  onActivity?: () => void;
  onSubscriptions?: () => void;
  onLogout?: () => void;
  onShowUsers?: () => void;
};

export function Menu({
  visible,
  onClose,
  user,
  onAddArticle,
  onYourArticles,
  onActivity,
  onSubscriptions,
  onLogout,
  onShowUsers,
}: Props) {
  const slideX = useRef(new Animated.Value(-320)).current;
  const [loggedIn, setLoggedIn] = React.useState(false);
  const [isProfessor, setIsProfessor] = React.useState(false);
  const [profile, setProfile] = React.useState<{ name?: string; email?: string } | null>(null);

  useEffect(() => {
    Animated.timing(slideX, {
      toValue: visible ? 0 : -320,
      duration: 240,
      useNativeDriver: true,
    }).start();
  }, [visible]);

  
  useEffect(() => {
    let mounted = true;
    (async () => {
      if (!visible) return;
      try {
        const token = await getToken();
        if (!mounted) return;
        if (token) {
          setLoggedIn(true);
          const payload = decodeToken(token as string) as any;
          
          const derivedName = payload?.name ?? payload?.nome ?? (payload?.email ? String(payload.email).split('@')[0] : undefined);
          const derivedEmail = payload?.email ?? undefined;
          setProfile({ name: derivedName, email: derivedEmail });
          setIsProfessor(Boolean(isProfessorToken(token as string)));
        } else {
          setLoggedIn(false);
          setProfile(null);
          setIsProfessor(false);
        }
      } catch (err) {
        setLoggedIn(false);
        setProfile(null);
      }
    })();

    return () => { mounted = false; };
  }, [visible, user]);

  return (
    <Modal transparent visible={visible} animationType="fade" onRequestClose={onClose} statusBarTranslucent>
      {/* overlay fecha ao tocar fora */}
      <Pressable style={styles.overlay} onPress={onClose} />

      {/* drawer */}
      <Animated.View style={[styles.drawer, { transform: [{ translateX: slideX }] }]}>
        <SafeAreaView style={{ flex: 1 }}>
          {/* Perfil */}
          <View style={styles.profile}>
            {profile?.name ? <Text style={styles.name} numberOfLines={1}>{profile.name}</Text> : null}
            {profile?.email ? <Text style={styles.handle} numberOfLines={1}>{profile.email}</Text> : null}

            {profile ? <View style={styles.divider} /> : null}
          </View>

          {/* Itens */}
          <View style={styles.list}>

            {isProfessor ? (
              <>
                <Pressable >
                  <TouchableOpacity style={styles.item} onPress={() => { router.navigate("/add"); onClose?.(); }}>
                    <MaterialIcons name="add-circle-outline" size={22} color={styles.itemIconColor.color as string} />
                    <Text style={styles.itemLabel}>Adicionar novo post</Text>
                  </TouchableOpacity>
                </Pressable>

                <Pressable>
                  <TouchableOpacity style={styles.item} onPress={() => { router.navigate('/register'); onClose?.(); }}>
                    <MaterialIcons name="person-add" size={22} color={styles.itemIconColor.color as string} />
                    <Text style={styles.itemLabel}>Adicionar novo usuário</Text>
                  </TouchableOpacity>
                </Pressable>

                <Pressable>
                  <TouchableOpacity style={styles.item} onPress={() => { onShowUsers?.(); onClose?.(); }}>
                    <MaterialIcons name="people" size={22} color={styles.itemIconColor.color as string} />
                    <Text style={styles.itemLabel}>Lista de usuários</Text>
                  </TouchableOpacity>
                </Pressable>
              </>
            ) : null}

            {loggedIn ? (
              <Pressable>
                <TouchableOpacity
                  style={styles.item}
                  onPress={async () => {
                    try {
                      await logout();
                    } catch (e) {
                      console.warn('logout failed', e);
                    }
                    onLogout?.();
                    onClose?.();
                  }}
                >
                  <MaterialIcons name="logout" size={22} color={styles.itemIconColor.color as string} />
                  <Text style={styles.itemLabel}>Desconectar</Text>
                </TouchableOpacity>
              </Pressable>
            ) : (
              <Pressable>
                <TouchableOpacity style={styles.item} onPress={() => { router.navigate("/login"); onClose?.(); }}>
                  <MaterialIcons name="logout" size={22} color={styles.itemIconColor.color as string} />
                  <Text style={styles.itemLabel}>Login</Text>
                </TouchableOpacity>
              </Pressable>
            )}

            
          </View>

          {/* Botão flutuante de fechar (rosa) */}
          <Pressable onPress={onClose} style={styles.fabClose} hitSlop={10}>
            <MaterialIcons name="close" size={26} color="#fff" />
          </Pressable>
        </SafeAreaView>
      </Animated.View>
    </Modal>
  );
}
