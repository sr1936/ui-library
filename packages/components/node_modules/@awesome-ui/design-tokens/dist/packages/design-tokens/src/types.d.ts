export interface ColorToken {
    50: string;
    100: string;
    200: string;
    300: string;
    400: string;
    500: string;
    600: string;
    700: string;
    800: string;
    900: string;
    950: string;
}
export interface TypographyToken {
    fontSize: string;
    lineHeight: string;
    fontWeight: string;
    letterSpacing?: string;
}
export interface ShadowToken {
    boxShadow: string;
}
export interface AnimationToken {
    duration: string;
    timingFunction: string;
}
export interface BreakpointToken {
    min: string;
    max?: string;
}
