
import { ModernProductCard } from '@/components/ModernProductCard';
import { SectionChip } from '@/components/SectionChip';
import { SpecialSectionCard } from '@/components/SpecialSectionCard';
import { Colors, Spacing, Typography } from '@/constants/Theme';
import { useAdmin } from '@/context/AdminContext';
import { useLanguage } from '@/context/LanguageContext';
import { CATEGORIES } from '@/data/menuData';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { useRouter } from 'expo-router';
import React, { useMemo, useState } from 'react';
import { Dimensions, FlatList, Platform, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import Animated, { FadeIn } from 'react-native-reanimated';

const { width } = Dimensions.get('window');

type GalleryItem =
    | { type: 'product'; data: any; id: string }
    | { type: 'event'; data: any; id: string }
    | { type: 'promo'; data: any; id: string };

type SectionType = 'all' | 'banner' | 'event' | 'allergens' | 'recommendations' | 'offmenu';

export default function MenuScreen() {
    const router = useRouter();
    const {
        products,
        showEvent,
        eventConfig,
        showTunaWeek,
        bannerConfig,
        showRecommendations,
        showOffMenu,
        showAllergens
    } = useAdmin();
    const { t, language } = useLanguage();
    const [activeCategory, setActiveCategory] = useState('pure-beach-club');
    const [activeSection, setActiveSection] = useState<SectionType>('all');
    const [isMenuOpen, setIsMenuOpen] = useState(false);

    // Define available sections
    const sections = useMemo(() => {
        const list = [
            { id: 'all' as SectionType, icon: 'view-grid', label: 'All' }
        ];
        if (showTunaWeek) list.push({ id: 'banner' as SectionType, icon: 'star', label: 'Promo' });
        if (showEvent) list.push({ id: 'event' as SectionType, icon: 'calendar-star', label: 'Event' });
        if (showAllergens) list.push({ id: 'allergens' as SectionType, icon: 'shield-alert', label: 'Allergens' });
        if (showRecommendations) list.push({ id: 'recommendations' as SectionType, icon: 'chef-hat', label: 'Chef Picks' });
        if (showOffMenu) list.push({ id: 'offmenu' as SectionType, icon: 'fire', label: 'Special' });
        return list;
    }, [showEvent, showTunaWeek, showAllergens, showRecommendations, showOffMenu]);

    // Build gallery items based on active section
    const galleryItems = useMemo((): GalleryItem[] => {
        const items: GalleryItem[] = [];

        // Only in 'pure-beach-club' category
        if (activeCategory === 'pure-beach-club') {
            // Filter by section
            if (activeSection === 'all' || activeSection === 'event') {
                if (showEvent && eventConfig) {
                    items.push({ type: 'event', data: eventConfig, id: 'event-section' });
                }
            }

            if (activeSection === 'all' || activeSection === 'banner') {
                if (showTunaWeek && bannerConfig) {
                    items.push({ type: 'promo', data: bannerConfig, id: 'promo-section' });
                }
            }

            // Products based on section
            if (activeSection === 'all') {
                const featured = products.filter(p => p.isNew || p.isOffer).slice(0, 5);
                featured.forEach(p => items.push({ type: 'product', data: p, id: p.id }));
            } else if (activeSection === 'recommendations') {
                const recommended = products.filter(p => p.isRecommendation);
                recommended.forEach(p => items.push({ type: 'product', data: p, id: p.id }));
            } else if (activeSection === 'offmenu') {
                const offMenu = products.filter(p => p.isOffMenu);
                offMenu.forEach(p => items.push({ type: 'product', data: p, id: p.id }));
            } else if (activeSection === 'allergens') {
                // Navigate to allergen filter screen
                router.push('/allergens');
            }
        } else {
            // Normal category - show products
            const categoryProducts = products.filter(p => p.category === activeCategory && p.available !== false);
            categoryProducts.forEach(p => items.push({ type: 'product', data: p, id: p.id }));
        }

        return items;
    }, [products, activeCategory, activeSection, showEvent, eventConfig, showTunaWeek, bannerConfig]);

    const activeCategoryTitle = CATEGORIES.find(c => c.id === activeCategory)?.title || 'Menu';

    const renderItem = ({ item, index }: { item: GalleryItem; index: number }) => {
        if (item.type === 'product') {
            return <ModernProductCard item={item.data} index={index} />;
        } else if (item.type === 'event') {
            return (
                <SpecialSectionCard
                    title={item.data.title}
                    subtitle={item.data.subtitle || item.data.date}
                    image={item.data.imageUrl}
                    onPress={() => console.log('Event pressed')}
                    index={index}
                    type="event"
                />
            );
        } else if (item.type === 'promo') {
            return (
                <SpecialSectionCard
                    title={item.data.title}
                    subtitle={item.data.subtitle}
                    image={item.data.imageUrl}
                    onPress={() => console.log('Promo pressed')}
                    index={index}
                    type="promo"
                />
            );
        }
        return null;
    };

    return (
        <View style={styles.container}>
            {/* Background Gradient */}
            <LinearGradient
                colors={[Colors.background, '#F5F5F5']}
                style={StyleSheet.absoluteFill}
            />

            {/* Header */}
            <View style={styles.header}>
                <MaterialCommunityIcons name="heart" size={24} color={Colors.primary} />
                <Text style={styles.headerTitle}>PURE BEACH CLUB</Text>
            </View>

            {/* Section Navigator - Only show in pure-beach-club */}
            {activeCategory === 'pure-beach-club' && sections.length > 1 && (
                <View style={styles.sectionNavContainer}>
                    <ScrollView
                        horizontal
                        showsHorizontalScrollIndicator={false}
                        contentContainerStyle={styles.sectionNavContent}
                        decelerationRate="fast"
                        scrollEventThrottle={16}
                    >
                        {sections.map(section => (
                            <SectionChip
                                key={section.id}
                                icon={section.icon}
                                label={section.label}
                                active={activeSection === section.id}
                                onPress={() => {
                                    if (section.id === 'allergens') {
                                        router.push('/allergens');
                                    } else {
                                        setActiveSection(section.id);
                                    }
                                }}
                            />
                        ))}
                    </ScrollView>
                </View>
            )}

            {/* Main Content Area */}
            <View style={styles.contentArea}>
                <View style={styles.categoryHeader}>
                    <Text style={styles.categoryTitle}>{activeCategoryTitle}</Text>
                    <Text style={styles.productCount}>{galleryItems.length} items</Text>
                </View>

                <FlatList
                    data={galleryItems}
                    renderItem={renderItem}
                    keyExtractor={(item) => item.id}
                    horizontal
                    showsHorizontalScrollIndicator={false}
                    contentContainerStyle={styles.listContent}
                    snapToInterval={width * 0.85 + Spacing.m}
                    decelerationRate="fast"
                />
            </View>

            {/* Floating Category Menu - Side Drawer */}
            {isMenuOpen && (
                <Animated.View entering={FadeIn} style={styles.menuOverlay}>
                    <Pressable style={StyleSheet.absoluteFill} onPress={() => setIsMenuOpen(false)} />
                    <Animated.View entering={FadeIn.delay(100)} style={styles.menuDrawer}>
                        <ScrollView
                            showsVerticalScrollIndicator={false}
                            contentContainerStyle={styles.gridContainerContent}
                        >
                            <View style={styles.gridContainer}>
                                {CATEGORIES.map((cat) => (
                                    <Pressable
                                        key={cat.id}
                                        style={[
                                            styles.categoryItem,
                                            activeCategory === cat.id && styles.categoryItemActive
                                        ]}
                                        onPress={() => {
                                            setActiveCategory(cat.id);
                                            setActiveSection('all');
                                            setIsMenuOpen(false);
                                        }}
                                    >
                                        <MaterialCommunityIcons
                                            name={cat.icon as any}
                                            size={20}
                                            color={activeCategory === cat.id ? '#FFF' : Colors.text}
                                        />
                                        <Text style={[
                                            styles.categoryText,
                                            activeCategory === cat.id && styles.categoryTextActive
                                        ]}>
                                            {cat.title}
                                        </Text>
                                    </Pressable>
                                ))}
                            </View>
                        </ScrollView>
                    </Animated.View>
                </Animated.View>
            )}

            {/* FAB */}
            <Pressable
                style={styles.fabButton}
                onPress={() => setIsMenuOpen(!isMenuOpen)}
            >
                <MaterialCommunityIcons
                    name={isMenuOpen ? "close" : "heart"}
                    size={28}
                    color="#FFF"
                />
            </Pressable>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: Colors.background,
    },
    header: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        paddingTop: Platform.OS === 'ios' ? 60 : 40,
        paddingBottom: Spacing.m,
        gap: Spacing.s,
    },
    headerTitle: {
        fontSize: 12,
        letterSpacing: 2,
        fontWeight: '600',
        color: Colors.text,
    },
    sectionNavContainer: {
        marginBottom: Spacing.m,
    },
    sectionNavContent: {
        paddingHorizontal: Spacing.l,
        paddingVertical: Spacing.s,
    },
    contentArea: {
        flex: 1,
        justifyContent: 'center',
    },
    categoryHeader: {
        paddingHorizontal: Spacing.l,
        marginBottom: Spacing.l,
    },
    categoryTitle: {
        ...Typography.h1,
        fontSize: 48,
        lineHeight: 56,
        color: Colors.text,
    },
    productCount: {
        fontSize: 14,
        color: Colors.textSecondary,
        marginTop: Spacing.s,
        letterSpacing: 1,
    },
    listContent: {
        paddingHorizontal: Spacing.l,
        paddingBottom: Spacing.xl,
        alignItems: 'center',
    },
    menuOverlay: {
        ...StyleSheet.absoluteFillObject,
        backgroundColor: 'transparent',
        zIndex: 100,
    },
    menuDrawer: {
        position: 'absolute',
        right: 0,
        top: 0,
        bottom: 0,
        width: '30%',
        minWidth: 280,
        maxWidth: 400,
        backgroundColor: 'transparent',
        paddingTop: Platform.OS === 'ios' ? 60 : 40,
        paddingHorizontal: Spacing.l,
        paddingBottom: Spacing.l,
    },
    gridContainerContent: {
        paddingBottom: Spacing.l,
        paddingTop: Spacing.m,
    },
    gridContainer: {
        flexDirection: 'column',
        gap: 10,
    },
    categoryItem: {
        width: '100%',
        backgroundColor: '#FAFAFA',
        paddingVertical: 16,
        paddingHorizontal: 20,
        borderRadius: 12,
        flexDirection: 'row',
        alignItems: 'center',
        gap: 16,
        borderWidth: 1,
        borderColor: 'rgba(0, 0, 0, 0.04)',
    },
    categoryItemActive: {
        backgroundColor: Colors.primary,
        borderColor: Colors.primary,
    },
    categoryText: {
        fontSize: 14,
        fontWeight: '600',
        color: Colors.text,
        letterSpacing: 0.3,
    },
    categoryTextActive: {
        color: '#FFF',
    },
    fabButton: {
        position: 'absolute',
        bottom: 40,
        right: Spacing.l,
        width: 64,
        height: 64,
        borderRadius: 32,
        backgroundColor: Colors.primary,
        justifyContent: 'center',
        alignItems: 'center',
        zIndex: 101,
        shadowColor: Colors.primary,
        shadowOffset: { width: 0, height: 8 },
        shadowOpacity: 0.3,
        shadowRadius: 16,
        elevation: 8,
    },
});
