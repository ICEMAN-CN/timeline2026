import '@testing-library/jest-dom';

// Mock localStorage
const localStorageMock = (() => {
  let store: Record<string, string> = {};
  return {
    getItem: (key: string) => store[key] || null,
    setItem: (key: string, value: string) => {
      store[key] = value;
    },
    removeItem: (key: string) => {
      delete store[key];
    },
    clear: () => {
      store = {};
    },
  };
})();

Object.defineProperty(window, 'localStorage', {
  value: localStorageMock,
});

// Mock matchMedia
Object.defineProperty(window, 'matchMedia', {
  writable: true,
  value: (() => {
    const mockMatchMedia = (query: string) => ({
      matches: false,
      media: query,
      onchange: null,
      addListener: () => {},
      removeListener: () => {},
      addEventListener: () => {},
      removeEventListener: () => {},
      dispatchEvent: () => {},
    });
    return mockMatchMedia;
  })(),
});

// Mock ResizeObserver
(global as any).ResizeObserver = class ResizeObserver {
  observe() {}
  unobserve() {}
  disconnect() {}
};

// Mock IntersectionObserver
(global as any).IntersectionObserver = class IntersectionObserver {
  root: any = null;
  rootMargin: string = '';
  thresholds: number[] = [];
  observe() {}
  unobserve() {}
  disconnect() {}
  takeRecords() { return []; }
};

// Mock timers for setInterval/clearInterval
const timerIds: number[] = [];
let timerId = 0;

(global as any).setInterval = (callback: () => void, _delay: number) => {
  const id = ++timerId;
  timerIds.push(id);
  return id;
};

(global as any).clearInterval = (id: number) => {
  const index = timerIds.indexOf(id);
  if (index > -1) {
    timerIds.splice(index, 1);
  }
};

(global as any).setTimeout = (callback: () => void, _delay: number) => {
  return ++timerId;
};

(global as any).clearTimeout = (_id: number) => {
  // No-op
};
