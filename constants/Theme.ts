import { Platform, TextStyle } from 'react-native';

export const Colors = {
    // Premium Beach Club Palette
    background: '#FAFAFA', // Off-white luxury
    surface: '#FFFFFF', // Crisp white for contrast
    primary: '#00D4C4', // Refined turquoise
    primaryDark: '#00A89E', // Deeper turquoise
    secondary: '#0A0A0A', // Deep black
    secondaryDark: '#000000',
    accent: '#F5E6D3', // Warm sand
    text: '#0A0A0A', // Deep black for clarity
    textSecondary: '#6B6B6B', // Refined gray
    border: '#ECECEC', // Subtle border
    error: '#EF4444',
    success: '#00D4C4',
    overlay: 'rgba(10, 10, 10, 0.4)', // Sophisticated overlay
};

export const LightColors = {
    background: '#FAFAFA',
    surface: '#FFFFFF',
    primary: '#00D4C4',
    primaryDark: '#00A89E',
    secondary: '#0A0A0A',
    secondaryDark: '#000000',
    text: '#0A0A0A',
    textSecondary: '#6B6B6B',
    border: '#ECECEC',
    error: '#EF4444',
    success: '#00D4C4',
    cardShadow: 'rgba(0, 0, 0, 0.02)', // Ultra-subtle
    overlay: 'rgba(255, 255, 255, 0.98)',
};

export const Spacing = {
    xs: 12,
    s: 24,
    m: 36,
    l: 48,
    xl: 72,
    xxl: 96,
};

export const Shadows = {
    small: {
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 1 },
        shadowOpacity: 0.02,
        shadowRadius: 2,
        elevation: 1,
    },
    medium: {
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.03,
        shadowRadius: 4,
        elevation: 2,
    },
    large: {
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.04,
        shadowRadius: 8,
        elevation: 3,
    },
};

interface TypographyStyles {
    h1: TextStyle;
    h2: TextStyle;
    h3: TextStyle;
    body: TextStyle;
    caption: TextStyle;
    price: TextStyle;
    button: TextStyle;
}

const fontPrimary = Platform.select({
    ios: 'System',
    android: 'Roboto',
    web: '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", sans-serif'
});

export const Typography: TypographyStyles = {
    h1: {
        fontFamily: fontPrimary,
        fontSize: 64,
        fontWeight: '200', // Ultra-light for luxury
        letterSpacing: -1,
        color: Colors.text,
        lineHeight: 72,
    },
    h2: {
        fontFamily: fontPrimary,
        fontSize: 36,
        fontWeight: '200',
        letterSpacing: -0.5,
        color: Colors.text,
        lineHeight: 44,
    },
    h3: {
        fontFamily: fontPrimary,
        fontSize: 24,
        fontWeight: '300',
        letterSpacing: 0,
        color: Colors.text,
        lineHeight: 32,
    },
    body: {
        fontFamily: fontPrimary,
        fontSize: 17,
        lineHeight: 30, // 1.76 ratio for luxury
        fontWeight: '300',
        color: Colors.textSecondary,
    },
    caption: {
        fontFamily: fontPrimary,
        fontSize: 13,
        lineHeight: 22,
        letterSpacing: 0.5,
        fontWeight: '300',
        color: Colors.textSecondary,
    },
    price: {
        fontFamily: fontPrimary,
        fontSize: 28,
        fontWeight: '300',
        letterSpacing: -0.5,
        color: Colors.primary,
    },
    button: {
        fontFamily: fontPrimary,
        fontSize: 15,
        fontWeight: '400',
        letterSpacing: 1,
        textTransform: 'uppercase',
    },
};
