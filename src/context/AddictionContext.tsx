import React, { createContext, useState, useEffect, useContext } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';

export type Addiction = {
    name: string;
    daysSober: number;
};

type AddictionsContextType = {
    addictions: Addiction[];
    setAddictions: React.Dispatch<React.SetStateAction<Addiction[]>>;
    saveAddictions: (newAddictions: Addiction[]) => Promise<void>;
};

const AddictionsContext = createContext<AddictionsContextType | undefined>(undefined);

export function AddictionsProvider({ children }: { children: React.ReactNode }) {
    const [addictions, setAddictions] = useState<Addiction[]>([]);

    useEffect(() => {
        (async () => {
            try {
                const json = await AsyncStorage.getItem('addictions');
                if (json) setAddictions(JSON.parse(json));
            } catch (e) {
                console.error(e);
            }
        })();
    }, []);

    const saveAddictions = async (newAddictions: Addiction[]) => {
        setAddictions(newAddictions);
        try {
            await AsyncStorage.setItem('addictions', JSON.stringify(newAddictions));
        } catch (e) {
            console.error('Failed saving addictions:', e);
        }
    };

    return (
        <AddictionsContext.Provider value={{ addictions, setAddictions, saveAddictions }}>
            {children}
        </AddictionsContext.Provider>
    );
}

export function useAddictions() {
    const context = useContext(AddictionsContext);
    if (!context) throw new Error('useAddictions must be used within AddictionsProvider');
    return context;
}
