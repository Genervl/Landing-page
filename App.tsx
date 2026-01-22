
import React from 'react';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import NextBot from './components/NextBot';
import { 
  ArrowRight, 
  CheckCircle2, 
  Code2, 
  Cpu, 
  Users, 
  TrendingUp, 
  Zap, 
  Globe,
  Star,
  ExternalLink,
  Target,
  Rocket,
  Shield,
  Layers,
  Mail,
  Phone
} from 'lucide-react';
import { PROVEN_PROJECTS, SDG_GOALS } from './constants';

const App: React.FC = () => {
  return (
    <div className="min-h-screen bg-[#fafafa] text-slate-900 selection:bg-red-100 selection:text-red-900 scroll-smooth overflow-x-hidden">
      <Navbar />
      <NextBot />

      {/* Hero Section: High Impact Mesh Background (Red Theme) */}
      <section id="home" className="relative pt-32 pb-20 lg:pt-56 lg:pb-40 overflow-hidden">
        {/* Animated Mesh Gradients */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full -z-10">
          <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-red-400/20 rounded-full blur-[120px] animate-pulse"></div>
          <div className="absolute bottom-[10%] right-[-5%] w-[30%] h-[50%] bg-rose-400/20 rounded-full blur-[100px]"></div>
          <div className="absolute top-[20%] right-[10%] w-[20%] h-[20%] bg-orange-400/10 rounded-full blur-[80px]"></div>
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white shadow-sm border border-slate-200 text-slate-600 text-xs font-bold uppercase tracking-widest mb-10 animate-fade-in">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-red-500"></span>
            </span>
            Building Africa's Digital Future
          </div>
          
          <h1 className="text-6xl md:text-8xl font-[800] tracking-tight text-slate-900 mb-8 leading-[0.95] max-w-5xl mx-auto">
            Building Talent. <br/>
            <span className="bg-clip-text text-transparent bg-gradient-to-r from-red-600 to-rose-600">Delivering Tech.</span>
          </h1>
          
          <p className="text-xl md:text-2xl text-slate-500 max-w-3xl mx-auto leading-relaxed mb-12">
            NextApp Solutions bridges the gap between potential and execution. We build world-class digital platforms and empower the next generation of African tech leaders.
          </p>
          
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <a href="#contact" className="group px-10 py-5 bg-slate-900 text-white rounded-2xl font-bold text-lg hover:bg-slate-800 transition-all shadow-2xl shadow-slate-200 flex items-center gap-3">
              Start a Conversation <ArrowRight className="group-hover:translate-x-1 transition-transform" />
            </a>
            <a href="#services" className="px-10 py-5 bg-white text-slate-900 border border-slate-200 rounded-2xl font-bold text-lg hover:bg-slate-50 transition-all">
              Explore Our Work
            </a>
          </div>

          {/* Floating Stats Visual */}
          <div className="mt-24 grid grid-cols-2 md:grid-cols-4 gap-4 max-w-4xl mx-auto">
            {[
              { label: 'Mentored', value: '100+', sub: 'in 2024' },
              { label: 'Impact', value: 'SDG', sub: 'Aligned' },
              { label: 'Platforms', value: '5+', sub: 'Live Deployments' },
              { label: 'Focus', value: 'Africa', sub: 'Global Standards' }
            ].map((stat, i) => (
              <div key={i} className="bg-white/50 backdrop-blur-sm p-6 rounded-3xl border border-slate-100 text-center">
                <p className="text-3xl font-black text-slate-900">{stat.value}</p>
                <p className="text-xs font-bold uppercase tracking-widest text-red-600 mt-1">{stat.label}</p>
                <p className="text-[10px] text-slate-400 font-medium">{stat.sub}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Trust & Track Record / About Intro */}
      <section id="about" className="py-20 bg-white border-y border-slate-100">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex flex-col md:flex-row items-center justify-between gap-12 opacity-40">
            <div className="text-sm font-bold uppercase tracking-[0.3em] text-slate-400">Trusted By</div>
            <div className="flex flex-wrap justify-center gap-12 lg:gap-24 grayscale">
              <span className="text-xl font-black tracking-tighter">SOCIETAL LENS</span>
              <span className="text-xl font-black tracking-tighter">HARVEST EDGE</span>
              <span className="text-xl font-black tracking-tighter">NURTURE INNOVATION</span>
              <span className="text-xl font-black tracking-tighter">AREDCO</span>
            </div>
          </div>
        </div>
      </section>

      {/* Bento-Style Services Section */}
      <section id="services" className="py-32">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-20 gap-8">
            <div className="max-w-2xl">
              <h2 className="text-sm font-bold text-red-600 uppercase tracking-widest mb-4">Core Capabilities</h2>
              <p className="text-4xl md:text-6xl font-black text-slate-900 leading-tight">We build practical technology for real impact.</p>
            </div>
            <p className="text-lg text-slate-500 max-w-sm mb-2">
              From equipping talent to delivering scalable architectures, we drive the digital economy forward.
            </p>
          </div>

          <div className="grid lg:grid-cols-12 gap-6">
            {/* Service 1: Large Feature */}
            <div className="lg:col-span-7 bg-slate-900 rounded-[48px] p-12 text-white relative overflow-hidden group transition-all">
              <div className="absolute top-0 right-0 p-12 opacity-20 group-hover:opacity-30 transition-opacity">
                <Users size={200} />
              </div>
              <div className="relative z-10 h-full flex flex-col justify-between">
                <div>
                  <div className="w-16 h-16 bg-red-600 rounded-2xl flex items-center justify-center mb-10 shadow-lg shadow-red-600/20">
                    <Rocket size={32} />
                  </div>
                  <h3 className="text-4xl font-bold mb-6">Digital Skills & <br/>Talent Development</h3>
                  <p className="text-slate-400 text-lg max-w-md mb-8">
                    We bridge the talent gap by mentoring young Africans through intensive, project-based learning paths in Dev, Design, and Security.
                  </p>
                </div>
                <div className="flex flex-wrap gap-3">
                  {['Software Dev', 'UI/UX Design', 'Cybersecurity', 'Mentorship'].map(t => (
                    <span key={t} className="px-5 py-2 rounded-full bg-white/10 text-sm font-medium border border-white/10">{t}</span>
                  ))}
                </div>
              </div>
            </div>

            {/* Service 2: Top Right */}
            <div className="lg:col-span-5 bg-white rounded-[48px] p-12 border border-slate-100 shadow-xl shadow-slate-100 flex flex-col justify-between">
              <div>
                <div className="w-14 h-14 bg-rose-50 text-rose-600 rounded-2xl flex items-center justify-center mb-8">
                  <Layers size={28} />
                </div>
                <h3 className="text-3xl font-bold text-slate-900 mb-4">Tech Solutions</h3>
                <p className="text-slate-500 leading-relaxed mb-8">
                  End-to-end delivery of organizational portals, websites, and MVPs for high-growth startups and institutions.
                </p>
              </div>
              <ul className="space-y-3">
                {['Custom Portals', 'Scalable MVPs', 'Growth Engines'].map(i => (
                  <li key={i} className="flex items-center gap-3 text-slate-700 font-semibold">
                    <CheckCircle2 size={18} className="text-green-500" /> {i}
                  </li>
                ))}
              </ul>
            </div>

            {/* Service 3: Bottom Left */}
            <div className="lg:col-span-5 bg-red-600 rounded-[48px] p-12 text-white overflow-hidden relative group">
               <div className="absolute bottom-0 right-0 w-1/2 h-1/2 bg-white/10 blur-[80px] rounded-full"></div>
               <div className="relative z-10">
                 <div className="w-14 h-14 bg-white/20 text-white rounded-2xl flex items-center justify-center mb-8">
                   <Cpu size={28} />
                 </div>
                 <h3 className="text-3xl font-bold mb-4">AI & Innovation</h3>
                 <p className="text-red-100 leading-relaxed">
                   Practical AI tools and awareness programs for productivity, governance, and business adoption.
                 </p>
               </div>
            </div>

            {/* Service 4: Bottom Right */}
            <div className="lg:col-span-7 bg-white rounded-[48px] p-12 border border-slate-100 shadow-xl shadow-slate-100">
               <div className="flex flex-col md:flex-row gap-8 items-start">
                 <div className="flex-1">
                    <div className="w-14 h-14 bg-slate-50 text-slate-900 rounded-2xl flex items-center justify-center mb-8">
                      <Shield size={28} />
                    </div>
                    <h3 className="text-3xl font-bold text-slate-900 mb-4">Institution Ready</h3>
                    <p className="text-slate-500">
                      Our solutions meet global security and reliability standards, designed specifically for the African institutional landscape.
                    </p>
                 </div>
                 <div className="w-full md:w-64 bg-slate-50 p-6 rounded-3xl space-y-4 border border-slate-100">
                    <p className="text-xs font-bold uppercase text-slate-400 tracking-widest">Efficiency Metrics</p>
                    <div className="h-2 w-full bg-slate-200 rounded-full overflow-hidden"><div className="h-full bg-red-600 w-[95%]"></div></div>
                    <div className="h-2 w-full bg-slate-200 rounded-full overflow-hidden"><div className="h-full bg-rose-600 w-[80%]"></div></div>
                    <div className="h-2 w-full bg-slate-200 rounded-full overflow-hidden"><div className="h-full bg-slate-900 w-[90%]"></div></div>
                 </div>
               </div>
            </div>
          </div>
        </div>
      </section>

      {/* track record section */}
      <section id="impact" className="py-32 bg-slate-950 text-white relative overflow-hidden">
        {/* Grainy texture overlay */}
        <div className="absolute inset-0 opacity-[0.03] pointer-events-none bg-[url('https://www.transparenttextures.com/patterns/p6-mini.png')]"></div>
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="mb-20">
            <h2 className="text-sm font-bold text-red-400 uppercase tracking-widest mb-4">Success Stories</h2>
            <h3 className="text-4xl md:text-6xl font-black mb-8 leading-tight">Delivered with <br/>Precision.</h3>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4 mb-24">
            {PROVEN_PROJECTS.map((proj, i) => (
              <a 
                key={i} 
                href={proj.url} 
                target="_blank" 
                className="group relative h-80 bg-slate-900 rounded-[32px] border border-slate-800 p-8 flex flex-col justify-between hover:border-red-500/50 transition-all overflow-hidden"
              >
                <div className="absolute -top-10 -right-10 w-32 h-32 bg-red-500/10 rounded-full blur-3xl group-hover:bg-red-500/20 transition-all"></div>
                <div>
                  <div className="flex justify-between items-start mb-4">
                    <span className="text-[10px] font-bold uppercase tracking-widest bg-slate-800 text-slate-400 px-3 py-1 rounded-full">Web App</span>
                    <ExternalLink size={18} className="text-slate-500 group-hover:text-red-400 transition-colors" />
                  </div>
                  <h4 className="text-xl font-bold mb-2 group-hover:text-red-400 transition-colors">{proj.name}</h4>
                  <p className="text-sm text-slate-500">{proj.description}</p>
                </div>
                <div className="text-xs font-bold uppercase tracking-widest text-slate-400 flex items-center gap-2">
                  <div className="w-1.5 h-1.5 rounded-full bg-green-500 animate-pulse"></div>
                  {proj.status}
                </div>
              </a>
            ))}
          </div>

          {/* Impact Stats Block */}
          <div className="grid lg:grid-cols-3 gap-12 items-center bg-red-600 rounded-[56px] p-12 lg:p-20 shadow-2xl shadow-red-500/20">
            <div>
              <h4 className="text-3xl font-bold mb-6">Our Impact Statement</h4>
              <p className="text-red-100 text-lg leading-relaxed">
                We measure success by skills gained, systems built, and opportunities created — not just numbers.
              </p>
            </div>
            <div className="lg:col-span-2 grid grid-cols-2 sm:grid-cols-3 gap-8">
              <div className="space-y-1 border-l border-white/20 pl-6">
                <p className="text-5xl font-black">100+</p>
                <p className="text-sm font-bold text-red-200 uppercase tracking-widest">Mentored</p>
              </div>
              <div className="space-y-1 border-l border-white/20 pl-6">
                <p className="text-5xl font-black">2025</p>
                <p className="text-sm font-bold text-red-200 uppercase tracking-widest">Key Launches</p>
              </div>
              <div className="space-y-1 border-l border-white/20 pl-6">
                <p className="text-5xl font-black">SDG</p>
                <p className="text-sm font-bold text-red-200 uppercase tracking-widest">Focused</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Modern SDG Grid */}
      <section className="py-32 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-20 max-w-3xl mx-auto">
             <h2 className="text-sm font-bold text-slate-400 uppercase tracking-widest mb-4">Global Commitment</h2>
             <h3 className="text-4xl font-black text-slate-900">Driving Global Goals</h3>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
            {SDG_GOALS.map((sdg) => (
              <div key={sdg.id} className="group p-8 bg-slate-50 rounded-[40px] hover:bg-slate-900 hover:text-white transition-all duration-500 flex flex-col justify-between aspect-square lg:aspect-auto h-80">
                <div className="text-4xl font-black text-slate-200 group-hover:text-red-500/50 transition-colors">
                  {sdg.id < 10 ? `0${sdg.id}` : sdg.id}
                </div>
                <div>
                  <h5 className="font-bold text-xl mb-3 leading-tight tracking-tight">{sdg.title}</h5>
                  <p className="text-xs text-slate-500 group-hover:text-slate-400 transition-colors">{sdg.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section: Red Theme Dark Form */}
      <section id="contact" className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-slate-900 rounded-[64px] p-12 lg:p-24 relative overflow-hidden text-white shadow-2xl">
             <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-red-600/20 blur-[150px] rounded-full translate-x-1/2 -translate-y-1/2"></div>
             
             <div className="relative z-10 grid lg:grid-cols-2 gap-20 items-center">
               <div className="space-y-10">
                 <h2 className="text-5xl md:text-7xl font-black tracking-tighter leading-[0.9]">
                   Let's build <br/>what <span className="text-red-500">matters.</span>
                 </h2>
                 <p className="text-xl text-slate-400 leading-relaxed max-w-md">
                   Ready to fund a program, start a technology project, or partner for African innovation? Our team is standing by.
                 </p>
                 <div className="flex flex-col gap-6">
                    <div className="flex items-center gap-5">
                      <div className="w-14 h-14 bg-white/5 rounded-2xl flex items-center justify-center border border-white/10">
                        <Mail className="text-red-500" />
                      </div>
                      <div>
                        <p className="text-xs font-bold text-slate-500 uppercase tracking-widest">Email Us</p>
                        <p className="text-lg font-bold">info@nextapp.com.ng</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-5">
                      <div className="w-14 h-14 bg-white/5 rounded-2xl flex items-center justify-center border border-white/10">
                        <Phone className="text-red-500" />
                      </div>
                      <div>
                        <p className="text-xs font-bold text-slate-500 uppercase tracking-widest">Call Us</p>
                        <p className="text-lg font-bold">08082858501</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-5">
                      <div className="w-14 h-14 bg-white/5 rounded-2xl flex items-center justify-center border border-white/10">
                        <Target className="text-red-500" />
                      </div>
                      <div>
                        <p className="text-xs font-bold text-slate-500 uppercase tracking-widest">Based In</p>
                        <p className="text-lg font-bold">Nigeria (Serving Africa)</p>
                      </div>
                    </div>
                 </div>
               </div>

               <div className="bg-white rounded-[48px] p-10 lg:p-14 text-slate-900 shadow-2xl">
                 <form 
                  action="https://formsubmit.co/teamnextapp@gmail.com" 
                  method="POST" 
                  className="space-y-6"
                 >
                   {/* Configuration */}
                   <input type="hidden" name="_subject" value="New Inquiry from NextApp Solutions Website" />
                   <input type="hidden" name="_template" value="table" />
                   <input type="hidden" name="_captcha" value="false" />

                   <div className="space-y-2">
                     <label className="text-xs font-bold uppercase tracking-widest text-slate-400">Your Full Name</label>
                     <input 
                      name="name" 
                      required 
                      className="w-full bg-slate-50 border-none rounded-2xl px-6 py-4 outline-none focus:ring-2 focus:ring-red-500 transition-all font-medium" 
                      placeholder="E.g. David Okoro" 
                     />
                   </div>
                   <div className="space-y-2">
                     <label className="text-xs font-bold uppercase tracking-widest text-slate-400">Email Address</label>
                     <input 
                      name="email" 
                      type="email" 
                      required 
                      className="w-full bg-slate-50 border-none rounded-2xl px-6 py-4 outline-none focus:ring-2 focus:ring-red-500 transition-all font-medium" 
                      placeholder="hello@organization.com" 
                     />
                   </div>
                   <div className="space-y-2">
                     <label className="text-xs font-bold uppercase tracking-widest text-slate-400">Project Type</label>
                     <select 
                      name="project_type" 
                      className="w-full bg-slate-50 border-none rounded-2xl px-6 py-4 outline-none focus:ring-2 focus:ring-red-500 transition-all font-medium appearance-none"
                     >
                       <option>Talent Program Funding</option>
                       <option>Technology Project</option>
                       <option>Strategic Partnership</option>
                       <option>AI Adoption</option>
                     </select>
                   </div>
                   <div className="space-y-2">
                     <label className="text-xs font-bold uppercase tracking-widest text-slate-400">Message</label>
                     <textarea 
                      name="message" 
                      required 
                      className="w-full bg-slate-50 border-none rounded-2xl px-6 py-4 outline-none focus:ring-2 focus:ring-red-500 transition-all font-medium min-h-[120px]" 
                      placeholder="Tell us about your goals..."
                     ></textarea>
                   </div>
                   <button 
                    type="submit" 
                    className="w-full bg-red-600 text-white font-bold py-5 rounded-2xl hover:bg-red-700 transition-all shadow-xl shadow-red-500/20 text-lg"
                   >
                     Send Inquiry
                   </button>
                 </form>
               </div>
             </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default App;
