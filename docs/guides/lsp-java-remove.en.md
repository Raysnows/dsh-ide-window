# For an AI assistant: remove the Java language service (dsh-lsp-java) from DSH

Hand this guide to any AI assistant (pasting it into a DSH conversation works too). Remove only
`dsh-lsp-java`; leave every other language service (Kotlin, PHP, TypeScript, and so on) untouched.

> **Uninstall only**: do not read DSH or plugin source code or READMEs, do not browse the UI, list services,
> run builds or tests, start the language server for protocol checks, or report step by step. Acceptance is the
> developer's job; the user does not need to verify anything. Combine commands into one pass where possible;
> finish in three sentences: what you did, the current state, and what the user still needs to do.

## 0. Probe and back up

Find the profile that contains `dsh-ide-window` (default `desktop`; use `web` only when the user explicitly
uses the Web profile), then back up its `cordis.patch.yml`.

macOS:

```sh
DSH="$HOME/.dsh"; P=desktop
cp "$DSH/profiles/$P/cordis.patch.yml" "$DSH/profiles/$P/cordis.patch.yml.bak"
```

Windows (PowerShell):

```powershell
$DSH = "$env:USERPROFILE\.dsh"; $P = 'desktop'
Copy-Item "$DSH\profiles\$P\cordis.patch.yml" "$DSH\profiles\$P\cordis.patch.yml.bak"
```

## 1. Remove the configuration

Read `<profile>/cordis.patch.yml` and remove only the `java` entry under `config.servers` of
`@deepseek-ai/dsh-lsp-stdio`. Leave every other language under `servers` untouched. If `servers` becomes empty,
the whole `dsh-lsp-stdio` block may stay.

Do not remove the pipeline packages `@deepseek-ai/dsh-lsp` / `dsh-lsp-stdio` with it unless the user wants to
remove code navigation entirely.

## 2. Restart DSH

The configuration is read only at startup. If the current session is inside DSH, do not quit or kill the
process yourself; that would drop the connection. Only ask the user to fully quit and reopen DSH:

- macOS: `Cmd+Q` or the "Quit DeepSeek Harness" menu item;
- Windows: quit from the tray icon, or end the process in Task Manager.

## 3. Remove the server package

The Java install guide installs `dsh-lsp-java` into the per-user npm prefix by default (not globally). If a
global copy was also installed earlier, clean up both places. Remove only what exists; do not fail just
because one location is absent.

macOS:

```sh
if [ -d "$HOME/.local/lib/dsh-lsp/node_modules/dsh-lsp-java" ]; then
  npm uninstall --prefix "$HOME/.local/lib/dsh-lsp" dsh-lsp-java
fi
if npm ls -g dsh-lsp-java --depth=0 >/dev/null 2>&1; then
  npm uninstall -g dsh-lsp-java
fi
```

Windows (PowerShell):

```powershell
if (Test-Path "$env:USERPROFILE\.local\lib\dsh-lsp\node_modules\dsh-lsp-java") {
  npm.cmd uninstall --prefix "$env:USERPROFILE\.local\lib\dsh-lsp" dsh-lsp-java
}
npm.cmd ls -g dsh-lsp-java --depth=0 *> $null
if ($LASTEXITCODE -eq 0) { npm.cmd uninstall -g dsh-lsp-java }
```

The index lives at `~/.dsh/lsp-data/dsh-lsp-java`; removing it is optional and does not affect other languages.
