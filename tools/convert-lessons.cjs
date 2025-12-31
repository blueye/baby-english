#!/usr/bin/env node
/**
 * Convert lesson files to bilingual format
 * Usage: node tools/convert-lessons.js
 */

const fs = require('fs');
const path = require('path');

// Translation mappings
const translations = {
  // Titles - Fruits
  '水果 1': { en: 'Fruits 1', zh: '水果 1' },
  '水果 2': { en: 'Fruits 2', zh: '水果 2' },
  '水果 3': { en: 'Fruits 3', zh: '水果 3' },
  
  // Titles - Farm
  '农场动物 1': { en: 'Farm Animals 1', zh: '农场动物 1' },
  '农场动物 2': { en: 'Farm Animals 2', zh: '农场动物 2' },
  '农场动物 3': { en: 'Farm Animals 3', zh: '农场动物 3' },
  
  // Titles - Animals
  '小动物 1': { en: 'Animals 1', zh: '小动物 1' },
  '小动物 2': { en: 'Animals 2', zh: '小动物 2' },
  '小动物 3': { en: 'Animals 3', zh: '小动物 3' },
  '小动物 4': { en: 'Animals 4', zh: '小动物 4' },
  
  // Descriptions - Fruits
  '学习水果: apple, banana, orange': { en: 'Learn fruits: apple, banana, orange', zh: '学习水果: apple, banana, orange' },
  '学习水果: grape, watermelon, strawberry': { en: 'Learn fruits: grape, watermelon, strawberry', zh: '学习水果: grape, watermelon, strawberry' },
  '学习水果: pear, peach, mango': { en: 'Learn fruits: pear, peach, mango', zh: '学习水果: pear, peach, mango' },
  
  // Descriptions - Farm
  '学习农场动物: cow, pig, sheep': { en: 'Learn farm animals: cow, pig, sheep', zh: '学习农场动物: cow, pig, sheep' },
  '学习农场动物: horse, goat, donkey': { en: 'Learn farm animals: horse, goat, donkey', zh: '学习农场动物: horse, goat, donkey' },
  '学习农场动物: chicken, duck, rooster': { en: 'Learn farm animals: chicken, duck, rooster', zh: '学习农场动物: chicken, duck, rooster' },
  
  // Descriptions - Animals
  '学习动物: hamster (仓鼠), turtle (乌龟), goldfish (金鱼)': { en: 'Learn animals: hamster, turtle, goldfish', zh: '学习动物: hamster (仓鼠), turtle (乌龟), goldfish (金鱼)' },
  '学习动物: rabbit (兔子), parrot (鹦鹉), cat (猫)': { en: 'Learn animals: rabbit, parrot, cat', zh: '学习动物: rabbit (兔子), parrot (鹦鹉), cat (猫)' },
  '学习动物: dog (狗), fish (鱼), bird (鸟)': { en: 'Learn animals: dog, fish, bird', zh: '学习动物: dog (狗), fish (鱼), bird (鸟)' },
  '学习动物: elephant (大象), lion (狮子), monkey (猴子)': { en: 'Learn animals: elephant, lion, monkey', zh: '学习动物: elephant (大象), lion (狮子), monkey (猴子)' },
  
  // Feedback messages
  '太棒了!': { en: 'Excellent!', zh: '太棒了!' },
  '太棒了！': { en: 'Excellent!', zh: '太棒了！' },
  '正确!': { en: 'Correct!', zh: '正确!' },
  '正确！': { en: 'Correct!', zh: '正确！' },
  '很好!': { en: 'Great!', zh: '很好!' },
  '棒极了!': { en: 'Excellent!', zh: '棒极了!' },
  '非常好!': { en: 'Very good!', zh: '非常好!' },
  '再试一次!': { en: 'Try again!', zh: '再试一次!' },
  '再试一次！': { en: 'Try again!', zh: '再试一次！' },
  '再想想!': { en: 'Think again!', zh: '再想想!' },
  '再试试!': { en: 'Try again!', zh: '再试试!' },
  '加油!': { en: 'Keep going!', zh: '加油!' },
  '再听听提示~': { en: 'Listen to the hint~', zh: '再听听提示~' },
  '再听一听~': { en: 'Listen again~', zh: '再听一听~' },
  '完美!': { en: 'Perfect!', zh: '完美!' },
  '太好了!': { en: 'Great!', zh: '太好了!' },
  '发音很棒!': { en: 'Great pronunciation!', zh: '发音很棒!' },
  '继续练习!': { en: 'Keep practicing!', zh: '继续练习!' },
  '匹配成功!': { en: 'Matched!', zh: '匹配成功!' },
  '听听其他选项!': { en: 'Listen to other options!', zh: '听听其他选项!' },
  '试试其他选项!': { en: 'Try other options!', zh: '试试其他选项!' },
  '听听声音提示!': { en: 'Listen to the audio hint!', zh: '听听声音提示!' },
};

// Regex patterns for prompts
const promptPatterns = [
  { pattern: /^'点击 ([a-zA-Z]+) \([^)]+\)'$/g, replace: (match, word) => `{ en: 'Tap ${word}', zh: '点击 ${word} (${word})' }` },
  { pattern: /^点击 ([a-zA-Z]+) \([^)]+\)$/g, replace: (match, word) => `{ en: 'Tap ${word}', zh: '${match}' }` },
  { pattern: /^哪个是 ([a-zA-Z]+)\?$/g, replace: (match, word) => `{ en: 'Which is ${word}?', zh: '${match}' }` },
  { pattern: /^跟我读: ([a-zA-Z]+)$/g, replace: (match, word) => `{ en: 'Say: ${word}', zh: '${match}' }` },
  { pattern: /^把单词拖到对应的/g, replace: () => `{ en: 'Drag words to match', zh: '把单词拖到对应的' }` },
];

function convertPrompt(prompt) {
  if (typeof prompt !== 'string') return prompt;
  
  // Check direct translation first
  if (translations[prompt]) {
    return translations[prompt];
  }
  
  // Try pattern matching
  let result = prompt;
  
  // Pattern: 点击 XXX (中文)
  let match = prompt.match(/^点击 ([a-zA-Z]+) \(([^)]+)\)$/);
  if (match) {
    return { en: `Tap ${match[1]}`, zh: prompt };
  }
  
  // Pattern: 点击 XXX
  match = prompt.match(/^点击 ([a-zA-Z]+)$/);
  if (match) {
    return { en: `Tap ${match[1]}`, zh: prompt };
  }
  
  // Pattern: 哪个是 XXX?
  match = prompt.match(/^哪个是 ([a-zA-Z]+)\?$/);
  if (match) {
    return { en: `Which is ${match[1]}?`, zh: prompt };
  }
  
  // Pattern: 跟我读: XXX
  match = prompt.match(/^跟我读: ([a-zA-Z]+)$/);
  if (match) {
    return { en: `Say: ${match[1]}`, zh: prompt };
  }
  
  // Pattern: 把单词拖到...
  if (prompt.includes('把单词拖到') || prompt.includes('拖拽单词')) {
    return { en: 'Drag words to match', zh: prompt };
  }
  
  // English prompts
  if (/^[A-Za-z\s'\?\.!]+$/.test(prompt)) {
    return { en: prompt, zh: prompt };
  }
  
  // Default: return as bilingual with same text
  return { en: prompt, zh: prompt };
}

function convertFeedback(message) {
  if (typeof message !== 'string') return message;
  
  // Check direct translation
  if (translations[message]) {
    return translations[message];
  }
  
  // Pattern: "太棒了! It's a XXX!"
  let match = message.match(/^(太棒了|正确|很好|棒极了|太好了)! (.+)$/);
  if (match) {
    const prefix = translations[match[1] + '!'] || { en: 'Excellent!', zh: match[1] + '!' };
    return { en: `${prefix.en.replace('!', '')} ${match[2]}`, zh: message };
  }
  
  // Default
  return { en: message, zh: message };
}

// Process file
function processFile(filePath) {
  console.log(`Processing: ${filePath}`);
  let content = fs.readFileSync(filePath, 'utf-8');
  
  // Replace title and description
  Object.keys(translations).forEach(key => {
    const value = translations[key];
    // Match title: 'XXX'
    const titleRegex = new RegExp(`title: '${key.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}'`, 'g');
    content = content.replace(titleRegex, `title: { en: '${value.en}', zh: '${value.zh}' }`);
    
    // Match description: 'XXX'
    const descRegex = new RegExp(`description: '${key.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}'`, 'g');
    content = content.replace(descRegex, `description: { en: '${value.en}', zh: '${value.zh}' }`);
    
    // Match prompt: 'XXX'
    const promptRegex = new RegExp(`prompt: '${key.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}'`, 'g');
    content = content.replace(promptRegex, `prompt: { en: '${value.en}', zh: '${value.zh}' }`);
    
    // Match message: 'XXX'
    const messageRegex = new RegExp(`message: '${key.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}'`, 'g');
    content = content.replace(messageRegex, `message: { en: '${value.en}', zh: '${value.zh}' }`);
  });
  
  fs.writeFileSync(filePath, content);
  console.log(`Updated: ${filePath}`);
}

const lessonsDir = path.join(__dirname, '../src/data/lessons');
const files = ['fruits.ts', 'farm.ts', 'animals.ts'];

files.forEach(file => {
  processFile(path.join(lessonsDir, file));
});

console.log('\\nDone! Please manually verify the conversions.');
