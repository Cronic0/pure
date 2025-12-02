
import { Colors, Spacing, Typography } from '@/constants/Theme';
import { useAdmin } from '@/context/AdminContext';
import { useFavorites } from '@/context/FavoritesContext';
import { useLanguage } from '@/context/LanguageContext';
import { getTranslatedProduct } from '@/utils/productTranslation';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { Stack, useLocalSearchParams, useRouter } from 'expo-router';
import React from 'react';
import { Dimensions, Image, Platform, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import Animated, { SlideInDown } from 'react-native-reanimated';

const { height } = Dimensions.get('window');

export default function ProductDetailScreen() {
    const { id } = useLocalSearchParams();
    const router = useRouter();
    const { products } = useAdmin();
    const item = products.find((i) => i.id === id);
    const { addFavorite, removeFavorite, isFavorite } = useFavorites();
    const { t, language } = useLanguage();
    const isFav = item ? isFavorite(item.id) : false;
    const translated = item ? getTranslatedProduct(item, language) : { title: '', description: '' };

    if (!item) return null;

    return (
        <View style={styles.container}>
            <Stack.Screen options={{ headerShown: false }} />

            {/* Fullscreen Image */}
            <View style={styles.imageContainer}>
                <Image
                    source={{ uri: item.image }}
                    style={styles.image}
                    resizeMode="cover"
                />
                <LinearGradient
                    colors={['rgba(0,0,0,0.3)', 'transparent']}
                    style={styles.topGradient}
                />
            </View>

            {/* Navigation */}
            <Pressable style={styles.backButton} onPress={() => router.back()}>
                <MaterialCommunityIcons name="arrow-left" size={24} color="#FFF" />
            </Pressable>

            <Pressable
                style={styles.favButton}
                onPress={() => isFav ? removeFavorite(item.id) : addFavorite(item.id)}
            >
                <MaterialCommunityIcons
                    name={isFav ? "heart" : "heart-outline"}
                    size={24}
                    color={isFav ? Colors.primary : "#FFF"}
                />
            </Pressable>

            {/* Content Sheet */}
            <Animated.View
                entering={SlideInDown.springify().damping(15)}
                style={styles.contentSheet}
            >
                <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scrollContent}>
                    <View style={styles.dragHandle} />

                    <View style={styles.header}>
                        <Text style={styles.title}>{translated.title}</Text>
                        <Text style={styles.price}>{item.price}€</Text>
                    </View>

                    <Text style={styles.description}>{translated.description}</Text>

                    {/* Allergens */}
                    {item.allergens && item.allergens.length > 0 && (
                        <View style={styles.section}>
                            <Text style={styles.sectionTitle}>Allergens</Text>
                            <View style={styles.allergenRow}>
                                {item.allergens.map((allergen, index) => (
                                    <View key={index} style={styles.allergenTag}>
                                        <Text style={styles.allergenText}>{allergen}</Text>
                                    </View>
                                ))}
                            </View>
                        </View>
                    )}

                    {/* Action Button */}
                    <Pressable style={styles.actionButton}>
                        <Text style={styles.actionText}>Add to Order</Text>
                        <MaterialCommunityIcons name="arrow-right" size={20} color="#FFF" />
                    </Pressable>
                </ScrollView>
            </Animated.View>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#000',
    },
    imageContainer: {
        height: height * 0.65,
        width: '100%',
    },
    image: {
        width: '100%',
        height: '100%',
    },
    topGradient: {
        position: 'absolute',
        top: 0,
        left: 0,
        right: 0,
        height: 100,
    },
    backButton: {
        position: 'absolute',
        top: Platform.OS === 'ios' ? 60 : 40,
        left: Spacing.l,
        width: 40,
        height: 40,
        borderRadius: 20,
        backgroundColor: 'rgba(0,0,0,0.3)',
        justifyContent: 'center',
        alignItems: 'center',
        zIndex: 10,
    },
    favButton: {
        position: 'absolute',
        top: Platform.OS === 'ios' ? 60 : 40,
        right: Spacing.l,
        width: 40,
        height: 40,
        borderRadius: 20,
        backgroundColor: 'rgba(0,0,0,0.3)',
        justifyContent: 'center',
        alignItems: 'center',
        zIndex: 10,
    },
    contentSheet: {
        position: 'absolute',
        bottom: 0,
        left: 0,
        right: 0,
        height: height * 0.45,
        backgroundColor: Colors.surface,
        borderTopLeftRadius: 32,
        borderTopRightRadius: 32,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: -4 },
        shadowOpacity: 0.1,
        shadowRadius: 12,
        elevation: 10,
    },
    scrollContent: {
        padding: Spacing.l,
        paddingBottom: 40,
    },
    dragHandle: {
        width: 40,
        height: 4,
        backgroundColor: Colors.border,
        borderRadius: 2,
        alignSelf: 'center',
        marginBottom: Spacing.l,
    },
    header: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'flex-start',
        marginBottom: Spacing.m,
        gap: Spacing.m,
    },
    title: {
        ...Typography.h2,
        fontSize: 32,
        flex: 1,
    },
    price: {
        ...Typography.price,
        fontSize: 32,
    },
    description: {
        ...Typography.body,
        marginBottom: Spacing.xl,
    },
    section: {
        marginBottom: Spacing.xl,
    },
    sectionTitle: {
        fontSize: 12,
        textTransform: 'uppercase',
        letterSpacing: 1,
        color: Colors.textSecondary,
        marginBottom: Spacing.s,
    },
    allergenRow: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        gap: Spacing.s,
    },
    allergenTag: {
        paddingHorizontal: 12,
        paddingVertical: 6,
        backgroundColor: '#F5F5F5',
        borderRadius: 8,
    },
    allergenText: {
        fontSize: 12,
        color: Colors.text,
    },
    actionButton: {
        backgroundColor: Colors.primary,
        height: 56,
        borderRadius: 28,
        flexDirection: 'row',
        justifyContent: 'center',
        alignItems: 'center',
        gap: Spacing.s,
        marginTop: Spacing.s,
    },
    actionText: {
        color: '#FFF',
        fontSize: 16,
        fontWeight: '600',
        letterSpacing: 1,
    },
});
