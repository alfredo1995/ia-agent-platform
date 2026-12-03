/**
 * Planejador de Tarefas
 */

import { ToolResult, TaskStep, PlanResult, TaskState } from './types';
import { FileReadTool } from './file-read';
import { FileWriteTool } from './file-write';
import { CommandExecuteTool } from './command-exec';
import { NpmInstallTool } from './npm-install';

export class TaskPlanner {
  constructor(
    protected workingDir: string,
    protected config: {
      gitEnabled: boolean;
    } = { gitEnabled: true }
  ) {}

  async planTask(
    naturalLanguageRequest: string,
    conversationId: number
  ): Promise<{ steps: TaskStep[]; estimatedModelCalls: number }> {
    // Gera um plano inicial baseado no pedido
    const steps = this.generateInitialPlan(naturalLanguageRequest);
    const estimatedModelCalls = steps.length;

    return { steps, estimatedModelCalls };
  }

  private generateInitialPlan(request: string): TaskStep[] {
    const steps: TaskStep[] = [];
    const lower = request.toLowerCase();

    // Patterns para gerar passos
    if (lower.includes('criar') || lower.includes('novo')) {
      steps.push({
        description: 'Criar estrutura inicial do projeto',
        type: 'file_write',
        target: 'src/index.ts'
      });
      steps.push({
        description: 'Configurar package.json',
        type: 'file_write',
        target: 'package.json'
      });
    }

    if (lower.includes('arquivo') || lower.includes('ler')) {
      steps.push({
        description: 'Ler estrutura do projeto',
        type: 'file_read',
        target: 'src'
      });
    }

    if (lower.includes('teste') || lower.includes('test')) {
      steps.push({
        description: 'Criar script de testes',
        type: 'file_write',
        target: 'src/__tests__/index.test.ts'
      });
    }

    if (lower.includes('git') || lower.includes('inicializar')) {
      steps.push({
        description: 'Inicializar repositório git',
        type: 'command_exec',
        target: 'git init'
      });
    }

    if (lower.includes('dependencia') || lower.includes('instalar')) {
      steps.push({
        description: 'Instalar dependências',
        type: 'npm_install',
        target: 'litellm'
      });
    }

    // Se nenhum passo gerado, adicionar um passo genérico
    if (steps.length === 0) {
      steps.push({
        description: 'Processar solicitação',
        type: 'file_write',
        target: 'src/generated.js'
      });
    }

    return steps;
  }

  async executeSteps(
    steps: TaskStep[],
    tools: {
      fileRead: (path: string) => Promise<ToolResult>;
      fileWrite: (path: string, content: string) => Promise<ToolResult>;
      commandExec: (command: string) => Promise<ToolResult>;
      npmInstall: (package: string) => Promise<ToolResult>;
    }
  ): Promise<{ completed: number; results: Array<{ step: number; success: boolean; output: string }> }> {
    const results = [];
    let completed = 0;

    for (let i = 0; i < steps.length; i++) {
      const step = steps[i];
      
      let result: ToolResult;

      switch (step.type) {
        case 'file_read':
          result = await tools.fileRead(step.target || '');
          break;
        case 'file_write':
          // Em um sistema real, o conteúdo viria do modelo
          // Aqui criamos conteúdo básico
          result = await tools.fileWrite(
            step.target || 'src/output.txt',
            `// Conteúdo gerado automaticamente para: ${step.description}\n// Step ${i + 1}/${steps.length}`
          );
          break;
        case 'command_exec':
          result = await tools.commandExec(step.target || 'echo "Passo executado"');
          break;
        case 'npm_install':
          result = await tools.npmInstall(step.target || 'lodash');
          break;
        default:
          result = { success: false, output: 'Tipo de ferramenta desconhecido', error: 'Unknown tool type' };
      }

      results.push({
        step: i + 1,
        success: result.success,
        output: result.output || result.error || 'Sem saída'
      });

      if (result.success) completed++;
    }

    return { completed, results };
  }
}