import * as vscode from 'vscode';
import * as path from 'node:path';

type CurrentLocation = {
  filePath: string;
  startLine: number;
  endLine?: number;
};

function formatLocation(location: CurrentLocation): string {
  const lineRange = location.endLine ? `${location.startLine}-${location.endLine}` : `${location.startLine}`;

  return `${location.filePath}#${lineRange}`;
}

function getCurrentLocation(): CurrentLocation | undefined {
  const editor = vscode.window.activeTextEditor;

  if (!editor) {
    return undefined;
  }

  const { document, selection } = editor;
  const workspaceFolder = vscode.workspace.getWorkspaceFolder(document.uri);
  const filePath = workspaceFolder
    ? path.relative(workspaceFolder.uri.fsPath, document.uri.fsPath).split(path.sep).join('/')
    : document.uri.fsPath;
  const startLine = selection.start.line + 1;

  if (selection.isEmpty) {
    return {
      filePath,
      startLine,
    };
  }

  return {
    filePath,
    startLine,
    endLine: selection.end.line + 1,
  };
}

export function activate(context: vscode.ExtensionContext): void {
  const copyLocationCommand = vscode.commands.registerCommand('copy-for-ai.copyLocation', async () => {
    const location = getCurrentLocation();

    if (!location) {
      void vscode.window.showWarningMessage('No active editor found.');
      return;
    }

    const formattedLocation = formatLocation(location);
    await vscode.env.clipboard.writeText(formattedLocation);
    void vscode.window.showInformationMessage(`Copied ${formattedLocation}`);
  });

  context.subscriptions.push(copyLocationCommand);
}

export function deactivate(): void {}
