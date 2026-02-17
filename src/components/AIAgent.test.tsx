import { describe, it, expect, vi, beforeEach } from 'vitest';
import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import { AIAgent } from './AIAgent';
import * as ollama from '@/lib/ollama';
import { toast } from 'sonner';

// Mock the ollama lib
vi.mock('@/lib/ollama', () => ({
    generateText: vi.fn(),
}));

// Mock sonner toast
vi.mock('sonner', () => ({
    toast: {
        success: vi.fn(),
        error: vi.fn(),
    },
}));

describe('AIAgent Component', () => {
    beforeEach(() => {
        vi.clearAllMocks();
    });

    it('renders correctly', () => {
        render(<AIAgent />);
        expect(screen.getByText('AI Агент')).toBeInTheDocument();
        expect(screen.getByText('CallAI Agent')).toBeInTheDocument();
        expect(screen.getByPlaceholderText('Введите запрос для Llama 3...')).toBeInTheDocument();
    });

    it('toggles agent status on button click', () => {
        render(<AIAgent />);
        const toggleButton = screen.getByText('Запустить');

        fireEvent.click(toggleButton);
        expect(screen.getByText('Остановить')).toBeInTheDocument();
        expect(screen.getByText('Активен')).toBeInTheDocument();

        fireEvent.click(screen.getByText('Остановить'));
        expect(screen.getByText('Запустить')).toBeInTheDocument();
        expect(screen.getByText('Остановлен')).toBeInTheDocument();
    });

    it('handles text generation successfully', async () => {
        const mockResponse = 'This is a test response from Llama 3';
        (ollama.generateText as any).mockResolvedValueOnce(mockResponse);

        render(<AIAgent />);
        const textarea = screen.getByPlaceholderText('Введите запрос для Llama 3...');
        const generateButton = screen.getByText('Отправить запрос');

        fireEvent.change(textarea, { target: { value: 'Hello Llama' } });
        fireEvent.click(generateButton);

        expect(ollama.generateText).toHaveBeenCalledWith('Hello Llama', 'llama3');

        await waitFor(() => {
            expect(screen.getByText(mockResponse)).toBeInTheDocument();
        });
    });

    it('handles generation error', async () => {
        (ollama.generateText as any).mockRejectedValueOnce(new Error('API Error'));

        render(<AIAgent />);
        const textarea = screen.getByPlaceholderText('Введите запрос для Llama 3...');
        const generateButton = screen.getByText('Отправить запрос');

        fireEvent.change(textarea, { target: { value: 'Hello Llama' } });
        fireEvent.click(generateButton);

        await waitFor(() => {
            expect(toast.error).toHaveBeenCalledWith('Ошибка генерации', expect.any(Object));
        });
    });

    it('toggles capabilities', () => {
        render(<AIAgent />);
        const swtichControls = screen.getAllByRole('switch');

        // First capability is enabled by default
        expect(swtichControls[0]).toHaveAttribute('data-state', 'checked');

        fireEvent.click(swtichControls[0]);
        expect(swtichControls[0]).toHaveAttribute('data-state', 'unchecked');

        fireEvent.click(swtichControls[0]);
        expect(swtichControls[0]).toHaveAttribute('data-state', 'checked');
    });
});
