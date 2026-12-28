# 给 AI：从 DSH 卸载 Java 语言服务（dsh-lsp-java）

把这份引导交给任意 AI 助手（贴进 DSH 的对话也行）。只删 `dsh-lsp-java` 这一份，其它语言服务（Kotlin、PHP、TypeScript 等）保持不动。

> **只做卸载**：不要读 DSH／插件源码或 README，不要浏览界面、列服务、跑构建或测试、启动语言服务器做协议验证，也不要逐步汇报——验收是开发者的事，用户不需要验证。命令尽量合并成一次执行；最后只用三句话交代：做了什么、现在状态、用户还需要做什么。

## 0. 探测并备份

找到装着 `dsh-ide-window` 的 profile（默认 `desktop`；只有用户明确说用 Web profile 才改 `web`），备份它的 `cordis.patch.yml`。

macOS：

```sh
DSH="$HOME/.dsh"; P=desktop
cp "$DSH/profiles/$P/cordis.patch.yml" "$DSH/profiles/$P/cordis.patch.yml.bak"
```

Windows（PowerShell）：

```powershell
$DSH = "$env:USERPROFILE\.dsh"; $P = 'desktop'
Copy-Item "$DSH\profiles\$P\cordis.patch.yml" "$DSH\profiles\$P\cordis.patch.yml.bak"
```

## 1. 删配置

只读 `<profile>/cordis.patch.yml`，删除 `@deepseek-ai/dsh-lsp-stdio` 的 `config.servers` 里的 `java` 条目；`servers` 下其它语言保持不动。`servers` 删空也没关系，整段 `dsh-lsp-stdio` 可以保留。

管道包 `@deepseek-ai/dsh-lsp` / `dsh-lsp-stdio` 不跟着删，除非用户要把代码导航整体移除。

## 2. 重启 DSH

配置只在启动时读取。若当前会话就在 DSH 里，不要自己退出或结束进程，否则连接会中断。只让用户完全退出并重开：

- macOS：`⌘Q` 或菜单「退出 DeepSeek Harness」；
- Windows：托盘图标右键退出，或任务管理器结束进程。

## 3. 删除服务器包

Java 安装引导默认把 `dsh-lsp-java` 装在用户目录的 npm 前缀里（不是全局）；如果之前也用全局装过，可以两处都清理。只删存在的，不要因为某一处不存在而报错。

macOS：

```sh
if [ -d "$HOME/.local/lib/dsh-lsp/node_modules/dsh-lsp-java" ]; then
  npm uninstall --prefix "$HOME/.local/lib/dsh-lsp" dsh-lsp-java
fi
if npm ls -g dsh-lsp-java --depth=0 >/dev/null 2>&1; then
  npm uninstall -g dsh-lsp-java
fi
```

Windows（PowerShell）：

```powershell
if (Test-Path "$env:USERPROFILE\.local\lib\dsh-lsp\node_modules\dsh-lsp-java") {
  npm.cmd uninstall --prefix "$env:USERPROFILE\.local\lib\dsh-lsp" dsh-lsp-java
}
npm.cmd ls -g dsh-lsp-java --depth=0 *> $null
if ($LASTEXITCODE -eq 0) { npm.cmd uninstall -g dsh-lsp-java }
```

索引在 `~/.dsh/lsp-data/dsh-lsp-java`，不删也不影响其它语言；要清理时只删这个目录。

## 4. 确认

1. 设置 →「代码工作区」→「语言服务」：`dsh-lsp-java` 一行不再显示版本，也不再能点「更新」；
2. 其它语言服务（Kotlin、PHP、TypeScript 等）的配置和版本保持不变。
