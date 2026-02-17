import { useState, useEffect } from "react";
import { Client } from "@/types/client";

const CLIENTS_STORAGE_KEY = 'callai_clients';

const defaultClients: Client[] = [
    {
        id: '1',
        firstName: 'Иван',
        lastName: 'Петров',
        email: 'ivan.petrov@mail.ru',
        phone: '+7 (999) 123-45-67',
        socialMedia: 'VK, LinkedIn',
        messengers: 'Telegram, WhatsApp',
        status: 'new',
        comment: '',
        fullContent: '',
        createdAt: new Date().toISOString(),
    }
];

export function useClients() {
    const [clients, setClients] = useState<Client[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const saved = localStorage.getItem(CLIENTS_STORAGE_KEY);
        if (saved) {
            try {
                setClients(JSON.parse(saved));
            } catch (e) {
                console.error("Failed to parse clients", e);
                setClients(defaultClients);
            }
        } else {
            setClients(defaultClients);
        }
        setLoading(false);
    }, []);

    const saveClients = (newClients: Client[]) => {
        setClients(newClients);
        localStorage.setItem(CLIENTS_STORAGE_KEY, JSON.stringify(newClients));
    };

    const addClient = (client: Client) => {
        saveClients([...clients, client]);
    };

    const updateClient = (id: string, updates: Partial<Client>) => {
        saveClients(clients.map(c => c.id === id ? { ...c, ...updates } : c));
    };

    const deleteClient = (id: string) => {
        saveClients(clients.filter(c => c.id !== id));
    };

    const importClients = (newClients: Client[], append: boolean = true) => {
        if (append) {
            // Avoid duplicates by email/phone or something? 
            // For now just append and filter unique IDs if generated
            saveClients([...clients, ...newClients]);
        } else {
            saveClients(newClients);
        }
    };

    return {
        clients,
        loading,
        addClient,
        updateClient,
        deleteClient,
        importClients,
    };
}
