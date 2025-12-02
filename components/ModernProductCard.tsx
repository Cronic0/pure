import { Colors, Shadows, Spacing, Typography } from '@/constants/Theme';
import { useLanguage } from '@/context/LanguageContext';
import { CATEGORIES } from '@/data/menuData';
import { getTranslatedProduct } from '@/utils/productTranslation';
import { LinearGradient } from 'expo-linear-gradient';
import { Link } from 'expo-router';
import React from 'react';
import { Dimensions, Image, Platform, Pressable, StyleSheet, Text, View } from 'react-native';
import Animated, { FadeIn } from 'react-native-reanimated';

const { width, height } = Dimensions.get('window');
const CARD_WIDTH = width * 0.85;
const CARD_HEIGHT = height * 0.65;

interface ModernProductCardProps {
    item: any;
    index: number;
}

export const ModernProductCard = ({ item, index }: ModernProductCardProps) => {
    const { language } = useLanguage();
    const translated = getTranslatedProduct(item, language);
    const categoryTitle = CATEGORIES.find(c => c.id === item.category)?.title || '';

    return (
        <Link href={`/menu/${item.id}` as any} asChild>
            <Pressable>
                <Animated.View entering={FadeIn.delay(index * 100).duration(500)}>
                    <View style={styles.card}>
                        <Image
                            source={{ uri: item.image }}
                            style={[
                                styles.image,
                                item.available === false && styles.imageUnavailable
                            ]}
                            resizeMode="cover"
                        />

                        {/* Gradient Overlay */}
                        <LinearGradient
                            colors={['transparent', 'rgba(10, 10, 10, 0.7)']}
                            style={styles.gradient}
                        >
                            <View style={styles.contentOverlay}>
                                {categoryTitle ? (
                                    <Text style={styles.categoryTag}>{categoryTitle}</Text>
                                ) : null}

                                <Text style={styles.title} numberOfLines={2}>{translated.title}</Text>

                                {translated.description ? (
                                    <Text style={styles.description} numberOfLines={2}>{translated.description}</Text>
                                ) : null}

                                <View style={styles.priceRow}>
                                    <Text style={styles.price}>{item.price}€</Text>
                                    {item.available === false && (
                                        <View style={styles.unavailableBadge}>
                                            <Text style={styles.unavailableText}>Unavailable</Text>
                                        </View>
                                    )}
                                </View>
                            </View>
                        </LinearGradient>
                    </View>
                </Animated.View>
            </Pressable>
        </Link>
    );
};

const styles = StyleSheet.create({
    card: {
        width: CARD_WIDTH,
        height: CARD_HEIGHT,
        borderRadius: 0,
        marginRight: Spacing.m,
        backgroundColor: Colors.surface,
        overflow: 'hidden',
        ...Shadows.medium,
        ...Platform.select({
            web: {
                cursor: 'pointer',
            },
            default: {},
        }),
    },
    image: {
        width: '100%',
        height: '100%',
        position: 'absolute',
    },
    imageUnavailable: {
        opacity: 0.6,
    },
    gradient: {
        ...StyleSheet.absoluteFillObject,
        justifyContent: 'flex-end',
    },
    contentOverlay: {
        padding: Spacing.xl,
        gap: Spacing.s,
    },
    categoryTag: {
        fontSize: 11,
        color: 'rgba(255, 255, 255, 0.7)',
        fontWeight: '300',
        letterSpacing: 2,
        textTransform: 'uppercase',
        marginBottom: 4,
    },
    title: {
        ...Typography.h2,
        color: '#FFFFFF',
        fontSize: 32,
        lineHeight: 38,
        fontWeight: '200',
        letterSpacing: -0.5,
    },
    description: {
        ...Typography.body,
        color: 'rgba(255, 255, 255, 0.8)',
        fontSize: 14,
        lineHeight: 22,
        fontWeight: '300',
        marginTop: Spacing.s,
    },
    priceRow: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: Spacing.m,
        marginTop: Spacing.m,
    },
    price: {
        ...Typography.price,
        color: Colors.primary,
        fontSize: 28,
        fontWeight: '300',
        letterSpacing: -0.5,
    },
    unavailableBadge: {
        backgroundColor: 'rgba(255, 255, 255, 0.2)',
        paddingHorizontal: Spacing.s,
        paddingVertical: 6,
    },
    unavailableText: {
        color: '#FFFFFF',
        fontSize: 10,
        fontWeight: '400',
        letterSpacing: 1,
        textTransform: 'uppercase',
    },
});
