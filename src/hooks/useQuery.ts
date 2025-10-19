import { useEffect, useState } from "react"
import { globalCache } from "@public/state/cache";

export const useQuery = <T>(key: string, fetchFn: () => Promise<T>) => {
    const [data, setData] = useState<T | null>(globalCache.get<T>(key));
    const [error, setError] = useState<Error | null>(null);
    const [isLoading, setIsLoading] = useState(!data);


    useEffect(() => {
    const update = () => {
        const newData = globalCache.get(key);
        setData(newData as T);
    };

    globalCache.subscribe(key, update);
    if (!data) {
        setIsLoading(true);
        fetchFn()
          .then((res) => {
            globalCache.set(key, res);
            setData(res);
          })
          .catch((err) => {
            console.error(`useQuery(${key}) error:`, err);
            setError(err);
          })
          .finally(() => setIsLoading(false));
      } else {


          
      }

      return () => globalCache.unsubscribe(key, update);
    }, [key]);

    return { data, isLoading, error };
} 