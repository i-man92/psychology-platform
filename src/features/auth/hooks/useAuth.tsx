import React, { createContext, useContext, useState, ReactNode } from 'react';
import { storage } from '../../../core/utils/storage';
import type { AuthState } from '../types';

type AuthCtx = {
  state: AuthState | null;
  sendOtp: (phone: string) => string;
  verify: (phone: string, code: string) => boolean;
  logout: () => void;
};

const Ctx = createContext<AuthCtx | undefined>(undefined);

export function AuthProvider({ children }: { children: ReactNode }){
  const [state, setState] = useState<AuthState | null>(storage.get('auth') || null);
  const otpRef = (window as any).__otp = (window as any).__otp || {};

  function sendOtp(phone: string){
    const otp = Math.floor(1000 + Math.random() * 9000).toString();
    otpRef[phone] = otp;
    console.log('SIMULATED OTP for', phone, otp);
    return otp;
  }

  function verify(phone: string, code: string){
    const ok = otpRef[phone] === code;
    if (ok){
      setState({ phone });
      storage.set('auth', { phone });
      delete otpRef[phone];
    }
    return ok;
  }

  function logout(){
    setState(null);
    storage.remove('auth');
  }

  return <Ctx.Provider value={{ state, sendOtp, verify, logout }}>{children}</Ctx.Provider>;
}

export function useAuth(){
  const ctx = useContext(Ctx);
  if (!ctx) throw new Error('useAuth must be used within AuthProvider');
  return ctx;
}
