export const storage = {
  get(key: string){ try { const r = localStorage.getItem(key); return r ? JSON.parse(r) : null } catch { return null } },
  set(key: string, val: any){ try{ localStorage.setItem(key, JSON.stringify(val)) }catch{} },
  remove(key: string){ try{ localStorage.removeItem(key) }catch{} }
};
