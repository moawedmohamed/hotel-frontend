import { createContext, useContext } from 'react';

export type AuthMode = 'login' | 'register';

interface AuthSwitcherContextType {
    mode: AuthMode;
    setMode: (mode: AuthMode) => void;
}

export const AuthSwitcherContext = createContext<AuthSwitcherContextType | undefined>(undefined);

export const useAuthSwitcher = () => {
    const context = useContext(AuthSwitcherContext);
    if (!context) {
        throw new Error('useAuthSwitcher must be used within AuthSwitcherProvider');
    }
    return context;
};