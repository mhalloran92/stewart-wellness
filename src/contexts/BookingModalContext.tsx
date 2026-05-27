import { createContext, useContext, useState, useEffect, ReactNode } from "react";
import { siteConfig } from "@/config/site-config";

type Service = typeof siteConfig.services[0];

interface BookingModalContextValue {
  isOpen: boolean;
  preselectedService: Service | null;
  openModal: () => void;
  openForService: (service: Service) => void;
  closeModal: () => void;
}

const BookingModalContext = createContext<BookingModalContextValue | null>(null);

export function BookingModalProvider({ children }: { children: ReactNode }) {
  const [isOpen, setIsOpen] = useState(false);
  const [preselectedService, setPreselectedService] = useState<Service | null>(null);

  return (
    <BookingModalContext.Provider value={{
      isOpen,
      preselectedService,
      openModal: () => {
        setPreselectedService(null);
        setIsOpen(true);
      },
      openForService: (service) => {
        setPreselectedService(service);
        setIsOpen(true);
      },
      closeModal: () => setIsOpen(false),
    }}>
      {children}
    </BookingModalContext.Provider>
  );
}

export function useBookingModal() {
  const ctx = useContext(BookingModalContext);
  if (!ctx) throw new Error("useBookingModal must be used within BookingModalProvider");
  return ctx;
}

export type { Service as BookingService };
