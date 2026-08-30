/** Loads and mutates the member list for the Members page. */
import { useCallback, useEffect, useState } from "react";
import { memberService } from "../services/memberService.js";

export function useMembers(filters = {}) {
  const [members, setMembers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const reload = useCallback(async () => {
    setLoading(true);
    setError("");
    try {
      const { data } = await memberService.list(filters);
      setMembers(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }, [filters.search, filters.status, filters.membershipType, filters.feeStatus]);

  useEffect(() => {
    reload();
  }, [reload]);

  return { members, loading, error, reload };
}
