import { SkillDefinition, Phase, ExerciseName, WorkoutTemplate, WorkoutData, WorkoutCategory, CustomRecipe } from '../types';

export const DEFAULT_SKILL_DEFINITIONS: SkillDefinition[] = [
  {
    id: 'skill-1',
    name: '双力臂 (Muscle-up)',
    progressions: ['爆发力引体', '胸触杠引体', '慢速双力臂', '标准双力臂'],
    isHoldBased: false,
    category: 'pull'
  },
  {
    id: 'skill-2',
    name: '前水平 (Front Lever)',
    progressions: ['团身', '进阶团身', '分腿', '半伸展', '完全前水平'],
    isHoldBased: true,
    category: 'pull'
  },
  {
    id: 'skill-3',
    name: '后水平 (Back Lever)',
    progressions: ['团身', '进阶团身', '分腿', '完全后水平'],
    isHoldBased: true,
    category: 'pull'
  },
  {
    id: 'skill-4',
    name: '俄式挺身 (Planche)',
    progressions: ['前倾支撑', '团身', '进阶团身', '分腿', '完全俄挺'],
    isHoldBased: true,
    category: 'push'
  },
  {
    id: 'skill-5',
    name: '倒立 (Handstand)',
    progressions: ['靠墙倒立', '脱手 5 秒', '脱手 15 秒', '脱手 30 秒', '脱手 60 秒'],
    isHoldBased: true,
    category: 'push'
  },
  {
    id: 'skill-6',
    name: 'L 型支撑 (L-Sit)',
    progressions: ['团身支撑', '单腿伸直', '完整 L 支撑', 'V 型支撑'],
    isHoldBased: true,
    category: 'core'
  },
  {
    id: 'skill-7',
    name: '顺风旗 (Human Flag)',
    progressions: ['团身顺风旗', '分腿顺风旗', '完全顺风旗'],
    isHoldBased: true,
    category: 'core'
  },
  {
    id: 'skill-8',
    name: '单臂引体向上',
    progressions: ['弓箭手引体', '辅助单臂引体', '离心单臂引体', '完全单臂引体'],
    isHoldBased: false,
    category: 'pull'
  },
  {
    id: 'skill-9',
    name: '单腿手枪蹲',
    progressions: ['辅助手枪蹲', '标准手枪蹲', '负重手枪蹲'],
    isHoldBased: false,
    category: 'legs'
  },
  {
    id: 'skill-10',
    name: '吊环双力臂',
    progressions: ['假握悬垂', '过渡拉胸', '慢速吊环双力臂', '标准吊环双力臂'],
    isHoldBased: false,
    category: 'pull'
  },
  {
    id: 'skill-11',
    name: '360 度引体旋转',
    progressions: ['爆发力引体', '180 度转体', '完整 360 度'],
    isHoldBased: false,
    category: 'pull'
  },
  {
    id: 'skill-12',
    name: '龙旗 (Dragon Flag)',
    progressions: ['团身龙旗', '单腿龙旗', '分腿龙旗', '完全龙旗'],
    isHoldBased: true,
    category: 'core'
  },
  {
    id: 'skill-13',
    name: '背向反握臂屈伸 (Hefesto)',
    progressions: ['弹力带辅助', '离心下放', '完整动作'],
    isHoldBased: false,
    category: 'pull'
  },
  {
    id: 'skill-14',
    name: '维多利亚十字 (Victorian)',
    progressions: ['团身', '进阶团身', '分腿'],
    isHoldBased: true,
    category: 'pull'
  },
  {
    id: 'skill-15',
    name: '水平十字支撑 (Maltese)',
    progressions: ['团身', '进阶团身', '分腿'],
    isHoldBased: true,
    category: 'push'
  }
];

// Backwards compatibility alias
export const SKILL_DEFINITIONS = DEFAULT_SKILL_DEFINITIONS;

export const DEFAULT_PHASES: Phase[] = [
  {
    id: 'phase-1',
    name: '轻度减脂期',
    startDate: '2026-01-01',
    endDate: '2026-03-31',
    calories: 2400,
    protein: 170,
    description: '控制体脂并保持力量水平'
  },
  {
    id: 'phase-2',
    name: '干净增肌期',
    startDate: '2026-04-01',
    endDate: '2026-06-30',
    calories: 2800,
    protein: 180,
    description: '稳步提升力量与肌肉量'
  },
  {
    id: 'phase-3',
    name: '夏季维持期',
    startDate: '2026-07-01',
    endDate: '2026-09-30',
    calories: 2600,
    protein: 170,
    description: '维持当前体态与训练状态'
  }
];

export const EXERCISES: ExerciseName[] = [
  '引体向上',
  '双杠臂屈伸',
  '俯卧撑',
  '澳式引体/划船',
  '深蹲',
  '折刀俯卧撑',
  '反手引体向上',
  '钻石俯卧撑'
];

export const INITIAL_PROFILE = {
  name: '',
  gender: undefined,
  age: undefined,
  startingWeight: 80,
  goalWeight: undefined,
  height: 175
};

export const CATEGORY_COLORS = {
  pull: '#0070f3',   // NOPE blue
  push: '#ee5555',   // NOPE red
  core: '#f5a623',   // NOPE orange
  legs: '#00a67e'    // NOPE green
};

export const CATEGORY_LABELS = {
  pull: '拉',
  push: '推',
  core: '核心',
  legs: '腿'
};

// PPL Workout Constants
export const PPL_CATEGORY_COLORS: Record<WorkoutCategory, string> = {
  push: '#ee5555', // NOPE red
  pull: '#0070f3', // NOPE blue
  legs: '#00a67e'  // NOPE green
};

export const PPL_CATEGORY_LABELS: Record<WorkoutCategory, string> = {
  push: '推日',
  pull: '拉日',
  legs: '腿日'
};

export const DEFAULT_TEMPLATES: WorkoutTemplate[] = [
  // PUSH - Weighted (calisthenics with added weight)
  {
    id: 'template-push-weighted',
    category: 'push',
    templateType: 'weighted',
    exercises: [
      { id: 'push-w-1', name: '负重双杠臂屈伸', type: 'weighted', defaultSets: 4, defaultReps: 8, defaultWeight: 10, order: 1 },
      { id: 'push-w-2', name: '负重俯卧撑', type: 'weighted', defaultSets: 4, defaultReps: 10, defaultWeight: 10, order: 2 },
      { id: 'push-w-3', name: '折刀俯卧撑', type: 'bodyweight', defaultSets: 4, defaultReps: 10, order: 3 },
      { id: 'push-w-4', name: '钻石俯卧撑', type: 'bodyweight', defaultSets: 3, defaultReps: 12, order: 4 },
      { id: 'push-w-5', name: '板凳臂屈伸', type: 'bodyweight', defaultSets: 3, defaultReps: 15, order: 5 },
      { id: 'push-w-6', name: '伪俄式前倾支撑', type: 'bodyweight', defaultSets: 3, defaultReps: 30, order: 6 }
    ],
    lastModified: new Date().toISOString()
  },
  // PUSH - Bodyweight
  {
    id: 'template-push-bodyweight',
    category: 'push',
    templateType: 'bodyweight',
    exercises: [
      { id: 'push-b-1', name: '标准俯卧撑', type: 'bodyweight', defaultSets: 4, defaultReps: 15, order: 1 },
      { id: 'push-b-2', name: '折刀俯卧撑', type: 'bodyweight', defaultSets: 4, defaultReps: 10, order: 2 },
      { id: 'push-b-3', name: '钻石俯卧撑', type: 'bodyweight', defaultSets: 3, defaultReps: 12, order: 3 },
      { id: 'push-b-4', name: '双杠臂屈伸', type: 'bodyweight', defaultSets: 3, defaultReps: 12, order: 4 },
      { id: 'push-b-5', name: '弓箭手俯卧撑', type: 'bodyweight', defaultSets: 3, defaultReps: 8, order: 5 },
      { id: 'push-b-6', name: '伪俄式俯卧撑', type: 'bodyweight', defaultSets: 3, defaultReps: 8, order: 6 }
    ],
    lastModified: new Date().toISOString()
  },
  // PULL - Weighted (calisthenics with added weight)
  {
    id: 'template-pull-weighted',
    category: 'pull',
    templateType: 'weighted',
    exercises: [
      { id: 'pull-w-1', name: '负重正手引体向上', type: 'weighted', defaultSets: 4, defaultReps: 8, defaultWeight: 10, order: 1 },
      { id: 'pull-w-2', name: '负重反手引体向上', type: 'weighted', defaultSets: 4, defaultReps: 8, defaultWeight: 10, order: 2 },
      { id: 'pull-w-3', name: '负重澳式引体', type: 'weighted', defaultSets: 3, defaultReps: 10, defaultWeight: 10, order: 3 },
      { id: 'pull-w-4', name: '弓箭手引体向上', type: 'bodyweight', defaultSets: 3, defaultReps: 6, order: 4 },
      { id: 'pull-w-5', name: '前水平举腿拉起', type: 'bodyweight', defaultSets: 3, defaultReps: 8, order: 5 },
      { id: 'pull-w-6', name: '肩胛引体', type: 'bodyweight', defaultSets: 3, defaultReps: 12, order: 6 }
    ],
    lastModified: new Date().toISOString()
  },
  // PULL - Bodyweight
  {
    id: 'template-pull-bodyweight',
    category: 'pull',
    templateType: 'bodyweight',
    exercises: [
      { id: 'pull-b-1', name: '正手引体向上', type: 'bodyweight', defaultSets: 4, defaultReps: 10, order: 1 },
      { id: 'pull-b-2', name: '反手引体向上', type: 'bodyweight', defaultSets: 4, defaultReps: 10, order: 2 },
      { id: 'pull-b-3', name: '澳式引体', type: 'bodyweight', defaultSets: 3, defaultReps: 12, order: 3 },
      { id: 'pull-b-4', name: '弓箭手引体向上', type: 'bodyweight', defaultSets: 3, defaultReps: 6, order: 4 },
      { id: 'pull-b-5', name: '肩胛引体', type: 'bodyweight', defaultSets: 3, defaultReps: 12, order: 5 },
      { id: 'pull-b-6', name: '离心慢放引体', type: 'bodyweight', defaultSets: 3, defaultReps: 5, order: 6 }
    ],
    lastModified: new Date().toISOString()
  },
  // LEGS - Weighted (calisthenics with added weight)
  {
    id: 'template-legs-weighted',
    category: 'legs',
    templateType: 'weighted',
    exercises: [
      { id: 'legs-w-1', name: '负重单腿手枪蹲', type: 'weighted', defaultSets: 4, defaultReps: 6, defaultWeight: 10, order: 1 },
      { id: 'legs-w-2', name: '负重箭步蹲', type: 'weighted', defaultSets: 4, defaultReps: 10, defaultWeight: 10, order: 2 },
      { id: 'legs-w-3', name: '北欧腿弯举', type: 'bodyweight', defaultSets: 3, defaultReps: 6, order: 3 },
      { id: 'legs-w-4', name: '虾式深蹲', type: 'bodyweight', defaultSets: 3, defaultReps: 8, order: 4 },
      { id: 'legs-w-5', name: '单腿提踵', type: 'bodyweight', defaultSets: 4, defaultReps: 15, order: 5 },
      { id: 'legs-w-6', name: '臀桥', type: 'bodyweight', defaultSets: 3, defaultReps: 15, order: 6 }
    ],
    lastModified: new Date().toISOString()
  },
  // LEGS - Bodyweight
  {
    id: 'template-legs-bodyweight',
    category: 'legs',
    templateType: 'bodyweight',
    exercises: [
      { id: 'legs-b-1', name: '单腿手枪蹲', type: 'bodyweight', defaultSets: 4, defaultReps: 6, order: 1 },
      { id: 'legs-b-2', name: '北欧腿弯举', type: 'bodyweight', defaultSets: 4, defaultReps: 6, order: 2 },
      { id: 'legs-b-3', name: '跳跃深蹲', type: 'bodyweight', defaultSets: 3, defaultReps: 15, order: 3 },
      { id: 'legs-b-4', name: '箭步蹲', type: 'bodyweight', defaultSets: 3, defaultReps: 12, order: 4 },
      { id: 'legs-b-5', name: '单腿提踵', type: 'bodyweight', defaultSets: 4, defaultReps: 15, order: 5 },
      { id: 'legs-b-6', name: '臀桥', type: 'bodyweight', defaultSets: 3, defaultReps: 15, order: 6 }
    ],
    lastModified: new Date().toISOString()
  }
];

export const INITIAL_WORKOUT_DATA: WorkoutData = {
  templates: DEFAULT_TEMPLATES,
  logs: []
};

export const DEFAULT_RECIPES: CustomRecipe[] = [
  // Shakes
  { id: 'shake-1', name: '基础蛋白奶昔', ingredients: '2 勺乳清蛋白粉 + 150g 夸克奶酪 + 50ml 淡奶油 + 50g 浆果', kcal: 550, protein: '58g', carbs: '12g', category: 'shakes' },
  { id: 'shake-2', name: '可可蛋白奶昔', ingredients: '2 勺乳清蛋白粉 + 150g 夸克奶酪 + 50ml 淡奶油 + 1 汤匙可可粉', kcal: 560, protein: '60g', carbs: '10g', category: 'shakes' },
  { id: 'shake-3', name: '花生酱蛋白奶昔', ingredients: '2 勺乳清蛋白粉 + 150g 夸克奶酪 + 50ml 淡奶油 + 1 汤匙花生酱', kcal: 650, protein: '64g', carbs: '10g', category: 'shakes' },
  { id: 'shake-4', name: '花生酱浆果奶昔', ingredients: '2 勺乳清蛋白粉 + 150g 夸克奶酪 + 1 汤匙花生酱 + 50g 浆果', kcal: 620, protein: '62g', carbs: '14g', category: 'shakes' },
  { id: 'shake-5', name: '希腊酸奶蛋白昔', ingredients: '2 勺乳清蛋白粉 + 200g 全脂希腊酸奶 + 50ml 淡奶油 + 50g 浆果', kcal: 600, protein: '60g', carbs: '15g', category: 'shakes' },
  { id: 'shake-6', name: '浓醇双巧奶昔', ingredients: '2 勺乳清蛋白粉 + 150g 夸克奶酪 + 100ml 淡奶油 + 花生酱 + 可可粉', kcal: 850, protein: '64g', carbs: '12g', category: 'shakes' },
  // Ice Cream
  { id: 'ice-1', name: '基础香草蛋白冰淇淋', ingredients: '1 勺香草蛋白粉 + 100g 全脂夸克奶酪 + 50ml 淡奶油', kcal: 200, protein: '28g', carbs: '5g', category: 'icecream' },
  { id: 'ice-2', name: '巧克力蛋白冰淇淋', ingredients: '1 勺巧克力蛋白粉 + 100g 全脂夸克奶酪 + 50ml 淡奶油 + 1 茶匙可可粉', kcal: 210, protein: '29g', carbs: '6g', category: 'icecream' },
  { id: 'ice-3', name: '花生酱蛋白冰淇淋', ingredients: '1 勺香草蛋白粉 + 75g 全脂夸克奶酪 + 1 汤匙花生酱', kcal: 220, protein: '30g', carbs: '5g', category: 'icecream' },
  { id: 'ice-4', name: '草莓蛋白冰淇淋', ingredients: '1 勺香草蛋白粉 + 100g 全脂夸克奶酪 + 40g 冷冻草莓', kcal: 180, protein: '28g', carbs: '8g', category: 'icecream' },
  { id: 'ice-5', name: '曲奇面团冰淇淋', ingredients: '1 勺香草蛋白粉 + 100g 全脂夸克奶酪 + 50ml 淡奶油 + 10g 黑巧碎', kcal: 240, protein: '28g', carbs: '8g', category: 'icecream' },
  { id: 'ice-6', name: '椰香巧克力冰淇淋', ingredients: '1 勺巧克力蛋白粉 + 75g 全脂夸克奶酪 + 50ml 椰浆 + 1 汤匙椰蓉', kcal: 230, protein: '26g', carbs: '6g', category: 'icecream' },
  // Savory Snacks
  { id: 'snack-s-1', name: '2 个水煮蛋 + 蛋黄酱', ingredients: '', kcal: 200, protein: '13g', carbs: '1g', category: 'snacks-savory' },
  { id: 'snack-s-2', name: '切达奶酪块 (50g)', ingredients: '', kcal: 180, protein: '12g', carbs: '0g', category: 'snacks-savory' },
  { id: 'snack-s-3', name: '混合坚果一小把 (30g)', ingredients: '', kcal: 180, protein: '5g', carbs: '3g', category: 'snacks-savory' },
  { id: 'snack-s-4', name: '火腿芝士卷', ingredients: '', kcal: 100, protein: '10g', carbs: '1g', category: 'snacks-savory' },
  { id: 'snack-s-5', name: '酸黄瓜', ingredients: '', kcal: 10, protein: '0g', carbs: '1g', category: 'snacks-savory' },
  { id: 'snack-s-6', name: '黄瓜配奶油奶酪', ingredients: '', kcal: 100, protein: '3g', carbs: '3g', category: 'snacks-savory' },
  // Sweet Snacks
  { id: 'snack-w-1', name: '100g 全脂夸克奶酪 + 浆果', ingredients: '', kcal: 150, protein: '10g', carbs: '8g', category: 'snacks-sweet' },
  { id: 'snack-w-2', name: '85% 黑巧克力 (20g)', ingredients: '', kcal: 120, protein: '2g', carbs: '5g', category: 'snacks-sweet' },
  { id: 'snack-w-3', name: '高蛋白冰淇淋（小份）', ingredients: '', kcal: 200, protein: '25g', carbs: '5g', category: 'snacks-sweet' },
  // Waffles
  { id: 'waffle-1', name: '基础高蛋白华夫饼', ingredients: '2 个鸡蛋 + 100g 夸克奶酪 + 1 勺香草蛋白粉 + 1/2 茶匙泡打粉', kcal: 350, protein: '45g', carbs: '5g', category: 'waffles' },
  { id: 'waffle-2', name: '花生酱蛋白华夫饼', ingredients: '2 个鸡蛋 + 100g 夸克奶酪 + 1 勺香草蛋白粉 + 1 汤匙花生酱 + 1/2 茶匙泡打粉', kcal: 450, protein: '50g', carbs: '7g', category: 'waffles' },
  { id: 'waffle-3', name: '巧克力蛋白华夫饼', ingredients: '2 个鸡蛋 + 100g 夸克奶酪 + 1 勺巧克力蛋白粉 + 1 茶匙可可粉 + 1/2 茶匙泡打粉', kcal: 360, protein: '46g', carbs: '6g', category: 'waffles' },
  { id: 'waffle-4', name: '浆果蛋白华夫饼', ingredients: '2 个鸡蛋 + 100g 夸克奶酪 + 1 勺香草蛋白粉 + 30g 解冻浆果 + 1/2 茶匙泡打粉', kcal: 360, protein: '45g', carbs: '8g', category: 'waffles' },
  { id: 'waffle-5', name: '双巧花生酱华夫饼', ingredients: '2 个鸡蛋 + 100g 夸克奶酪 + 1 勺巧克力蛋白粉 + 1 汤匙花生酱 + 1 茶匙可可粉 + 1/2 茶匙泡打粉', kcal: 470, protein: '52g', carbs: '8g', category: 'waffles' },
];
