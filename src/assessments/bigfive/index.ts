import { config } from "./config/assessment";
import { questions } from "./config/questions";
import { calculateScore } from "./logic/calculator";
import { interpret } from "./logic/interpreter";
import { BigFiveChart } from "./visualization/charts";

const bigFiveAssessment = {
  id: config.id,
  name: config.name,
  description: config.description,
  duration: config.duration,
  questions,
  options: ["کاملاً مخالفم", "مخالفم", "خنثی", "موافقم", "کاملاً موافقم"],
  calculateScore,
  interpret,
  getCharts: (data: any) => ({
    component: BigFiveChart,
    data
  })
};

export default bigFiveAssessment;
