/**
 * Ferramenta: Instalar dependências npm
 */

import { execSync } from 'child_process';
import { ToolResult } from './base';

export class NpmInstallTool {
  constructor(
    protected config: {
      workingDirectory: string;
      sensitiveOperationsRequireApproval: boolean;
    } = { workingDirectory: process.cwd(), sensitiveOperationsRequireApproval: true }
  ) {}

  async execute(packageName: string): Promise<ToolResult> {
    try {
      const output = execSync(`npm install ${packageName}`, {
        maxBuffer: 10 * 1024 * 1024,
        encoding: 'utf-8',
        timeout: 120000,
        cwd: this.config.workingDirectory
      });

      return {
        success: true,
        output: `✅ Dependência instalada: ${packageName}\n${output.trim()}`,
        filesModified: [] // node_modules não são arquivos de fonte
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