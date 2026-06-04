import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { 
  Building, 
  User, 
  Rocket, 
  Workflow, 
  Coins, 
  Sparkles, 
  Calendar, 
  ChevronRight, 
  ChevronLeft, 
  CheckSquare, 
  Square,
  Clock,
  CheckCircle2,
  CalendarCheck2
} from "lucide-react";

export default function ContactFunnel() {
  const [step, setStep] = useState(1);
  const [segment, setSegment] = useState("");
  const [budget, setBudget] = useState("");
  const [selectedServices, setSelectedServices] = useState<string[]>([]);
  const [scheduleDate, setScheduleDate] = useState("");
  const [scheduleTime, setScheduleTime] = useState("");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [isBooked, setIsBooked] = useState(false);

  const servicesList = [
    "Personal Branding Strategy",
    "Business Rebranding Concept",
    "PR & Media Features Placement",
    "Conversion-Optimized Web App",
    "Google Ads Performance Marketing",
    "Outbound Lead Generation Pipelines",
    "Omnichannel Content Organization"
  ];

  const handleServiceToggle = (srv: string) => {
    if (selectedServices.includes(srv)) {
      setSelectedServices(selectedServices.filter(s => s !== srv));
    } else {
      setSelectedServices([...selectedServices, srv]);
    }
  };

  const datesAvailable = [
    { label: "Mon, Jun 8", val: "2026-06-08" },
    { label: "Tue, Jun 9", val: "2026-06-09" },
    { label: "Wed, Jun 10", val: "2026-06-10" },
    { label: "Thu, Jun 11", val: "2026-06-11" },
    { label: "Fri, Jun 12", val: "2026-06-12" }
  ];

  const timeSlots = ["10:00 AM", "11:30 AM", "01:00 PM", "03:30 PM", "05:00 PM"];

  const handleBooking = (e: React.FormEvent) => {
    e.preventDefault();
    if (name && email && scheduleDate && scheduleTime) {
      setIsBooked(true);
    }
  };

  return (
    <section id="contact" className="py-24 px-4 bg-[#0A0A0A] relative border-t border-white/[0.05]">
      <div className="absolute inset-0 bg-indigo-500/[0.015] pointer-events-none" />

      <div className="max-w-3xl mx-auto">
        <div className="text-center mb-16">
          <span className="text-xs font-mono font-bold tracking-widest text-indigo-400 bg-indigo-500/10 px-3.5 py-1.5 rounded-full uppercase border border-indigo-500/20">
            Briefing Funnel
          </span>
          <h2 className="text-3xl md:text-5xl font-sans font-extrabold tracking-tighter text-white mt-4">
            Qualify Your <span className="gradient-text">Authority Audit</span>
          </h2>
          <p className="text-zinc-400 text-xs md:text-sm mt-3 uppercase tracking-wider">
            Define your growth vector and secure your live strategic consult
          </p>
        </div>

        <div className="glass rounded-3xl p-6 md:p-8 backdrop-blur-md shadow-2xl relative min-h-[440px] flex flex-col justify-between">
          
          {/* Header indicator bar */}
          <div className="flex items-center justify-between border-b border-white/5 pb-4 mb-6 text-xs font-mono font-bold">
            <span className="text-indigo-400">QUALIFICATION STRATEGY</span>
            <div className="flex gap-1.5">
              {[1, 2, 3, 4].map((s) => (
                <span 
                  key={s} 
                  className={`w-3.5 h-1.5 rounded-full ${s <= step ? 'bg-indigo-500' : 'bg-zinc-800'}`} 
                />
              ))}
            </div>
          </div>

          <div>
            <AnimatePresence mode="wait">
              {/* Step 1: Segmentation */}
              {step === 1 && (
                <motion.div
                  key="step-1"
                  initial={{ opacity: 0, x: 15 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -15 }}
                  className="space-y-6"
                >
                  <div className="space-y-1.5">
                    <h3 className="text-white font-sans font-bold text-lg md:text-xl">
                      Step 1: Who are you representing?
                    </h3>
                    <p className="text-zinc-400 text-xs leading-relaxed">
                      We model our resources differently depending on personal vs corporate campaign structures.
                    </p>
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    {[
                      { label: "Individual / Founder", value: "Individual", icon: User },
                      { label: "Business Firm", value: "Business", icon: Building },
                      { label: "Tech Startup", value: "Startup", icon: Rocket },
                      { label: "Digital Agency", value: "Agency", icon: Workflow }
                    ].map((item) => {
                      const Icon = item.icon;
                      const isSelected = segment === item.value;
                      return (
                        <button
                          key={item.value}
                          onClick={() => {
                            setSegment(item.value);
                            setStep(2);
                          }}
                          className={`flex flex-col items-center justify-center p-6 rounded-2xl border transition-all duration-300 cursor-pointer ${
                            isSelected 
                              ? "bg-indigo-600/10 border-indigo-500 text-white shadow-lg shadow-indigo-500/5" 
                              : "bg-zinc-950/60 border-white/5 text-zinc-400 hover:text-white hover:border-white/10"
                          }`}
                          id={`segment-btn-${item.value}`}
                        >
                          <Icon className="w-6 h-6 mb-3 text-indigo-400" />
                          <span className="font-sans font-bold text-xs">{item.label}</span>
                        </button>
                      );
                    })}
                  </div>
                </motion.div>
              )}

              {/* Step 2: Budget */}
              {step === 2 && (
                <motion.div
                  key="step-2"
                  initial={{ opacity: 0, x: 15 }}
                  animate={{ opacity: 1, x: 0 }}
                  className="space-y-6"
                >
                  <div className="space-y-1.5">
                    <h3 className="text-white font-sans font-bold text-lg md:text-xl">
                      Step 2: Projected Monthly Growth Budget?
                    </h3>
                    <p className="text-zinc-400 text-xs leading-relaxed">
                      This maps the execution speeds and targeting scope we can lock in during active outreach.
                    </p>
                  </div>

                  <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                    {[
                      { label: "₹50K+", value: "50K+" },
                      { label: "₹1 Lakh+", value: "1L+" },
                      { label: "₹5 Lakh+", value: "5L+" },
                      { label: "₹10 Lakh+", value: "10L+" }
                    ].map((item) => {
                      const isSelected = budget === item.value;
                      return (
                        <button
                          key={item.value}
                          onClick={() => {
                            setBudget(item.value);
                            setStep(3);
                          }}
                          className={`flex flex-col items-center justify-center p-4 rounded-xl border transition-all duration-300 h-24 hover:bg-[#111119]/40 cursor-pointer ${
                            isSelected 
                              ? "bg-indigo-600/15 border-indigo-500 text-white shadow shadow-indigo-500/10" 
                              : "bg-zinc-950/60 border-white/5 text-zinc-400 hover:text-white"
                          }`}
                          id={`budget-btn-${item.value}`}
                        >
                          <Coins className="w-5 h-5 mb-2 text-indigo-400" />
                          <span className="font-sans font-extrabold text-sm">{item.label}</span>
                        </button>
                      );
                    })}
                  </div>
                </motion.div>
              )}

              {/* Step 3: Scope */}
              {step === 3 && (
                <motion.div
                  key="step-3"
                  initial={{ opacity: 0, x: 15 }}
                  animate={{ opacity: 1, x: 0 }}
                  className="space-y-6"
                >
                  <div className="space-y-1.5">
                    <h3 className="text-white font-sans font-bold text-lg md:text-xl">
                      Step 3: Select Required Growth Channels
                    </h3>
                    <p className="text-zinc-400 text-xs leading-relaxed">
                      Choose as many channels as you require. Let's target exactly what you need.
                    </p>
                  </div>

                  <div className="space-y-2 max-h-[220px] overflow-y-auto pr-2">
                    {servicesList.map((srv) => {
                      const isChecked = selectedServices.includes(srv);
                      return (
                        <button
                          key={srv}
                          onClick={() => handleServiceToggle(srv)}
                          className={`w-full flex items-center justify-between p-3.5 rounded-xl border text-left text-xs font-semibold transition-all cursor-pointer ${
                            isChecked 
                              ? "bg-indigo-950/20 border-indigo-500/40 text-white" 
                              : "bg-zinc-950/60 border-white/5 text-zinc-400 hover:text-white"
                          }`}
                          id={`scope-btn-${srv.replace(/\s+/g, '-').toLowerCase()}`}
                        >
                          <span>{srv}</span>
                          {isChecked ? (
                            <CheckSquare className="w-4 h-4 text-indigo-400" />
                          ) : (
                            <Square className="w-4 h-4 text-zinc-600" />
                          )}
                        </button>
                      );
                    })}
                  </div>
                </motion.div>
              )}

              {/* Step 4: Cal.com Inline calendar mockup details */}
              {step === 4 && (
                <motion.div
                  key="step-4"
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="space-y-6"
                >
                  {!isBooked ? (
                    <form onSubmit={handleBooking} className="space-y-5">
                      <div className="space-y-1.5">
                        <div className="flex items-center gap-1.5 text-indigo-400 font-mono text-[10px] font-bold">
                          <Sparkles className="w-3.5 h-3.5" />
                          <span>SECURE LIVE SCHEDULER</span>
                        </div>
                        <h3 className="text-white font-sans font-bold text-lg md:text-xl">
                          Select Briefing Date & Time
                        </h3>
                        <p className="text-zinc-400 text-xs leading-relaxed">
                          Secure your complimentary strategy review with a Brandfra director directly on-screen.
                        </p>
                      </div>

                      {/* Date selection row */}
                      <div>
                        <span className="text-[9px] font-mono text-zinc-500 uppercase font-bold">Available Briefing Dates</span>
                        <div className="grid grid-cols-5 gap-1.5 mt-1.5">
                          {datesAvailable.map((d) => (
                            <button
                              key={d.val}
                              type="button"
                              onClick={() => setScheduleDate(d.val)}
                              className={`py-2 text-[10px] font-mono rounded-lg border transition-all text-center cursor-pointer ${
                                scheduleDate === d.val 
                                  ? "bg-indigo-600 border-indigo-400 text-white font-bold" 
                                  : "bg-zinc-950/60 border-white/5 text-zinc-400 hover:text-white"
                              }`}
                              id={`date-btn-${d.val}`}
                            >
                              {d.label}
                            </button>
                          ))}
                        </div>
                      </div>

                      {/* Time selection row */}
                      {scheduleDate && (
                        <div>
                          <span className="text-[9px] font-mono text-zinc-500 uppercase font-bold flex items-center gap-1">
                            <Clock className="w-3 h-3 text-zinc-500" />
                            <span>Select Time (Your Local Timezone)</span>
                          </span>
                          <div className="grid grid-cols-5 gap-1.5 mt-1.5">
                            {timeSlots.map((time) => (
                              <button
                                key={time}
                                type="button"
                                onClick={() => setScheduleTime(time)}
                                className={`py-1.5 text-[9px] font-mono rounded-lg border transition-all text-center cursor-pointer ${
                                  scheduleTime === time 
                                    ? "bg-indigo-600 border-indigo-400 text-white font-bold" 
                                    : "bg-zinc-950/60 border-white/5 text-zinc-400 hover:text-white"
                                }`}
                                id={`time-btn-${time.replace(/[: ]/g, '-')}`}
                              >
                                {time}
                              </button>
                            ))}
                          </div>
                        </div>
                      )}

                      {/* Personal credentials fields */}
                      {scheduleTime && (
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-4 pt-4 border-t border-white/5">
                          <div>
                            <label htmlFor="funnel-name" className="text-[9px] font-mono text-zinc-500 uppercase font-bold">Full Name</label>
                            <input
                              id="funnel-name"
                              type="text"
                              required
                              value={name}
                              onChange={(e) => setName(e.target.value)}
                              placeholder="Your full name"
                              className="w-full bg-[#08080C] border border-white/5 focus:border-indigo-500/40 rounded-xl px-4 py-3 text-xs text-white placeholder-zinc-600 outline-none transition-colors mt-1"
                            />
                          </div>
                          <div>
                            <label htmlFor="funnel-email" className="text-[9px] font-mono text-zinc-500 uppercase font-bold">Work Email Address</label>
                            <input
                              id="funnel-email"
                              type="email"
                              required
                              value={email}
                              onChange={(e) => setEmail(e.target.value)}
                              placeholder="you@company.com"
                              className="w-full bg-[#08080C] border border-white/5 focus:border-indigo-500/40 rounded-xl px-4 py-3 text-xs text-white placeholder-zinc-600 outline-none transition-colors mt-1"
                            />
                          </div>
                        </div>
                      )}

                      {name && email && (
                        <button
                          type="submit"
                          className="w-full bg-indigo-600 hover:bg-indigo-500 text-white font-sans text-xs font-bold py-3.5 rounded-xl transition-all flex items-center justify-center gap-2 shadow-lg shadow-indigo-500/10 mt-6 cursor-pointer"
                        >
                          <CalendarCheck2 className="w-4 h-4" />
                          <span>Secure Strategy Consult Booking</span>
                        </button>
                      )}
                    </form>
                  ) : (
                    <motion.div
                      initial={{ opacity: 0, scale: 0.95 }}
                      animate={{ opacity: 1, scale: 1 }}
                      className="text-center py-8 space-y-6"
                    >
                      <div className="w-16 h-16 rounded-full bg-emerald-500/10 border border-emerald-500 flex items-center justify-center mx-auto">
                        <CheckCircle2 className="w-8 h-8 text-emerald-400" />
                      </div>

                      <div className="space-y-2">
                        <h4 className="text-white font-sans font-black text-xl">
                          Consult Booking Confirmed!
                        </h4>
                        <p className="text-zinc-400 text-xs max-w-sm mx-auto leading-relaxed">
                          Congratulations {name}! We have locked in your strategic visibility brief on <strong className="text-white">{scheduleDate} at {scheduleTime}</strong>. A diagnostic link and calendar invitation have been sent to <strong className="text-white">{email}</strong>.
                        </p>
                      </div>

                      <div className="bg-[#08080C] border border-white/5 rounded-xl p-4 max-w-sm mx-auto text-left text-xs font-mono space-y-1.5 text-zinc-500 uppercase">
                        <div><strong className="text-white font-sans">Segment:</strong> {segment}</div>
                        <div><strong className="text-white font-sans">Budget Rank:</strong> {budget}</div>
                        <div><strong className="text-white font-sans">Channels Selected:</strong> {selectedServices.length || "Standard"}</div>
                      </div>

                      <button
                        onClick={() => {
                          setStep(1);
                          setSegment("");
                          setBudget("");
                          setSelectedServices([]);
                          setScheduleDate("");
                          setScheduleTime("");
                          setIsBooked(false);
                          setName("");
                          setEmail("");
                        }}
                        className="text-xs font-mono font-bold text-zinc-500 hover:text-zinc-300 transition-colors cursor-pointer"
                      >
                        Reset Booking Funnel
                      </button>
                    </motion.div>
                  )}
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Action buttons footer */}
          {!isBooked && step < 4 && (
            <div className="border-t border-white/5 pt-5 mt-8 flex justify-between">
              <button
                disabled={step === 1}
                onClick={() => setStep(step - 1)}
                className={`flex items-center gap-1.5 text-xs font-mono font-bold transition-colors cursor-pointer ${
                  step === 1 ? "text-zinc-700 pointer-events-none" : "text-zinc-400 hover:text-white"
                }`}
              >
                <ChevronLeft className="w-4 h-4" />
                <span>PREVIOUS</span>
              </button>

              <button
                disabled={
                  (step === 1 && !segment) ||
                  (step === 2 && !budget) ||
                  (step === 3 && selectedServices.length === 0)
                }
                onClick={() => setStep(step + 1)}
                className={`flex items-center gap-1.5 text-xs font-mono font-bold transition-all px-4 py-2 rounded-lg border cursor-pointer ${
                  ((step === 1 && !segment) || (step === 2 && !budget) || (step === 3 && selectedServices.length === 0))
                    ? "border-zinc-800 text-zinc-600 pointer-events-none" 
                    : "border-indigo-500/20 bg-indigo-500/10 text-indigo-400 hover:bg-indigo-650 hover:border-indigo-400 hover:text-white"
                }`}
                id="funnel-next-btn"
              >
                <span>CONTINUE</span>
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
