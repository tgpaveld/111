import { useState, useEffect } from 'react';
import { Objection } from '../types/script';
import { allObjections } from '../data/mockScripts';

const STORAGE_KEY = 'callai_objections';

export const useObjections = () => {
    const [objections, setObjections] = useState<Objection[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        try {
            const saved = localStorage.getItem(STORAGE_KEY);
            if (saved) {
                setObjections(JSON.parse(saved));
            } else {
                setObjections(allObjections);
                localStorage.setItem(STORAGE_KEY, JSON.stringify(allObjections));
            }
        } catch (error) {
            console.error("Error loading objections", error);
            setObjections(allObjections);
        } finally {
            setLoading(false);
        }
    }, []);

    const saveObjections = (newObjections: Objection[]) => {
        setObjections(newObjections);
        localStorage.setItem(STORAGE_KEY, JSON.stringify(newObjections));
    };

    const addObjection = (objection: Omit<Objection, 'id' | 'createdAt' | 'usageCount' | 'successRate'>) => {
        const newObjection: Objection = {
            ...objection,
            id: `obj-${Math.random().toString(36).substr(2, 9)}`,
            createdAt: new Date().toISOString(),
            usageCount: 0,
            successRate: 0,
        };
        saveObjections([...objections, newObjection]);
        return newObjection;
    };

    const updateObjection = (id: string, updates: Partial<Objection>) => {
        const updated = objections.map(obj => obj.id === id ? { ...obj, ...updates } : obj);
        saveObjections(updated);
    };

    const deleteObjection = (id: string) => {
        const updated = objections.filter(obj => obj.id !== id);
        saveObjections(updated);
    };

    return {
        objections,
        loading,
        addObjection,
        updateObjection,
        deleteObjection,
    };
};
