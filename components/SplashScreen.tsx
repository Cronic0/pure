import { Colors, LightColors } from '@/constants/Theme';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import React, { useEffect, useState } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import Animated, {
    Easing,
    runOnJS,
    useAnimatedStyle,
    useSharedValue,
    withTiming,
} from 'react-native-reanimated';

interface SplashScreenProps {
    onFinish: () => void;
}

export default function SplashScreen({ onFinish }: SplashScreenProps) {
    const progress = useSharedValue(0);
    const opacity = useSharedValue(1);
    const [displayPercentage, setDisplayPercentage] = useState(0);

    useEffect(() => {
        const interval = setInterval(() => {
            setDisplayPercentage((prev) => {
                if (prev >= 100) {
                    clearInterval(interval);
                    return 100;
                }
                return Math.min(prev + 5, 100);
            });
        }, 70);

        progress.value = withTiming(100, {
            duration: 1400,
            easing: Easing.bezier(0.25, 0.1, 0.25, 1),
        });

        const timer = setTimeout(() => {
            opacity.value = withTiming(0, {
                duration: 400
            }, (finished) => {
                if (finished) {
                    runOnJS(onFinish)();
                }
            });
        }, 1600);

        const failsafeTimer = setTimeout(() => {
            runOnJS(onFinish)();
        }, 2400);

        return () => {
            clearInterval(interval);
            clearTimeout(timer);
            clearTimeout(failsafeTimer);
        };
    }, []);

    const fillStyle = useAnimatedStyle(() => {
        return {
            width: `${progress.value}%`,
        };
    });

    const containerStyle = useAnimatedStyle(() => {
        return {
            opacity: opacity.value,
        };
    });

    return (
        <Animated.View style={[styles.container, containerStyle]}>
            <View style={styles.content}>
                <MaterialCommunityIcons
                    name="heart"
                    size={96}
                    color={Colors.primary}
                    style={styles.heartIcon}
                />

                <Text style={styles.restaurantName}>Pure Beach Club</Text>

                <View style={styles.loadingBarContainer}>
                    <Animated.View style={[styles.loadingBarFill, fillStyle]} />
                </View>

                <Text style={styles.percentage}>{displayPercentage}%</Text>
            </View>
        </Animated.View>
    );
}

const styles = StyleSheet.create({
    container: {
        ...StyleSheet.absoluteFillObject,
        backgroundColor: Colors.background,
        zIndex: 9999,
        justifyContent: 'center',
        alignItems: 'center',
    },
    content: {
        alignItems: 'center',
        gap: 48,
    },
    heartIcon: {
        marginBottom: 24,
    },
    restaurantName: {
        fontSize: 36,
        color: LightColors.text,
        fontWeight: '200',
        letterSpacing: -0.5,
        textAlign: 'center',
    },
    loadingBarContainer: {
        width: 240,
        height: 1,
        backgroundColor: Colors.border,
        marginTop: 36,
        overflow: 'hidden',
    },
    loadingBarFill: {
        height: '100%',
        backgroundColor: Colors.primary,
    },
    percentage: {
        fontSize: 13,
        color: Colors.textSecondary,
        fontWeight: '300',
        textAlign: 'center',
        marginTop: 12,
        letterSpacing: 1,
    },
});
