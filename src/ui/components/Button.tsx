import React from 'react';
export default function Button({ children, ...rest }: any){ return <button {...rest} className='px-4 py-2 rounded bg-blue-600 text-white'>{children}</button> }
