"use strict";
var __createBinding = (this && this.__createBinding) || (Object.create ? (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    var desc = Object.getOwnPropertyDescriptor(m, k);
    if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
      desc = { enumerable: true, get: function() { return m[k]; } };
    }
    Object.defineProperty(o, k2, desc);
}) : (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    o[k2] = m[k];
}));
var __setModuleDefault = (this && this.__setModuleDefault) || (Object.create ? (function(o, v) {
    Object.defineProperty(o, "default", { enumerable: true, value: v });
}) : function(o, v) {
    o["default"] = v;
});
var __importStar = (this && this.__importStar) || (function () {
    var ownKeys = function(o) {
        ownKeys = Object.getOwnPropertyNames || function (o) {
            var ar = [];
            for (var k in o) if (Object.prototype.hasOwnProperty.call(o, k)) ar[ar.length] = k;
            return ar;
        };
        return ownKeys(o);
    };
    return function (mod) {
        if (mod && mod.__esModule) return mod;
        var result = {};
        if (mod != null) for (var k = ownKeys(mod), i = 0; i < k.length; i++) if (k[i] !== "default") __createBinding(result, mod, k[i]);
        __setModuleDefault(result, mod);
        return result;
    };
})();
Object.defineProperty(exports, "__esModule", { value: true });
exports.activate = activate;
exports.deactivate = deactivate;
const vscode = __importStar(require("vscode"));
const path = __importStar(require("node:path"));
function formatLocation(location) {
    const lineRange = location.endLine ? `${location.startLine}-${location.endLine}` : `${location.startLine}`;
    return `${location.filePath}#${lineRange}`;
}
function getCurrentLocation() {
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
function activate(context) {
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
function deactivate() { }
//# sourceMappingURL=extension.js.map