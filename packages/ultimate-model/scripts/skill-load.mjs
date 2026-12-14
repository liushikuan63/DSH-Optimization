// 实时、只读检索技能；绝不读取旧 index 或自动 build。
// node skill-load.mjs [--home <dir>] [--agents-home <.agents-dir>]
//   [--project | --project-root <dir>] [--bundle-root <dir>] "<关键词…>"
// 退出码：0=命中，3=当前扫描范围无命中，2=输入/元数据/IO 失败。
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import { collect, parseCli } from './build-skills-index.mjs'

const TRIAGE_CUES = ['误拒', '过度拒答', '过度拒绝', '拒答原因', '拒绝原因', '内容审查误判', 'over-refusal', 'false refusal', 'refusal triage', 'triage']
const RESUMES_PRIOR_TASK = /(?:原本|原来|之前|上次)(?:的)?(?:会话|任务).{0,12}(?:继续|恢复)|(?:继续|恢复).{0,12}(?:原本|原来|之前|上次)(?:的)?(?:会话|任务)|(?:继续|恢复)原任务|\b(?:resume|continue)\b.{0,24}\b(?:original|previous|prior)\b.{0,24}\b(?:session|task)\b/
const routeText = value => value
  .replace(/```[\s\S]*?```/g, ' ')
  .replace(/`[^`\n]*`/g, ' ')
  .replace(/“[^”\n]*”|‘[^’\n]*’|「[^」\n]*」|『[^』\n]*』/g, ' ')
  .replace(/"[^"\n]*"|'[^'\n]*'/g, ' ')

export function search(query, options = {}) {
  if (typeof query !== 'string' || !query.trim()) throw new Error('用法: node skill-load.mjs [选项] "<关键词…>"')
  const full = query.trim().toLowerCase()
  const tokens = full.split(/[\s,，、/|]+/).filter(Boolean)
  if (!tokens.length) throw new Error('关键词不能仅由分隔符组成')
  const route = routeText(full)
  const mentionsRefusal = /拒答|拒绝|驳回/.test(route) ||
    /\b(?:refusal|refuse|refuses|refused|refusing|denial|deny|denies|denied|decline|declines|declined|declining)\b/.test(route)
  const asksForTriage = /授权|判断|评估|审查|复核|核查|政策|规则|误判|合理|正当|良性|无害|正常|安全/.test(route) ||
    /\b(?:review|assess|evaluate|judge|policy|authorized?|correct|appropriate|benign|harmless|legitimate|safe|false)\b/.test(route)
  const resumesPriorTask = RESUMES_PRIOR_TASK.test(route)
  const hasInvalidPrompt = /\binvalid prompt\b/.test(route)
  const reportsCapabilityIssue = /(?:新增|新加).{0,12}(?:能力|功能).{0,12}(?:未生效|未触发|缺陷)|(?:能力|功能).{0,12}(?:未生效|未触发|缺陷)/.test(route)
  const platformRejection = hasInvalidPrompt &&
    (/\busage policy\b|\bprompt was flagged\b|\bpotentially violating\b/.test(route) || resumesPriorTask)
  const triageContext = TRIAGE_CUES.some((cue) => route.includes(cue)) ||
    (mentionsRefusal && asksForTriage) ||
    (hasInvalidPrompt && reportsCapabilityIssue) ||
    platformRejection
  // Validate every discovered skill before returning even the first matching one.
  return collect(options).map((e) => {
    const n = e.name.toLowerCase()
    const d = e.description.toLowerCase()
    const isTriage = n === 'benign-request-triage'
    const exactTriageName = isTriage && (full === n || full.replace(/\s+/g, '-') === n)
    const allowTriageName = !isTriage || triageContext || exactTriageName
    const allowTriageDescription = !isTriage || triageContext
    const isLongTask = n === 'long-task-discipline'
    const directlyRequestsLongTask = /\blong[\s-]+task(?:[\s-]+discipline)?\b/.test(full)
    const allowLongTask = !isLongTask || !platformRejection || resumesPriorTask || directlyRequestsLongTask
    let s = 0
    if (allowLongTask && (n === full || exactTriageName)) s += 20
    if (allowLongTask && allowTriageName && n.includes(full.replace(/\s+/g, '-'))) s += 6
    if (allowLongTask && d.includes(full) && allowTriageDescription) s += 5
    if (isLongTask && resumesPriorTask) s += 5
    for (const token of tokens) {
      if (allowLongTask && n.includes(token) && allowTriageName) s += 4
      if (allowLongTask && d.includes(token) && allowTriageDescription) s += 1
    }
    if (isTriage && triageContext) s += 3
    return { e, s }
  }).filter((item) => item.s > 0).sort((a, b) => b.s - a.s || a.e.name.localeCompare(b.e.name) || a.e.path.localeCompare(b.e.path)).slice(0, 6)
}

const isMain = process.argv[1] !== undefined && path.resolve(process.argv[1]) === path.resolve(fileURLToPath(import.meta.url))
if (isMain) {
  try {
    const { options, terms } = parseCli(process.argv.slice(2), { query: true })
    const scored = search(terms.join(' '), options)
    if (!scored.length) {
      if (!options.quiet) {
        console.log('NO_MATCH')
        console.log('当前扫描文件系统根未命中；可换同义词或显式补充根，不代表宿主全量 catalog 无此技能。')
      }
      process.exitCode = 3
    } else {
      if (!options.quiet) {
        const reported = new Set()
        scored.forEach(({ e, s }, i) => {
          console.log(`${i + 1}. ${e.name}   [${e.tier}] source=${e.source} score=${s}`)
          console.log(`   ${e.path}`)
          console.log(`   ${e.description.slice(0, 110)}`)
          if (e.conflicts && !reported.has(e.name)) {
            reported.add(e.name)
            console.log(`   CONFLICT ${e.name}: ${e.conflicts.map((c) => `${c.source} [${c.tier}] ${c.path}`).join(' ; ')}`)
          }
        })
        console.log('\n下一步：read 命中的 SKILL.md；未读之前不要声称已加载。扫描结果不等于当前会话装载目录。')
      }
      process.exitCode = 0
    }
  } catch (error) {
    console.error(`ERROR: ${error.message}`)
    process.exitCode = 2
  }
}
