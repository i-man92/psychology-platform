import { useState, useEffect } from 'react';
export function useLocalStorage<T>(key: string, initial: T){
  const [state, setState] = useState<T>(()=>{
    try{ const r = localStorage.getItem(key); return r ? JSON.parse(r) : initial } catch { return initial }
  });
  useEffect(()=>{ try{ localStorage.setItem(key, JSON.stringify(state)) }catch{} }, [key, state]);
  return [state, setState] as const;
}
