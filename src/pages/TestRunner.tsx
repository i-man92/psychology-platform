import React, { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { testsData } from '../data/tests';

export default function TestRunner(){
  const { id } = useParams();
  const test:any = testsData[id!];
  const nav = useNavigate();
  const [current, setCurrent] = useState(0);
  const [answers, setAnswers] = useState<number[]>([]);

  if(!test) return <div>Test not found</div>;

  const currentQuestion = test.questions[current];

  const handle = (v:number) => {
    const upd = [...answers];
    upd[current] = v;
    setAnswers(upd);

    if (current + 1 === test.questions.length) {
      const total = test.calculateScore 
        ? test.calculateScore(upd) 
        : upd.reduce((a,b)=>a+b,0);

      nav(`/test/${id}/result`, { state: { score: total } });
    } else {
      setCurrent(current+1);
    }
  };

  return (
    <div className='min-h-screen flex items-center justify-center bg-gray-100 p-6'>
      <div className='bg-white p-6 rounded shadow w-full max-w-lg'>
        <h2 className='text-xl font-bold mb-4'>{test.name}</h2>

        <div className='mb-4'>
          <div className='text-lg mb-2'>
            سؤال {current + 1} از {test.questions.length}
          </div>

          {/* 🔥 نمایش درست متن سؤال */}
          <p className='mb-4 text-lg'>
            {typeof currentQuestion === "string" 
              ? currentQuestion 
              : currentQuestion.text}
          </p>
        </div>

        <div className='grid grid-cols-1 gap-3'>
          {test.options.map((opt:any,i:number)=>(
            <button 
              key={i} 
              onClick={()=>handle(i+1)} 
              className='p-3 bg-blue-600 text-white rounded'
            >
              {opt}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
