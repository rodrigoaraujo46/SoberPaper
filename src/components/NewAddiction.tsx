import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, Platform, Dimensions, StyleSheet } from 'react-native';
import { useAddictions } from '../context/AddictionContext';

export function NewAddictionView() {
    const [step, setStep] = useState<'name' | 'days'>('name');
    const [name, setName] = useState('');
    const [daysSober, setDays] = useState(0);
    const { setAddictions } = useAddictions();

    return (
        <View style={styles.pageContainer}>
            {step === 'name' ? (
                <NameStep
                    name={name}
                    setName={setName}
                    onContinue={() => {
                        setStep('days');
                    }}
                />
            ) : (
                <DaysStep
                    days={daysSober}
                    setDays={setDays}
                    onSubmit={() => {
                        setAddictions(prev => [...prev, { name, daysSober }]);
                        setTimeout(() => {
                            setName('');
                            setDays(0);
                            setStep('name');
                        }, 500);
                    }}
                />
            )}
        </View>
    );
}

function NameStep({ name, setName, onContinue }: { name: string; setName: React.Dispatch<React.SetStateAction<string>>; onContinue: () => void }) {
    return (
        <>
            <Text style={styles.title}>Addiction Name</Text>
            <TextInput
                style={styles.input}
                value={name}
                onChangeText={setName}
                placeholder="Enter name"
                placeholderTextColor="rgba(255,255,255,0.5)"
                returnKeyType="done"
                onSubmitEditing={onContinue}
            />
            <TouchableOpacity style={styles.submitButton} onPress={onContinue} disabled={name.trim() === ''}>
                <Text style={styles.buttonText}>Continue</Text>
            </TouchableOpacity>
        </>
    );
}

function DaysStep({ days, setDays, onSubmit }: { days: number; setDays: React.Dispatch<React.SetStateAction<number>>; onSubmit: () => void }) {
    const handleChange = (value: string) => {
        if (value === '') {
            setDays(0);
            return;
        }
        const num = parseInt(value, 10);
        if (!isNaN(num) && num >= 0) {
            setDays(num);
        }
    };

    const increase = () => setDays((prev) => Math.min(99999, prev + 1));
    const decrease = () => setDays((prev) => Math.max(0, prev - 1));

    return (
        <>
            <Text style={styles.title}>Days Sober</Text>
            <View style={styles.inputRow}>
                <TouchableOpacity onPress={decrease} style={styles.button}>
                    <Text style={styles.buttonText}>−</Text>
                </TouchableOpacity>
                <TextInput
                    style={styles.input}
                    keyboardType={Platform.OS === 'ios' ? 'number-pad' : 'numeric'}
                    value={days === 0 ? '' : days.toString()}
                    onChangeText={handleChange}
                    maxLength={5}
                    placeholder="0"
                    placeholderTextColor="rgba(255,255,255,0.5)"
                    returnKeyType="done"
                    onSubmitEditing={onSubmit}
                />
                <TouchableOpacity onPress={increase} style={styles.button}>
                    <Text style={styles.buttonText}>+</Text>
                </TouchableOpacity>
            </View>
            <TouchableOpacity style={styles.submitButton} onPress={onSubmit}>
                <Text style={styles.buttonText}>Submit</Text>
            </TouchableOpacity>
        </>
    );
}

const styles = StyleSheet.create({
    pageContainer: {
        width: '100%',
        justifyContent: 'center',
        alignItems: 'center',
        paddingHorizontal: 24,
    },
    title: {
        color: 'white',
        fontSize: 28,
        fontWeight: '700',
        marginBottom: 12,
    },
    inputRow: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 20,
    },
    input: {
        width: 240,
        height: 48,
        borderColor: 'white',
        borderWidth: 2,
        borderRadius: 12,
        color: 'white',
        fontSize: 26,
        textAlign: 'center',
        paddingVertical: 0,
        paddingHorizontal: 10,
    },
    button: {
        backgroundColor: 'rgba(255,255,255,0.25)',
        borderRadius: 12,
        height: 48,
        paddingHorizontal: 15,
        justifyContent: 'center',
        alignItems: 'center',
    },
    submitButton: {
        marginTop: 20,
        backgroundColor: 'rgba(255,255,255,0.25)',
        borderRadius: 12,
        height: 48,
        paddingHorizontal: 15,
        justifyContent: 'center',
        alignItems: 'center',
    },
    buttonText: {
        color: 'white',
        fontSize: 26,
        fontWeight: '700',
        lineHeight: 30,
    },
});
