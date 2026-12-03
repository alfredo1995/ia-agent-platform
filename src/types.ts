/**
 * Tipos e interfaces da plataforma IA Agent
 */

export interface SystemConfig {
  model: 'ollama' | 'remote';
  ollamaUrl?: string;
  ollamaModel?: string;
  remoteModel?: string;
  internetAvailable: boolean;
  workingDirectory: string;
  gitEnabled: boolean;
  autoCommit: boolean;
  sensitiveOperationsRequireApproval: boolean;
}

export interface ProjectContext {
  createConversation(title: string): number;
  getConversations(): any[];
  getMessageHistory(conversationId: number): any[];
  addMessage(
    conversationId: number,
    role: 'user' | 'assistant',
    content: string,
    fileReferences?: string[]
  ): void;
  updateConversationTitle(conversationId: number, title: string): void;
  createTask(taskDescription: string): number;
  updateTaskState(
    taskId: number,
    status: string,
    currentStep?: number,
    totalSteps?: number
  ): Promise<void>;
  getTaskState(taskId: number): Promise<{ id: number; task_description: string; status: string; current_step: number; total_steps: number; updated_at: string } | null>;
  setToolPermission(toolName: string, allowed: boolean, description: string): Promise<void>;
  getToolPermission(toolName: string): boolean | null;
  logExecution(step: number, action: string, success: boolean, details?: object): Promise<void>;
  close(): void;
}

export interface ToolResult {
  success: boolean;
  output: string;
  error?: string;
  filesModified?: string[];
}

export interface TaskStep {
  description: string;
  type: 'file_write' | 'command_exec' | 'npm_install' | 'file_read';
  target?: string;
}

export interface PlanResult {
  steps: TaskStep[];
  estimatedModelCalls: number;
}

export interface ExecutionResult {
  completed: number;
  results: Array<{
    step: number;
    success: boolean;
    output: string;
  }>;
}

export interface TaskState {
  id: number;
  task_description: string;
  status: 'pending' | 'planning' | 'executing' | 'verified' | 'completed' | 'failed';
  current_step: number;
  total_steps: number;
  created_at: string;
  updated_at: string;
}