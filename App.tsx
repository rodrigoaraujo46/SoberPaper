import React from 'react';
import { AddictionsProvider } from './src/context/AddictionContext';
import Addictions from './src/components/Addictions';

export default function App() {
    return (
        <AddictionsProvider>
            <Addictions />
        </AddictionsProvider >
    )
}
