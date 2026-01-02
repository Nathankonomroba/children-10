
import { VideoContent, Activity } from './types';

export const VIDEOS: VideoContent[] = [
  {
    id: '1',
    title: 'The Brave Shepherd Boy',
    description: 'Learn about David and how he trusted God to be brave!',
    thumbnail: 'https://picsum.photos/seed/david/800/450',
    category: 'story',
    duration: '5:30'
  },
  {
    id: '2',
    title: 'Joyful Noise Songs',
    description: 'Sing along to our favorite songs of praise.',
    thumbnail: 'https://picsum.photos/seed/songs/800/450',
    category: 'song',
    duration: '3:45'
  },
  {
    id: '3',
    title: 'Kindness Counts',
    description: 'A story about helping our friends and sharing love.',
    thumbnail: 'https://picsum.photos/seed/kindness/800/450',
    category: 'lesson',
    duration: '4:15'
  }
];

export const ACTIVITIES: Activity[] = [
  {
    id: 'a1',
    title: 'The Great Quiz',
    type: 'quiz',
    description: 'What do you remember from today\'s story?',
    image: 'https://picsum.photos/seed/quiz/400/300'
  },
  {
    id: 'a2',
    title: 'Memory Verse Challenge',
    type: 'memory-verse',
    description: 'Let\'s hide God\'s word in our hearts together.',
    image: 'https://picsum.photos/seed/bible/400/300'
  }
];
