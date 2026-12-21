"use client";

import { Mission } from "@/types/mission";
import { useCallback, useEffect, useState } from "react";

export default function MissionsPage() {
  const [missions, setMissions] = useState<Mission[]>([]);

  const [name, setName] = useState("");
  const [destination, setDestination] = useState("");
  const [loading, setLoading] = useState(true);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");

  const loadMissions = useCallback(async () => {
    try {
      setLoading(true);
      setError("");

      const response = await fetch("/api/missions", {
        cache: "no-store",
      });

      if (!response.ok) {
        throw new Error("Failed to load missions");
      }

      const data: Mission[] = await response.json();

      setMissions(data);
    } catch (error) {
      setError(error instanceof Error ? error.message : "Unexpected error");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(()=>{
    void loadMissions();
  },[loadMissions]);

  
}
