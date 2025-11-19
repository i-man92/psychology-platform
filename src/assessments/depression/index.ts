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
  options: ['0', '1', '2', '3', '4'],
  calculateScore,
  interpret,
  getCharts: generateCharts
};

export default assessment;
