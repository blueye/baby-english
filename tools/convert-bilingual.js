#!/usr/bin/env node
/**
 * Script to convert lesson files to bilingual format
 * Run: node tools/convert-bilingual.js
 */

const fs = require('fs');
const path = require('path');

// Common translations
const translations = {
  // Feedback messages
  '太棒了!': {en: 'Excellent!', zh: '太棒了!'},
  '太棒了！': {en: 'Excellent!', zh: '太棒了！'},
  '正确!': {en: 'Correct!', zh: '正确!'},
  '正确！': {en: 'Correct!', zh: '正确！'},
  '再试一次!': {en: 'Try again!', zh: '再试一次!'},
  '再试一次！': {en: 'Try again!', zh: '再试一次！'},
  '再试试！': {en: 'Try again!', zh: '再试试！'},
  '再试试!': {en: 'Try again!', zh: '再试试!'},
  '再想想！': {en: 'Think again!', zh: '再想想！'},
  '再想想!': {en: 'Think again!', zh: '再想想!'},
  '想想看！': {en: 'Think about it!', zh: '想想看！'},
  '想想看!': {en: 'Think about it!', zh: '想想看!'},
  '完美!': {en: 'Perfect!', zh: '完美!'},
  '完美！': {en: 'Perfect!', zh: '完美！'},
  '很好！': {en: 'Great!', zh: '很好！'},
  '很好!': {en: 'Great!', zh: '很好!'},
  '发音很棒!': {en: 'Great pronunciation!', zh: '发音很棒!'},
  '发音真棒!': {en: 'Great pronunciation!', zh: '发音真棒!'},
  '发音很标准!': {en: 'Great pronunciation!', zh: '发音很标准!'},
  '继续加油!': {en: 'Keep practicing!', zh: '继续加油!'},
  '继续加油！': {en: 'Keep practicing!', zh: '继续加油！'},
  '继续练习!': {en: 'Keep practicing!', zh: '继续练习!'},
  '读得真棒!': {en: 'Great reading!', zh: '读得真棒!'},
  '加油!': {en: 'Keep going!', zh: '加油!'},
  '匹配成功!': {en: 'Matched!', zh: '匹配成功!'},
  '非常好!': {en: 'Very good!', zh: '非常好!'},
  '非常棒!': {en: 'Amazing!', zh: '非常棒!'},
  '你好!': {en: 'Hello!', zh: '你好!'},
  '再见!': {en: 'Goodbye!', zh: '再见!'},
  '请!': {en: 'Please!', zh: '请!'},
  '谢谢!': {en: 'Thank you!', zh: '谢谢!'},
  '不客气!': {en: 'You\'re welcome!', zh: '不客气!'},
  '对不起!': {en: 'Sorry!', zh: '对不起!'},
  '没关系!': {en: 'It\'s okay!', zh: '没关系!'},
  '头!': {en: 'Head!', zh: '头!'},
  '手!': {en: 'Hand!', zh: '手!'},
  '脚!': {en: 'Foot!', zh: '脚!'},
  '眼睛!': {en: 'Eye!', zh: '眼睛!'},
  '耳朵!': {en: 'Ear!', zh: '耳朵!'},
  '嘴巴!': {en: 'Mouth!', zh: '嘴巴!'},
  '鼻子!': {en: 'Nose!', zh: '鼻子!'},
  '妈妈!': {en: 'Mom!', zh: '妈妈!'},
  '爸爸!': {en: 'Dad!', zh: '爸爸!'},
  '哥哥/弟弟!': {en: 'Brother!', zh: '哥哥/弟弟!'},
  '姐姐/妹妹!': {en: 'Sister!', zh: '姐姐/妹妹!'},
  '爷爷!': {en: 'Grandpa!', zh: '爷爷!'},
  '奶奶!': {en: 'Grandma!', zh: '奶奶!'},
  '听听其他选项!': {en: 'Listen to other options!', zh: '听听其他选项!'},
  '试试其他选项!': {en: 'Try other options!', zh: '试试其他选项!'},
  '听听声音提示!': {en: 'Listen to the audio hint!', zh: '听听声音提示!'},
  '再看看！': {en: 'Look again!', zh: '再看看！'},

  // Prompts
  '拖拽单词到正确的图片':
      {en: 'Drag words to the correct pictures', zh: '拖拽单词到正确的图片'},
  '把单词拖到对应的动物':
      {en: 'Drag words to matching animals', zh: '把单词拖到对应的动物'},
  '把单词拖到对应的位置':
      {en: 'Drag words to matching positions', zh: '把单词拖到对应的位置'},

  // Titles
  '你好与再见': {en: 'Hello and Goodbye', zh: '你好与再见'},
  '礼貌用语': {en: 'Polite Words', zh: '礼貌用语'},
  '日常用语': {en: 'Daily Expressions', zh: '日常用语'},
  '我的身体': {en: 'My Body', zh: '我的身体'},
  '我的五官': {en: 'My Face', zh: '我的五官'},
  '我的家人': {en: 'My Family', zh: '我的家人'},
  '爷爷奶奶': {en: 'Grandparents', zh: '爷爷奶奶'},
  '农场动物 1': {en: 'Farm Animals 1', zh: '农场动物 1'},
  '农场动物 2': {en: 'Farm Animals 2', zh: '农场动物 2'},
  '农场动物 3': {en: 'Farm Animals 3', zh: '农场动物 3'},
  '小动物 1': {en: 'Animals 1', zh: '小动物 1'},
  '小动物 2': {en: 'Animals 2', zh: '小动物 2'},
  '小动物 3': {en: 'Animals 3', zh: '小动物 3'},
  '小动物 4': {en: 'Animals 4', zh: '小动物 4'},
  '认识水果 1': {en: 'Fruits 1', zh: '认识水果 1'},
  '认识水果 2': {en: 'Fruits 2', zh: '认识水果 2'},
  '认识水果 3': {en: 'Fruits 3', zh: '认识水果 3'},

  // Descriptions
  '学习打招呼 Hello 和 Goodbye': {
    en: 'Learn greetings Hello and Goodbye',
    zh: '学习打招呼 Hello 和 Goodbye'
  },
  '学习 Please 和 Thank you':
      {en: 'Learn Please and Thank you', zh: '学习 Please 和 Thank you'},
  '学习 Sorry 和 Excuse me':
      {en: 'Learn Sorry and Excuse me', zh: '学习 Sorry 和 Excuse me'},
  '学习 Head, Hand, Foot':
      {en: 'Learn Head, Hand, Foot', zh: '学习 Head, Hand, Foot'},
  '学习 Eye, Ear, Mouth':
      {en: 'Learn Eye, Ear, Mouth', zh: '学习 Eye, Ear, Mouth'},
  '学习 Mom, Dad, Brother, Sister': {
    en: 'Learn Mom, Dad, Brother, Sister',
    zh: '学习 Mom, Dad, Brother, Sister'
  },
  '学习 Grandpa, Grandma':
      {en: 'Learn Grandpa, Grandma', zh: '学习 Grandpa, Grandma'},
  '学习农场动物: cow, pig, sheep': {
    en: 'Learn farm animals: cow, pig, sheep',
    zh: '学习农场动物: cow, pig, sheep'
  },
  '学习农场动物: horse, goat, donkey': {
    en: 'Learn farm animals: horse, goat, donkey',
    zh: '学习农场动物: horse, goat, donkey'
  },
  '学习农场动物: chicken, duck, rooster': {
    en: 'Learn farm animals: chicken, duck, rooster',
    zh: '学习农场动物: chicken, duck, rooster'
  },
  '学习动物: hamster (仓鼠), turtle (乌龟), goldfish (金鱼)': {
    en: 'Learn animals: hamster, turtle, goldfish',
    zh: '学习动物: hamster (仓鼠), turtle (乌龟), goldfish (金鱼)'
  },
  '学习动物: rabbit (兔子), parrot (鹦鹉), cat (猫)': {
    en: 'Learn animals: rabbit, parrot, cat',
    zh: '学习动物: rabbit (兔子), parrot (鹦鹉), cat (猫)'
  },
  '学习动物: dog (狗), fish (鱼), bird (鸟)': {
    en: 'Learn animals: dog, fish, bird',
    zh: '学习动物: dog (狗), fish (鱼), bird (鸟)'
  },
  '学习动物: elephant (大象), lion (狮子), monkey (猴子)': {
    en: 'Learn animals: elephant, lion, monkey',
    zh: '学习动物: elephant (大象), lion (狮子), monkey (猴子)'
  },
  '认识苹果、香蕉、橙子':
      {en: 'Learn apple, banana, orange', zh: '认识苹果、香蕉、橙子'},
  '认识葡萄、草莓、西瓜':
      {en: 'Learn grape, strawberry, watermelon', zh: '认识葡萄、草莓、西瓜'},
  '认识芒果、菠萝、桃子':
      {en: 'Learn mango, pineapple, peach', zh: '认识芒果、菠萝、桃子'},
};

// Prompt translations - use regex patterns
function translatePrompt(text) {
  // Check direct translation first
  if (translations[text]) {
    return translations[text];
  }

  // Pattern matching
  const patterns = [
    {regex: /^点击 (.+)$/, enTemplate: (m) => `Tap ${m[1]}`},
    {regex: /^点击(.+) \((.+)\)$/, enTemplate: (m) => `Tap ${m[2]}`},
    {regex: /^哪个是 (.+)\?$/, enTemplate: (m) => `Which is ${m[1]}?`},
    {regex: /^哪个是(.+)\?$/, enTemplate: (m) => `Which is ${m[1]}?`},
    {regex: /^哪个是(.+)？$/, enTemplate: (m) => `Which is ${m[1]}?`},
    {regex: /^跟我读: (.+)$/, enTemplate: (m) => `Say: ${m[1]}`},
    {regex: /^跟我读：(.+)$/, enTemplate: (m) => `Say: ${m[1]}`},
    {regex: /^找出(.+) \((.+)\)$/, enTemplate: (m) => `Find ${m[2]}`},
    {regex: /^找出(.+)$/, enTemplate: (m) => `Find ${m[1]}`},
    {regex: /^What's this animal\?$/, enTemplate: () => `What's this animal?`},
  ];

  for (const {regex, enTemplate} of patterns) {
    const match = text.match(regex);
    if (match) {
      return {en: enTemplate(match), zh: text};
    }
  }

  // If English-only prompt
  if (/^[A-Za-z\s\'\?\.!]+$/.test(text)) {
    return {en: text, zh: text};
  }

  // Default: return as bilingual object
  return {en: text, zh: text};
}

function translateFeedback(text) {
  if (translations[text]) {
    return translations[text];
  }

  // Check if contains pattern like "正确! It's a XXX!"
  const patterns = [
    {
      regex: /^太棒了! (.+)!?$/,
      en: (m) => `Excellent! ${m[1]}!`,
      zh: (t) => t
    },
    {regex: /^正确! (.+)!?$/, en: (m) => `Correct! ${m[1]}!`, zh: (t) => t},
    {
      regex: /^正确！这是(.+)！$/,
      en: (m) => `Correct! This is ${m[1]}!`,
      zh: (t) => t
    },
    {regex: /^太好了! (.+)!?$/, en: (m) => `Great! ${m[1]}!`, zh: (t) => t},
  ];

  for (const {regex, en, zh} of patterns) {
    const match = text.match(regex);
    if (match) {
      return {en: en(match), zh: zh(text)};
    }
  }

  // Default
  return {en: text, zh: text};
}

console.log('Bilingual conversion tool ready');
console.log('Note: This is a helper - manually verify the translations');
