import { describe, it, expect } from 'vitest';
import { resolveUpstreamModel } from '../src/upstream';

describe('resolveUpstreamModel', () => {
  const multi = ['meta-llama/Llama-3.1-8B-Instruct', 'meta-llama/Llama-3.2-3B-Instruct', 'ibm-granite/granite-4.0-h-micro'];

  it('multi-model provider: sends the model the buyer paid for, not the first listed', () => {
    expect(resolveUpstreamModel('meta-llama/Llama-3.2-3B-Instruct', multi)).toBe('meta-llama/Llama-3.2-3B-Instruct');
    expect(resolveUpstreamModel('ibm-granite/granite-4.0-h-micro', multi)).toBe('ibm-granite/granite-4.0-h-micro');
  });

  it('single-model provider under another name (Ollama alias): sends the served name', () => {
    expect(resolveUpstreamModel('Qwen/Qwen2.5-7B-Instruct', ['qwen2.5:7b'])).toBe('qwen2.5:7b');
  });

  it('several served names, none matching: keeps the requested id instead of guessing data[0]', () => {
    expect(resolveUpstreamModel('Qwen/Qwen2.5-7B-Instruct', ['qwen2.5:7b', 'llama3.1:8b'])).toBe('Qwen/Qwen2.5-7B-Instruct');
  });

  it('empty or unreadable /models list: keeps the requested id', () => {
    expect(resolveUpstreamModel('meta-llama/Llama-3.2-1B-Instruct', [])).toBe('meta-llama/Llama-3.2-1B-Instruct');
  });
});
