import { useState, useEffect, useCallback } from "react";
import { useQueryClient } from "@tanstack/react-query";
import { useToast } from "@/hooks/use-toast";

const TOKEN_KEY = "crafted_aura_token";

export function useAuth() {
  const [token, setToken] = useState<string | null>(localStorage.getItem(TOKEN_KEY));
  const queryClient = useQueryClient();
  const { toast } = useToast();

  const setAuthToken = useCallback((newToken: string | null) => {
    if (newToken) {
      localStorage.setItem(TOKEN_KEY, newToken);
    } else {
      localStorage.removeItem(TOKEN_KEY);
    }
    setToken(newToken);
  }, []);

  const logout = useCallback(() => {
    setAuthToken(null);
    queryClient.clear();
    toast({ title: "Logged out successfully" });
  }, [setAuthToken, queryClient, toast]);

  return { token, setAuthToken, logout, isAuthenticated: !!token };
}
