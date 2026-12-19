"use client";

import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState } from "react";

const AdminSaveContext = createContext(null);

export function AdminSaveProvider({ children }) {
  const saveRef = useRef(null);
  const [pending, setPending] = useState(false);
  const [canSave, setCanSave] = useState(false);

  const register = useCallback((save) => {
    saveRef.current = save;
    setCanSave(Boolean(save));
    return () => {
      if (saveRef.current === save) {
        saveRef.current = null;
        setCanSave(false);
      }
    };
  }, []);

  const save = useCallback(async () => {
    if (!saveRef.current || pending) return;
    setPending(true);
    try {
      await saveRef.current();
    } finally {
      setPending(false);
    }
  }, [pending]);

  const value = useMemo(() => ({ register, save, pending, canSave }), [register, save, pending, canSave]);

  return <AdminSaveContext.Provider value={value}>{children}</AdminSaveContext.Provider>;
}

export function useAdminSave(save, enabled = true) {
  const ctx = useContext(AdminSaveContext);
  const saveRef = useRef(save);
  const register = ctx?.register;

  useEffect(() => {
    saveRef.current = save;
  }, [save]);

  useEffect(() => {
    if (!register || !enabled) return undefined;
    return register(() => saveRef.current?.());
  }, [register, enabled]);
}

export function useAdminSaveState() {
  return useContext(AdminSaveContext);
}
