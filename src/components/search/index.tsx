import React from 'react';
import { TextInput, View, TouchableOpacity, ActivityIndicator } from 'react-native';
import { styles } from './styles';
import { MaterialIcons } from "@expo/vector-icons";


type Props = {
    value: string;
    onChangeText: (val: string) => void;
    onClear?: () => void;
    loading?: boolean;
};

export function SearchInput({ value, onChangeText, onClear, loading }: Props) {
    return (
        <View style={styles.container}>
            <View style={styles.searchContainer}>
                <MaterialIcons name="search" size={20} color={styles.iconColor.color} style={styles.icon} />
                <TextInput
                    style={styles.input}
                    placeholder="Search post..."
                    placeholderTextColor={styles.placeholder.color}
                    value={value}
                    onChangeText={onChangeText}
                    keyboardType="default"
                    returnKeyType="search"
                    autoCorrect={false}
                    autoCapitalize="none"
                />
                {loading ? (
                    <ActivityIndicator size="small" style={styles.icon} />
                ) : value ? (
                    <TouchableOpacity onPress={onClear} style={styles.icon}>
                        <MaterialIcons name="close" size={20} color={styles.iconColor.color} />
                    </TouchableOpacity>
                ) : null}
            </View>
        </View>

    )
}