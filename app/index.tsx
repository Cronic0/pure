

import { GastroCodeLogo } from '@/components/GastroCodeLogo';
import { Colors, Spacing, Typography } from '@/constants/Theme';
import { Language } from '@/constants/Translations';
import { useAnalytics } from '@/context/AnalyticsContext';
import { useLanguage } from '@/context/LanguageContext';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { Link, useRouter } from 'expo-router';
import React from 'react';
import { ImageBackground, Platform, Pressable, StyleSheet, Text, View } from 'react-native';
import Animated, { FadeIn } from 'react-native-reanimated';

export default function LandingPage() {
    const router = useRouter();
    const { language, setLanguage } = useLanguage();
    const { trackLanguage, trackSessionStart } = useAnalytics();
    const languages: Language[] = ['es', 'en', 'fr', 'de'];

    const handleViewMenu = () => {
        trackSessionStart();
        trackLanguage(language);
        router.push('/menu');
    };

    return (
        <View style={styles.container}>
            <ImageBackground
                source={require('@/assets/images/hero_restaurant.png')}
                style={styles.background}
                resizeMode="cover"
            >
                <LinearGradient
                    colors={['rgba(20, 20, 20, 0.6)', 'rgba(240, 240, 240, 0.75)']}
                    style={styles.overlay}
                >
                    <View style={styles.safeArea}>
                        {/* Minimal Logo */}
                        <View style={styles.headerTop}>
                            <GastroCodeLogo variant="light" size={16} style={{ opacity: 0.85 }} />
                        </View>

                        {/* Centered Hero */}
                        <Animated.View entering={FadeIn.delay(200).duration(1200)} style={styles.heroCenter}>
                            <MaterialCommunityIcons
                                name="heart"
                                size={100}
                                color="rgba(255, 255, 255, 0.95)"
                                style={styles.heartIcon}
                            />

                            {/* Pure Beach Club Title */}
                            <Animated.Text
                                entering={FadeIn.delay(300).duration(1000)}
                                style={styles.heroTitle}
                            >
                                Pure Beach Club
                            </Animated.Text>

                            {/* Enter Button */}
                            <Animated.View entering={FadeIn.delay(500).duration(800)}>
                                <Pressable
                                    style={({ pressed }) => [
                                        styles.ctaButton,
                                        pressed && styles.ctaButtonPressed
                                    ]}
                                    onPress={handleViewMenu}
                                >
                                    <Text style={styles.ctaText}>ENTER</Text>
                                    <MaterialCommunityIcons name="arrow-right" size={16} color="#FFF" />
                                </Pressable>
                            </Animated.View>

                            {/* Separator */}
                            <Animated.View
                                entering={FadeIn.delay(600).duration(800)}
                                style={styles.separator}
                            />

                            {/* Subtitle */}
                            <Animated.Text
                                entering={FadeIn.delay(700).duration(1000)}
                                style={styles.heroSubtitle}
                            >
                                Experience luxury by the Mediterranean
                            </Animated.Text>
                        </Animated.View>

                        {/* Bottom Languages */}
                        <View style={styles.bottomSection}>
                            <View style={styles.languageRow}>
                                {languages.map((lang) => (
                                    <Pressable
                                        key={lang}
                                        onPress={() => setLanguage(lang)}
                                        style={[
                                            styles.langDot,
                                            language === lang && styles.langDotActive
                                        ]}
                                    >
                                        <Text style={[
                                            styles.langText,
                                            language === lang && styles.langTextActive
                                        ]}>
                                            {lang.toUpperCase()}
                                        </Text>
                                    </Pressable>
                                ))}
                            </View>

                            <Link href="/admin/login" asChild>
                                <Pressable>
                                    <Text style={styles.footerText}>Powered by GastroCode</Text>
                                </Pressable>
                            </Link>
                        </View>
                    </View>
                </LinearGradient>
            </ImageBackground>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
    },
    background: {
        flex: 1,
        width: '100%',
        height: '100%',
    },
    overlay: {
        flex: 1,
    },
    safeArea: {
        flex: 1,
        paddingHorizontal: Spacing.l,
        paddingTop: Platform.OS === 'ios' ? 60 : 40,
        paddingBottom: Spacing.l,
        justifyContent: 'space-between',
    },
    headerTop: {
        alignItems: 'center',
    },
    heroCenter: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        gap: Spacing.l,
    },
    heartIcon: {
        marginBottom: Spacing.m,
    },
    heroTitle: {
        ...Typography.h1,
        fontSize: 80,
        lineHeight: 88,
        textAlign: 'center',
        fontWeight: '100',
        letterSpacing: -2,
        color: '#FFFFFF',
        textShadowColor: 'rgba(0, 0, 0, 0.3)',
        textShadowOffset: { width: 0, height: 2 },
        textShadowRadius: 8,
    },
    separator: {
        width: 80,
        height: 1,
        backgroundColor: 'rgba(255, 255, 255, 0.4)',
        marginVertical: Spacing.m,
    },
    heroSubtitle: {
        ...Typography.body,
        fontSize: 16,
        letterSpacing: 2,
        textTransform: 'uppercase',
        fontWeight: '300',
        color: 'rgba(255, 255, 255, 0.9)',
        textAlign: 'center',
    },
    ctaButton: {
        backgroundColor: Colors.primary,
        paddingHorizontal: 40,
        paddingVertical: 14,
        flexDirection: 'row',
        alignItems: 'center',
        gap: Spacing.s,
        borderRadius: 4,
        shadowColor: Colors.primary,
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.3,
        shadowRadius: 8,
        elevation: 8,
    },
    ctaButtonPressed: {
        opacity: 0.8,
        transform: [{ scale: 0.98 }],
    },
    ctaText: {
        ...Typography.button,
        color: '#FFFFFF',
        fontSize: 14,
        fontWeight: '600',
        letterSpacing: 2,
    },
    bottomSection: {
        alignItems: 'center',
        gap: Spacing.l,
    },
    languageRow: {
        flexDirection: 'row',
        gap: Spacing.m,
    },
    langDot: {
        paddingHorizontal: Spacing.s,
        paddingVertical: 8,
        borderBottomWidth: 2,
        borderBottomColor: 'transparent',
    },
    langDotActive: {
        borderBottomWidth: 2,
        borderBottomColor: 'rgba(255, 255, 255, 0.9)',
    },
    langText: {
        fontSize: 11,
        color: 'rgba(255, 255, 255, 0.95)',
        fontWeight: '400',
        letterSpacing: 1,
    },
    langTextActive: {
        color: '#FFFFFF',
        fontWeight: '600',
    },
    footerText: {
        fontSize: 11,
        color: 'rgba(255, 255, 255, 0.85)',
        letterSpacing: 1.5,
        fontWeight: '300',
    },
});
