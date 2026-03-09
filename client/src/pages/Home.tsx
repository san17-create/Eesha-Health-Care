import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { PhoneCall, HeartPulse, Activity, Stethoscope, Baby, BabyIcon, Cigarette, Brain, ScanLine, Ambulance, MapPin } from "lucide-react";

import heroImg from "@/assets/images/hero.jpg";
import doctorsImg from "@/assets/images/doctors.jpg";
import ambulanceImg from "@/assets/images/ambulance.jpg";
import equipmentImg from "@/assets/images/equipment.jpg";
import careImg from "@/assets/images/care.jpg";
import hospitalBuildingImg from "@assets/Screenshot_2026-03-10_003511_1773083197153.png";

export default function Home() {
  return (
    <div className="min-h-screen bg-background">
      {/* Navigation */}
      <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
        <div className="container mx-auto px-4 md:px-6 flex h-16 items-center justify-between">
          <div className="flex items-center gap-2">
            <HeartPulse className="h-6 w-6 text-primary" />
            <span className="text-xl font-bold tracking-tight text-primary">Eesha Hospitals</span>
          </div>
          <nav className="hidden md:flex gap-6 text-sm font-medium">
            <a href="#about" className="text-muted-foreground hover:text-primary transition-colors">About Us</a>
            <a href="#specialties" className="text-muted-foreground hover:text-primary transition-colors">Specialties</a>
            <a href="#services" className="text-muted-foreground hover:text-primary transition-colors">Services</a>
            <a href="#contact" className="text-muted-foreground hover:text-primary transition-colors">Contact</a>
          </nav>
          <div className="flex items-center gap-4">
            <div className="hidden lg:flex items-center gap-2 text-sm font-medium text-muted-foreground bg-muted/50 py-2 px-3 rounded-full">
              <PhoneCall className="h-4 w-4" />
              <span>091213 14201</span>
            </div>
            <Button size="sm" className="rounded-full px-6 font-semibold shadow-sm">
              Book Appointment
            </Button>
          </div>
        </div>
      </header>

      <main>
        {/* Hero Section */}
        <section className="relative overflow-hidden pt-16 md:pt-24 lg:pt-32 pb-16 md:pb-24 lg:pb-32">
          <div className="absolute inset-0 z-0">
            <img 
              src={heroImg} 
              alt="Eesha Hospitals Exterior" 
              className="w-full h-full object-cover opacity-15 saturate-50"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-background via-background/90 to-background/50" />
          </div>
          
          <div className="container relative z-10 mx-auto px-4 md:px-6">
            <div className="max-w-2xl space-y-6">
              <div className="inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-semibold transition-colors focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 border-transparent bg-primary/10 text-primary">
                24/7 Emergency Care
              </div>
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight text-balance leading-tight">
                Vikarabad's Premier <span className="text-primary block">Multispecialty Hospital</span>
              </h1>
              <p className="text-lg md:text-xl text-muted-foreground text-balance max-w-[600px] leading-relaxed">
                A beacon of compassionate care and cutting-edge medical expertise. Your health is our top priority.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 pt-4">
                <Button size="lg" className="rounded-full shadow-md text-base h-12 px-8">
                  Find a Doctor
                </Button>
                <Button size="lg" variant="outline" className="rounded-full bg-background/50 backdrop-blur-sm border-2 text-base h-12 px-8">
                  Explore Services
                </Button>
              </div>
              
              <div className="grid grid-cols-2 md:grid-cols-3 gap-6 pt-8 mt-8 border-t border-border/50">
                <div>
                  <h4 className="text-3xl font-bold text-primary mb-1">50+</h4>
                  <p className="text-sm font-medium text-muted-foreground">Expert Doctors</p>
                </div>
                <div>
                  <h4 className="text-3xl font-bold text-primary mb-1">24/7</h4>
                  <p className="text-sm font-medium text-muted-foreground">Emergency Services</p>
                </div>
                <div className="hidden md:block">
                  <h4 className="text-3xl font-bold text-primary mb-1">15+</h4>
                  <p className="text-sm font-medium text-muted-foreground">Specialties</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* About Section */}
        <section id="about" className="py-16 md:py-24 bg-muted/30">
          <div className="container mx-auto px-4 md:px-6">
            <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
              <div className="space-y-6">
                <div className="inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-semibold bg-secondary/10 text-secondary border-transparent">
                  About Eesha Hospitals
                </div>
                <h2 className="text-3xl md:text-4xl font-bold tracking-tight">State-of-the-art super-specialty care in Vikarabad.</h2>
                <p className="text-muted-foreground text-lg leading-relaxed">
                  Eesha Hospitals welcomes patients to our modern healthcare facility. We offer comprehensive and personalized care for various health concerns, combining highly experienced specialists with advanced medical technology.
                </p>
                <ul className="space-y-4 pt-4">
                  {[
                    "Highly experienced doctors across multiple specialties",
                    "Advanced technology including Dual-slice CT scanner",
                    "Dedicated ICU providing critical care",
                    "Cost-effective, quality healthcare delivery"
                  ].map((item, i) => (
                    <li key={i} className="flex items-start gap-3">
                      <div className="h-6 w-6 rounded-full bg-primary/10 flex items-center justify-center text-primary shrink-0 mt-0.5">
                        <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                        </svg>
                      </div>
                      <span className="text-foreground font-medium">{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="relative">
                <div className="aspect-[4/5] rounded-2xl overflow-hidden shadow-2xl relative z-10 border-8 border-background">
                  <img src={hospitalBuildingImg} alt="Eesha Hospital Building" className="w-full h-full object-cover" />
                </div>
                {/* Decorative blob */}
                <div className="absolute -bottom-6 -right-6 w-48 h-48 bg-primary/20 rounded-full blur-3xl -z-10" />
                <div className="absolute -top-6 -left-6 w-48 h-48 bg-secondary/20 rounded-full blur-3xl -z-10" />
                
                {/* Floating badge */}
                <div className="absolute bottom-12 -left-6 md:-left-12 bg-background p-4 rounded-xl shadow-xl border z-20 flex items-center gap-4 animate-in slide-in-from-bottom-8 duration-700 fade-in">
                  <div className="h-12 w-12 rounded-full bg-primary/10 flex items-center justify-center text-primary">
                    <MapPin className="h-6 w-6" />
                  </div>
                  <div>
                    <p className="text-sm font-semibold">Vikarabad Landmark</p>
                    <p className="text-xs text-muted-foreground">Premier Healthcare Facility</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Specialties Section */}
        <section id="specialties" className="py-16 md:py-24">
          <div className="container mx-auto px-4 md:px-6">
            <div className="text-center max-w-2xl mx-auto space-y-4 mb-12 md:mb-16">
              <h2 className="text-3xl md:text-4xl font-bold tracking-tight">Our Centers of Excellence</h2>
              <p className="text-muted-foreground text-lg">
                We offer a wide range of specialties to ensure complete health solutions for you and your family.
              </p>
            </div>

            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {[
                { icon: <HeartPulse className="h-8 w-8" />, title: "Cardiology & CT Surgery", desc: "Comprehensive heart care and surgical interventions." },
                { icon: <BabyIcon className="h-8 w-8" />, title: "Pediatrics & Neonatal", desc: "Complete health solutions for children from birth to adolescence." },
                { icon: <Baby className="h-8 w-8" />, title: "Gynecology & Obstetrics", desc: "Personalized care at every stage of a woman's life." },
                { icon: <Brain className="h-8 w-8" />, title: "Neurology & Neurosurgery", desc: "Diagnosis, treatment, and rehabilitation of neurological disorders." },
                { icon: <Cigarette className="h-8 w-8" />, title: "Pulmonology", desc: "Expert care for respiratory and internal medicine-related diseases." },
                { icon: <Activity className="h-8 w-8" />, title: "General Surgery & Laparoscopy", desc: "Minimally invasive surgical procedures for faster recovery." },
                { icon: <Stethoscope className="h-8 w-8" />, title: "General Medicine", desc: "Staffed by highly experienced doctors for primary health concerns." },
                { icon: <ScanLine className="h-8 w-8" />, title: "Urology & Nephrology", desc: "Specialized treatment for kidney and urinary tract disorders." },
                { icon: <Activity className="h-8 w-8" />, title: "Orthopedics", desc: "Advanced care for bones, joints, ligaments, tendons, and muscles." }
              ].map((specialty, i) => (
                <Card key={i} className="group hover:border-primary/50 transition-colors duration-300 shadow-sm hover:shadow-md bg-card">
                  <CardHeader>
                    <div className="h-14 w-14 rounded-xl bg-primary/10 flex items-center justify-center text-primary mb-4 group-hover:scale-110 group-hover:bg-primary group-hover:text-primary-foreground transition-all duration-300">
                      {specialty.icon}
                    </div>
                    <CardTitle className="text-xl">{specialty.title}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <CardDescription className="text-base">{specialty.desc}</CardDescription>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* Services & Facilities */}
        <section id="services" className="py-16 md:py-24 bg-primary text-primary-foreground">
          <div className="container mx-auto px-4 md:px-6">
            <div className="grid lg:grid-cols-2 gap-12 items-center">
              <div className="space-y-6">
                <h2 className="text-3xl md:text-4xl font-bold tracking-tight text-white">Advanced Services & Facilities</h2>
                <p className="text-primary-foreground/80 text-lg leading-relaxed max-w-lg">
                  Equipped with advanced technology and dedicated staff, we are committed to delivering the highest quality of healthcare when you need it most.
                </p>
                
                <div className="grid sm:grid-cols-2 gap-6 pt-4">
                  <div className="bg-primary-foreground/10 rounded-2xl p-6 backdrop-blur-sm border border-primary-foreground/20">
                    <Ambulance className="h-10 w-10 text-white mb-4" />
                    <h3 className="text-xl font-bold text-white mb-2">24/7 Ambulance</h3>
                    <p className="text-primary-foreground/80 text-sm">Efficient and rapid response ambulance service available round the clock.</p>
                  </div>
                  <div className="bg-primary-foreground/10 rounded-2xl p-6 backdrop-blur-sm border border-primary-foreground/20">
                    <ScanLine className="h-10 w-10 text-white mb-4" />
                    <h3 className="text-xl font-bold text-white mb-2">Dual-slice CT Scanner</h3>
                    <p className="text-primary-foreground/80 text-sm">Latest diagnostic imaging technology for accurate and swift diagnosis.</p>
                  </div>
                  <div className="bg-primary-foreground/10 rounded-2xl p-6 backdrop-blur-sm border border-primary-foreground/20">
                    <Activity className="h-10 w-10 text-white mb-4" />
                    <h3 className="text-xl font-bold text-white mb-2">Critical Care (ICU)</h3>
                    <p className="text-primary-foreground/80 text-sm">State-of-the-art intensive care units for patients requiring critical monitoring.</p>
                  </div>
                  <div className="bg-primary-foreground/10 rounded-2xl p-6 backdrop-blur-sm border border-primary-foreground/20">
                    <HeartPulse className="h-10 w-10 text-white mb-4" />
                    <h3 className="text-xl font-bold text-white mb-2">Compassionate Nursing</h3>
                    <p className="text-primary-foreground/80 text-sm">Dedicated nursing staff ensuring complete comfort and care during recovery.</p>
                  </div>
                </div>
              </div>
              
              <div className="grid grid-cols-2 gap-4 h-[600px]">
                <div className="space-y-4">
                  <div className="h-2/5 rounded-2xl overflow-hidden">
                    <img src={ambulanceImg} alt="Ambulance" className="w-full h-full object-cover" />
                  </div>
                  <div className="h-3/5 rounded-2xl overflow-hidden">
                    <img src={careImg} alt="Nursing Care" className="w-full h-full object-cover" />
                  </div>
                </div>
                <div className="space-y-4 pt-12">
                  <div className="h-3/5 rounded-2xl overflow-hidden">
                    <img src={equipmentImg} alt="Medical Equipment" className="w-full h-full object-cover" />
                  </div>
                  <div className="h-2/5 rounded-2xl overflow-hidden bg-primary-foreground/5 flex items-center justify-center p-6 text-center border border-primary-foreground/20 backdrop-blur-md">
                    <div>
                      <p className="font-medium text-white mb-2">Emergency?</p>
                      <p className="text-2xl font-bold text-white">091213 14201</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Contact/Location */}
        <section id="contact" className="py-16 md:py-24 bg-muted/30">
          <div className="container mx-auto px-4 md:px-6">
            <div className="max-w-4xl mx-auto bg-card rounded-3xl shadow-xl overflow-hidden border">
              <div className="grid md:grid-cols-5">
                <div className="md:col-span-2 bg-primary p-8 text-primary-foreground flex flex-col justify-center space-y-8">
                  <div>
                    <h3 className="text-2xl font-bold text-white mb-2">Contact Us</h3>
                    <p className="text-primary-foreground/80">We are here to help you 24/7.</p>
                  </div>
                  
                  <div className="space-y-6">
                    <div className="flex gap-4">
                      <PhoneCall className="h-6 w-6 shrink-0" />
                      <div>
                        <p className="font-semibold text-white">Phone</p>
                        <p className="text-primary-foreground/90 text-sm mt-1">091213 14201</p>
                      </div>
                    </div>
                    <div className="flex gap-4">
                      <MapPin className="h-6 w-6 shrink-0" />
                      <div>
                        <p className="font-semibold text-white">Address</p>
                        <p className="text-primary-foreground/90 text-sm mt-1 leading-relaxed">
                          Survey No. 259/Part, Yennapally, Vikarabad, Hyderabad, Rangareddy, Telangana 501101
                        </p>
                        <p className="text-primary-foreground/70 text-xs mt-2 italic">Near JRR Garden</p>
                      </div>
                    </div>
                  </div>
                </div>
                
                <div className="md:col-span-3 p-8 flex flex-col justify-center">
                  <h3 className="text-2xl font-bold mb-6">Request a Callback</h3>
                  <form className="space-y-4">
                    <div className="grid grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <label className="text-sm font-medium">First Name</label>
                        <input className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50" placeholder="John" />
                      </div>
                      <div className="space-y-2">
                        <label className="text-sm font-medium">Last Name</label>
                        <input className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50" placeholder="Doe" />
                      </div>
                    </div>
                    <div className="space-y-2">
                      <label className="text-sm font-medium">Phone Number</label>
                      <input className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50" placeholder="+91 XXXXX XXXXX" />
                    </div>
                    <div className="space-y-2">
                      <label className="text-sm font-medium">Department (Optional)</label>
                      <select className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50">
                        <option>Select Department</option>
                        <option>Cardiology</option>
                        <option>Pediatrics</option>
                        <option>Orthopedics</option>
                        <option>General Medicine</option>
                        <option>Other</option>
                      </select>
                    </div>
                    <Button type="button" className="w-full mt-4 h-12 text-base">Submit Request</Button>
                  </form>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="bg-foreground text-background py-12">
        <div className="container mx-auto px-4 md:px-6">
          <div className="grid md:grid-cols-4 gap-8 mb-8 border-b border-background/20 pb-8">
            <div className="md:col-span-2 space-y-4">
              <div className="flex items-center gap-2">
                <HeartPulse className="h-6 w-6 text-primary" />
                <span className="text-xl font-bold tracking-tight">Eesha Hospitals</span>
              </div>
              <p className="text-background/70 max-w-sm">
                Vikarabad's premier Multispecialty Hospital, delivering cost-effective, quality healthcare with compassion and expertise.
              </p>
            </div>
            <div>
              <h4 className="font-bold mb-4">Quick Links</h4>
              <ul className="space-y-2 text-sm text-background/70">
                <li><a href="#about" className="hover:text-white transition-colors">About Us</a></li>
                <li><a href="#specialties" className="hover:text-white transition-colors">Our Specialties</a></li>
                <li><a href="#services" className="hover:text-white transition-colors">Facilities</a></li>
                <li><a href="#contact" className="hover:text-white transition-colors">Contact Us</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-bold mb-4">Legal</h4>
              <ul className="space-y-2 text-sm text-background/70">
                <li><a href="#" className="hover:text-white transition-colors">Privacy Policy</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Terms of Service</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Patient Rights</a></li>
              </ul>
            </div>
          </div>
          <div className="flex flex-col md:flex-row justify-between items-center text-xs text-background/50">
            <p>&copy; {new Date().getFullYear()} Eesha Hospitals. All rights reserved.</p>
            <p>Designed for excellence in healthcare.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}