import { Colors, Shadows, Spacing, Typography } from '@/constants/Theme';
import { LinearGradient } from 'expo-linear-gradient';
import React from 'react';
import { Dimensions, Image, Platform, Pressable, StyleSheet, Text, View } from 'react-native';
import Animated, { FadeIn } from 'react-native-reanimated';

const { width, height } = Dimensions.get('window');
const CARD_WIDTH = width * 0.85;
const CARD_HEIGHT = height * 0.65;

interface SpecialSectionCardProps {
    title: string;
    subtitle: string;
    image: string;
    onPress: () => void;
    index: number;
    type: 'event' | 'promo' | 'info';
}

export const SpecialSectionCard = ({ title, subtitle, image, onPress, index, type }: SpecialSectionCardProps) => {
    return (
        <Pressable onPress={onPress}>
            <Animated.View entering={FadeIn.delay(index * 100).duration(500)}>
                <View style={styles.card}>
                    <Image
                        source={{ uri: image }}
                        style={styles.image}
                        resizeMode="cover"
                    />

                    {/* Gradient Overlay */}
                    <LinearGradient
                        colors={['transparent', 'rgba(0, 0, 0, 0.8)']}
                        style={styles.gradient}
                    >
                        <View style={styles.contentOverlay}>
                            <View style={styles.badge}>
                                <Text style={styles.badgeText}>{type.toUpperCase()}</Text>
                            </View>

                            <Text style={styles.title} numberOfLines={2}>{title}</Text>
                            <Text style={styles.subtitle} numberOfLines={2}>{subtitle}</Text>

                            <View style={styles.button}>
                                <Text style={styles.buttonText}>Explore</Text>
                            </View>
                        </View>
                    </LinearGradient>
                </View>
            </Animated.View>
        </Pressable>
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
    gradient: {
        ...StyleSheet.absoluteFillObject,
        justifyContent: 'flex-end',
    },
    contentOverlay: {
        padding: Spacing.xl,
        gap: Spacing.s,
        alignItems: 'flex-start',
    },
    badge: {
        backgroundColor: Colors.primary,
        paddingHorizontal: Spacing.s,
        paddingVertical: 6,
        marginBottom: Spacing.s,
    },
    badgeText: {
        color: '#FFFFFF',
        fontSize: 10,
        fontWeight: '600',
        letterSpacing: 1.5,
        textTransform: 'uppercase',
    },
    title: {
        ...Typography.h2,
        color: '#FFFFFF',
        fontSize: 36,
        lineHeight: 42,
        fontWeight: '200',
        letterSpacing: -1,
    },
    subtitle: {
        ...Typography.body,
        color: 'rgba(255, 255, 255, 0.9)',
        fontSize: 16,
        lineHeight: 24,
        fontWeight: '300',
        marginBottom: Spacing.m,
    },
    button: {
        borderWidth: 1,
        borderColor: '#FFFFFF',
        paddingHorizontal: Spacing.l,
        paddingVertical: Spacing.s,
    },
    buttonText: {
        color: '#FFFFFF',
        fontSize: 12,
        fontWeight: '500',
        letterSpacing: 2,
        textTransform: 'uppercase',
    },
});
