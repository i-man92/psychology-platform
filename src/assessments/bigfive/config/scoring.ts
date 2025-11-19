export const scoring = {
  dimensions: [
    { key: 'O', name: 'باز بودن ذهن', questions: [0,1,2,3] },
    { key: 'C', name: 'وظیفه‌شناسی', questions: [4,5,6,7] },
    { key: 'E', name: 'برون‌گرایی', questions: [8,9,10,11] },
    { key: 'A', name: 'سازگاری', questions: [12,13,14,15] },
    { key: 'N', name: 'ثبات هیجانی (معکوس)', questions: [16,17,18,19], reverse: true }
  ],

  maxScorePerQuestion: 5,
  minScorePerQuestion: 1
};
