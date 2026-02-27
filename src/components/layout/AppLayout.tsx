'use client';

import React, { createContext, useContext, useState } from 'react';
import { Header } from './Header';
import { Footer } from './Footer';

interface AppLayoutContextType {
  openAddEventModal: () => void;
}

const AppLayoutContext = createContext<AppLayoutContextType | undefined>(undefined);

export function AppLayout({ children }: { children: React.ReactNode }) {
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);

  const openAddEventModal = () => setIsAddModalOpen(true);
  const closeAddEventModal = () => setIsAddModalOpen(false);

  return (
    <AppLayoutContext.Provider value={{ openAddEventModal }}>
      <div className="min-h-screen flex flex-col">
        <Header onAddEvent={openAddEventModal} />
        <main className="flex-1">
          <AppLayoutContext.Consumer>
            {(context) => {
              // Pass context to children via a render prop or cloneElement
              return <>{children}</>;
            }}
          </AppLayoutContext.Consumer>
        </main>
        <Footer />
      </div>
    </AppLayoutContext.Provider>
  );
}

export function useAppLayout() {
  const context = useContext(AppLayoutContext);
  if (!context) {
    throw new Error('useAppLayout must be used within AppLayout');
  }
  return context;
}
