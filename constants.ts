
import { HairstyleOption } from './types';

export const HAIRSTYLE_OPTIONS: HairstyleOption[] = [
  {
    id: 'korean-short',
    name: '韩系短发',
    description: '清新干练，修饰脸型',
    prompt: 'Give the person a stylish Korean-style short haircut, natural texture, soft layers.'
  },
  {
    id: 'french-waves',
    name: '法式大波浪',
    description: '优雅浪漫，充满魅力',
    prompt: 'Give the person elegant French-style long wavy hair, voluminous curls, romantic look.'
  },
  {
    id: 'classic-bob',
    name: '经典波波头',
    description: '简约时尚，永不过时',
    prompt: 'Give the person a sleek classic bob haircut, straight hair, chin length.'
  },
  {
    id: 'modern-undercut',
    name: '现代铲青',
    description: '硬朗帅气，个性十足',
    prompt: 'Give the person a modern undercut hairstyle, short on sides, styled top, masculine look.'
  },
  {
    id: 'ash-blonde',
    name: '极光灰染发',
    description: '潮流前卫，肤色提亮',
    prompt: 'Change the hair color to a trendy ash blonde / aurora grey while keeping the original style.'
  }
];

export const LOADING_MESSAGES = [
  "正在分析您的面部轮廓...",
  "AI 美发师正在为您精心修剪...",
  "正在匹配最适合您的发色...",
  "发型设计即将完成，请稍候...",
  "正在根据您的偏好进行细节调整..."
];
