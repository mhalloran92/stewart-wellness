import { useScrollFadeIn } from "@/hooks/use-scroll-fade-in";
import { Badge } from "@/components/ui/badge";
import { MapPin, Stethoscope, UserCheck, AlertTriangle, Phone, Mail, Clock } from "lucide-react";

const hours = [
  { day: "Monday",    time: "7:00 AM – 7:00 PM", open: true },
  { day: "Tuesday",   time: "Closed",             open: false },
  { day: "Wednesday", time: "7:00 AM – 7:00 PM", open: true },
  { day: "Thursday",  time: "Closed",             open: false },
  { day: "Friday",    time: "7:30 AM – 5:00 PM", open: true },
  { day: "Saturday",  time: "Closed",             open: false },
  { day: "Sunday",    time: "Closed",             open: false },
];

const visitSteps = [
  {
    label: "Step 1",
    title: "Book your consultation",
    description: "Schedule online or call us at (412) 322-1945.",
  },
  {
    label: "Step 2",
    title: "Meet with Dr. Roger or Dr. Ryan Stewart",
    description: "Receive a personalized assessment of your health and wellness needs.",
  },
  {
    label: "Step 3",
    title: "Receive your customized care plan",
    description: "Every care plan is built around your individual needs and wellness goals.",
  },
];

export default function LogisticsSection() {
  const { ref, isVisible } = useScrollFadeIn();

  return (
    <section id="logistics" className="py-24 md:py-32 bg-secondary/20" ref={ref}>
      <div className={`container max-w-5xl ${isVisible ? "animate-fade-in" : "opacity-0"}`}>
        <div className="text-center mb-12 md:mb-16">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">What to Expect</h2>
          <p className="text-muted-foreground max-w-xl mx-auto">
            Located in Pittsburgh’s North Hills, Stewart Wellness Center has been serving the community since 1988.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-12">
          {/* Left column */}
          <div className="space-y-8">
            {/* Location & Contact */}
            <div className="flex gap-4 items-start">
              <div className="w-9 h-9 rounded-md bg-primary/10 flex items-center justify-center shrink-0 mt-0.5">
                <MapPin className="w-5 h-5 text-primary" />
              </div>
              <div className="space-y-1">
                <p className="font-semibold mb-1">Location</p>
                <p className="text-sm text-muted-foreground">2022 Mount Troy Rd, Pittsburgh, PA 15212</p>
                <div className="flex items-center gap-2 text-sm text-muted-foreground">
                  <Phone className="w-3.5 h-3.5 shrink-0" />
                  <span>(412) 322-1945</span>
                </div>
                <div className="flex items-center gap-2 text-sm text-muted-foreground">
                  <Mail className="w-3.5 h-3.5 shrink-0" />
                  <span>stewartwellnesscenter@gmail.com</span>
                </div>
              </div>
            </div>

            {/* Hours */}
            <div className="flex gap-4 items-start">
              <div className="w-9 h-9 rounded-md bg-primary/10 flex items-center justify-center shrink-0 mt-0.5">
                <Clock className="w-5 h-5 text-primary" />
              </div>
              <div>
                <p className="font-semibold mb-3">Hours</p>
                <ul className="space-y-1">
                  {hours.map(({ day, time, open }) => (
                    <li key={day} className="flex justify-between gap-6 text-sm">
                      <span className="text-foreground w-28">{day}</span>
                      <span className={open ? "text-muted-foreground" : "text-muted-foreground/50"}>
                        {time}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>

          {/* Right column */}
          <div className="space-y-8">
            {/* Visit Steps */}
            <div className="flex gap-4 items-start">
              <div className="w-9 h-9 rounded-md bg-primary/10 flex items-center justify-center shrink-0 mt-0.5">
                <Stethoscope className="w-5 h-5 text-primary" />
              </div>
              <div>
                <p className="font-semibold mb-3">Your First Visit</p>
                <ol className="space-y-3 text-sm text-muted-foreground">
                  {visitSteps.map((step) => (
                    <li key={step.title} className="flex gap-3">
                      <div className="mt-0.5 flex h-7 w-7 items-center justify-center rounded-full border border-primary/40 bg-primary/5 text-[11px] font-medium text-primary shrink-0">
                        {step.label}
                      </div>
                      <div>
                        <p className="font-medium text-foreground">{step.title}</p>
                        <p className="text-xs md:text-sm text-muted-foreground leading-relaxed">
                          {step.description}
                        </p>
                      </div>
                    </li>
                  ))}
                </ol>
              </div>
            </div>

            {/* Best For */}
            <div className="flex gap-4 items-start">
              <div className="w-9 h-9 rounded-md bg-primary/10 flex items-center justify-center shrink-0 mt-0.5">
                <UserCheck className="w-5 h-5 text-primary" />
              </div>
              <div>
                <p className="font-semibold mb-3">Best For</p>
                <div className="flex flex-wrap gap-2">
                  {[
                    "Back & neck pain",
                    "Nutritional guidance",
                    "Natural healing",
                    "Drug-free relief",
                    "Whole-body wellness",
                  ].map((tag) => (
                    <Badge key={tag} variant="secondary" className="text-[11px] px-3 py-1 rounded-full">
                      {tag}
                    </Badge>
                  ))}
                </div>
              </div>
            </div>

            {/* Not Ideal For */}
            <div className="flex gap-4 items-start">
              <div className="w-9 h-9 rounded-md bg-destructive/10 flex items-center justify-center shrink-0 mt-0.5">
                <AlertTriangle className="w-5 h-5 text-destructive" />
              </div>
              <div>
                <p className="font-semibold mb-2">Not Ideal For</p>
                <ul className="space-y-1 text-sm text-muted-foreground list-disc list-inside">
                  <li>Patients seeking surgical referrals</li>
                  <li>Emergency or urgent care needs</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
