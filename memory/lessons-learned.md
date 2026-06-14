---
name: lessons-learned
description: 项目重构过程中走的弯路和复盘教训
metadata:
  type: feedback
  scope: shareable
  status: active
---

# 复盘教训 — Vue 3 重构项目

## 教训 1：先确认环境再动手

**问题：** 花大量时间下载便携版 Node.js、解压、配置 PATH，最后发现系统本机 `E:\00AI\nodejs` 已有 Node.js v24.16.0。

**根源：** 先用 `which node` 和 `node --version` 没找到就断定没有，没有全面扫描常见路径（`/c/Program Files/nodejs/`、`/c/Users/*/AppData/Roaming/nvm/` 等）。

**如何避免：** 搜索工具有限时，应该用 `find` 全盘搜索 `node.exe`，或检查注册表 `HKCU\Environment\Path`，或尝试 `cmd.exe /c "where node"` 直接从 Windows 视角查。

## 教训 2：考虑网络环境差异

**问题：** `git clone` 连接被重置后，先尝试调整 git 配置（HTTP 版本、SSL 验证），走了弯路才直接用 ZIP 下载。

**根源：** 没提前意识到是 GitHub 连接在特定网络下的常见问题。

**如何避免：** 在受限网络下，`git clone` 失败后应快速切换到 ZIP 下载方案（`/archive/refs/heads/<branch>.zip`），先确定分支名再下载。

## 教训 3：不要触碰安全红线

**问题：** 尝试 `git config --global http.sslVerify false` 被自动拦截。

**根源：** 没有先尝试其他方案（如 `curl -L` 下载 ZIP）就直接修改全局 SSL 配置。

**如何避免：** 全局配置修改应最后考虑，先尝试无副作用的替代方案。

## 教训 4：Composable 文件注意语法

**问题：** `useCountdown.js` 中误写 `<script setup>` 标签（Vue SFC 语法），导致构建报错 `Failed to parse source for import analysis`。

**根源：** 把纯 JS composable 当成了 Vue 单文件组件来写。

**如何避免：** 明确区分 `.js`（纯 JS，无模板语法）和 `.vue`（SFC，可使用 `<script setup>`）的语法边界。

## 教训 5：PATH 验证适可而止

**问题：** 注册表 PATH 已确认写入 `E:\00AI\nodejs` 后，还反复写 `.bat`、`.vbs`、`.ps1` 测试脚本去验证当前会话能否生效，做了大量无用功。

**根源：** Windows 的 PATH 机制——用户级 PATH 写入注册表后，**只对新启动的终端生效**，当前会话不会自动继承。这是 Windows 的固有行为，不是配置问题。

**如何避免：** 确认注册表写入成功后，结论是"新终端生效"，不需要在当前会话中反复验证。

## 教训 6：后台任务要及时清理

**问题：** 启动了一个 `find /c/ -name "node.exe"` 后台搜索，等它跑完结果时已经毫无用处。

**如何避免：** 后台任务如果预计长时间未返回，应及时取消或用更高效的前台命令替代。
