import { Menu } from '@/components/menu';
import ModalUsers from '@/components/modalUsers';
import { Post } from '@/components/post';
import { SearchInput } from '@/components/search';
import { useDebounce } from '@/hooks/useDebounce';
import { getAllPosts, getAuthPosts, searchPosts } from '@/services/api';
import { getToken, isProfessorToken } from '@/services/auth';
import { colors } from '@/styles/colors';
import type { Post as PostType } from '@/types/api';
import { MaterialIcons } from '@expo/vector-icons';
import React, { useEffect, useRef, useState } from 'react';
import { ActivityIndicator, FlatList, Image, Pressable, Text, TouchableOpacity, View } from 'react-native';
import { styles } from './styles';


export default function Index() {
  const [menuVisible, setMenuVisible] = useState(false);
  const [posts, setPosts] = useState<PostType[]>([]);
  const [searchQuery, setSearchQuery] = useState('');
  const debouncedQuery = useDebounce(searchQuery, 400);
    const [searchLoading, setSearchLoading] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [usersModalVisible, setUsersModalVisible] = useState(false);

  const abortControllerRef = useRef<AbortController | null>(null);
useEffect(() => {
  (async () => {
    try {
      setLoading(true);
      const token = await getToken();
      if (token && isProfessorToken(token)) {
        const data = await getAuthPosts(token);
        setPosts(data);
      } else {
        const data = await getAllPosts();
        setPosts(data);
      }
    } catch (err: any) {
      setError(err.message ?? 'Erro ao carregar posts');
    } finally {
      setLoading(false);
    }
  })();
}, []);
  
  async function handlePostSaved(updatedPost: PostType) {
    try {
      setLoading(true);
      const token = await getToken();
      const data = token && isProfessorToken(token) ? await getAuthPosts(token) : await getAllPosts();
      setPosts(data);
    } catch (err: any) {
      setError(err.message ?? 'Erro ao atualizar posts');
    } finally {
      setLoading(false);
    }
  }
  
 useEffect(() => {
    let mounted = true;

    async function runSearch() {
      if (!debouncedQuery || debouncedQuery.trim().length < 2) {
       
        try {
          setSearchLoading(true);
          abortControllerRef.current?.abort();
          abortControllerRef.current = new AbortController();
          const data = await getAllPosts();
          if (mounted) setPosts(data);
        } catch (err: any) {
          if (err.name === 'AbortError') return;
          setError(err.message ?? 'Erro');
        } finally {
          if (mounted) setSearchLoading(false);
        }
        return;
      }

      try {
        setSearchLoading(true);
        abortControllerRef.current?.abort();
        abortControllerRef.current = new AbortController();

        const results = await searchPosts(debouncedQuery);
        if (mounted) setPosts(results);
      } catch (err: any) {
        if (err.name === 'AbortError') return; 
        setError(err.message ?? 'Erro');
      } finally {
        if (mounted) setSearchLoading(false);
      }
    }

    runSearch();

    return () => { mounted = false; abortControllerRef.current?.abort(); };
  }, [debouncedQuery]);
   return (
    <View style={styles.container}>
      <View style={styles.header}>
        
        
        <TouchableOpacity>
            <Pressable onPress={() => setMenuVisible(true)}>
                <MaterialIcons name='menu' size={35} color={colors.red[900]}/>
            </Pressable>
        </TouchableOpacity>
        <Image
          source={require("@/assets/logo_v1.png")}
          style={styles.logo}
        />
            <TouchableOpacity>
        </TouchableOpacity>
      </View>
      <SearchInput
        value={searchQuery}
        onChangeText={(val) => setSearchQuery(val)}
        onClear={() => setSearchQuery('')}
        loading={searchLoading}
      />
      
    {loading ? (
        <ActivityIndicator size="large" color={colors.red[900]} />
      ) : error ? (
        <Text>{error}</Text>
      ) : posts.length === 0 ? (
        <Text>Nenhum post encontrado</Text>
      ) : (
        <FlatList
          data={posts}
          keyExtractor={(item) => item.id}
          renderItem={({ item }) => (
            <Post
              id={item.id}
              title={item.title}
              author={item.author}
              description={item.description}
              createdAt={item.createdAt}
              onDetails={() => {}}
              onSaved={(p) => handlePostSaved(p)}
            />
          )}
          showsVerticalScrollIndicator={false}
        />
      )}

    
     <Menu
      visible={menuVisible}
      onClose={() => setMenuVisible(false)}
      onShowUsers={() => setUsersModalVisible(true)}
      onAddArticle={() => {}}
      onYourArticles={() => {}}
      onActivity={() => {}}
      onSubscriptions={() => {}}
      onLogout={() => {}}
    />

    <ModalUsers visible={usersModalVisible} onClose={() => setUsersModalVisible(false)} />

    </View>
  )
}