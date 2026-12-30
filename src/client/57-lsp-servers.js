/**
 * 语言服务目录：设置页里「语言服务」那一段，以及「点了没有服务的语言」时的引导。
 *
 * 每个条目描述「一个服务器能覆盖的语言」：许可、启动方式、扩展名映射，以及
 * 接线用的 `servers` 片段。通用安装/卸载引导来自 `docs/guides/lsp-install.md`
 * 与 `docs/guides/lsp-remove.md`；PHP 走自己的 `lsp-php-install.md`（都是构建时
 * 内联成 `IDE_GUIDES`），这里只做占位符替换——
 * 引导是给 AI 读的，必须能独立完成「装包 → 改 cordis.patch.yml → 重启 DSH」。
 */
const IDE_LSP_SERVERS = [
  {
    id: 'php',
    languages: 'PHP',
    langs: ['php'],
    server: 'dsh-lsp-php',
    license: 'MIT',
    start: 'dsh-lsp-php --stdio',
    install: 'npm install -g dsh-lsp-php',
    remove: 'npm uninstall -g dsh-lsp-php',
    probe: 'npm ls -g dsh-lsp-php --depth=0',
    exts: '.php .phtml',
    extHint: '.php',
    bin: 'dsh-lsp-php',
    yaml: [
      'php:',
      '  command: <node>',
      "  args: ['<prefix>/dsh-lsp-php/bin/dsh-lsp-php.mjs', '--stdio']",
      '  extensionToLanguage:',
      "    '.php': php",
      "    '.phtml': php",
    ].join('\n'),
    guide: 'lsp-php-install',
    noteKey: 'lspNotePhp',
  },
  {
    id: 'typescript',
    languages: 'TypeScript / JavaScript',
    langs: ['ts', 'js'],
    server: 'typescript-language-server',
    license: 'Apache-2.0',
    start: 'typescript-language-server --stdio',
    install: 'npm install -g typescript@6 typescript-language-server',
    remove: 'npm uninstall -g typescript typescript-language-server',
    probe: 'typescript-language-server --version && tsc --version',
    exts: '.ts .tsx .js .jsx .mjs .cjs',
    extHint: '.ts / .tsx / .js',
    bin: 'typescript-language-server',
    yaml: [
      'typescript:',
      '  command: <node>',
      "  args: ['<prefix>/typescript-language-server/lib/cli.mjs', '--stdio']",
      '  initializationOptions:',
      '    tsserver:',
      "      path: '<prefix>/typescript/lib/tsserver.js'",
      '  extensionToLanguage:',
      "    '.ts': typescript",
      "    '.tsx': typescriptreact",
      "    '.js': javascript",
      "    '.jsx': javascriptreact",
      "    '.mjs': javascript",
      "    '.cjs': javascript",
    ].join('\n'),
    noteKey: 'lspNoteTypescript',
  },
  {
    id: 'kotlin',
    languages: 'Kotlin',
    langs: ['kotlin'],
    server: 'dsh-lsp-kotlin',
    license: 'MIT',
    start: 'dsh-lsp-kotlin --stdio',
    install: 'npm install -g dsh-lsp-kotlin',
    remove: 'npm uninstall -g dsh-lsp-kotlin',
    probe: 'npm ls -g dsh-lsp-kotlin --depth=0',
    exts: '.kt .kts',
    extHint: '.kt / .kts',
    bin: 'dsh-lsp-kotlin',
    yaml: [
      'kotlin:',
      '  command: <node>',
      "  args: ['<prefix>/dsh-lsp-kotlin/bin/dsh-lsp-kotlin.mjs', '--stdio']",
      '  extensionToLanguage:',
      "    '.kt': kotlin",
      "    '.kts': kotlin",
    ].join('\n'),
    noteKey: 'lspNoteKotlin',
  },
  {
    id: 'python',
    languages: 'Python',
    langs: ['py'],
    server: 'pyright',
    license: 'MIT',
    start: 'pyright-langserver --stdio',
    install: 'npm install -g pyright',
    remove: 'npm uninstall -g pyright',
    probe: 'pyright --version',
    exts: '.py .pyi',
    extHint: '.py',
    bin: 'pyright-langserver',
    yaml: [
      'python:',
      '  command: <node>',
      "  args: ['<prefix>/pyright/dist/pyright-langserver.js', '--stdio']",
      '  extensionToLanguage:',
      "    '.py': python",
      "    '.pyi': python",
    ].join('\n'),
    noteKey: 'lspNotePython',
  },
  {
    id: 'go',
    languages: 'Go',
    langs: ['go'],
    server: 'gopls',
    license: 'BSD-3-Clause',
    start: 'gopls',
    install: 'go install golang.org/x/tools/gopls@latest',
    remove: 'rm -f "$(go env GOPATH)/bin/gopls"',
    probe: 'gopls version',
    exts: '.go',
    extHint: '.go',
    bin: 'gopls',
    yaml: [
      'go:',
      '  command: gopls',
      '  args: []',
      '  extensionToLanguage:',
      "    '.go': go",
    ].join('\n'),
    noteKey: 'lspNoteGo',
  },
  {
    id: 'cpp',
    languages: 'C / C++',
    langs: ['c', 'cpp'],
    server: 'clangd',
    license: 'Apache-2.0 (LLVM exception)',
    start: 'clangd --background-index',
    installKey: 'lspInstallCpp',
    removeKey: 'lspRemoveCpp',
    probe: 'clangd --version',
    exts: '.c .h .cpp .cc .cxx .hpp',
    extHint: '.c / .cpp',
    bin: 'clangd',
    yaml: [
      'cpp:',
      '  command: clangd',
      "  args: ['--background-index']",
      '  extensionToLanguage:',
      "    '.c': c",
      "    '.h': c",
      "    '.cpp': cpp",
      "    '.cc': cpp",
      "    '.cxx': cpp",
      "    '.hpp': cpp",
    ].join('\n'),
    noteKey: 'lspNoteCpp',
  },
  {
    id: 'shell',
    languages: 'Shell',
    langs: ['sh'],
    server: 'bash-language-server',
    license: 'MIT',
    start: 'bash-language-server start',
    install: 'npm install -g bash-language-server',
    remove: 'npm uninstall -g bash-language-server',
    probe: 'bash-language-server --version',
    exts: '.sh .bash .zsh',
    extHint: '.sh',
    bin: 'bash-language-server',
    yaml: [
      'shell:',
      '  command: <node>',
      "  args: ['<prefix>/bash-language-server/out/server.js', '--stdio']",
      '  extensionToLanguage:',
      "    '.sh': shellscript",
      "    '.bash': shellscript",
      "    '.zsh': shellscript",
    ].join('\n'),
    noteKey: 'lspNoteShell',
  },
  {
    id: 'sql',
    languages: 'SQL',
    langs: ['sql'],
    server: 'sqls',
    license: 'MIT',
    start: 'sqls',
    install: 'go install github.com/sqls-server/sqls@latest',
    remove: 'rm -f "$(go env GOPATH)/bin/sqls"',
    probe: 'sqls --version',
    exts: '.sql',
    extHint: '.sql',
    bin: 'sqls',
    yaml: [
      'sql:',
      '  command: sqls',
      '  args: []',
      '  extensionToLanguage:',
      "    '.sql': sql",
    ].join('\n'),
    noteKey: 'lspNoteSql',
  },
  {
    id: 'data',
    languages: 'JSON / HTML / CSS',
    langs: ['json', 'html', 'css'],
    server: 'vscode-langservers-extracted',
    license: 'MIT',
    start: 'vscode-json-language-server --stdio',
    install: 'npm install -g vscode-langservers-extracted',
    remove: 'npm uninstall -g vscode-langservers-extracted',
    probe: 'vscode-json-language-server --version',
    exts: '.json .jsonc .html .htm .css .scss .less',
    extHint: '.json / .html / .css',
    bin: 'vscode-json-language-server',
    serverIds: ['json', 'html', 'css'],
    yaml: [
      'json:',
      '  command: <node>',
      "  args: ['<prefix>/vscode-langservers-extracted/bin/vscode-json-language-server', '--stdio']",
      '  extensionToLanguage:',
      "    '.json': json",
      "    '.jsonc': jsonc",
      'html:',
      '  command: <node>',
      "  args: ['<prefix>/vscode-langservers-extracted/bin/vscode-html-language-server', '--stdio']",
      '  extensionToLanguage:',
      "    '.html': html",
      "    '.htm': html",
      'css:',
      '  command: <node>',
      "  args: ['<prefix>/vscode-langservers-extracted/bin/vscode-css-language-server', '--stdio']",
      '  extensionToLanguage:',
      "    '.css': css",
      "    '.scss': scss",
      "    '.less': less",
    ].join('\n'),
    noteKey: 'lspNoteData',
  },
]

/**
 * Java 在设置页单独占第一行（不在通用目录里），但卸载引导复用目录条目的
 * 复制/查看流程，所以这里补一份引导用的条目描述。
 */
const IDE_JAVA_LSP_ENTRY = {
  id: 'java',
  languages: 'Java',
  langs: ['java'],
  server: 'dsh-lsp-java',
  license: 'MIT',
  start: 'dsh-lsp-java --stdio',
  exts: '.java',
  extHint: '.java',
  bin: 'dsh-lsp-java',
  guide: 'navigation',
  // 卸载引导不使用这份片段，但共用 ideLspGuide 时它会参与占位符替换。
  yaml: '',
  removeGuide: 'lsp-java-remove',
}

/**
 * 支持版本检查与一键更新的语言服务，顺序与宿主白名单一致。
 * 它们都是 npm 上的 dsh-lsp-* 服务；目录里的其他服务器仍走手动安装。
 */
const IDE_LSP_UPDATE_PACKAGES = [
  'dsh-lsp-java',
  'dsh-lsp-php',
  'dsh-lsp-kotlin',
  'typescript-language-server',
  'pyright',
  'bash-language-server',
  'vscode-langservers-extracted',
]
/** 进入工作区时自动提示更新的仍是原来的 Java / PHP / Kotlin，避免第一次进入就发太多 registry 请求。 */
const IDE_LSP_UPDATE_NOTICE_PACKAGES = ['dsh-lsp-java', 'dsh-lsp-php', 'dsh-lsp-kotlin']

/** 用一个语言 id 找它对应的服务器条目。 */
function ideLspServerOfLang(lang) {
  if (typeof lang !== 'string' || lang === '') return undefined
  return IDE_LSP_SERVERS.find((entry) => entry.langs.includes(lang))
}

/**
 * 这次失败是不是「没有服务器处理这个扩展名」。
 *
 * 宿主把 `LspError` 的 code 原样透传：整个 seam 没挂载是 `lsp-unavailable`
 * （引导页负责），而「有 seam、但没 provider 接这个文件」是 `LSP_UNAVAILABLE`，
 * 后者的 message 以 `no LSP provider handles` 开头。browse 只回传 code 字符串，
 * 没有 message，这时按 code 认。
 */
function ideLspNoProvider(failure) {
  // browse 把多次失败折成一行文字（`LSP_UNAVAILABLE — …`），跳转失败则是
  // 一个带 code/detail 的 Error：两种形状都要认。
  if (typeof failure === 'string') return /^LSP_UNAVAILABLE\b/.test(failure)
  const code = typeof failure?.code === 'string' ? failure.code : ''
  if (code !== 'LSP_UNAVAILABLE') return false
  const detail = String(failure?.detail ?? failure?.message ?? '')
  return detail === '' || /no LSP provider/i.test(detail)
}

/**
 * 把一次「没有服务」的失败变成设置引导：记下状态并返回条目。
 *
 * 只对目录里有的语言返回条目；其它语言维持原来的提示（不假装支持）。
 */
function ideLspSetupHint(store, path, failure) {
  if (!ideLspNoProvider(failure)) return undefined
  const lang = ideLangOf(path)
  const entry = ideLspServerOfLang(lang)
  if (entry === undefined) return undefined
  if (store !== undefined) store.setLspKnown(lang, 'missing')
  return entry
}

/**
 * 条目里随语言变化的字段。
 *
 * 命令、扩展名这类是技术标识，两种语言一样；说明与按系统写的安装步骤是给人读
 * 的文案，放在字典里（`noteKey` / `installKey` / `removeKey`），随 DSH 的语言
 * 设置切换。
 */
function ideLspGuideField(entry, field, translate) {
  const key = entry[`${field}Key`]
  if (typeof entry[field] === 'string') return entry[field]
  if (typeof key === 'string') return translate(key)
  return ''
}

/** 引导占位符替换：<node>/<prefix> 用文字说明，不让 AI 照着占位符原样抄。 */
function ideLspGuide(entry, action, tr) {
  const translate = typeof tr === 'function' ? tr : (key) => key
  const guideId = action === 'remove'
    ? (typeof entry.removeGuide === 'string' ? entry.removeGuide : 'lsp-remove')
    : (typeof entry.guide === 'string' ? entry.guide : 'lsp-install')
  const template = ideGuideText(guideId)
  if (template === '') return ''
  const serverId = (entry.serverIds ?? [entry.id]).join(translate('lspServerIdJoin'))
  return template
    .replaceAll('{{LANGUAGE}}', entry.languages)
    .replaceAll('{{SERVER}}', entry.server)
    .replaceAll('{{LICENSE}}', entry.license)
    .replaceAll('{{START}}', entry.start)
    .replaceAll('{{INSTALL}}', ideLspGuideField(entry, 'install', translate))
    .replaceAll('{{REMOVE}}', ideLspGuideField(entry, 'remove', translate))
    .replaceAll('{{PROBE}}', entry.probe)
    .replaceAll('{{BIN}}', entry.bin)
    .replaceAll('{{EXTS}}', entry.exts)
    .replaceAll('{{EXT_HINT}}', entry.extHint)
    .replaceAll('{{SERVER_ID}}', serverId)
    // `<prefix>` 是 npm 的**包目录**（`npm root -g`），不是 `npm prefix -g`：
    // 写成「全局前缀」会让 AI 拼出 `<prefix>/xxx` 这种少一层 lib/node_modules 的路径。
    .replaceAll('{{SERVER_YAML}}', entry.yaml
      .replaceAll('<node>', translate('lspPlaceholderNode'))
      .replaceAll('<prefix>', translate('lspPlaceholderPrefix')))
    .replaceAll('{{NOTE}}', ideLspGuideField(entry, 'note', translate))
}

/**
 * 条目在设置页的状态。
 *
 * 两个来源，缺一不可：
 *  - `known`：真实查询学来的（`ok` 查通过、`missing` 宿主说没人接这个扩展名）；
 *  - `detected`：宿主对命令做的文件系统检查（`found`），回答「装了没」。
 *
 * 优先级按「用户下一步该做什么」排：已经能用（ok）> 命令不在（absent，去装）
 * > 装了但 DSH 没接（missing，去改配置）> 命令在、还没查过（installed）
 * > 什么都不知道（''）。
 */
function ideLspStateOf(entry, known, detected) {
  const states = entry.langs.map((lang) => (known ?? {})[lang]).filter((value) => value !== undefined)
  if (states.includes('ok')) return 'ok'
  const probe = (detected ?? {})[entry.id]
  const found = probe !== undefined && typeof probe.found === 'boolean' ? probe.found : undefined
  if (found === false) return 'absent'
  if (states.length > 0 && states.every((value) => value === 'missing')) return 'missing'
  if (found === true) return 'installed'
  return ''
}

/** 版本查询的应答确实属于所问的 npm 包时才返回 value，否则当作旧宿主/串包丢弃。 */
function ideLspUpdateReplyOf(packageName, result) {
  if (result?.ok !== true) return null
  const value = result.value ?? {}
  return value.package === packageName ? value : null
}

/** 问宿主：本机装的语言服务是哪个版本、npm 上最新是哪个；`update` 会就地升级。 */
async function ideLspUpdateQuery(action, packageName = 'dsh-lsp-java') {
  const base = typeof document !== 'undefined' && typeof document.baseURI === 'string'
    ? document.baseURI
    : 'http://dsh.internal/'
  try {
    const response = await fetch(new URL('dsh-ide/lsp-update', base).href, {
      method: 'POST',
      headers: { 'content-type': 'application/json' },
      body: JSON.stringify(ideSessionBody({ action, package: packageName })),
    })
    const parsed = await response.json().catch(() => null)
    if (parsed === null) return { ok: false, error: `http-${response.status}` }
    if (parsed.ok !== true) {
      return {
        ok: false,
        error: parsed.error?.message ?? parsed.error?.code ?? 'failed',
        // 宿主回的是语言无关的诊断信息；按 code 在界面上翻成当前语言。
        code: typeof parsed.error?.code === 'string' ? parsed.error.code : '',
        details: parsed.error?.details ?? {},
        // 升级失败时宿主会把实际执行的命令带回来，界面要能让用户直接复制。
        command: typeof parsed.error?.command === 'string' ? parsed.error.command : '',
      }
    }
    return { ok: true, value: parsed.value ?? {} }
  } catch (error) {
    return { ok: false, error: error instanceof Error && error.message === 'network' ? 'network' : 'network' }
  }
}

/**
 * 问宿主：这些语言服务器的命令在本机装了没。
 *
 * 只查 PATH（外加几个常见的全局 bin 目录），不执行任何命令——一执行就等于
 * 把服务器拉起来建索引，那不是「检测」该干的事。
 */
async function ideLspDetectQuery(entries) {
  const base = typeof document !== 'undefined' && typeof document.baseURI === 'string'
    ? document.baseURI
    : 'http://dsh.internal/'
  const bins = (Array.isArray(entries) ? entries : [])
    .filter((entry) => typeof entry?.bin === 'string' && entry.bin !== '')
    .map((entry) => ({ id: entry.id, bin: entry.bin }))
  if (bins.length === 0) return { ok: true, value: {} }
  try {
    const response = await fetch(new URL('dsh-ide/lsp-detect', base).href, {
      method: 'POST',
      headers: { 'content-type': 'application/json' },
      body: JSON.stringify(ideSessionBody({ bins })),
    })
    const parsed = await response.json().catch(() => null)
    if (parsed === null) return { ok: false, error: `http-${response.status}` }
    if (parsed.ok !== true) return { ok: false, error: parsed.error?.code ?? 'failed' }
    const results = {}
    for (const row of parsed.value?.results ?? []) {
      if (typeof row?.id !== 'string') continue
      results[row.id] = { found: row.found === true, path: typeof row.path === 'string' ? row.path : '' }
    }
    return { ok: true, value: results }
  } catch (error) {
    return { ok: false, error: error instanceof Error ? error.message : 'network' }
  }
}

/**
 * 宿主失败码 → 当前语言的说明。
 *
 * 存的是 code 而不是句子，同一个失败在中英文界面都能读；未知的 code 用宿主原文。
 */
function ideLspUpdateErrorText(result, tr, packageName = 'dsh-lsp-java') {
  if (result?.code === 'lsp-not-installed') return tr('settingsLspNotInstalled', { package: packageName })
  if (result?.code === 'lsp-update-stale') {
    return tr('settingsLspUpdateStale', {
      to: String(result.details?.to ?? ''),
      latest: String(result.details?.latest ?? ''),
    })
  }
  return String(result?.error ?? 'failed')
}

/**
 * 请宿主一键安装一个语言服务：对齐管道包、装服务器、写 profile 配置。
 * 失败时由调用方保留/展开安装引导。
 */
async function ideLspInstallQuery(language) {
  const base = typeof document !== 'undefined' && typeof document.baseURI === 'string'
    ? document.baseURI
    : 'http://dsh.internal/'
  try {
    const response = await fetch(new URL('dsh-ide/lsp-install', base).href, {
      method: 'POST',
      headers: { 'content-type': 'application/json' },
      body: JSON.stringify(ideSessionBody({ language })),
    })
    const parsed = await response.json().catch(() => null)
    if (parsed === null) return { ok: false, error: `http-${response.status}`, code: '', details: {}, command: '' }
    if (parsed.ok !== true) {
      return {
        ok: false,
        error: parsed.error?.message ?? parsed.error?.code ?? 'failed',
        code: typeof parsed.error?.code === 'string' ? parsed.error.code : '',
        details: parsed.error?.details ?? {},
        command: typeof parsed.error?.command === 'string' ? parsed.error.command : '',
      }
    }
    return { ok: true, value: parsed.value ?? {} }
  } catch (error) {
    void error
    return { ok: false, error: 'network', code: 'network', details: {}, command: '' }
  }
}

/** 一键安装的失败文案：能按宿主失败码翻的就翻，管道包失败复用已有翻译。 */
function ideLspInstallErrorText(result, tr) {
  const code = typeof result?.code === 'string' ? result.code : ''
  const message = String(result?.error ?? '').trim()
  if (code.startsWith('lsp-pipeline-')) return ideLspPipelineUpdateErrorText(result, tr)
  if (code === 'lsp-install-unsupported') return tr('lspInstallErrorUnsupported')
  if (code === 'lsp-install-layout-missing') return tr('lspInstallErrorLayout')
  if (code === 'lsp-install-runtime-missing') return tr('lspInstallErrorRuntime')
  if (code === 'lsp-install-toolchain-missing') return tr('lspInstallErrorToolchain')
  if (code === 'lsp-install-stale') return tr('lspInstallErrorStale')
  if (code === 'lsp-install-failed') {
    return message === '' ? tr('lspInstallErrorFailed') : tr('lspInstallErrorFailedDetail', { detail: message })
  }
  if (code === 'lsp-config-unavailable' || code === 'lsp-config-failed') {
    return message === '' ? tr('lspInstallErrorConfig') : tr('lspInstallErrorConfigDetail', { detail: message })
  }
  if (code === 'network') return tr('lspInstallErrorNetwork')
  return message === '' ? tr('lspInstallErrorFailed') : message
}

/** 版本行的文字：已装 → 最新 / 已是最新 / 未安装。 */
function ideLspUpdateText(status, tr) {
  if (status === null || status === undefined) return tr('settingsLspUnknown')
  if (status.installed === '') return tr('settingsLspMissing')
  if (status.latest === '') return tr('settingsLspVersionNote', { version: status.installed, note: tr('settingsLspNoNetwork') })
  if (status.updateAvailable === true) return `${status.installed} → ${status.latest}`
  return tr('settingsLspVersionNote', { version: status.installed, note: tr('settingsLspLatest') })
}

/**
 * 进入工作区时发现新版本后，贴在窗口右上角的更新提示。
 *
 * 挂载点在 `shell.overlay`，不能放进代码工作区的 `.iw-root`——面板会裁掉
 * 自己的子元素，而且只占中栏。点击主区域直接打开 设置 → 代码工作区 → 语言服务。
 */
function IdeLspUpdateToast(props) {
  const { store, onOpenLspSettings } = props
  const tr = ideTranslateOf(props)
  const state = useSyncExternalStore(store.subscribe, store.getState, store.getState)
  const [updateState, setUpdateState] = React.useState({ busy: false, updatedTo: '', error: '' })
  const notice = state.lspUpdateNotice
  const packageName = typeof notice?.package === 'string' && notice.package !== '' ? notice.package : 'dsh-lsp-java'
  React.useEffect(() => {
    setUpdateState({ busy: false, updatedTo: '', error: '' })
  }, [notice?.package, notice?.installed, notice?.latest])
  if (notice === null || notice === undefined) return null
  const installed = String(notice.installed ?? '')
  const latest = String(notice.latest ?? '')
  const updated = updateState.updatedTo !== ''
  const dismiss = () => {
    if (updateState.busy) return
    store.dismissLspUpdateNotice()
  }
  const runUpdate = async () => {
    if (updateState.busy || updated) return
    setUpdateState({ busy: true, updatedTo: '', error: '' })
    const result = await ideLspUpdateQuery('update', packageName)
    if (result?.ok === true) {
      const to = typeof result.value?.to === 'string' && result.value.to !== '' ? result.value.to : latest
      setUpdateState({ busy: false, updatedTo: to, error: '' })
      return
    }
    setUpdateState({ busy: false, updatedTo: '', error: ideLspUpdateErrorText(result, tr, packageName) })
  }
  return h('div', {
    key: 'lsp-update-toast',
    className: 'iw-lsp-update-toast',
    role: 'status',
    'aria-busy': updateState.busy ? 'true' : undefined,
    'data-dsh-theme': ideIsThemeId(state.theme) ? state.theme : undefined,
  }, [
    h('div', { key: 'head', className: 'iw-lsp-update-head' }, [
      h('button', {
        key: 'open',
        type: 'button',
        className: 'iw-lsp-update-open',
        title: tr('lspUpdateToastAction'),
        onClick: onOpenLspSettings,
      }, [
        h('span', { key: 'icon', className: 'iw-lsp-update-icon', 'aria-hidden': 'true' }, h(IdeSparkleIcon, { size: 16 })),
        h('span', { key: 'copy', className: 'iw-lsp-update-copy' }, [
          h('span', { key: 'title', className: 'iw-lsp-update-title' }, updated
            ? tr('lspUpdateToastUpdatedTitle', { package: packageName })
            : tr('lspUpdateToastTitle', { package: packageName })),
          h('span', { key: 'body', className: `iw-lsp-update-body${updated ? ' done' : ''}` }, updated
            ? `${tr('settingsLspUpdated')} ${updateState.updatedTo}`
            : tr('lspUpdateToastBody', { installed, latest })),
          h('span', { key: 'action', className: 'iw-lsp-update-action' }, tr('lspUpdateToastAction')),
        ]),
      ]),
      h('button', {
        key: 'close',
        type: 'button',
        className: 'iw-lsp-update-close',
        'aria-label': tr('lspUpdateToastClose'),
        title: tr('lspUpdateToastClose'),
        disabled: updateState.busy,
        onClick: dismiss,
      }, h(IdeCloseIcon, { size: 10 })),
    ]),
    h('div', { key: 'foot', className: 'iw-lsp-update-foot' }, [
      updateState.error === ''
        ? null
        : h('div', { key: 'error', className: 'iw-lsp-update-status failed' }, `${tr('settingsLspUpdateFailed')}: ${updateState.error}`),
      h('div', { key: 'actions', className: 'iw-lsp-update-actions' }, [
        updated
          ? null
          : h('button', {
            key: 'update',
            type: 'button',
            className: 'iw-btn iw-lsp-update-update',
            disabled: updateState.busy,
            onClick: () => void runUpdate(),
          }, updateState.busy ? tr('settingsLspUpdating') : tr('settingsLspUpdate')),
        h('button', {
          key: 'ignore',
          type: 'button',
          className: 'iw-btn',
          disabled: updateState.busy,
          onClick: dismiss,
        }, tr('lspUpdateToastIgnore')),
      ]),
    ]),
  ])
}

/** 设置里「语言服务」一整组：每行一个服务器，可展开安装/卸载引导。 */
function IdeLspServersGroup({ tr, store }) {
  const state = useSyncExternalStore(store.subscribe, store.getState, store.getState)
  const [guide, setGuide] = React.useState(null)
  const [copyState, setCopyState] = React.useState('')
  const known = state.lspKnown ?? {}
  // 命令装没装：打开设置时问一次宿主（只查 PATH 上的文件，不启动服务器）。
  // 之前这里只有「学来的」状态，于是全新环境一直停在「未检测」，用户没法判断。
  //
  // 进行中的行按 id 记，不要用一个全局布尔：点一行会让整列按钮一起变成
  // 「检测中…」再变回来，看着像「全部重查了一遍」（用户实测反馈）。
  const [detect, setDetect] = React.useState({ pending: {}, failed: false, results: {} })
  const runDetect = React.useCallback(async (entries, options) => {
    const list = Array.isArray(entries) && entries.length > 0 ? entries : IDE_LSP_SERVERS
    // 打开这一页时的自动检测是静默的：不闪按钮，状态直接落位。
    const silent = options?.silent === true
    const ids = list.map((entry) => entry.id)
    if (!silent) {
      setDetect((previous) => ({
        ...previous,
        pending: { ...previous.pending, ...Object.fromEntries(ids.map((id) => [id, true])) },
      }))
    }
    const result = await ideLspDetectQuery(list)
    setDetect((previous) => {
      const pending = { ...previous.pending }
      ids.forEach((id) => delete pending[id])
      return result.ok
        ? { pending, failed: false, results: { ...previous.results, ...result.value } }
        : { ...previous, pending, failed: true }
    })
  }, [])
  React.useEffect(() => { void runDetect(IDE_LSP_SERVERS, { silent: true }) }, [runDetect])
  // Java / PHP / Kotlin 的版本与一键更新共用一张按包名索引的状态表。
  // 打开设置页就各自查一次；PHP、Kotlin 只在检测到已安装后显示更新按钮。
  const [updates, setUpdates] = React.useState(() => Object.fromEntries(
    IDE_LSP_UPDATE_PACKAGES.map((packageName) => [packageName, {
      loading: true,
      busy: false,
      status: null,
      message: '',
      command: '',
      copied: false,
    }]),
  ))
  const patchUpdate = React.useCallback((packageName, change) => {
    setUpdates((previous) => ({
      ...previous,
      [packageName]: { ...previous[packageName], ...change(previous[packageName]) },
    }))
  }, [])
  // 语言服务的一键安装状态，按语言 id 记；失败时保留并展开该语言的安装引导。
  const [installs, setInstalls] = React.useState({})
  const installOf = (id) => installs[id] ?? { busy: false, done: false, message: '', command: '', copied: false }
  const patchInstall = React.useCallback((id, change) => {
    setInstalls((previous) => {
      const base = previous[id] ?? { busy: false, done: false, message: '', command: '', copied: false }
      return { ...previous, [id]: { ...base, ...change(base) } }
    })
  }, [])
  const checkUpdate = React.useCallback(async (packageName) => {
    patchUpdate(packageName, () => ({ loading: true }))
    const result = await ideLspUpdateQuery('status', packageName)
    const value = ideLspUpdateReplyOf(packageName, result)
    patchUpdate(packageName, (previous) => ({
      loading: false,
      status: value,
      // 成功时保留上一条（比如「已更新」），不要让刷新把它擦掉；失败才覆盖。
      message: value !== null
        ? previous.message
        : `${tr('settingsLspCheckFailed')}: ${result?.ok === true ? tr('settingsLspPackageMismatch', { package: packageName }) : ideLspUpdateErrorText(result, tr, packageName)}`,
      command: '',
      copied: false,
    }))
  }, [patchUpdate, tr])
  React.useEffect(() => {
    IDE_LSP_UPDATE_PACKAGES.forEach((packageName) => { void checkUpdate(packageName) })
  }, [checkUpdate])
  const runUpdate = async (packageName) => {
    patchUpdate(packageName, () => ({ busy: true, message: '' }))
    const result = await ideLspUpdateQuery('update', packageName)
    if (result.ok) {
      const value = result.value ?? {}
      patchUpdate(packageName, () => ({
        busy: false,
        message: `${tr('settingsLspUpdated')} ${value.to ?? ''}`,
        command: '',
        copied: false,
      }))
      void checkUpdate(packageName)
    } else {
      patchUpdate(packageName, () => ({
        busy: false,
        message: `${tr('settingsLspUpdateFailed')}: ${ideLspUpdateErrorText(result, tr, packageName)}`,
        command: result.command ?? '',
        copied: false,
      }))
    }
  }
  const updateTextOf = (packageName) => {
    const current = updates[packageName]
    if (current.status === null) return current.loading ? tr('settingsLspChecking') : tr('settingsLspUnknown')
    return ideLspUpdateText(current.status, tr)
  }
  const updateControlsOf = (packageName) => {
    const current = updates[packageName]
    return [
      current.status?.updateAvailable === true
        ? h('span', { key: 'update-available', className: 'iw-lsp-state missing' }, tr('settingsLspUpdateAvailable'))
        : null,
      h('button', {
        key: 'update-check',
        type: 'button',
        className: 'iw-btn',
        disabled: current.loading || current.busy,
        onClick: () => void checkUpdate(packageName),
      }, current.loading ? tr('settingsLspChecking') : tr('settingsLspCheck')),
      h('button', {
        key: 'update-go',
        type: 'button',
        className: 'iw-btn primary',
        disabled: current.status?.updateAvailable !== true || current.loading || current.busy,
        onClick: () => void runUpdate(packageName),
      }, current.busy ? tr('settingsLspUpdating') : tr('settingsLspUpdate')),
    ]
  }
  const updateFeedbackOf = (packageName) => {
    const current = updates[packageName]
    return [
      current.message === ''
        ? null
        : h('div', { key: 'update-message', className: 'iw-gesture-hint' }, current.message),
      // 失败时把实际执行的命令摆出来：复制到终端就能手动重跑。
      current.command === ''
        ? null
        : h('div', { key: 'update-command', className: 'iw-lsp-cmd' }, [
          h('code', { key: 'text', className: 'iw-lsp-cmd-text' }, current.command),
          h('button', {
            key: 'copy',
            type: 'button',
            className: 'iw-btn',
            onClick: () => {
              const done = ideCopyToClipboard(current.command)
              patchUpdate(packageName, () => ({ copied: done }))
            },
          }, current.copied ? tr('settingsLspCommandCopied') : tr('settingsLspCopyCommand')),
        ]),
    ]
  }
  const installFeedbackOf = (entry) => {
    const current = installOf(entry.id)
    if (current.message === '') return []
    return [
      h('div', { key: 'install-message', className: 'iw-gesture-hint' }, current.message),
      current.command === '' ? null : h('div', { key: 'install-command', className: 'iw-lsp-cmd' }, [
        h('code', { key: 'text', className: 'iw-lsp-cmd-text' }, current.command),
        h('button', {
          key: 'copy',
          type: 'button',
          className: 'iw-btn',
          onClick: () => {
            const done = ideCopyToClipboard(current.command)
            patchInstall(entry.id, () => ({ copied: done }))
          },
        }, current.copied === true ? tr('settingsLspCommandCopied') : tr('settingsLspCopyCommand')),
      ]),
    ]
  }
  const installControlsOf = (entry) => {
    const current = installOf(entry.id)
    return [
      h('button', {
        key: 'install-once',
        type: 'button',
        className: 'iw-btn primary',
        disabled: current.busy === true,
        onClick: () => void runInstall(entry),
      }, current.busy === true ? tr('lspInstallBusy') : tr('lspInstallButton')),
      h('button', {
        key: 'install-manual',
        type: 'button',
        className: 'iw-btn',
        onClick: () => openGuide(entry, 'install'),
      }, tr('lspManualInstall')),
    ]
  }
  const openGuide = (entry, action) => {
    setGuide({ id: entry.id, action })
    setCopyState('')
  }
  const copyGuide = (entry, action) => {
    const text = ideLspGuide(entry, action, tr)
    if (text === '') {
      setCopyState('failed')
      return
    }
    setCopyState(ideCopyToClipboard(`${tr('lspGuidePrefix')}\n\n${text}`) ? 'done' : 'failed')
  }
  const runInstall = async (entry) => {
    if (installOf(entry.id).busy) return
    patchInstall(entry.id, () => ({ busy: true, done: false, message: '', command: '', copied: false }))
    const result = await ideLspInstallQuery(entry.id)
    if (result.ok === true) {
      patchInstall(entry.id, () => ({ busy: false, done: true, message: tr('lspInstallSuccess'), command: '', copied: false }))
      if (guide !== null && guide.id === entry.id) setGuide(null)
      if (IDE_LSP_UPDATE_PACKAGES.includes(entry.server)) void checkUpdate(entry.server)
      void runDetect([entry])
      return
    }
    patchInstall(entry.id, () => ({
      busy: false,
      done: false,
      message: ideLspInstallErrorText(result, tr),
      command: typeof result.command === 'string' ? result.command : '',
      copied: false,
    }))
    openGuide(entry, 'install')
  }
  const rowStateOf = (entry) => {
    const status = ideLspStateOf(entry, known, detect.results)
    const hostInstalled = IDE_LSP_UPDATE_PACKAGES.includes(entry.server)
      && (updates[entry.server]?.status?.installed ?? '') !== ''
    if (hostInstalled && (status === '' || status === 'absent')) return 'installed'
    return status
  }
  const updateShownOf = (entry) => IDE_LSP_UPDATE_PACKAGES.includes(entry.server)
    && (detect.results[entry.id]?.found === true
      || (updates[entry.server]?.status?.installed ?? '') !== ''
      || rowStateOf(entry) === 'ok')
  const stateText = (entry) => {
    const status = rowStateOf(entry)
    if (status === 'ok') return tr('settingsLspOk')
    if (status === 'missing') return tr('settingsLspMissing')
    if (status === 'absent') return tr('settingsLspAbsent')
    if (status === 'installed') return tr('settingsLspInstalled')
    return tr('settingsLspUnknown')
  }
  const stateClass = (entry) => {
    const status = rowStateOf(entry)
    return `iw-lsp-state${status === '' ? ' unknown' : ` ${status}`}`
  }
  // 装了的话把解析到的路径挂在状态上，用户能一眼看出它用的是哪个副本。
  const stateTitle = (entry) => {
    const status = rowStateOf(entry)
    if (status !== 'installed' && status !== 'missing') return ''
    return detect.results[entry.id]?.path ?? updates[entry.server]?.status?.path ?? ''
  }
  const guideNodeOf = (entry) => {
    if (guide === null || guide.id !== entry.id) return null
    return h('div', { key: 'guide', className: 'iw-lsp-guide' }, [
      h('div', { key: 'actions', className: 'iw-lsp-guide-actions' }, [
        h('button', {
          key: 'copy',
          type: 'button',
          className: 'iw-btn primary',
          onClick: () => copyGuide(entry, guide.action),
        }, tr('settingsLspCopyWithAction', { copy: tr('settingsLspCopy'), action: guide.action === 'remove' ? tr('settingsLspRemove') : tr('settingsLspInstall') })),
        h('button', {
          key: 'close',
          type: 'button',
          className: 'iw-btn',
          onClick: () => { setGuide(null); setCopyState('') },
        }, tr('settingsLspClose')),
      ]),
      copyState === '' ? null : h('div', {
        key: 'status',
        className: `iw-setup-status${copyState === 'failed' ? ' failed' : ''}`,
        role: 'status',
      }, copyState === 'done' ? tr('settingsLspCopied') : tr('settingsLspCopyFailed')),
      h('textarea', {
        key: 'text',
        className: 'iw-lsp-guide-text',
        readOnly: true,
        rows: 8,
        value: `${tr('lspGuidePrefix')}\n\n${ideLspGuide(entry, guide.action, tr)}`,
        onFocus: (event) => event.target.select(),
      }),
    ])
  }
  // Java 的服务器是插件默认装的那一个：放进同一个列表，带版本检查、一键更新和已安装后的卸载入口。
  const javaUpdate = updates['dsh-lsp-java']
  const javaStatusLoaded = javaUpdate.status !== null && javaUpdate.status !== undefined
  const javaInstalled = (javaUpdate.status?.installed ?? '') !== ''
  const javaRow = h('div', { key: 'java', className: 'iw-lsp-row iw-lsp-java' }, [
    h('div', { key: 'head', className: 'iw-lsp-head' }, [
      h('span', { key: 'lang', className: 'iw-lsp-lang' }, tr('settingsLspJava')),
      h('span', {
        key: 'meta',
        className: 'iw-lsp-meta',
        title: javaUpdate.status?.path ?? '',
      }, updateTextOf('dsh-lsp-java')),
      h('div', { key: 'actions', className: 'iw-lsp-actions' }, [
        ...updateControlsOf('dsh-lsp-java'),
        ...(javaStatusLoaded && !javaInstalled ? installControlsOf(IDE_JAVA_LSP_ENTRY) : []),
        javaInstalled ? h('button', {
          key: 'remove',
          type: 'button',
          className: 'iw-btn',
          onClick: () => openGuide(IDE_JAVA_LSP_ENTRY, 'remove'),
        }, tr('settingsLspRemove')) : null,
      ]),
    ]),
    ...updateFeedbackOf('dsh-lsp-java'),
    ...installFeedbackOf(IDE_JAVA_LSP_ENTRY),
    guideNodeOf(IDE_JAVA_LSP_ENTRY),
  ])

  // 列表本体：Java 在第一行，其余按目录顺序。右栏直接用它，旧的折叠区也用它。
  const listNode = h('div', { key: 'list', className: 'iw-lsp-list' }, [
    javaRow,
    ...IDE_LSP_SERVERS.map((entry) => {
      const showUpdate = updateShownOf(entry)
      const rowState = rowStateOf(entry)
      const installed = detect.results[entry.id]?.found === true
        || rowState === 'ok' || rowState === 'installed' || rowState === 'missing'
      return h('div', {
        key: entry.id,
        className: 'iw-lsp-row',
      }, [
        h('div', { key: 'head', className: 'iw-lsp-head' }, [
          h('span', { key: 'lang', className: 'iw-lsp-lang' }, entry.languages),
          h('span', {
            key: 'meta',
            className: 'iw-lsp-meta',
            title: showUpdate ? (updates[entry.server]?.status?.path ?? '') : '',
          }, showUpdate ? updateTextOf(entry.server) : `${entry.server} · ${entry.license}`),
          h('div', { key: 'actions', className: 'iw-lsp-actions' }, [
            h('span', {
              key: 'state',
              className: stateClass(entry),
              title: stateTitle(entry),
            }, stateText(entry)),
            ...(showUpdate ? updateControlsOf(entry.server) : []),
            // 已装的服务不再需要「安装」；已经有版本检查和更新的服务也不再需要「检测」。
            showUpdate ? null : h('button', {
              key: 'detect',
              type: 'button',
              className: 'iw-btn',
              disabled: detect.pending[entry.id] === true,
              onClick: () => void runDetect([entry]),
            }, detect.pending[entry.id] === true ? tr('settingsLspDetecting') : tr('settingsLspDetect')),
            ...(installed ? [] : installControlsOf(entry)),
            h('button', {
              key: 'remove',
              type: 'button',
              className: 'iw-btn',
              onClick: () => openGuide(entry, 'remove'),
            }, tr('settingsLspRemove')),
          ]),
        ]),
        h('div', { key: 'desc', className: 'iw-lsp-desc' }, `${entry.start} · ${entry.exts}`),
        ...(showUpdate ? updateFeedbackOf(entry.server) : []),
        ...installFeedbackOf(entry),
        guideNodeOf(entry),
      ])
    }),
  ])

  // 设置页的左栏标题已经写着「语言服务」，这里直接把服务器列表铺开。
  return h('div', { key: 'lsp', className: 'iw-lsp-pane' }, [
    h('div', { key: 'hint', className: 'iw-gesture-hint' }, tr('settingsLspHint')),
    detect.failed
      ? h('div', { key: 'detect-failed', className: 'iw-gesture-hint' }, tr('settingsLspDetectFailed'))
      : null,
    listNode,
  ])
}

/**
 * 点到没有服务器的语言时弹出的安装引导。
 *
 * 和未装 LSP 的引导页同一个套路：按钮复制给 AI，复制不了就给全文手动复制——
 * 失败提示不能只写在横幅上（对话框会盖住它）。
 */
function IdeLspPromptDialog({ tr, store, state, onClose }) {
  const [copyState, setCopyState] = React.useState('')
  const [showManual, setShowManual] = React.useState(false)
  const [installState, setInstallState] = React.useState({ busy: false, done: false, error: '', command: '', copied: false })
  const [manualGuideOpen, setManualGuideOpen] = React.useState(false)
  const prompt = state.lspPrompt ?? null
  React.useEffect(() => {
    setInstallState({ busy: false, done: false, error: '', command: '', copied: false })
    setManualGuideOpen(false)
  }, [prompt?.id])
  if (prompt === null) return null
  const entry = IDE_LSP_SERVERS.find((item) => item.id === prompt.id)
  if (entry === undefined) return null
  const guide = ideLspGuide(entry, 'install', tr)
  const runInstall = () => {
    if (installState.busy === true) return
    setInstallState({ busy: true, done: false, error: '', command: '', copied: false })
    void ideLspInstallQuery(entry.id).then((result) => {
      if (result.ok === true) {
        setInstallState({ busy: false, done: true, error: '', command: '', copied: false })
        setManualGuideOpen(false)
        return
      }
      setInstallState({
        busy: false,
        done: false,
        error: ideLspInstallErrorText(result, tr),
        command: typeof result.command === 'string' ? result.command : '',
        copied: false,
      })
      setManualGuideOpen(true)
    })
  }
  const copy = () => {
    if (guide === '') {
      setCopyState('failed')
      return
    }
    setCopyState(ideCopyToClipboard(`${tr('lspGuidePrefix')}\n\n${guide}`) ? 'done' : 'failed')
  }
  const close = () => {
    setCopyState('')
    setShowManual(false)
    setInstallState({ busy: false, done: false, error: '', command: '', copied: false })
    setManualGuideOpen(false)
    onClose()
  }
  return h('div', {
    key: 'backdrop',
    className: 'iw-setup-backdrop',
    onPointerDown: close,
  }, h('div', {
    key: 'card',
    className: 'iw-setup',
    role: 'dialog',
    'aria-modal': 'true',
    'aria-label': tr('lspPromptTitle'),
    onPointerDown: (event) => event.stopPropagation(),
  }, [
    h('div', { key: 'title', className: 'iw-setup-title' }, `${tr('lspPromptTitle')}: ${entry.languages}`),
    h('div', { key: 'body', className: 'iw-setup-body' }, h('p', { key: 'p' }, tr('lspPromptBody'))),
    installState.error === '' ? null : h('div', {
      key: 'install-error',
      className: 'iw-setup-status failed',
      role: 'status',
    }, installState.error),
    installState.done === true ? h('div', {
      key: 'install-done',
      className: 'iw-setup-status success',
      role: 'status',
    }, tr('lspInstallSuccess')) : null,
    installState.command === '' ? null : h('div', { key: 'install-command', className: 'iw-lsp-cmd' }, [
      h('code', { key: 'text', className: 'iw-lsp-cmd-text' }, installState.command),
      h('button', {
        key: 'copy-command',
        type: 'button',
        className: 'iw-btn',
        onClick: () => {
          const copied = ideCopyToClipboard(installState.command)
          setInstallState((previous) => ({ ...previous, copied }))
        },
      }, installState.copied === true ? tr('settingsLspCommandCopied') : tr('settingsLspCopyCommand')),
    ]),
    // 通过「手动安装」展开原来的复制安装引导；安装失败时也会自动展开。
    manualGuideOpen ? h('ol', { key: 'steps', className: 'iw-setup-steps' }, [
      h('li', { key: 's1' }, [
        tr('lspPromptStepGuide'),
        h('div', { key: 'action', className: 'iw-setup-step-action' }, h('button', {
          key: 'copy',
          type: 'button',
          className: 'iw-btn',
          onClick: copy,
        }, tr('lspPromptCopy'))),
        copyState === '' ? null : h('div', {
          key: 'status',
          className: `iw-setup-status${copyState === 'failed' ? ' failed' : ''}`,
          role: 'status',
        }, copyState === 'done' ? tr('setupGuideCopied') : tr('setupGuideFailed')),
        copyState === 'done' && showManual !== true ? h('button', {
          key: 'show',
          type: 'button',
          className: 'iw-setup-linkish',
          onClick: () => setShowManual(true),
        }, tr('setupGuideShow')) : null,
        copyState === 'failed' || showManual === true ? h('textarea', {
          key: 'manual',
          className: 'iw-setup-manual',
          readOnly: true,
          rows: 6,
          value: `${tr('lspGuidePrefix')}\n\n${guide}`,
          onFocus: (event) => event.target.select(),
        }) : null,
      ]),
      h('li', { key: 's2' }, tr('lspPromptStepSettings')),
    ]) : null,
    h('div', { key: 'actions', className: 'iw-setup-actions' }, [
      installState.done === true ? null : h('button', {
        key: 'manual-install',
        type: 'button',
        className: 'iw-btn',
        'aria-expanded': manualGuideOpen ? 'true' : 'false',
        onClick: () => setManualGuideOpen((previous) => !previous),
      }, manualGuideOpen ? tr('lspManualInstallHide') : tr('lspManualInstall')),
      installState.done === true ? null : h('button', {
        key: 'install',
        type: 'button',
        className: 'iw-btn iw-setup-cta',
        disabled: installState.busy === true,
        'aria-busy': installState.busy === true ? 'true' : undefined,
        onClick: runInstall,
      }, installState.busy === true ? tr('lspInstallBusy') : tr('lspInstallButton')),
      h('button', { key: 'close', type: 'button', className: 'iw-btn', onClick: close }, tr('setupClose')),
    ]),
  ]))
}
