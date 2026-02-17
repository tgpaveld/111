import { describe, it, expect, vi, beforeEach } from 'vitest';
import { generateText } from './ollama';

global.fetch = vi.fn();

describe('ollama lib', () => {
    beforeEach(() => {
        vi.clearAllMocks();
    });

    it('should return response text from Ollama API', async () => {
        const mockResponse = {
            model: 'llama3',
            created_at: '2024-01-01T00:00:00Z',
            response: 'Hello from Llama 3',
            done: true,
        };

        (global.fetch as any).mockResolvedValueOnce({
            ok: true,
            json: async () => mockResponse,
        });

        const result = await generateText('Hello');
        expect(result).toBe('Hello from Llama 3');
        expect(global.fetch).toHaveBeenCalledWith('http://localhost:11434/api/generate', expect.any(Object));
    });

    it('should throw error if response is not ok', async () => {
        (global.fetch as any).mockResolvedValueOnce({
            ok: false,
            statusText: 'Internal Server Error',
        });

        await expect(generateText('Hello')).rejects.toThrow('Ollama API error: Internal Server Error');
    });

    it('should log and rethrow errors on network failure', async () => {
        const consoleSpy = vi.spyOn(console, 'error').mockImplementation(() => { });
        const networkError = new Error('Network failure');
        (global.fetch as any).mockRejectedValueOnce(networkError);

        await expect(generateText('Hello')).rejects.toThrow('Network failure');
        expect(consoleSpy).toHaveBeenCalledWith('Error calling Ollama:', networkError);
        consoleSpy.mockRestore();
    });
});
