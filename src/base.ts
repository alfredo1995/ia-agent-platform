/**
 * Base da classe de ferramentas
 */

export interface ToolResult {
  success: boolean;
  output: string;
  error?: string;
  filesModified?: string[];
}

export abstract class BaseTool {
  protected abstract execute(...args: any[]): Promise<ToolResult>;
  protected abstract approveExecution(): boolean | Promise<boolean>;
  public canExecute(): boolean {
    return !this.requiresApproval || this.approveExecution();
  }
  protected requiresApproval: boolean = false;
}