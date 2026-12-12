import type { StorageAdapter } from "./types";

export class LocalStorageAdapter implements StorageAdapter {
  private isBrowserAvailable(): boolean {
    try {
      return typeof window !== "undefined" && typeof window.localStorage !== "undefined";
    } catch {
      return false;
    }
  }

  getItem(key: string): string | null {
    if (!this.isBrowserAvailable()) return null;
    try {
      return window.localStorage.getItem(key);
    } catch {
      return null;
    }
  }

  setItem(key: string, value: string): void {
    if (!this.isBrowserAvailable()) return;
    try {
      window.localStorage.setItem(key, value);
    } catch {
      // Ignore quota or privacy-mode storage errors without crashing the UI.
    }
  }

  removeItem(key: string): void {
    if (!this.isBrowserAvailable()) return;
    try {
      window.localStorage.removeItem(key);
    } catch {
      // Ignore storage access errors gracefully.
    }
  }
}

export class MemoryStorageAdapter implements StorageAdapter {
  private store = new Map<string, string>();

  getItem(key: string): string | null {
    return this.store.has(key) ? (this.store.get(key) ?? null) : null;
  }

  setItem(key: string, value: string): void {
    this.store.set(key, value);
  }

  removeItem(key: string): void {
    this.store.delete(key);
  }
}
