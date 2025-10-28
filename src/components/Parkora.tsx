import React from "react";
import { motion, AnimatePresence } from "framer-motion";
import { MapPin, PhoneCall, Mic, Car, CreditCard, Clock, Navigation, Star, Sparkles, Settings, QrCode, Search, ChevronRight, Building2, ShieldCheck, BadgeCheck, Info, Home, Calendar, User } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription, DialogTrigger } from "@/components/ui/dialog";

const spots = [
  { id: 1, name: "Astra Mall Parking", distance: "220 m", price: "฿45/hr", rating: 4.8, slots: 12, tag: "Covered", image: "https://images.unsplash.com/photo-1511919884226-fd3cad34687c?q=80&w=1200&auto=format&fit=crop" },
  { id: 2, name: "Riverside Tower B2", distance: "480 m", price: "฿35/hr", rating: 4.6, slots: 7, tag: "EV Fast", image: "https://images.unsplash.com/photo-1483721310020-03333e577078?q=80&w=1200&auto=format&fit=crop" },
  { id: 3, name: "Silom Smart Park", distance: "0.9 km", price: "฿30/hr", rating: 4.7, slots: 22, tag: "Outdoor", image: "https://images.unsplash.com/photo-1518779578993-ec3579fee39f?q=80&w=1200&auto=format&fit=crop" },
];

export default function Parkora() {
  const [query, setQuery] = React.useState("");
  const [aiOpen, setAiOpen] = React.useState(false);
  const [activeTab, setActiveTab] = React.useState("home");

  return (
    <div className="min-h-screen w-full bg-[#03171e] text-white">
      <div className="pointer-events-none fixed inset-0 -z-10">
        <div className="absolute -top-24 -left-16 h-80 w-80 rounded-full bg-emerald-500/10 blur-3xl" />
        <div className="absolute top-10 right-0 h-96 w-96 rounded-full bg-cyan-600/20 blur-3xl" />
        <div className="absolute bottom-0 left-1/3 h-72 w-72 rounded-full bg-teal-400/10 blur-3xl" />
      </div>

      <div className="mx-auto max-w-md px-4 pb-28 pt-6">
        {/* Tab Content */}
        {activeTab === "home" && (
          <>
        <div className="mb-5 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="rounded-2xl bg-white/5 p-2 backdrop-blur">
              <MapPin className="h-5 w-5 text-teal-300" />
            </div>
            <div>
              <p className="text-xs uppercase tracking-widest text-slate-400">Your location</p>
              <p className="font-semibold text-teal-100">Sathorn, Bangkok</p>
            </div>
          </div>
          <Button variant="secondary" className="rounded-2xl border border-white/10 bg-white/5 text-white hover:bg-white/10">
            <Settings className="mr-2 h-4 w-4" />
            Settings
          </Button>
        </div>

        <div className="mb-6">
          <div className="relative">
            <Input value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Search destination..." className="h-12 rounded-2xl border-[#033e3c] bg-white/5 pl-11 text-white placeholder:text-slate-400 focus-visible:ring-2 focus-visible:ring-teal-500" />
            <Search className="absolute left-3 top-1/2 h-5 w-5 -translate-y-1/2 text-slate-400" />
          </div>
          <div className="mt-3 flex gap-2 overflow-auto">
            {["Closest", "Best rated", "EV fast", "Covered", "Budget"].map((f) => (
              <Badge key={f} variant="secondary" className="rounded-full bg-[#083b38]/70 px-3 py-1 text-teal-100">
                {f}
              </Badge>
            ))}
          </div>
        </div>

        <Card className="mb-6 overflow-hidden rounded-3xl border-white/10 bg-gradient-to-br from-[#042024]/80 via-[#032527]/60 to-[#04292d]/40 shadow-2xl">
          <CardHeader className="flex flex-row items-center justify-between p-4">
            <CardTitle className="flex items-center gap-2 text-base text-teal-100">
              <Navigation className="h-5 w-5 text-cyan-300" /> Nearby Smart Spots
            </CardTitle>
            <Badge className="rounded-full bg-teal-500/20 text-teal-200">
              Real‑time <Sparkles className="ml-1 inline h-4 w-4" />
            </Badge>
          </CardHeader>
          <CardContent className="p-0">
            <div className="relative h-56 w-full overflow-hidden">
              {/* Dummy Map Background */}
              <div className="absolute inset-0 bg-gradient-to-br from-slate-800 via-slate-700 to-slate-800">
                {/* Map Grid Pattern */}
                <div className="absolute inset-0 opacity-20">
                  <div className="h-full w-full" style={{
                    backgroundImage: `
                      linear-gradient(rgba(6, 182, 212, 0.1) 1px, transparent 1px),
                      linear-gradient(90deg, rgba(6, 182, 212, 0.1) 1px, transparent 1px)
                    `,
                    backgroundSize: '20px 20px'
                  }} />
                </div>
                
                {/* Map Roads */}
                <div className="absolute inset-0">
                  {/* Main Road */}
                  <div className="absolute top-1/2 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-cyan-400/30 to-transparent" />
                  <div className="absolute top-1/2 left-1/2 top-0 bottom-0 w-1 bg-gradient-to-b from-transparent via-cyan-400/30 to-transparent" />
                  
                  {/* Side Roads */}
                  <div className="absolute top-1/3 left-0 right-0 h-0.5 bg-gradient-to-r from-transparent via-teal-300/20 to-transparent" />
                  <div className="absolute top-2/3 left-0 right-0 h-0.5 bg-gradient-to-r from-transparent via-teal-300/20 to-transparent" />
                  <div className="absolute top-0 bottom-0 left-1/3 w-0.5 bg-gradient-to-b from-transparent via-teal-300/20 to-transparent" />
                  <div className="absolute top-0 bottom-0 left-2/3 w-0.5 bg-gradient-to-b from-transparent via-teal-300/20 to-transparent" />
                </div>

                {/* Buildings */}
                <div className="absolute top-4 left-4 h-8 w-6 bg-slate-600/40 rounded-sm" />
                <div className="absolute top-8 left-12 h-6 w-8 bg-slate-600/40 rounded-sm" />
                <div className="absolute top-6 right-8 h-10 w-6 bg-slate-600/40 rounded-sm" />
                <div className="absolute bottom-8 left-8 h-8 w-10 bg-slate-600/40 rounded-sm" />
                <div className="absolute bottom-6 right-4 h-6 w-8 bg-slate-600/40 rounded-sm" />
                
                {/* Trees/Parks */}
                <div className="absolute top-12 left-1/4 h-4 w-4 bg-green-600/30 rounded-full" />
                <div className="absolute bottom-12 right-1/4 h-5 w-5 bg-green-600/30 rounded-full" />
                <div className="absolute top-1/2 left-1/6 h-3 w-3 bg-green-600/30 rounded-full" />
              </div>

              {/* Parking Spots */}
              <SpotPin x="20%" y="30%" label="฿35" />
              <SpotPin x="65%" y="50%" label="฿45" hot />
              <SpotPin x="40%" y="70%" label="฿30" />
              
              {/* User Location */}
              <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2">
                <div className="h-3 w-3 rounded-full bg-cyan-400 shadow-[0_0_20px_rgba(6,182,212,0.8)] animate-pulse" />
                <div className="absolute inset-0 h-3 w-3 rounded-full bg-cyan-400/30 animate-ping" />
              </div>

              {/* Map Controls */}
              <div className="absolute top-3 right-3 flex flex-col gap-2">
                <div className="rounded-lg bg-black/20 p-2 backdrop-blur">
                  <Navigation className="h-4 w-4 text-cyan-300" />
                </div>
                <div className="rounded-lg bg-black/20 p-2 backdrop-blur">
                  <div className="h-4 w-4 rounded border border-cyan-300" />
                </div>
              </div>

              {/* Bottom Info Bar */}
              <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between rounded-2xl bg-[#021314]/80 p-3 backdrop-blur">
                <div className="flex items-center gap-2 text-sm text-teal-100">
                  <Car className="h-4 w-4 text-cyan-300" /> Plate: BKK • 9087
                </div>
                <div className="flex items-center gap-3 text-xs text-teal-300">
                  <div className="flex items-center gap-1"><Clock className="h-4 w-4" /> 2h free</div>
                  <div className="flex items-center gap-1"><ShieldCheck className="h-4 w-4" /> Secured</div>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        <div className="mb-4 flex snap-x gap-4 overflow-x-auto pb-2">
          {spots.map((s, i) => (
            <motion.div key={s.id} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.06 }} className="min-w-[85%] snap-center">
              <Card className="overflow-hidden rounded-3xl border-white/10 bg-[#062224]/70 backdrop-blur">
                <div className="relative h-36 w-full overflow-hidden">
                  <img src={s.image} alt={s.name} className="h-full w-full object-cover" />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#03171e]/70 via-transparent" />
                  <div className="absolute left-3 top-3 flex items-center gap-2">
                    <Badge className="rounded-full bg-[#021a1c]/70 text-teal-100">{s.tag}</Badge>
                    <Badge className="rounded-full bg-cyan-600/30 text-teal-50">
                      <BadgeCheck className="mr-1 inline h-4 w-4" /> Available: {s.slots}
                    </Badge>
                  </div>
                </div>
                <CardContent className="p-4">
                  <div className="mb-1 flex items-center justify-between">
                    <div className="font-semibold text-teal-100">{s.name}</div>
                    <div className="flex items-center gap-1 text-cyan-300">
                      <Star className="h-4 w-4 fill-cyan-300" /> {s.rating}
                    </div>
                  </div>
                  <div className="mb-3 flex items-center justify-between text-sm text-teal-300">
                    <div className="flex items-center gap-2"><Building2 className="h-4 w-4" /> {s.distance}</div>
                    <div className="flex items-center gap-2"><CreditCard className="h-4 w-4" /> {s.price}</div>
                  </div>
                  <div className="flex items-center justify-between">
                    <Button className="rounded-2xl bg-cyan-700 hover:bg-cyan-600">
                      Reserve Now <ChevronRight className="ml-1 h-4 w-4" />
                    </Button>
                    <Button variant="secondary" className="rounded-2xl border-white/10 bg-white/10 text-white hover:bg-white/20">
                      <QrCode className="mr-2 h-4 w-4" /> Scan to Enter
                    </Button>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>

        <Card className="mb-24 rounded-3xl border-white/10 bg-gradient-to-br from-[#021c1e]/60 to-[#032527]/40">
          <CardHeader className="pb-2">
            <CardTitle className="flex items-center gap-2 text-base text-teal-100">
              <Clock className="h-5 w-5 text-cyan-400" /> Active Reservation
            </CardTitle>
          </CardHeader>
          <CardContent className="grid grid-cols-2 gap-3 p-4 text-sm text-teal-200">
            {["Time Left", "Zone", "Rate", "Vehicle"].map((label, i) => (
              <div key={i} className="rounded-2xl bg-[#041b1d]/70 p-3">
                <div className="text-xs text-slate-400">{label}</div>
                <div className="text-lg font-semibold text-teal-100">
                  {label === "Time Left" ? "01:18:42" : label === "Zone" ? "B2 • Aisle 14" : label === "Rate" ? "฿35/hr" : "Tesla Model 3"}
                </div>
              </div>
            ))}
          </CardContent>
        </Card>
          </>
        )}

        {activeTab === "search" && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3 }}
            className="space-y-6"
          >
            <div className="mb-6">
              <h1 className="mb-4 text-2xl font-bold text-teal-100">Find Parking</h1>
              <div className="relative">
                <Input 
                  value={query} 
                  onChange={(e) => setQuery(e.target.value)} 
                  placeholder="Search destination..." 
                  className="h-12 rounded-2xl border-[#033e3c] bg-white/5 pl-11 text-white placeholder:text-slate-400 focus-visible:ring-2 focus-visible:ring-teal-500" 
                />
                <Search className="absolute left-3 top-1/2 h-5 w-5 -translate-y-1/2 text-slate-400" />
              </div>
              <div className="mt-3 flex gap-2 overflow-auto">
                {["Closest", "Best rated", "EV fast", "Covered", "Budget"].map((f) => (
                  <Badge key={f} variant="secondary" className="rounded-full bg-[#083b38]/70 px-3 py-1 text-teal-100">
                    {f}
                  </Badge>
                ))}
              </div>
            </div>

            <Card className="overflow-hidden rounded-3xl border-white/10 bg-gradient-to-br from-[#042024]/80 via-[#032527]/60 to-[#04292d]/40 shadow-2xl">
              <CardHeader className="flex flex-row items-center justify-between p-4">
                <CardTitle className="flex items-center gap-2 text-base text-teal-100">
                  <Navigation className="h-5 w-5 text-cyan-300" /> Search Results
                </CardTitle>
                <Badge className="rounded-full bg-teal-500/20 text-teal-200">
                  {spots.length} spots found
                </Badge>
              </CardHeader>
              <CardContent className="p-0">
                <div className="relative h-56 w-full bg-[radial-gradient(120%_120%_at_50%_0%,#0d948822_0%,#0284c722_45%,#03171e_80%)]">
                  <SpotPin x="20%" y="30%" label="฿35" />
                  <SpotPin x="65%" y="50%" label="฿45" hot />
                  <SpotPin x="40%" y="70%" label="฿30" />
                </div>
              </CardContent>
            </Card>

            <div className="space-y-4">
              {spots.map((s, i) => (
                <motion.div key={s.id} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.1 }}>
                  <Card className="overflow-hidden rounded-3xl border-white/10 bg-[#062224]/70 backdrop-blur">
                    <div className="relative h-32 w-full overflow-hidden">
                      <img src={s.image} alt={s.name} className="h-full w-full object-cover" />
                      <div className="absolute inset-0 bg-gradient-to-t from-[#03171e]/70 via-transparent" />
                      <div className="absolute left-3 top-3 flex items-center gap-2">
                        <Badge className="rounded-full bg-[#021a1c]/70 text-teal-100">{s.tag}</Badge>
                        <Badge className="rounded-full bg-cyan-600/30 text-teal-50">
                          <BadgeCheck className="mr-1 inline h-4 w-4" /> {s.slots}
                        </Badge>
                      </div>
                    </div>
                    <CardContent className="p-4">
                      <div className="mb-2 flex items-center justify-between">
                        <div className="font-semibold text-teal-100">{s.name}</div>
                        <div className="flex items-center gap-1 text-cyan-300">
                          <Star className="h-4 w-4 fill-cyan-300" /> {s.rating}
                        </div>
                      </div>
                      <div className="mb-3 flex items-center justify-between text-sm text-teal-300">
                        <div className="flex items-center gap-2"><Building2 className="h-4 w-4" /> {s.distance}</div>
                        <div className="flex items-center gap-2"><CreditCard className="h-4 w-4" /> {s.price}</div>
                      </div>
                      <Button className="w-full rounded-2xl bg-cyan-700 hover:bg-cyan-600">
                        Reserve Now <ChevronRight className="ml-1 h-4 w-4" />
                      </Button>
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
            </div>
          </motion.div>
        )}

        {activeTab === "reservations" && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3 }}
            className="space-y-6"
          >
            <div className="mb-6">
              <h1 className="mb-2 text-2xl font-bold text-teal-100">My Reservations</h1>
              <p className="text-slate-400">Manage your parking spots</p>
            </div>

            <Card className="rounded-3xl border-white/10 bg-gradient-to-br from-[#021c1e]/60 to-[#032527]/40">
              <CardHeader className="pb-2">
                <CardTitle className="flex items-center gap-2 text-base text-teal-100">
                  <Clock className="h-5 w-5 text-cyan-400" /> Active Reservation
                </CardTitle>
              </CardHeader>
              <CardContent className="grid grid-cols-2 gap-3 p-4 text-sm text-teal-200">
                {["Time Left", "Zone", "Rate", "Vehicle"].map((label, i) => (
                  <div key={i} className="rounded-2xl bg-[#041b1d]/70 p-3">
                    <div className="text-xs text-slate-400">{label}</div>
                    <div className="text-lg font-semibold text-teal-100">
                      {label === "Time Left" ? "01:18:42" : label === "Zone" ? "B2 • Aisle 14" : label === "Rate" ? "฿35/hr" : "Tesla Model 3"}
                    </div>
                  </div>
                ))}
              </CardContent>
            </Card>

            <Card className="rounded-3xl border-white/10 bg-gradient-to-br from-[#042024]/80 via-[#032527]/60 to-[#04292d]/40">
              <CardHeader>
                <CardTitle className="flex items-center gap-2 text-base text-teal-100">
                  <Calendar className="h-5 w-5 text-cyan-300" /> Recent Reservations
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                {[
                  { name: "Astra Mall Parking", date: "Yesterday", status: "Completed", price: "฿90" },
                  { name: "Riverside Tower B2", date: "Dec 15", status: "Completed", price: "฿70" },
                  { name: "Silom Smart Park", date: "Dec 12", status: "Completed", price: "฿60" },
                ].map((reservation, i) => (
                  <div key={i} className="flex items-center justify-between rounded-2xl bg-[#041b1d]/70 p-3">
                    <div>
                      <div className="font-medium text-teal-100">{reservation.name}</div>
                      <div className="text-sm text-slate-400">{reservation.date}</div>
                    </div>
                    <div className="text-right">
                      <div className="text-sm font-medium text-teal-200">{reservation.price}</div>
                      <div className="text-xs text-slate-400">{reservation.status}</div>
                    </div>
                  </div>
                ))}
              </CardContent>
            </Card>
          </motion.div>
        )}

        {activeTab === "profile" && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3 }}
            className="space-y-6"
          >
            <div className="mb-6 text-center">
              <div className="mx-auto mb-4 h-20 w-20 rounded-full bg-gradient-to-br from-cyan-500 to-teal-500 p-0.5">
                <div className="h-full w-full rounded-full bg-[#03171e] flex items-center justify-center">
                  <User className="h-8 w-8 text-cyan-300" />
                </div>
              </div>
              <h1 className="text-2xl font-bold text-teal-100">John Doe</h1>
              <p className="text-slate-400">john.doe@email.com</p>
            </div>

            <Card className="rounded-3xl border-white/10 bg-gradient-to-br from-[#042024]/80 via-[#032527]/60 to-[#04292d]/40">
              <CardHeader>
                <CardTitle className="flex items-center gap-2 text-base text-teal-100">
                  <Settings className="h-5 w-5 text-cyan-300" /> Account Settings
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                {[
                  { label: "Payment Methods", icon: CreditCard },
                  { label: "Notifications", icon: PhoneCall },
                  { label: "Privacy & Security", icon: ShieldCheck },
                  { label: "Help & Support", icon: Info },
                ].map((item, i) => (
                  <div key={i} className="flex items-center justify-between rounded-2xl bg-[#041b1d]/70 p-4">
                    <div className="flex items-center gap-3">
                      <item.icon className="h-5 w-5 text-cyan-300" />
                      <span className="text-teal-100">{item.label}</span>
                    </div>
                    <ChevronRight className="h-4 w-4 text-slate-400" />
                  </div>
                ))}
              </CardContent>
            </Card>

            <Card className="rounded-3xl border-white/10 bg-gradient-to-br from-[#021c1e]/60 to-[#032527]/40">
              <CardHeader>
                <CardTitle className="flex items-center gap-2 text-base text-teal-100">
                  <Star className="h-5 w-5 text-cyan-300" /> Statistics
                </CardTitle>
              </CardHeader>
              <CardContent className="grid grid-cols-2 gap-3 p-4 text-sm text-teal-200">
                {[
                  { label: "Total Reservations", value: "47" },
                  { label: "Money Saved", value: "฿1,250" },
                  { label: "Favorite Spots", value: "12" },
                  { label: "Member Since", value: "Jan 2023" },
                ].map((stat, i) => (
                  <div key={i} className="rounded-2xl bg-[#041b1d]/70 p-3 text-center">
                    <div className="text-xs text-slate-400">{stat.label}</div>
                    <div className="text-lg font-semibold text-teal-100">{stat.value}</div>
                  </div>
                ))}
              </CardContent>
            </Card>
          </motion.div>
        )}

        <Dialog open={aiOpen} onOpenChange={setAiOpen}>
          <DialogTrigger asChild>
            <Button size="lg" className="fixed bottom-28 right-6 z-30 h-14 w-14 rounded-2xl bg-gradient-to-br from-teal-600 via-cyan-500 to-emerald-500 p-0 shadow-[0_10px_40px_-10px_rgba(13,148,136,0.6)] hover:opacity-95" aria-label="AI Call">
              <PhoneCall className="h-6 w-6" />
            </Button>
          </DialogTrigger>

          <DialogContent className="max-w-md rounded-3xl border-white/10 bg-[#031a1d]/95 p-0 text-white backdrop-blur">
            <DialogHeader className="space-y-1 border-b border-white/10 p-6">
              <DialogTitle className="flex items-center gap-2 text-xl text-teal-100">
                <Sparkles className="h-5 w-5 text-cyan-400" /> Parkora AI Concierge
              </DialogTitle>
              <DialogDescription className="text-teal-300">
                Hands‑free booking, navigation help, pricing & safety tips.
              </DialogDescription>
            </DialogHeader>

            <div className="space-y-4 p-6">
              <div className="h-36 overflow-auto rounded-2xl border border-white/10 bg-[#042224]/60 p-4 text-sm leading-relaxed">
                <p className="text-slate-400">You: "Find EV fast‑charge parking under ฿50/hr."</p>
                <p className="mt-2 text-teal-200">AI: "I found 3 options within 600 m. Silom Smart Park is 0.9 km with 22 slots at ฿30/hr. Reserve for 2 hours?"</p>
              </div>

              <div className="grid grid-cols-2 gap-3">
                {[
                  { t: "Reserve 2h", i: <Clock className="h-4 w-4" /> },
                  { t: "Guide me", i: <Navigation className="h-4 w-4" /> },
                  { t: "Best price", i: <CreditCard className="h-4 w-4" /> },
                  { t: "Safety tips", i: <ShieldCheck className="h-4 w-4" /> },
                ].map((q) => (
                  <Button key={q.t} variant="secondary" className="h-11 rounded-2xl border-white/10 bg-[#063033]/60 text-white hover:bg-[#0b3f43]">
                    {q.i}
                    <span className="ml-2">{q.t}</span>
                  </Button>
                ))}
              </div>

              <div className="flex items-center justify-between rounded-2xl border border-white/10 bg-[#041b1d]/70 p-4">
                <div className="flex items-center gap-3">
                  <div className="grid h-10 w-10 place-items-center rounded-xl bg-gradient-to-br from-cyan-600 to-emerald-500">
                    <Mic className="h-5 w-5" />
                  </div>
                  <div className="text-sm">
                    <div className="font-medium text-teal-100">Listening…</div>
                    <div className="text-slate-400">Say "Book the first one for 2 hours".</div>
                  </div>
                </div>
                <div className="flex gap-2">
                  <Button className="rounded-xl bg-cyan-700 hover:bg-cyan-600">Mute</Button>
                  <Button variant="secondary" className="rounded-xl border-white/10 bg-white/10 text-white hover:bg-white/20">End</Button>
                </div>
              </div>

              <p className="flex items-start gap-2 text-xs text-slate-400">
                <Info className="mt-0.5 h-4 w-4" /> Prototype: connect to Twilio or GPT Realtime for live AI voice.
              </p>
            </div>
          </DialogContent>
        </Dialog>

        {/* Bottom Navigation */}
        <div className="fixed bottom-0 left-0 right-0 z-40 mx-auto max-w-md">
          <div className="mx-4 mb-4 rounded-3xl border border-white/10 bg-[#031a1d]/95 backdrop-blur-xl">
            <div className="flex items-center justify-around p-2">
              {[
                { id: "home", label: "Home", icon: Home },
                { id: "search", label: "Search", icon: Search },
                { id: "reservations", label: "My Spots", icon: Calendar },
                { id: "profile", label: "Profile", icon: User },
              ].map((tab) => (
                <motion.button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`relative flex flex-col items-center gap-1 rounded-2xl px-4 py-3 transition-all duration-200 ${
                    activeTab === tab.id
                      ? "bg-gradient-to-r from-cyan-600/20 to-teal-600/20 text-cyan-300"
                      : "text-slate-400 hover:text-teal-200"
                  }`}
                  whileTap={{ scale: 0.95 }}
                >
                  <tab.icon className={`h-5 w-5 ${activeTab === tab.id ? "text-cyan-300" : ""}`} />
                  <span className="text-xs font-medium">{tab.label}</span>
                  {activeTab === tab.id && (
                    <motion.div
                      layoutId="activeTab"
                      className="absolute inset-0 rounded-2xl bg-gradient-to-r from-cyan-600/10 to-teal-600/10 border border-cyan-500/20"
                      initial={false}
                      transition={{ type: "spring", stiffness: 500, damping: 30 }}
                    />
                  )}
                </motion.button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function SpotPin({ x, y, label, hot }: { x: string; y: string; label: string; hot?: boolean }) {
  return (
    <AnimatePresence>
      <motion.div initial={{ scale: 0, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} transition={{ type: "spring", stiffness: 260, damping: 18 }} className="absolute" style={{ left: x, top: y }}>
        <div className={`group flex -translate-x-1/2 -translate-y-1/2 items-center gap-2`}>
          <div className={`rounded-full px-2 py-1 text-xs font-semibold shadow-xl backdrop-blur ${hot ? "bg-cyan-600/90 text-white" : "bg-[#042224]/80 text-teal-200"}`}>
            {label}
          </div>
          <div className={`h-3 w-3 rounded-full ${hot ? "bg-cyan-400" : "bg-teal-300"} shadow-[0_0_20px]`} />
        </div>
      </motion.div>
    </AnimatePresence>
  );
}
