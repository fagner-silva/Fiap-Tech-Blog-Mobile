import type { Post as PostType } from '@/types/api';
import { useState } from 'react';
import { Text, TouchableOpacity, View } from "react-native";
import { ModalPost } from "../modalPost";
import { styles } from "./styles";



type Props = PostType & {
  title: string;
  author: string;        
  description: string;
  date?: string;
  readTime?: string;
  onDetails: () => void;
  onSaved?: (post: PostType) => void;
  onReadMore?: () => void;
};

export function Post({
  id,
  title,
  author,
  description,
  date,
  readTime,
  onDetails,
  onSaved,
  onReadMore,
}: Props) {

  const [menuVisible, setMenuVisible] = useState(false);

  return (
    <View style={styles.container}>
      {/* título */}
      <Text style={styles.title} numberOfLines={2}>
        {title}
      
      </Text>
        <Text style={styles.author} numberOfLines={1}>
        Published by: {author}
      </Text>

       
      {/* descrição */}
      <Text style={styles.description} numberOfLines={3}>
        {description}
      </Text>

      {/* CTA */}
      <TouchableOpacity style={styles.cta} onPress={() => setMenuVisible(true)}>
        <Text style={styles.ctaText}>Visualizar</Text>
      </TouchableOpacity>
      <ModalPost
        visible={menuVisible}
        onClose={() => setMenuVisible(false)}
        post={{ id, title, author, description }}
        onSaved={(p) => onSaved?.(p)}
      />
    </View>
  );
}
