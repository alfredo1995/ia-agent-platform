/**
 * Camada de Inteligência Artificial
 * Suporte a modelos locais (Ollama) e remotos (APIs LiteLLM)
 * Compatibilidade com modelos open source de programação
 */

import { SystemConfig, ToolResult } from './types';
import { execSync } from 'child_process';
import * as path from 'path';
import * as os from 'os';

/**
 * Verifica se o Ollama está rodando localmente
 */
export function isOllamaAvailable(ollamaUrl: string = 'http://localhost:11434'): boolean {
  try {
    // Tenta conectar ao Ollama API
    const result = execSync(`curl -s -o /dev/null -w "%{http_code}" ${ollamaUrl}/api/tags`, {
      timeout: 5000,
      encoding: 'utf-8'
    });
    return result.trim() === '200';
  } catch {
    return false;
  }
}

/**
 * Lista modelos disponíveis no Ollama local
 */
export function listOllamaModels(ollamaUrl: string = 'http://localhost:11434'): string[] {
  try {
    const result = execSync(`curl -s ${ollamaUrl}/api/tags`, {
      timeout: 10000,
      encoding: 'utf-8'
    });
    const data = JSON.parse(result);
    return data.models ? data.models.map((m: any) => m.name) : [];
  } catch {
    return [];
  }
}

/**
 * Verifica se há internet disponível
 */
export function hasInternetAvailable(timeout: number = 3000): boolean {
  try {
    execSync('ping -c 1 -W 1 8.8.8.8', {
      timeout: timeout,
      encoding: 'utf-8'
    });
    return true;
  } catch {
    return false;
  }
}

/**
 * Verifica compatibilidade com modelo de programação
 */
export function isCodeModel(modelName: string): boolean {
  const codeModels = [
    'qwen2.5-coder',
    'deepseek-coder',
    'code Llama',
    'wizard-coder',
    'phi-coder'
  ];
  return codeModels.some(model => modelName.toLowerCase().includes(model.toLowerCase()));
}

/**
 * Formata prompt para modelo de código
 */
export function formatCodePrompt(
  request: string,
  context: string = '',
  example?: string
): string {
  return `## Tarefa
${request}

${context ? `## Contexto do Projeto\n${context}\n` : ''}
${example ? `## Exemplo de Formato\n${example}\n` : ''}

## Instruções
- Responda apenas com o código necessário
- Não inclua explicações extensivas fora do código
- Mantenha a consistência com o estilo do projeto
- Use tipos TypeScript quando applicable`;

/**
 * Detecta melhor modelo disponível
 */
export function detectBestModel(
  config: SystemConfig,
  availableModels: string[]
): string {
  // 1. Tenta o modelo configurado
  if (config.ollamaModel && availableModels.includes(config.ollamaModel)) {
    return config.ollamaModel;
  }
  
  // 2. Tenta modelo code compatível
  for (const model of availableModels) {
    if (isCodeModel(model)) {
      return model;
    }
  }
  
  // 3. Usa primeiro modelo disponível
  return availableModels[0] || 'qwen2.5-coder';
}

/**
 * Prepara contexto para o modelo (concatena arquivos relevantes)
 */
export function prepareModelContext(
  files: Array<{ path: string; content: string }>,
  maxTokens: number = 8000
): string {
  let context = '';
  let currentTokens = 0;
  
  // Ordena por relevância (arquivos menores primeiro)
  const sortedFiles = files.sort((a, b) => a.content.length - b.content.length);
  
  for (const file of sortedFiles) {
    const fileTokens = Math.ceil(file.content.length / 4); // aproximação: 4 chars = 1 token
    if (currentTokens + fileTokens > maxTokens) break;
    
    context += `--- Arquivo: ${file.path} ---\n${file.content}\n\n`;
    currentTokens += fileTokens;
  }
  
  return context;
}

export { isOllamaAvailable, listOllamaModels, hasInternetAvailable, isCodeModel, formatCodePrompt, detectBestModel, prepareModelContext };