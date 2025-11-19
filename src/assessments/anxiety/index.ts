import { config } from './config/assessment';
import { questions } from './config/questions';
import { calculateScore } from './logic/calculator';
import { interpret } from './logic/interpreter';
import { generateCharts } from './visualization/charts';

const assessment = {
  id: config.id,
  name: config.name,
  description: config.description,
  duration: config.duration,
  questions,
  options: ['هرگز', 'به ندرت', 'گاهی', 'اغلب', 'همیشه'],
  calculateScore,
  interpret,
  getCharts: generateCharts
};

export default assessment;
