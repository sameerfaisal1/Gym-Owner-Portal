/** Loads payment history and the paid/unpaid split for a given month. */
import { useCallback, useEffect, useState } from "react";
import { paymentService } from "../services/paymentService.js";
import { currentMonth } from "../utils/formatDate.js";

export function usePayments(month = currentMonth()) {
  const [payments, setPayments] = useState([]);
  const [status, setStatus] = useState({ paid: [], unpaid: [], month });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const reload = useCallback(async () => {
    setLoading(true);
    setError("");
    try {
      const [listRes, statusRes] = await Promise.all([
        paymentService.list({ month }),
        paymentService.monthStatus(month),
      ]);
      setPayments(listRes.data);
      setStatus(statusRes.data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }, [month]);

  useEffect(() => {
    reload();
  }, [reload]);

  return { payments, status, loading, error, reload };
}
