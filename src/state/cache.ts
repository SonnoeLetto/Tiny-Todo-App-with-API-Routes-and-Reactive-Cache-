import { ToDo } from "@public/types/todoList";


type Subscriber = () => void;

interface CacheItem<T> {
    data: T
    subscribers: Set<Subscriber>
}

class CacheManager<T> {
    private cache: Record<string, CacheItem<T>> = {};
  
    get<T>(key: string): T | null {
      return (this.cache[key]?.data ?? null) as T | null;
    }
  
    set(key: string, data: T) {
      if (!this.cache[key]) {
        this.cache[key] = { data, subscribers: new Set() };
      } else {
        this.cache[key].data = data;
      }
      this.cache[key].subscribers.forEach(cb => cb());
    }
    subscribe(key: string, cb: Subscriber) {
        if (!this.cache[key]) this.cache[key] = { data: undefined as any, subscribers: new Set() };
        this.cache[key].subscribers.add(cb);
      }
    
    unsubscribe(key: string, cb: Subscriber) {
        this.cache[key]?.subscribers.delete(cb);
      }
}

export const globalCache = new CacheManager();