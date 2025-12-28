/**
 * Array utility functions
 */

/**
 * Shuffles an array using Fisher-Yates algorithm
 * Returns a new array without modifying the original
 * 
 * @param array - The array to shuffle
 * @returns A new shuffled array
 */
export function shuffleArray<T>(array: T[]): T[] {
  const newArray = [...array]
  for (let i = newArray.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [newArray[i], newArray[j]] = [newArray[j], newArray[i]]
  }
  return newArray
}

/**
 * Randomly picks N items from an array without replacement
 * 
 * @param array - The array to pick from
 * @param count - Number of items to pick
 * @returns A new array with the picked items
 */
export function pickRandomItems<T>(array: T[], count: number): T[] {
  const shuffled = shuffleArray(array)
  return shuffled.slice(0, Math.min(count, array.length))
}
