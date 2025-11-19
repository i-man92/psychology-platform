import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { testsData } from '../data/tests';

export default function TestStart(){
  const { id } = useParams();
  const test:any = testsData[id!];
  if(!test) return <div>Test not found</div>;
  return (
    <div className='min-h-screen flex items-center justify-center p-6 bg-blue-50'>
      <div className='bg-white p-6 rounded shadow max-w-md w-full text-center'>
        <h1 className='text-2xl font-bold mb-4'>{test.name}</h1>
        <p className='text-sm text-gray-600 mb-4'>{test.description}</p>
        <Link to={`/test/${id}/start`} className='block bg-blue-600 text-white p-3 rounded'>شروع آزمون</Link>
      </div>
    </div>
  );
}
