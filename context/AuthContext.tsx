
import React, { createContext, useState, ReactNode } from 'react';
import { User } from '../types';
import { PREDEFINED_USERS } from '../constants';

interface AuthContextType {
    user: User | null;
    isAuthenticated: boolean;
    login: (email: string) => boolean;
    logout: () => void;
    switchUser: (userId: string) => void;
}

export const AuthContext = createContext<AuthContextType | undefined>(undefined);

interface AuthProviderProps {
    children: ReactNode;
}

export const AuthProvider: React.FC<AuthProviderProps> = ({ children }) => {
    const [user, setUser] = useState<User | null>(null);

    /**
     * Simulates a login process by checking against a predefined list of users.
     * In a real application, this would involve an API call and password verification.
     * This follows secure-by-design principles by centralizing authentication logic.
     * @param email - The user's email to log in with.
     * @returns boolean - True if login is successful, false otherwise.
     */
    const login = (email: string): boolean => {
        // Find a user with the matching email from our mock database
        const foundUser = PREDEFINED_USERS.find(u => u.email.toLowerCase() === email.toLowerCase());
        if (foundUser) {
            setUser(foundUser);
            return true;
        }
        // In a real app, you would handle incorrect credentials here
        return false;
    };

    /**
     * Sets the current user based on a provided user ID from the predefined list.
     * This enables the user switcher functionality.
     * @param userId - The ID of the user to switch to.
     */
    const switchUser = (userId: string) => {
        const foundUser = PREDEFINED_USERS.find(u => u.id === userId);
        if (foundUser) {
            setUser(foundUser);
        }
    };

    /**
     * Logs the current user out by clearing the user state.
     */
    const logout = () => {
        setUser(null);
    };

    const isAuthenticated = !!user;

    return (
        <AuthContext.Provider value={{ user, isAuthenticated, login, logout, switchUser }}>
            {children}
        </AuthContext.Provider>
    );
};