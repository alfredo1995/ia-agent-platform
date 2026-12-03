/**
 * Ferramenta: Executar comando
 */

import { execSync } from 'child_process';
import { ToolResult } from './base';

export class CommandExecuteTool {
  constructor(
    protected config: {
      workingDirectory: string;
      sensitiveOperationsRequireApproval: boolean;
    } = { workingDirectory: process.cwd(), sensitiveOperationsRequireApproval: true }
  ) {}

  async execute(command: string): Promise<ToolResult> {
    try {
      // Sanitização básica - remover caracteres perigosos
      const sanitized = command
        .replace(/[;`|&]/g, ' ')  // Remover pipes e operadores lógicos
        .trim();

      const output = execSync(sanitized, {
        maxBuffer: 10 * 1024 * 1024,
        encoding: 'utf-8',
        timeout: 60000,
        cwd: this.config.workingDirectory
      });

      return {
        success: true,
        output: output.trim(),
        error: undefined,
        filesModified: []
      };
    } catch (error: any) {
      return {
        success: false,
        output: error.stdout || '',
        error: error.stderr || error.message,
        filesModified: []
      };
    }
  }
}