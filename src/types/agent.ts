export type AgentGender = 'male' | 'female' | 'other';

export interface AgentCapability {
    id: string;
    name: string;
    description: string;
    enabled: boolean;
}

export interface AIAgentType {
    id: string;
    name: string;
    gender: AgentGender;
    backstory: string;
    avatar?: string;
    capabilities: AgentCapability[];
    model: string;
    createdAt: string;
}
