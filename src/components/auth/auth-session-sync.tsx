"use client";

import { useEffect } from "react";
import { fetchSession } from "@/store/slices/auth-slice";
import { useAppDispatch } from "@/store/hooks";

export function AuthSessionSync() {
  const dispatch = useAppDispatch();

  useEffect(() => {
    void dispatch(fetchSession());
  }, [dispatch]);

  return null;
}