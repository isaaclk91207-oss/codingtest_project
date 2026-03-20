import { useState, useCallback, useRef } from 'react';

/**
 * useSearch — generic async data-fetching hook
 * @param {Function} fetchFn - async function that returns data
 */
export const useSearch = (fetchFn) => {
  const [data, setData]       = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError]     = useState(null);
  const abortRef = useRef(null);

  const execute = useCallback(async (...args) => {
    // Cancel previous in-flight request signal
    if (abortRef.current) abortRef.current = false;
    const token = {};
    abortRef.current = token;

    setLoading(true);
    setError(null);

    try {
      const result = await fetchFn(...args);
      if (abortRef.current !== token) return; // stale — discard
      setData(result);
    } catch (err) {
      if (abortRef.current !== token) return;
      setError(err.response?.data?.error || err.message || 'Something went wrong');
      setData(null);
    } finally {
      if (abortRef.current === token) setLoading(false);
    }
  }, [fetchFn]);

  const reset = useCallback(() => {
    setData(null);
    setError(null);
    setLoading(false);
  }, []);

  return { data, loading, error, execute, reset };
};
