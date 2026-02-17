import { useState, useEffect } from 'react';
import { AIAgentType, AgentCapability } from '../types/agent';
import { Bot, Search, Zap, Phone, Brain } from "lucide-react";

const defaultCapabilities: AgentCapability[] = [
    {
        id: 'social_search',
        name: 'Поиск в соц.сетях',
        description: 'Автоматический поиск профилей клиентов в VK, LinkedIn, Facebook',
        enabled: true,
    },
    {
        id: 'messenger_search',
        name: 'Поиск в мессенджерах',
        description: 'Определение наличия Telegram, WhatsApp, Viber, Signal',
        enabled: true,
    },
    {
        id: 'voice_generation',
        name: 'Генерация голоса',
        description: 'Создание естественного голоса для разговоров',
        enabled: true,
    },
    {
        id: 'conversation_ai',
        name: 'AI разговоры',
        description: 'Умное ведение диалога по скрипту с адаптацией',
        enabled: false,
    },
];

const INITIAL_AGENTS: AIAgentType[] = [
    {
        id: '1',
        name: 'Александр',
        gender: 'male',
        backstory: 'Старший менеджер по продажам с 10-летним стажем. Вежлив, настойчив, профессионален. Специализируется на закрытии крупных сделок и работе с возражениями.',
        capabilities: [...defaultCapabilities],
        model: 'llama3',
        createdAt: new Date().toISOString(),
    },
    {
        id: '2',
        name: 'Елена',
        gender: 'female',
        backstory: 'Энергичный специалист по развитию бизнеса. Обладает убедительным голосом и высоким эмоциональным интеллектом. Умеет находить подход к самым сложным клиентам.',
        capabilities: [...defaultCapabilities],
        model: 'llama3',
        createdAt: new Date().toISOString(),
    },
    {
        id: '3',
        name: 'Дмитрий',
        gender: 'male',
        backstory: 'Технический эксперт. Говорит четко, аргументирует фактами и цифрами. Идеален для продажи сложных технических решений в B2B сегменте.',
        capabilities: [...defaultCapabilities],
        model: 'llama3',
        createdAt: new Date().toISOString(),
    },
    {
        id: '4',
        name: 'Мария',
        gender: 'female',
        backstory: 'Психолог по образованию, мастер мягких переговоров. Сосредоточена на эмпатии и выявлении истинных потребностей клиента для долгосрочного сотрудничества.',
        capabilities: [...defaultCapabilities],
        model: 'llama3',
        createdAt: new Date().toISOString(),
    },
];

export const useAgents = () => {
    const [agents, setAgents] = useState<AIAgentType[]>(INITIAL_AGENTS);
    const [selectedAgentId, setSelectedAgentId] = useState<string>('1');

    useEffect(() => {
        try {
            const savedAgents = localStorage.getItem('callai_agents');
            if (savedAgents) {
                setAgents(JSON.parse(savedAgents));
            } else {
                localStorage.setItem('callai_agents', JSON.stringify(INITIAL_AGENTS));
            }

            const savedSelectedId = localStorage.getItem('callai_selected_agent_id');
            if (savedSelectedId) {
                setSelectedAgentId(savedSelectedId);
            }
        } catch (error) {
            console.error("Error loading agents from localStorage", error);
        }
    }, []);

    const saveAgents = (newAgents: AIAgentType[]) => {
        setAgents(newAgents);
        localStorage.setItem('callai_agents', JSON.stringify(newAgents));
    };

    const addAgent = (agent: Omit<AIAgentType, 'id' | 'createdAt' | 'capabilities'>) => {
        const newAgent: AIAgentType = {
            ...agent,
            id: Math.random().toString(36).substr(2, 9),
            createdAt: new Date().toISOString(),
            capabilities: [...defaultCapabilities],
        };
        const updatedAgents = [...agents, newAgent];
        saveAgents(updatedAgents);
        return newAgent;
    };

    const updateAgent = (id: string, updates: Partial<AIAgentType>) => {
        const updatedAgents = agents.map(a => a.id === id ? { ...a, ...updates } : a);
        saveAgents(updatedAgents);
    };

    const deleteAgent = (id: string) => {
        if (agents.length <= 1) return;
        const updatedAgents = agents.filter(a => a.id !== id);
        saveAgents(updatedAgents);
        if (selectedAgentId === id) {
            selectAgent(updatedAgents[0].id);
        }
    };

    const selectAgent = (id: string) => {
        setSelectedAgentId(id);
        localStorage.setItem('callai_selected_agent_id', id);
    };

    const selectedAgent = agents.find(a => a.id === selectedAgentId) || agents[0];

    return {
        agents,
        selectedAgent,
        addAgent,
        updateAgent,
        deleteAgent,
        selectAgent,
    };
};
