import { publicApi } from "@/lib/api";
import { useEffect } from "react";
import { useLocation } from "react-router-dom";

const VISITOR_KEY = "sa-visitor-id";

function getVisitorId() {
  const existing = window.localStorage.getItem(VISITOR_KEY);
  if (existing) return existing;

  const next =
    typeof crypto.randomUUID === "function"
      ? crypto.randomUUID()
      : `visitor-${Date.now()}-${Math.random().toString(36).slice(2)}`;

  window.localStorage.setItem(VISITOR_KEY, next);
  return next;
}

export function VisitTracker() {
  const location = useLocation();

  useEffect(() => {
    const visitorId = getVisitorId();
    publicApi.trackVisit({ path: location.pathname, visitorId }).catch(() => {
      // Analytics should never block navigation.
    });
  }, [location.pathname]);

  return null;
}
