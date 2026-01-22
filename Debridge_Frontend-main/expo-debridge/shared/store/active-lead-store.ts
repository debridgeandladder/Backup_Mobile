import { useEffect } from 'react';
import { create } from 'zustand';

interface ActiveLeadState {
  activeLeadVisibleExternalOverride: boolean;
  setActiveLeadVisibleExternalOverride: (visible: boolean) => void;
}

export const useActiveLeadStore = create<ActiveLeadState>((set) => ({
  activeLeadVisibleExternalOverride:true,
  setActiveLeadVisibleExternalOverride: (visible: boolean) => set({ activeLeadVisibleExternalOverride: visible }),
}));


export const useDropActiveLead= (drop=true) => {
  const setActiveLeadVisibleExternalOverride = useActiveLeadStore(s=>s.setActiveLeadVisibleExternalOverride)
  useEffect(()=>{
    if(!drop) return;
    setActiveLeadVisibleExternalOverride(false)
    return ()=>setActiveLeadVisibleExternalOverride(true)
  },[drop])
}
