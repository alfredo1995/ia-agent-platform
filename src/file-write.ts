/**
 * Ferramenta: Escrever/Editar arquivo
 */

import * as fs from 'fs';
import * as path from 'path';
import { ToolResult } from './base';

export class FileWriteTool {
  constructor(
    protected config: {
      workingDirectory: string;
      gitEnabled: boolean;
      autoCommit: boolean;
      sensitiveOperationsRequireApproval: boolean;
    } = { workingDirectory: process.cwd(), gitEnabled: true, autoCommit: true, sensitiveOperationsRequireApproval: true }
  ) {}

  async execute(filePath: string, content: string): Promise<ToolResult> {
    try {
      const absolutePath = path.isAbsolute(filePath)
        ? filePath
        : path.resolve(this.config.workingDirectory, filePath);

      // Garantir diretório existe
      const dir = path.dirname(absolutePath);
      if (!fs.existsSync(dir)) {
        fs.mkdirSync(dir, { recursive: true });
      }

      // Escrever arquivo
      fs.writeFileSync(absolutePath, content, 'utf-8');

      // Informações do git
      let gitInfo = '';
      if (this.config.gitEnabled) {
        try {
          const { execSync } = require('child_process');
          execSync(`cd "${this.config.workingDirectory}" && git add -A`);
          gitInfo = '\nGit: Arquivos stage para commit automático';
        } catch (e) {
          // Ignorar erros de git
        }
      }

      return {
        success: true,
        output: `✅ Arquivo escrito: ${absolutePath}${gitInfo}`,
        filesModified: [absolutePath]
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