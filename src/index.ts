/**
 * Minha Plataforma de IA Agent - Main Entry Point
 * 
 * Ponto de entrada principal do agente autônomo.
 */

export { IAgent } from './agent';
export { TaskPlanner } from './planner';
export { FileReadTool, FileWriteTool, CommandExecuteTool, NpmInstallTool } from './tools';
export type { 
  SystemConfig, 
  TaskStep, 
  PlanResult, 
  ExecutionResult, 
  TaskState,
  ToolResult 
export * from './ai-layer';
} from './types';