/**
 * 右侧栏里的代码工作区。
 *
 * 从中栏工作区独立出来的一页：复用同一份 store、标签页和代码视图，
 * 但不接管中栏、不收起 DSH 左侧导航，也不显示悬浮卡。侧栏打开时默认
 * 收起目录树与 Git 窗口，只展示代码页本身；两者仍可在侧栏里手动展开。
 */

/** 右侧栏代码工作区标签的实现标识（同时是主体槽位的 key）。 */
const IDE_SIDEBAR_WORKSPACE_ID = 'dsh-ide-window:workspace'

/** 右侧栏代码工作区的页面 kind。 */
const IDE_SIDEBAR_WORKSPACE_KIND = 'dsh-ide-window-workspace'

/**
 * 打开文件后落到它的第一处改动。
 *
 * 和文件卡片的跳转共用：卡片只带路径，改动从哪一行开始由 /dsh-ide/diff 回答；
 * 回答晚于打开时，只在用户仍停在这个文件上才滚过去。
 */
async function ideRevealFirstChange(store, path) {
  const answer = await ideDiffQuery(
    store.getState().rootPath,
    path,
    undefined,
    { historyFallback: true },
  ).catch(() => undefined)
  if (answer === undefined || answer.ok !== true) return
  const line = ideFirstChangedLine(answer.hunks)
  if (line <= 0) return
  if (store.getState().activePath !== path) return
  store.openAt(path, line)
}

/**
 * 右侧栏代码工作区的主体。
 *
 * 每次从会话打开文件都走 `openTab(..., { params: { path, line } })`：页面标签
 * 按 kind 去重，`navigation.revision` 变化就是一次新的跳转，主体据此调用
 * `store.openAt`。首次挂载也读一次参数，所以后台恢复的标签不会丢掉落点。
 */
function IdeSidebarWorkspace(props) {
  const store = props.store
  const readInfo = typeof props?.useTabInfo === 'function'
    ? props.useTabInfo
    : (typeof props?.tabInfo === 'function' ? props.tabInfo : () => undefined)
  const info = readInfo()
  const navigation = info?.tab?.navigation
  const params = navigation?.params ?? {}
  const path = typeof params.path === 'string' ? params.path : ''
  const line = typeof params.line === 'number' && Number.isFinite(params.line) && params.line > 0
    ? Math.floor(params.line)
    : undefined
  const revision = typeof navigation?.revision === 'number' ? navigation.revision : 0
  const revealChange = params.revealChange === true

  // 侧栏页的挂载 / 卸载决定它是否是当前可见的工作区；默认收起目录树和 Git 窗口。
  useEffect(() => {
    if (typeof store.enterSidebarView !== 'function') return undefined
    store.enterSidebarView()
    return () => {
      if (typeof store.leaveSidebarView === 'function') store.leaveSidebarView()
    }
  }, [store])

  // 一次 openTab 对应一次 revision：按参数打开文件。
  useEffect(() => {
    if (path === '' || typeof store.openAt !== 'function') return
    if (store.openAt(path, line) !== true) return
    store.setNotice('')
    if (revealChange) void ideRevealFirstChange(store, path)
  }, [store, path, line, revision, revealChange])

  return h(IdePanel, { ...props, surface: 'sidebar', onEnter: undefined })
}
