import React from 'react';
import type { AssessmentPackage } from '../types';
import { Link } from 'react-router-dom';

export default function AssessmentCard({ p }:{ p: AssessmentPackage }){
  return (
    <Link to={'/test/'+p.id} className="block p-4 bg-white rounded shadow hover:shadow-md">
      <h3 className="font-semibold">{p.name}</h3>
      <p className="text-sm text-gray-500">{p.description}</p>
    </Link>
  );
}
