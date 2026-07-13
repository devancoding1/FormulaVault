export type Difficulty = 'Easy' | 'Medium' | 'Hard';
export interface Diagram { type: 'triangle' | 'circle' | 'coordinate' | 'rectangle'; label: string; }
export interface WorkedExample { prompt: string; steps: string[]; answer: string; }
export interface Formula { id: string; name: string; notation: string; description: string; variables: string[]; whenToUse: string; mistakes: string[]; keywords: string[]; topic: string; lessonId: string; diagram: Diagram; example: WorkedExample; }
export interface Lesson { id: string; title: string; topic: string; order: number; summary: string; formulaIds: string[]; }
export interface Topic { id: string; name: string; description: string; lessonIds: string[]; }
export interface Subject { id: string; name: string; accent: string; topics: Topic[]; }
export interface PracticeQuestion { id: string; formulaId: string; lessonId: string; difficulty: Difficulty; question: string; answer: string; hint: string; }
export interface Note { text: string; image?: string; imageName?: string; }
export interface LearnerState { unlockedLessonIds: string[]; favoriteFormulaIds: string[]; recentFormulaIds: string[]; notes: Record<string, Note>; attempts: Record<string, boolean>; }
