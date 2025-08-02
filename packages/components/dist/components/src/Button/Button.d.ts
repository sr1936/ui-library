import { default as React } from 'react';

export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
    /**
     * The variant of the button
     */
    variant?: 'primary' | 'secondary' | 'outline' | 'ghost';
    /**
     * The size of the button
     */
    size?: 'sm' | 'md' | 'lg';
    /**
     * Whether the button is in a loading state
     */
    loading?: boolean;
    /**
     * Whether the button is disabled
     */
    disabled?: boolean;
    /**
     * The content of the button
     */
    children: React.ReactNode;
}
export declare const Button: React.FC<ButtonProps>;
//# sourceMappingURL=Button.d.ts.map