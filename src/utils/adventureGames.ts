import { AdventureObservation, AdventurePackStep, AdventureSortStep } from '@/types/adventure'

export function packIsCorrect(requests: AdventurePackStep['requests'], items: string[]): boolean {
  const wanted = new Map(requests.map(item => [item.word.id, item.count]))
  const packed = new Map<string, number>()
  for (const id of items) packed.set(id, (packed.get(id) ?? 0) + 1)
  return wanted.size === packed.size && [...wanted].every(([id, count]) => packed.get(id) === count)
}

export function sortIsCorrect(items: AdventureSortStep['items'], placements: Record<string, string>): boolean {
  return Object.keys(placements).length === items.length && items.every(item => placements[item.id] === item.group)
}

export function sequenceIsCorrect(order: string[], answer: string[]): boolean {
  return order.length === answer.length && order.every((id, index) => answer[index] === id)
}

export function outfitIsCorrect(target: string[], outfit: string[]): boolean {
  return outfit.length === target.length && new Set(outfit).size === outfit.length && target.every(id => outfit.includes(id))
}

export function gameObservation(guided: boolean, modeled: boolean, mistakes: number): AdventureObservation {
  return guided || modeled || mistakes > 0 ? 'supported' : 'independent'
}
