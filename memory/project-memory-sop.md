---
name: memory-sop
description: 通用项目记忆系统标准操作流程 v3
metadata:
  type: reference
  scope: shareable
  status: active
skill:
  command: ms-zjz
  title: 🧠 项目记忆系统
  description: 通用版，适配所有编程项目。三种模式：日常 / init / push
---

# Memory SOP v3 — 本地说明

全局 skill 文件：`~/.claude/skills/memory-sop.md`（以此为准）
同步脚本：`~/.claude/scripts/sync-memory-index.js`（可选）

## 三种调用模式

| 命令 | 用途 | 加载内容 |
|------|------|---------|
| `/memory-sop init` | 首次进入项目 | 进场检查 + 初始化记忆系统 |
| `/memory-sop` | 日常开发 | 日常公约 + 排障 + 实时更新 |
| `/memory-sop push` | 准备提交 | Git 推送策略（scope 检查 + 询问） |

## 安全分级

memory 文件 frontmatter 中 `scope: shareable | local-only` 控制推送行为：
- `shareable` → 推送到远端
- `local-only` → 仅本地保留

## 淘汰机制

`status: active | superseded | archived` 控制读取策略：
- 智能体默认只读 active
- 仅在查历史时读 superseded
- 跳过 archived
