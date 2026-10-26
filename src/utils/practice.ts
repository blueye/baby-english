/**
 * Phonics practice record
 *
 * Stars stay as encouragement; this record is for the parent. Each finished lesson
 * adds one entry that tallies, per skill, how many items the child did right first
 * time without help and how many hints were used. Guided stages model the answer,
 * so they are not counted. A skill counts as secure only when it holds up on a
 * later day, not just right after it was taught.
 */

import { LessonStage, PhonicsSkill, PracticeRecord, SkillTally, StageResult } from '@/types'

export const PHONICS_SKILLS: PhonicsSkill[] = ['sounds', 'blending', 'segmenting', 'spelling']

/** Recent performance is judged on the latest days a skill was practiced */
const RECENT_DAYS = 2
const SECURE_RATE = 0.8
const SECURE_ITEMS = 6
/** A secure skill is still worth a look after this many days */
const REFRESH_DAYS = 7

export function localDate(date = new Date()): string {
  const pad = (n: number) => String(n).padStart(2, '0')
  return `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}`
}

const emptyTally = (): SkillTally => ({ items: 0, independent: 0, hints: 0 })

function add(tally: SkillTally, result: StageResult) {
  tally.items += 1
  tally.hints += result.hints
  if (result.mistakes === 0 && result.hints === 0) tally.independent += 1
}

export function practiceRecord(lessonId: string, stages: LessonStage[], results: StageResult[], date = localDate()): PracticeRecord | null {
  const skills: Partial<Record<PhonicsSkill, SkillTally>> = {}
  let unseen: SkillTally | undefined
  for (const result of results) {
    const stage = stages.find((item) => item.id === result.stageId)
    if (!stage?.skill || stage.mode === 'guided') continue
    add((skills[stage.skill] ??= emptyTally()), result)
    if (stage.unseen) add((unseen ??= emptyTally()), result)
  }
  if (!Object.keys(skills).length) return null
  return { lessonId, date, skills, ...(unseen ? { unseen } : {}) }
}

export type SkillStatus = 'new' | 'learning' | 'secure'

export interface SkillMastery extends SkillTally {
  /** Different days the skill was practiced */
  days: number
  lastDate?: string
  status: SkillStatus
  /** Worth practicing again today */
  review: boolean
}

const daysBetween = (from: string, to: string) => Math.round((Date.parse(to) - Date.parse(from)) / 86_400_000)

function sum(tallies: SkillTally[]): SkillTally {
  return tallies.reduce((total, tally) => ({ items: total.items + tally.items, independent: total.independent + tally.independent, hints: total.hints + tally.hints }), emptyTally())
}

/** records of one unit (lesson ids s1-{unitId}-{n}) summed per skill */
export function unitMastery(records: PracticeRecord[], unitId: string, today = localDate()): { skills: Record<PhonicsSkill, SkillMastery>; unseen?: SkillTally & { date: string } } {
  const unit = records.filter((record) => record.lessonId.includes(`-${unitId}-`))
  const skills = {} as Record<PhonicsSkill, SkillMastery>
  for (const skill of PHONICS_SKILLS) {
    const byDate = new Map<string, SkillTally[]>()
    for (const record of unit) {
      const tally = record.skills[skill]
      if (tally) byDate.set(record.date, [...(byDate.get(record.date) ?? []), tally])
    }
    const dates = [...byDate.keys()].sort()
    const recent = sum(dates.slice(-RECENT_DAYS).flatMap((date) => byDate.get(date) ?? []))
    const lastDate = dates[dates.length - 1]
    const last = lastDate ? sum(byDate.get(lastDate) ?? []) : emptyTally()
    const rate = (tally: SkillTally) => (tally.items ? tally.independent / tally.items : 0)
    const status: SkillStatus = !dates.length
      ? 'new'
      : dates.length >= 2 && recent.items >= SECURE_ITEMS && rate(recent) >= SECURE_RATE && rate(last) >= SECURE_RATE
        ? 'secure'
        : 'learning'
    const review = !!lastDate && lastDate < today && (status === 'learning' || daysBetween(lastDate, today) >= REFRESH_DAYS)
    skills[skill] = { ...recent, days: dates.length, lastDate, status, review }
  }
  const checks = unit.filter((record) => record.unseen)
  const latest = checks[checks.length - 1]
  return { skills, ...(latest?.unseen ? { unseen: { ...latest.unseen, date: latest.date } } : {}) }
}
