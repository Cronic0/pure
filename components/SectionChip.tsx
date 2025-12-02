import { Colors, Shadows } from '@/constants/Theme';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import React from 'react';
import { Platform, Pressable, StyleSheet, Text } from 'react-native';
import Animated, { useAnimatedStyle, useSharedValue, withSpring } from 'react-native-reanimated';

interface SectionChipProps {
    icon: string;
    label: string;
    active?: boolean;
    onPress: () => void;
}

const AnimatedPressable = Animated.createAnimatedComponent(Pressable);

export const SectionChip = ({ icon, label, active, onPress }: SectionChipProps) => {
    const scale = useSharedValue(1);

    const animatedStyle = useAnimatedStyle(() => ({
        transform: [{ scale: scale.value }],
    }));

    const handlePressIn = () => {
        scale.value = withSpring(0.95, { damping: 15 });
    };

    const handlePressOut = () => {
        scale.value = withSpring(1, { damping: 15 });
    };

    return (
        <AnimatedPressable
            onPress={onPress}
            onPressIn={handlePressIn}
            onPressOut={handlePressOut}
            style={[
                styles.chip,
                active && styles.chipActive,
                animatedStyle
            ]}
        >
            <MaterialCommunityIcons
                name={icon as any}
                size={18}
                color={active ? '#FFF' : Colors.textSecondary}
            />
            <Text style={[styles.label, active && styles.labelActive]}>
                {label}
            </Text>
        </AnimatedPressable>
    );
};

const styles = StyleSheet.create({
    chip: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 6,
        paddingHorizontal: 18,
        paddingVertical: 10,
        borderRadius: 20,
        backgroundColor: '#FFFFFF',
        marginRight: 12,
        borderWidth: 1,
        borderColor: 'rgba(0, 0, 0, 0.06)',
        ...Shadows.small,
        ...Platform.select({
            web: {
                cursor: 'pointer',
            },
            default: {},
        }),
    },
    chipActive: {
        backgroundColor: Colors.primary,
        borderColor: Colors.primary,
        ...Shadows.medium,
    },
    label: {
        fontSize: 12,
        fontWeight: '600',
        color: Colors.textSecondary,
        letterSpacing: 0.3,
    },
    labelActive: {
        color: '#FFFFFF',
        fontWeight: '600',
    },
});
