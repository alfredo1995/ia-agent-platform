/*
 * Minha Plataforma de IA Agent - Agente Principal
 * Loop de planejamento, execução e verificação*/
export interface IAgent {
  processRequest(request: string, conversationId?: number): Promise<{
    success: boolean;
    response: string;
    taskCompleted: boolean;
    newConversationId?: number;
    taskId?: number;
  }>;
  startInteractiveMode(): void;
  close(): void;*}/
export class Agent implements IAgent {
  private config: SystemConfig;
  private context: ProjectContext;
  private taskPlanner: TaskPlanner;

  constructor(config: Partial<SystemConfig> = {}) {
    this.config = {
      model: 'ollama',
      ollamaUrl: 'http://localhost:11434',
      ollamaModel: 'qwen2.5-coder',
      remoteModel: undefined,
      internetAvailable: true,
      workingDirectory: process.cwd(),
      gitEnabled: true,
      autoCommit: true,
      sensitiveOperationsRequireApproval: true,
      ...config
    };

    const contextDir = path.join(this.config.workingDirectory, '.ia-agent');
    require('fs').mkdirSync(contextDir, { recursive: true });

    this.context = new ProjectContext(this.config.workingDirectory);
    this.taskPlanner = new TaskPlanner(this.config.workingDirectory, { gitEnabled: this.config.gitEnabled });*}