import { useState, useLayoutEffect, useRef } from "react";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { ArrowLeft } from "lucide-react";
import { siteConfig } from "@/config/site-config";
import { useBookingModal, BookingService } from "@/contexts/BookingModalContext";
import CalendlyInline from "./calendly/CalendlyInline";

type View = "services" | "calendly";

export default function BookingModal() {
  const { isOpen, preselectedService, closeModal } = useBookingModal();
  const [view, setView] = useState<View>("services");
  const [selectedService, setSelectedService] = useState<BookingService | null>(null);
  const resetTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  // useLayoutEffect fires before paint — prevents the services screen flashing
  // before switching to the calendly view when opened with a preselected service.
  useLayoutEffect(() => {
    if (isOpen) {
      if (resetTimerRef.current) {
        clearTimeout(resetTimerRef.current);
        resetTimerRef.current = null;
      }
      if (preselectedService) {
        setSelectedService(preselectedService);
        setView("calendly");
      } else {
        setSelectedService(null);
        setView("services");
      }
    }
  }, [isOpen, preselectedService]);

  const handleClose = () => {
    closeModal();
    resetTimerRef.current = setTimeout(() => {
      setView("services");
      setSelectedService(null);
      resetTimerRef.current = null;
    }, 300);
  };

  const handleBookThis = (service: BookingService) => {
    setSelectedService(service);
    setView("calendly");
  };

  const handleBack = () => {
    setView("services");
    setSelectedService(null);
  };

  return (
    <Dialog open={isOpen} onOpenChange={(open) => !open && handleClose()}>
      <DialogContent
        className={view === "calendly" ? "p-0" : "sm:max-w-2xl rounded-2xl max-h-[90vh] flex flex-col overflow-hidden"}
        style={view === "calendly" ? {
          position: "fixed",
          top: 0,
          left: 0,
          width: "100vw",
          height: "100vh",
          maxWidth: "100vw",
          transform: "none",
          borderRadius: 0,
          overflow: "hidden",
        } : undefined}
      >
        {view === "services" ? (
          <>
            <DialogHeader className="shrink-0">
              <DialogTitle className="text-2xl font-bold">Book Your Appointment</DialogTitle>
              <p className="text-sm text-muted-foreground">
                Choose the service that best fits your needs — we'll see you soon.
              </p>
            </DialogHeader>

            <div className="overflow-y-auto scrollbar-hide">
              <div className="grid sm:grid-cols-2 gap-4 mt-2">
                {siteConfig.services.map((service) => (
                  <div
                    key={service.id}
                    className="rounded-xl border border-border bg-card/90 p-5 flex flex-col gap-3 hover:border-primary/50 hover:shadow-md transition-all duration-200"
                  >
                    <div className="flex-1">
                      <h3 className="font-semibold text-base mb-1">{service.name}</h3>
                      <p className="text-sm text-muted-foreground leading-relaxed">{service.focus}</p>
                    </div>
                    <Button size="sm" className="w-full" onClick={() => handleBookThis(service)}>
                      Book This
                    </Button>
                  </div>
                ))}
              </div>
            </div>
          </>
        ) : (
          <div className="flex flex-col h-full">
            {/* Header bar — pr-12 leaves room for the Dialog's built-in close button */}
            <div className="flex items-center gap-3 px-4 py-3 pr-12 border-b border-border shrink-0 bg-background">
              <Button variant="ghost" size="sm" onClick={handleBack} className="gap-1.5 text-sm">
                <ArrowLeft className="w-4 h-4" />
                Back
              </Button>
              {selectedService && (
                <p className="text-sm font-medium truncate">{selectedService.name}</p>
              )}
            </div>

            {/* Calendly widget */}
            <div style={{ width: "100%", height: "100%", overflow: "hidden" }}>
              <CalendlyInline url={selectedService?.calendlyUrl ?? siteConfig.calendly.url} />
            </div>
          </div>
        )}
      </DialogContent>
    </Dialog>
  );
}
