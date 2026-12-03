/** 
 * Ferramenta: Ler arquivo 
 */

import * as fs from 'fs';
import * as path from 'path';
import { ToolResult } from './base';

export class FileReadTool {
  constructor(
    protected config: {
      workingDirectory: string;
      sensitiveOperationsRequireApproval: boolean;
    } = { workingDirectory: process.cwd(), sensitiveOperationsRequireApproval: true }
  ) {}

  async execute(filePath: string): Promise<ToolResult> {
    try {
      const absolutePath = path.isAbsolute(filePath)
        ? filePath
        : path.resolve(this.config.workingDirectory, filePath);

      if (!fs.existsSync(absolutePath)) {
        return {
          success: false,
          output: '',
          error: `Arquivo não encontrado: ${absolutePath}`
        };
      }

      const content = fs.readFileSync(absolutePath, 'utf-8');
      return {
        success: true,
        output: `Arquivo: ${absolutePath}\n--- CONTEÚDO ---\n${content}`,
        filesModified: []
      };
    } catch (error: any) {
      return {
        success: false,
        output: '',
        error: error.message
      };
    }
  }
}