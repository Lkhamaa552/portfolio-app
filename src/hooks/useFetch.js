import { useState, useEffect } from 'react';

// Reusable hook: give it a URL, get back { data, loading, error }
export default function useFetch(url) {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (!url) return;
    const controller = new AbortController();
    setLoading(true);
    setError(null); // clear an old error before the new request

    fetch(url, { signal: controller.signal })
      .then((res) => {
        // fetch does not fail on 404/403, so I check res.ok myself
        if (res.status === 403) throw new Error('GitHub rate limit reached. Please try again in a few minutes.');
        if (!res.ok) throw new Error(`${res.status}: ${res.statusText || 'Request failed'}`);
        return res.json();
      })
      .then((json) => {
        setData(json);
        setLoading(false);
      })
      .catch((err) => {
        if (err.name !== 'AbortError') {
          setError(err.message);
          setLoading(false);
        }
      });

    // cleanup: cancel the old request when the url changes or the page closes
    return () => controller.abort();
  }, [url]);

  return { data, loading, error };
}