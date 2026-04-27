# Copy for AI VS Code

Copy for AI 是一个轻量级 VS Code 扩展，用快捷键一键复制当前文件路径和行号，生成适合粘贴到 ChatGPT、Codex、Claude、Cursor、GitHub Issue、PR Review 或技术文档中的代码位置引用。

它解决的是一个很常见的小痛点：和 AI 协作写代码时，经常需要告诉模型“看这个文件的第几行”。Copy for AI 会把当前 VS Code 编辑器里的相对路径、光标行号或选区行号范围复制到剪贴板，例如 `src/components/Button.tsx#12-27`，让你快速提供精确的代码上下文。

## 关键词

VS Code AI extension, copy file path, copy line number, copy code location, copy relative path, AI coding assistant, ChatGPT coding, Codex, Claude, Cursor, GitHub issue, PR review, code context, clipboard tool, developer productivity.

## 目标

当你在 VS Code 中阅读或选中代码时，按下快捷键，插件会把当前文件的相对路径和代码行号范围写入剪贴板，方便在 ChatGPT、Codex、Claude、Cursor、Issue、PR 评论或文档里快速描述代码位置。

## 核心场景

你选中某段代码后触发快捷键，剪贴板会得到类似内容：

```text
src/components/Button.tsx#12-27
```

## 预期能力

- 获取当前活动编辑器中的文件路径。
- 将文件路径转换为相对于当前 VS Code 工作区根目录的相对路径。
- 获取当前选区的起止行号。
- 如果没有选区，则使用当前光标所在行。
- 将格式化后的上下文写入系统剪贴板。
- 提供一个 VS Code 命令，可绑定快捷键触发。

## 快捷键

插件默认快捷键：

- macOS：`Cmd+Alt+C`
- Windows / Linux：`Ctrl+Alt+C`

触发的 VS Code 命令是：

```text
copy-for-ai.copyLocation
```

如果想改成自己的快捷键：

1. 打开 VS Code Command Palette。
2. 运行 `Preferences: Open Keyboard Shortcuts`。
3. 搜索 `Copy Location for AI`。
4. 点击铅笔图标，录入新的快捷键。

也可以直接打开 `Preferences: Open Keyboard Shortcuts (JSON)`，添加：

```json
{
  "key": "cmd+alt+c",
  "command": "copy-for-ai.copyLocation",
  "when": "editorTextFocus"
}
```

Windows / Linux 用户可以把 `key` 改成 `ctrl+alt+c`。

## 剪贴板格式

默认使用 AI 友好的多行格式：

```text
<relative-path>#<start-line>-<end-line>
```

示例：

```text
src/features/chat/MessageList.tsx#48-73
```

当没有选区时：

```text
src/features/chat/MessageList.tsx#48
```

## 手动验证

可以在 Extension Development Host 中执行以下最小验证：

- 有选区：打开工作区内文件，选中多行代码，运行 `Copy Location for AI`，剪贴板应为 `relative/path#start-end`。
- 无选区：把光标放在单行代码上，运行 `Copy Location for AI`，剪贴板应为 `relative/path#line`。
- 无活动编辑器：关闭所有编辑器后运行命令，应显示 `No active editor found.`，且不会写入新位置。
