import { AdventureRecord, AdventureResponse, AdventureSkill, AdventureTheme } from '@/types/adventure'

export function adventureDay(date = new Date()): string {
  return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}-${String(date.getDate()).padStart(2, '0')}`
}

const calendarDay = (key: string) => Date.parse(`${key}T00:00:00Z`) / 86_400_000

export function adventureReviews(themes: AdventureTheme[], records: AdventureRecord[], today = adventureDay()) {
  return themes.flatMap(theme => theme.lessons.flatMap(lesson => {
    const days = [...new Set(records.filter(record => record.lessonId === lesson.id).map(record => adventureDay(new Date(record.completedAt))))].sort()
    const lastDay = days[days.length - 1]
    if (!lastDay) return []
    const interval = [1, 3, 7][Math.min(days.length - 1, 2)]
    const overdue = calendarDay(today) - calendarDay(lastDay) - interval
    return overdue >= 0 ? [{ theme, lesson, overdue }] : []
  })).sort((a, b) => b.overdue - a.overdue)
}

export function adventureSummary(responses: AdventureResponse[]) {
  return (['listening', 'understanding', 'speaking', 'transfer'] as AdventureSkill[]).map(skill => {
    const items = responses.filter(response => response.skill === skill)
    return {
      skill,
      independent: items.filter(item => item.observation === 'independent').length,
      supported: items.filter(item => item.observation === 'supported').length,
      participated: items.filter(item => item.observation === 'participated').length,
      unobserved: items.filter(item => item.observation === 'unobserved').length,
      later: items.filter(item => item.observation === 'later').length,
    }
  })
}
