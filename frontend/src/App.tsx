// // // // import React, { useState } from 'react';
// // // // import './App.css';

// // // // export default function App() {
// // // //   const [currentPage, setCurrentPage] = useState<'home' | 'login' | 'signup' | 'provider' | 'admin' | 'contact'>('home');
  
// // // //   // Auth & Provider State
// // // //   const [isLoggedIn, setIsLoggedIn] = useState(false);
// // // //   const [userDid, setUserDid] = useState('');
// // // //   const [isEarningActive, setIsEarningActive] = useState(false);
// // // //   const [balance, setBalance] = useState(1250);
// // // //   const [storageSource, setStorageSource] = useState<'sdcard' | 'internal'>('sdcard');

// // // //   // Contact Form State
// // // //   const [contactName, setContactName] = useState('');
// // // //   const [contactEmail, setContactEmail] = useState('');
// // // //   const [contactMsg, setContactMsg] = useState('');

// // // //   const handleSignup = (e: React.FormEvent) => {
// // // //     e.preventDefault();
// // // //     const mockDid = `did:fortress:z6MkpTHR8VNsBxYASWHuRdnD4fB522jDKEKev226wUX8pB1e`;
// // // //     setUserDid(mockDid);
// // // //     setIsLoggedIn(true);
// // // //     alert('🎉 Success! Your Developer Fortress identity (DID) has been generated.');
// // // //     setCurrentPage('home');
// // // //   };

// // // //   const handleContactSubmit = (e: React.FormEvent) => {
// // // //     e.preventDefault();
// // // //     alert(`Thank you ${contactName}! The Developer Fortress support team has received your message.`);
// // // //     setContactName('');
// // // //     setContactEmail('');
// // // //     setContactMsg('');
// // // //   };

// // // //   return (
// // // //     <div style={styles.container}>
// // // //       {/* Top Cinematic Telemetry Bar */}
// // // //       <div style={styles.telemetryBar}>
// // // //         <span>⚡ Global Grid: <strong>1.84 Petabytes Secured</strong></span>
// // // //         <span>🟢 Live Nodes: <strong>24,120 Online</strong></span>
// // // //         <span>🛡️ Security: <strong>Zero-Knowledge QUIC</strong></span>
// // // //       </div>

// // // //       {/* Professional High-End Navbar */}
// // // //       <header style={styles.header}>
// // // //         <div style={styles.logoSection} onClick={() => setCurrentPage('home')}>
// // // //           <div style={styles.logoIconBox}>🛡️</div>
// // // //           <div>
// // // //             <h1 style={styles.logoText}>THE DEVELOPER FORTRESS</h1>
// // // //             <span style={styles.subLogoText}>AURA PROTOCOL CORE</span>
// // // //           </div>
// // // //         </div>
// // // //         <nav style={styles.navLinks}>
// // // //           <button style={currentPage === 'home' ? styles.activeNav : styles.navBtn} onClick={() => setCurrentPage('home')}>Home</button>
// // // //           <button style={currentPage === 'provider' ? styles.activeNav : styles.navBtn} onClick={() => setCurrentPage('provider')}>Node Provider (1GB)</button>
// // // //           <button style={currentPage === 'admin' ? styles.activeAdminNav : styles.adminNavBtn} onClick={() => setCurrentPage('admin')}>🔒 Admin Command</button>
// // // //           <button style={currentPage === 'contact' ? styles.activeNav : styles.navBtn} onClick={() => setCurrentPage('contact')}>Contact</button>
// // // //           {isLoggedIn ? (
// // // //             <button style={styles.authBadgeBtn} onClick={() => alert(`Logged in DID: ${userDid}`)}>👤 Fortress ID</button>
// // // //           ) : (
// // // //             <div style={{ display: 'flex', gap: '10px' }}>
// // // //               <button style={styles.loginNavBtn} onClick={() => setCurrentPage('login')}>Login</button>
// // // //               <button style={styles.signupNavBtn} onClick={() => setCurrentPage('signup')}>Get Started</button>
// // // //             </div>
// // // //           )}
// // // //         </nav>
// // // //       </header>

// // // //       {/* Main Dynamic Router Content */}
// // // //       <main style={styles.main}>
        
// // // //         {/* 1. HOME PAGE (Cinematic Web3 Style) */}
// // // //         {currentPage === 'home' && (
// // // //           <div>
// // // //             <div style={styles.heroSection}>
// // // //               <div style={styles.heroTag}>✨ Decentralized Infrastructure Grid v3.0</div>
// // // //               <h2 style={styles.heroTitle}>The Unbreachable Cloud & Storage Fortress</h2>
// // // //               <p style={styles.heroSub}>
// // // //                 Built for high-performance scale. We combine consumer grassroots storage with blazing-fast QUIC routing, immutable data sharding, and automated daily rewards.
// // // //               </p>
// // // //               <div style={styles.heroButtons}>
// // // //                 <button style={styles.primaryBtn} onClick={() => setCurrentPage('provider')}>Share 1GB & Earn Passive Income</button>
// // // //                 <button style={styles.secondaryBtn} onClick={() => setCurrentPage('admin')}>View Admin Telemetry</button>
// // // //               </div>
// // // //             </div>

// // // //             {/* Cinematic Banner Visual Card */}
// // // //             <div style={styles.cinematicBanner}>
// // // //               <div style={styles.bannerOverlay}>
// // // //                 <h3>🚀 Powered by Distributed Sharding</h3>
// // // //                 <p style={{ fontSize: '13px', color: '#94a3b8', marginTop: '5px' }}>
// // // //                   Data is split via Rabin CDC, encrypted with BLAKE3, and distributed across thousands of verified nodes globally.
// // // //                 </p>
// // // //               </div>
// // // //             </div>

// // // //             {/* Feature Grid */}
// // // //             <div style={styles.featureGrid}>
// // // //               <div style={styles.featureCard}>
// // // //                 <div style={styles.cardIcon}>🛡️</div>
// // // //                 <h3>100% RAM Safe Storage</h3>
// // // //                 <p style={styles.featureText}>Allocate space strictly from idle disk or external SD card storage. System memory remains untouched.</p>
// // // //               </div>
// // // //               <div style={styles.featureCard}>
// // // //                 <div style={styles.cardIcon}>⚡</div>
// // // //                 <h3>High-Speed QUIC Routing</h3>
// // // //                 <p style={styles.featureText}>Built on modern transport layers with custom S/Kademlia DHT routing for instantaneous data retrieval.</p>
// // // //               </div>
// // // //               <div style={styles.featureCard}>
// // // //                 <div style={styles.cardIcon}>💰</div>
// // // //                 <h3>Daily Automated Payouts</h3>
// // // //                 <p style={styles.featureText}>Contribute just 1GB of idle device space and earn automated daily rewards securely with zero friction.</p>
// // // //               </div>
// // // //             </div>
// // // //           </div>
// // // //         )}

// // // //         {/* 2. ADMIN COMMAND CENTER (Real-time Telemetry & Metrics) */}
// // // //         {currentPage === 'admin' && (
// // // //           <div style={styles.adminCard}>
// // // //             <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
// // // //               <div>
// // // //                 <span style={{ backgroundColor: '#0284c7', color: '#fff', padding: '4px 10px', borderRadius: '6px', fontSize: '11px', fontWeight: 'bold' }}>SECURE ADMIN PANEL</span>
// // // //                 <h2 style={{ marginTop: '5px', fontSize: '24px' }}>Network Command Center</h2>
// // // //               </div>
// // // //               <span style={{ fontSize: '12px', color: '#34d399', backgroundColor: '#065f46', padding: '6px 12px', borderRadius: '20px' }}>🟢 Core Daemon Online</span>
// // // //             </div>

// // // //             {/* Metric Cards Grid */}
// // // //             <div style={styles.metricGrid}>
// // // //               <div style={styles.metricBox}>
// // // //                 <span style={styles.metricLabel}>Total Connected Nodes</span>
// // // //                 <h3 style={styles.metricValue}>24,120</h3>
// // // //                 <span style={styles.metricSub}>+340 joined today</span>
// // // //               </div>
// // // //               <div style={styles.metricBox}>
// // // //                 <span style={styles.metricLabel}>Active Data Providers</span>
// // // //                 <h3 style={styles.metricValue}>19,845</h3>
// // // //                 <span style={styles.metricSub}>Actively sharding chunks</span>
// // // //               </div>
// // // //               <div style={styles.metricBox}>
// // // //                 <span style={styles.metricLabel}>Active Storage Consumers</span>
// // // //                 <h3 style={styles.metricValue}>1,420</h3>
// // // //                 <span style={styles.metricSub}>Enterprise & Web3 clients</span>
// // // //               </div>
// // // //               <div style={styles.metricBox}>
// // // //                 <span style={styles.metricLabel}>Average Node Age (Tenure)</span>
// // // //                 <h3 style={styles.metricValue}>184 Days</h3>
// // // //                 <span style={styles.metricSub}>Optimized for reward scaling</span>
// // // //               </div>
// // // //             </div>

// // // //             <div style={{ marginTop: '25px', backgroundColor: '#0f172a', padding: '20px', borderRadius: '12px', border: '1px solid #334155' }}>
// // // //               <h4 style={{ marginBottom: '10px', color: '#38bdf8' }}>📊 Reward Distribution & Node Health Engine</h4>
// // // //               <p style={{ fontSize: '13px', color: '#94a3b8', lineHeight: '1.5' }}>
// // // //                 Nodes are filtered by uptime and cryptographic proof-of-spacetime. Older nodes (>90 days) receive tier-2 reward multipliers to maintain long-term network stability and prevent churn attacks.
// // // //               </p>
// // // //             </div>
// // // //           </div>
// // // //         )}

// // // //         {/* 3. SIGNUP PAGE */}
// // // //         {currentPage === 'signup' && (
// // // //           <div style={styles.formCard}>
// // // //             <h2>Join The Developer Fortress</h2>
// // // //             <p style={styles.formSub}>Create your decentralized node operator profile in seconds.</p>
// // // //             <form onSubmit={handleSignup} style={styles.form}>
// // // //               <label style={styles.label}>Operator Name:</label>
// // // //               <input type="text" placeholder="e.g. Rahul Sharma" style={styles.input} required />
              
// // // //               <label style={styles.label}>Email Address:</label>
// // // //               <input type="email" placeholder="name@example.com" style={styles.input} required />

// // // //               <button type="submit" style={styles.primaryBtn}>Generate Fortress DID</button>
// // // //             </form>
// // // //           </div>
// // // //         )}

// // // //         {/* 4. LOGIN PAGE */}
// // // //         {currentPage === 'login' && (
// // // //           <div style={styles.formCard}>
// // // //             <h2>Fortress Authentication</h2>
// // // //             <p style={styles.formSub}>Login securely using your Decentralized Identifier.</p>
// // // //             <form onSubmit={(e) => { e.preventDefault(); setIsLoggedIn(true); setCurrentPage('home'); alert('Logged in successfully!'); }} style={styles.form}>
// // // //               <label style={styles.label}>Your DID URI:</label>
// // // //               <input type="text" placeholder="did:fortress:z6Mkp..." style={styles.input} required />

// // // //               <button type="submit" style={styles.primaryBtn}>Authenticate</button>
// // // //             </form>
// // // //           </div>
// // // //         )}

// // // //         {/* 5. EARN / NODE PROVIDER PAGE */}
// // // //         {currentPage === 'provider' && (
// // // //           <div style={styles.formCard}>
// // // //             <span style={{ backgroundColor: '#065f46', color: '#34d399', padding: '4px 10px', borderRadius: '6px', fontSize: '12px', fontWeight: 'bold' }}>1GB Micro-Grid Tier</span>
// // // //             <h2 style={{ marginTop: '10px' }}>Share 1 GB & Earn Daily</h2>
// // // //             <p style={styles.formSub}>Turn your idle device storage into passive income. Your RAM and system performance remain 100% safe.</p>
            
// // // //             <div style={styles.controlBox}>
// // // //               <label style={{ fontSize: '13px', fontWeight: 'bold', color: '#38bdf8', display: 'block', marginBottom: '8px' }}>
// // // //                 📂 Choose Storage Source (Control Panel):
// // // //               </label>
// // // //               <div style={{ display: 'flex', gap: '10px' }}>
// // // //                 <button 
// // // //                   type="button"
// // // //                   style={storageSource === 'sdcard' ? styles.activeSourceBtn : styles.sourceBtn}
// // // //                   onClick={() => setStorageSource('sdcard')}
// // // //                 >
// // // //                   SD Card / External (Recommended)
// // // //                 </button>
// // // //                 <button 
// // // //                   type="button"
// // // //                   style={storageSource === 'internal' ? styles.activeSourceBtn : styles.sourceBtn}
// // // //                   onClick={() => setStorageSource('internal')}
// // // //                 >
// // // //                   Internal App Cache (1GB Locked)
// // // //                 </button>
// // // //               </div>
// // // //               <p style={{ fontSize: '11px', color: '#94a3b8', marginTop: '6px' }}>
// // // //                 *Note: RAM is never used. Data is written strictly to isolated disk blocks.
// // // //               </p>
// // // //             </div>

// // // //             <div style={styles.earningBox}>
// // // //               <h3>Status: {isEarningActive ? '🟢 Active & Earning' : '🔴 Paused'}</h3>
// // // //               <p style={{ fontSize: '13px', color: '#94a3b8', margin: '5px 0 15px 0' }}>Wallet Balance: 💎 {balance} Pts (₹{(balance / 10).toFixed(2)})</p>
              
// // // //               <button 
// // // //                 style={isEarningActive ? styles.stopBtn : styles.primaryBtn} 
// // // //                 onClick={() => setIsEarningActive(!isEarningActive)}
// // // //               >
// // // //                 {isEarningActive ? 'Pause Earning' : 'Start 1GB Node Provider'}
// // // //               </button>
// // // //             </div>
// // // //           </div>
// // // //         )}

// // // //         {/* 6. CONTACT US PAGE */}
// // // //         {currentPage === 'contact' && (
// // // //           <div style={styles.formCard}>
// // // //             <h2>Contact The Developer Fortress</h2>
// // // //             <p style={styles.formSub}>Reach out to our core architecture and support team.</p>
// // // //             <form onSubmit={handleContactSubmit} style={styles.form}>
// // // //               <label style={styles.label}>Your Name:</label>
// // // //               <input type="text" value={contactName} onChange={(e) => setContactName(e.target.value)} placeholder="Enter name" style={styles.input} required />

// // // //               <label style={styles.label}>Email Address:</label>
// // // //               <input type="email" value={contactEmail} onChange={(e) => setContactEmail(e.target.value)} placeholder="Enter email" style={styles.input} required />

// // // //               <label style={styles.label}>Message:</label>
// // // //               <textarea value={contactMsg} onChange={(e) => setContactMsg(e.target.value)} placeholder="How can we help?" style={{ ...styles.input, height: '90px' }} required />

// // // //               <button type="submit" style={styles.primaryBtn}>Send Message</button>
// // // //             </form>
// // // //           </div>
// // // //         )}

// // // //       </main>

// // // //       {/* Footer */}
// // // //       <footer style={styles.footer}>
// // // //         <p>© 2026 The Developer Fortress. Powered by AURA Protocol. Enterprise Grade Infrastructure.</p>
// // // //       </footer>
// // // //     </div>
// // // //   );
// // // // }

// // // // // Cinematic Deep-Tech Styles & Color Palettes
// // // // const styles = {
// // // //   container: { fontFamily: 'Inter, sans-serif', backgroundColor: '#090d16', color: '#f8fafc', minHeight: '100vh', display: 'flex', flexDirection: 'column' as const },
// // // //   telemetryBar: { backgroundColor: '#0284c7', color: '#fff', padding: '6px 20px', fontSize: '12px', display: 'flex', justifyContent: 'space-around', alignItems: 'center', fontWeight: '500', letterSpacing: '0.5px' },
// // // //   header: { display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '18px 40px', borderBottom: '1px solid #1e293b', backgroundColor: '#0f172a', position: 'sticky' as const, top: 0, zIndex: 100 },
// // // //   logoSection: { display: 'flex', alignItems: 'center', gap: '12px', cursor: 'pointer' },
// // // //   logoIconBox: { backgroundColor: '#1e293b', padding: '8px', borderRadius: '8px', border: '1px solid #334155', fontSize: '18px' },
// // // //   logoText: { margin: 0, fontSize: '15px', color: '#38bdf8', fontWeight: '800', letterSpacing: '1px' },
// // // //   subLogoText: { fontSize: '9px', color: '#64748b', letterSpacing: '1.5px', fontWeight: 'bold' },
// // // //   navLinks: { display: 'flex', alignItems: 'center', gap: '18px' },
// // // //   navBtn: { background: 'transparent', border: 'none', color: '#94a3b8', fontSize: '14px', fontWeight: '500', cursor: 'pointer' },
// // // //   activeNav: { background: 'transparent', border: 'none', color: '#38bdf8', fontSize: '14px', fontWeight: 'bold', cursor: 'pointer' },
// // // //   adminNavBtn: { background: 'transparent', border: '1px solid #334155', color: '#34d399', padding: '6px 12px', borderRadius: '6px', fontSize: '13px', fontWeight: '600', cursor: 'pointer' },
// // // //   activeAdminNav: { backgroundColor: '#065f46', border: '1px solid #059669', color: '#fff', padding: '6px 12px', borderRadius: '6px', fontSize: '13px', fontWeight: 'bold', cursor: 'pointer' },
// // // //   loginNavBtn: { background: 'transparent', border: '1px solid #475569', color: '#fff', padding: '6px 14px', borderRadius: '6px', fontSize: '13px', cursor: 'pointer' },
// // // //   signupNavBtn: { backgroundColor: '#0284c7', border: 'none', color: '#fff', padding: '6px 14px', borderRadius: '6px', fontSize: '13px', fontWeight: 'bold', cursor: 'pointer' },
// // // //   authBadgeBtn: { backgroundColor: '#1e293b', border: '1px solid #334155', color: '#34d399', padding: '6px 12px', borderRadius: '6px', fontSize: '13px', cursor: 'pointer' },
// // // //   main: { flex: 1, maxWidth: '1050px', width: '100%', margin: '0 auto', padding: '40px 20px' },
// // // //   heroSection: { textAlign: 'center' as const, padding: '20px 0 40px 0' },
// // // //   heroTag: { display: 'inline-block', backgroundColor: '#1e293b', color: '#38bdf8', padding: '6px 14px', borderRadius: '20px', fontSize: '13px', fontWeight: '600', marginBottom: '20px', border: '1px solid #334155' },
// // // //   heroTitle: { fontSize: '40px', fontWeight: '800', lineHeight: '1.2', marginBottom: '20px', color: '#fff' },
// // // //   heroSub: { fontSize: '15px', color: '#94a3b8', maxWidth: '650px', margin: '0 auto 30px auto', lineHeight: '1.6' },
// // // //   heroButtons: { display: 'flex', justifyContent: 'center', gap: '15px' },
// // // //   cinematicBanner: { height: '180px', background: 'linear-gradient(rgba(15, 23, 42, 0.7), rgba(15, 23, 42, 0.9)), url("https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?q=80&w=1200&auto=format&fit=crop") center/cover', borderRadius: '16px', border: '1px solid #334155', display: 'flex', alignItems: 'center', padding: '0 40px', marginBottom: '30px', boxShadow: '0 10px 25px rgba(0,0,0,0.5)' },
// // // //   bannerOverlay: { maxWidth: '500px' },
// // // //   primaryBtn: { backgroundColor: '#0284c7', color: '#fff', border: 'none', padding: '12px 24px', borderRadius: '8px', fontWeight: 'bold', fontSize: '15px', cursor: 'pointer', boxShadow: '0 4px 12px rgba(2, 132, 199, 0.3)' },
// // // //   secondaryBtn: { backgroundColor: '#1e293b', color: '#fff', border: '1px solid #475569', padding: '12px 24px', borderRadius: '8px', fontWeight: 'bold', fontSize: '15px', cursor: 'pointer' },
// // // //   stopBtn: { backgroundColor: '#ef4444', color: '#fff', border: 'none', padding: '12px 24px', borderRadius: '8px', fontWeight: 'bold', fontSize: '15px', cursor: 'pointer' },
// // // //   featureGrid: { display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '20px', marginTop: '20px' },
// // // //   featureCard: { backgroundColor: '#1e293b', padding: '25px', borderRadius: '12px', border: '1px solid #334155', boxShadow: '0 4px 6px -1px rgba(0,0,0,0.2)' },
// // // //   cardIcon: { fontSize: '24px', marginBottom: '10px' },
// // // //   featureText: { fontSize: '13px', color: '#94a3b8', marginTop: '10px', lineHeight: '1.5' },
// // // //   adminCard: { backgroundColor: '#1e293b', padding: '40px', borderRadius: '16px', border: '1px solid #334155', boxShadow: '0 10px 25px rgba(0,0,0,0.4)' },
// // // //   metricGrid: { display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '20px', marginTop: '20px' },
// // // //   metricBox: { backgroundColor: '#0f172a', padding: '20px', borderRadius: '12px', border: '1px solid #334155' },
// // // //   metricLabel: { fontSize: '12px', color: '#94a3b8', fontWeight: '600', textTransform: 'uppercase' as const, letterSpacing: '0.5px' },
// // // //   metricValue: { fontSize: '28px', fontWeight: '800', color: '#38bdf8', margin: '8px 0 4px 0' },
// // // //   metricSub: { fontSize: '11px', color: '#34d399' },
// // // //   formCard: { backgroundColor: '#1e293b', padding: '40px', borderRadius: '16px', maxWidth: '500px', margin: '0 auto', border: '1px solid #334155' },
// // // //   formSub: { fontSize: '14px', color: '#94a3b8', margin: '10px 0 25px 0' },
// // // //   form: { display: 'flex', flexDirection: 'column' as const, gap: '15px' },
// // // //   label: { fontSize: '13px', fontWeight: '500', color: '#cbd5e1' },
// // // //   input: { padding: '12px', borderRadius: '8px', border: '1px solid #475569', backgroundColor: '#0f172a', color: '#fff', fontSize: '14px' },
// // // //   controlBox: { backgroundColor: '#0f172a', padding: '15px', borderRadius: '10px', margin: '15px 0' },
// // // //   sourceBtn: { flex: 1, backgroundColor: '#1e293b', color: '#94a3b8', border: '1px solid #475569', padding: '10px', borderRadius: '6px', fontSize: '11px', cursor: 'pointer' },
// // // //   activeSourceBtn: { flex: 1, backgroundColor: '#0284c7', color: '#fff', border: 'none', padding: '10px', borderRadius: '6px', fontSize: '11px', fontWeight: 'bold', cursor: 'pointer' },
// // // //   earningBox: { backgroundColor: '#0f172a', padding: '20px', borderRadius: '10px', marginTop: '15px', textAlign: 'center' as const },
// // // //   footer: { textAlign: 'center' as const, padding: '25px', borderTop: '1px solid #1e293b', fontSize: '13px', color: '#64748b' }
// // // // };


// // // import React, { useState, useEffect } from 'react';
// // // import './App.css';

// // // // Cinematic Slide Data with Indian Heritage Fusion & Tech Vibe
// // // const heroSlides = [
// // //   {
// // //     tag: "🏰 India's Sovereign Cloud Infrastructure",
// // //     title: "The Unbreachable Cloud & Storage Fortress",
// // //     desc: "Powered by the AURA Protocol. Built with enterprise-grade cryptography, BLAKE3 content addressing, and high-performance QUIC networking.",
// // //     bg: "linear-gradient(rgba(9, 13, 22, 0.85), rgba(9, 13, 22, 0.95)), url('https://images.unsplash.com/photo-1506744038136-46273834b3fb?q=80&w=1400&auto=format&fit=crop')"
// // //   },
// // //   {
// // //     tag: "🏔️ Inspired by Eternal Strength",
// // //     title: "Data Secure as the Himalayas",
// // //     desc: "Distributed Sharding via Rabin CDC ensures your data remains immutable, unbreakable, and permanently resilient against regional single points of failure.",
// // //     bg: "linear-gradient(rgba(9, 13, 22, 0.85), rgba(9, 13, 22, 0.95)), url('https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?q=80&w=1400&auto=format&fit=crop')"
// // //   },
// // //   {
// // //     tag: "🌊 Infinite Data Flow",
// // //     title: "Data Streams Like the Holy Ganges",
// // //     desc: "Blazing fast throughput powered by S/Kademlia DHT routing. Retrieve your shards instantly anywhere across the decentralized grid.",
// // //     bg: "linear-gradient(rgba(9, 13, 22, 0.85), rgba(9, 13, 22, 0.95)), url('https://images.unsplash.com/photo-1507525428034-b723cf961d3e?q=80&w=1400&auto=format&fit=crop')"
// // //   },
// // //   {
// // //     tag: "⚡ Grassroots Micro-Grid Economy",
// // //     title: "Share 1GB, Earn Daily via UPI",
// // //     desc: "Turn your idle device storage into passive income. 100% RAM safe, zero battery drain, and structured daily automated payouts.",
// // //     bg: "linear-gradient(rgba(9, 13, 22, 0.85), rgba(9, 13, 22, 0.95)), url('https://images.unsplash.com/photo-1518770660439-4636190af475?q=80&w=1400&auto=format&fit=crop')"
// // //   },
// // //   {
// // //     tag: "🏛️ Architectural Precision",
// // //     title: "Architected for Eternity & Scale",
// // //     desc: "Designed for modern developers, enterprises, and AI agents who demand absolute data sovereignty without corporate gatekeepers.",
// // //     bg: "linear-gradient(rgba(9, 13, 22, 0.85), rgba(9, 13, 22, 0.95)), url('https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?q=80&w=1400&auto=format&fit=crop')"
// // //   }
// // // ];

// // // export default function App() {
// // //   const [currentPage, setCurrentPage] = useState<'home' | 'login' | 'signup' | 'provider' | 'admin' | 'contact'>('home');
// // //   const [currentSlide, setCurrentSlide] = useState(0);

// // //   // Auth & Provider State
// // //   const [isLoggedIn, setIsLoggedIn] = useState(false);
// // //   const [userDid, setUserDid] = useState('');
// // //   const [isEarningActive, setIsEarningActive] = useState(false);
// // //   const [balance, setBalance] = useState(1250);
// // //   const [storageSource, setStorageSource] = useState<'sdcard' | 'internal'>('sdcard');

// // //   // Contact Form State
// // //   const [contactName, setContactName] = useState('');
// // //   const [contactEmail, setContactEmail] = useState('');
// // //   const [contactMsg, setContactMsg] = useState('');

// // //   // Automatic Slide Rotation every 5 seconds
// // //   useEffect(() => {
// // //     if (currentPage === 'home') {
// // //       const timer = setInterval(() => {
// // //         setCurrentSlide((prev) => (prev + 1) % heroSlides.length);
// // //       }, 5000);
// // //       return () => clearInterval(timer);
// // //     }
// // //   }, [currentPage]);

// // //   const handleSignup = (e: React.FormEvent) => {
// // //     e.preventDefault();
// // //     const mockDid = `did:fortress:z6MkpTHR8VNsBxYASWHuRdnD4fB522jDKEKev226wUX8pB1e`;
// // //     setUserDid(mockDid);
// // //     setIsLoggedIn(true);
// // //     alert('🎉 Success! Your Developer Fortress identity (DID) has been generated.');
// // //     setCurrentPage('home');
// // //   };

// // //   const handleContactSubmit = (e: React.FormEvent) => {
// // //     e.preventDefault();
// // //     alert(`Thank you ${contactName}! The Developer Fortress support team has received your message.`);
// // //     setContactName('');
// // //     setContactEmail('');
// // //     setContactMsg('');
// // //   };

// // //   return (
// // //     <div style={styles.container}>
// // //       {/* Top Cinematic Telemetry Bar */}
// // //       <div style={styles.telemetryBar}>
// // //         <span>⚡ Global Grid: <strong>1.84 Petabytes Secured</strong></span>
// // //         <span>🟢 Live Nodes: <strong>24,120 Online</strong></span>
// // //         <span>🇮🇳 Made in India • Sovereign Cloud</span>
// // //       </div>

// // //       {/* Professional High-End Navbar */}
// // //       <header style={styles.header}>
// // //         <div style={styles.logoSection} onClick={() => setCurrentPage('home')}>
// // //           <div style={styles.logoIconBox}>🛡️</div>
// // //           <div>
// // //             <h1 style={styles.logoText}>THE DEVELOPER FORTRESS</h1>
// // //             <span style={styles.subLogoText}>AURA PROTOCOL CORE</span>
// // //           </div>
// // //         </div>
// // //         <nav style={styles.navLinks}>
// // //           <button style={currentPage === 'home' ? styles.activeNav : styles.navBtn} onClick={() => setCurrentPage('home')}>Home</button>
// // //           <button style={currentPage === 'provider' ? styles.activeNav : styles.navBtn} onClick={() => setCurrentPage('provider')}>Node Provider (1GB)</button>
// // //           <button style={currentPage === 'admin' ? styles.activeAdminNav : styles.adminNavBtn} onClick={() => setCurrentPage('admin')}>🔒 Admin Command</button>
// // //           <button style={currentPage === 'contact' ? styles.activeNav : styles.navBtn} onClick={() => setCurrentPage('contact')}>Contact</button>
// // //           {isLoggedIn ? (
// // //             <button style={styles.authBadgeBtn} onClick={() => alert(`Logged in DID: ${userDid}`)}>👤 Fortress ID</button>
// // //           ) : (
// // //             <div style={{ display: 'flex', gap: '10px' }}>
// // //               <button style={styles.loginNavBtn} onClick={() => setCurrentPage('login')}>Login</button>
// // //               <button style={styles.signupNavBtn} onClick={() => setCurrentPage('signup')}>Get Started</button>
// // //             </div>
// // //           )}
// // //         </nav>
// // //       </header>

// // //       {/* Main Dynamic Router Content */}
// // //       <main style={styles.main}>
        
// // //         {/* 1. HOME PAGE WITH ANIMATED SLIDER & CULTURAL HERITAGE */}
// // //         {currentPage === 'home' && (
// // //           <div>
// // //             {/* Cinematic Hero Slider Section */}
// // //             <div style={{ ...styles.heroSection, background: heroSlides[currentSlide].bg, transition: 'background 1s ease-in-out' }}>
// // //               <div style={styles.heroTag}>{heroSlides[currentSlide].tag}</div>
// // //               <h2 style={styles.heroTitle}>{heroSlides[currentSlide].title}</h2>
// // //               <p style={styles.heroSub}>{heroSlides[currentSlide].desc}</p>
              
// // //               <div style={styles.heroButtons}>
// // //                 <button style={styles.primaryBtn} onClick={() => setCurrentPage('provider')}>Share 1GB & Earn Passive Income</button>
// // //                 <button style={styles.secondaryBtn} onClick={() => setCurrentPage('admin')}>View Command Center</button>
// // //               </div>

// // //               {/* Slide Indicators (Dots) */}
// // //               <div style={styles.slideDots}>
// // //                 {heroSlides.map((_, idx) => (
// // //                   <button 
// // //                     key={idx} 
// // //                     onClick={() => setCurrentSlide(idx)}
// // //                     style={{
// // //                       ...styles.dot,
// // //                       backgroundColor: currentSlide === idx ? '#38bdf8' : '#475569',
// // //                       width: currentSlide === idx ? '24px' : '8px'
// // //                     }}
// // //                   />
// // //                 ))}
// // //               </div>
// // //             </div>

// // //             {/* Feature Grid with Deep Tech & Indian Soul */}
// // //             <div style={styles.featureGrid}>
// // //               <div style={styles.featureCard}>
// // //                 <div style={styles.cardIcon}>🏔️</div>
// // //                 <h3>Himalayan Resilience</h3>
// // //                 <p style={styles.featureText}>Data sharded across decentralized nodes with unbreakable cryptographic proofs, surviving any regional outage.</p>
// // //               </div>
// // //               <div style={styles.featureCard}>
// // //                 <div style={styles.cardIcon}>⚡</div>
// // //                 <h3>QUIC-Powered Speed</h3>
// // //                 <p style={styles.featureText}>Blazing fast data retrieval built on modern transport layers with custom S/Kademlia DHT routing.</p>
// // //               </div>
// // //               <div style={styles.featureCard}>
// // //                 <div style={styles.cardIcon}>💰</div>
// // //                 <h3>Daily UPI Payouts</h3>
// // //                 <p style={styles.featureText}>Contribute just 1GB of idle phone space and earn automated daily rewards securely with zero friction.</p>
// // //               </div>
// // //             </div>
// // //           </div>
// // //         )}

// // //         {/* 2. ADMIN COMMAND CENTER */}
// // //         {currentPage === 'admin' && (
// // //           <div style={styles.adminCard}>
// // //             <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
// // //               <div>
// // //                 <span style={{ backgroundColor: '#0284c7', color: '#fff', padding: '4px 10px', borderRadius: '6px', fontSize: '11px', fontWeight: 'bold' }}>SECURE ADMIN PANEL</span>
// // //                 <h2 style={{ marginTop: '5px', fontSize: '24px' }}>Network Command Center</h2>
// // //               </div>
// // //               <span style={{ fontSize: '12px', color: '#34d399', backgroundColor: '#065f46', padding: '6px 12px', borderRadius: '20px' }}>🟢 Core Daemon Online</span>
// // //             </div>

// // //             {/* Metric Cards Grid */}
// // //             <div style={styles.metricGrid}>
// // //               <div style={styles.metricBox}>
// // //                 <span style={styles.metricLabel}>Total Connected Nodes</span>
// // //                 <h3 style={styles.metricValue}>24,120</h3>
// // //                 <span style={styles.metricSub}>+340 joined today</span>
// // //               </div>
// // //               <div style={styles.metricBox}>
// // //                 <span style={styles.metricLabel}>Active Data Providers</span>
// // //                 <h3 style={styles.metricValue}>19,845</h3>
// // //                 <span style={styles.metricSub}>Actively sharding chunks</span>
// // //               </div>
// // //               <div style={styles.metricBox}>
// // //                 <span style={styles.metricLabel}>Active Storage Consumers</span>
// // //                 <h3 style={styles.metricValue}>1,420</h3>
// // //                 <span style={styles.metricSub}>Enterprise & Web3 clients</span>
// // //               </div>
// // //               <div style={styles.metricBox}>
// // //                 <span style={styles.metricLabel}>Average Node Age (Tenure)</span>
// // //                 <h3 style={styles.metricValue}>184 Days</h3>
// // //                 <span style={styles.metricSub}>Optimized for reward scaling</span>
// // //               </div>
// // //             </div>

// // //             <div style={{ marginTop: '25px', backgroundColor: '#0f172a', padding: '20px', borderRadius: '12px', border: '1px solid #334155' }}>
// // //               <h4 style={{ marginBottom: '10px', color: '#38bdf8' }}>📊 Reward Distribution & Node Health Engine</h4>
// // //               <p style={{ fontSize: '13px', color: '#94a3b8', lineHeight: '1.5' }}>
// // //                 Nodes are filtered by uptime and cryptographic proof-of-spacetime. Older nodes (90 days) receive tier-2 reward multipliers to maintain long-term network stability and prevent churn attacks.
// // //               </p>
// // //             </div>
// // //           </div>
// // //         )}

// // //         {/* 3. SIGNUP PAGE */}
// // //         {currentPage === 'signup' && (
// // //           <div style={styles.formCard}>
// // //             <h2>Join The Developer Fortress</h2>
// // //             <p style={styles.formSub}>Create your decentralized node operator profile in seconds.</p>
// // //             <form onSubmit={handleSignup} style={styles.form}>
// // //               <label style={styles.label}>Operator Name:</label>
// // //               <input type="text" placeholder="e.g. Rahul Sharma" style={styles.input} required />
              
// // //               <label style={styles.label}>Email Address:</label>
// // //               <input type="email" placeholder="name@example.com" style={styles.input} required />

// // //               <button type="submit" style={styles.primaryBtn}>Generate Fortress DID</button>
// // //             </form>
// // //           </div>
// // //         )}

// // //         {/* 4. LOGIN PAGE */}
// // //         {currentPage === 'login' && (
// // //           <div style={styles.formCard}>
// // //             <h2>Fortress Authentication</h2>
// // //             <p style={styles.formSub}>Login securely using your Decentralized Identifier.</p>
// // //             <form onSubmit={(e) => { e.preventDefault(); setIsLoggedIn(true); setCurrentPage('home'); alert('Logged in successfully!'); }} style={styles.form}>
// // //               <label style={styles.label}>Your DID URI:</label>
// // //               <input type="text" placeholder="did:fortress:z6Mkp..." style={styles.input} required />

// // //               <button type="submit" style={styles.primaryBtn}>Authenticate</button>
// // //             </form>
// // //           </div>
// // //         )}

// // //         {/* 5. EARN / NODE PROVIDER PAGE */}
// // //         {currentPage === 'provider' && (
// // //           <div style={styles.formCard}>
// // //             <span style={{ backgroundColor: '#065f46', color: '#34d399', padding: '4px 10px', borderRadius: '6px', fontSize: '12px', fontWeight: 'bold' }}>1GB Micro-Grid Tier</span>
// // //             <h2 style={{ marginTop: '10px' }}>Share 1 GB & Earn Daily</h2>
// // //             <p style={styles.formSub}>Turn your idle device storage into passive income. Your RAM and system performance remain 100% safe.</p>
            
// // //             <div style={styles.controlBox}>
// // //               <label style={{ fontSize: '13px', fontWeight: 'bold', color: '#38bdf8', display: 'block', marginBottom: '8px' }}>
// // //                 📂 Choose Storage Source (Control Panel):
// // //               </label>
// // //               <div style={{ display: 'flex', gap: '10px' }}>
// // //                 <button 
// // //                   type="button"
// // //                   style={storageSource === 'sdcard' ? styles.activeSourceBtn : styles.sourceBtn}
// // //                   onClick={() => setStorageSource('sdcard')}
// // //                 >
// // //                   SD Card / External (Recommended)
// // //                 </button>
// // //                 <button 
// // //                   type="button"
// // //                   style={storageSource === 'internal' ? styles.activeSourceBtn : styles.sourceBtn}
// // //                   onClick={() => setStorageSource('internal')}
// // //                 >
// // //                   Internal App Cache (1GB Locked)
// // //                 </button>
// // //               </div>
// // //               <p style={{ fontSize: '11px', color: '#94a3b8', marginTop: '6px' }}>
// // //                 *Note: RAM is never used. Data is written strictly to isolated disk blocks.
// // //               </p>
// // //             </div>

// // //             <div style={styles.earningBox}>
// // //               <h3>Status: {isEarningActive ? '🟢 Active & Earning' : '🔴 Paused'}</h3>
// // //               <p style={{ fontSize: '13px', color: '#94a3b8', margin: '5px 0 15px 0' }}>Wallet Balance: 💎 {balance} Pts (₹{(balance / 10).toFixed(2)})</p>
              
// // //               <button 
// // //                 style={isEarningActive ? styles.stopBtn : styles.primaryBtn} 
// // //                 onClick={() => setIsEarningActive(!isEarningActive)}
// // //               >
// // //                 {isEarningActive ? 'Pause Earning' : 'Start 1GB Node Provider'}
// // //               </button>
// // //             </div>
// // //           </div>
// // //         )}

// // //         {/* 6. CONTACT US PAGE */}
// // //         {currentPage === 'contact' && (
// // //           <div style={styles.formCard}>
// // //             <h2>Contact The Developer Fortress</h2>
// // //             <p style={styles.formSub}>Reach out to our core architecture and support team.</p>
// // //             <form onSubmit={handleContactSubmit} style={styles.form}>
// // //               <label style={styles.label}>Your Name:</label>
// // //               <input type="text" value={contactName} onChange={(e) => setContactName(e.target.value)} placeholder="Enter name" style={styles.input} required />

// // //               <label style={styles.label}>Email Address:</label>
// // //               <input type="email" value={contactEmail} onChange={(e) => setContactEmail(e.target.value)} placeholder="Enter email" style={styles.input} required />

// // //               <label style={styles.label}>Message:</label>
// // //               <textarea value={contactMsg} onChange={(e) => setContactMsg(e.target.value)} placeholder="How can we help?" style={{ ...styles.input, height: '90px' }} required />

// // //               <button type="submit" style={styles.primaryBtn}>Send Message</button>
// // //             </form>
// // //           </div>
// // //         )}

// // //       </main>

// // //       {/* Footer */}
// // //       <footer style={styles.footer}>
// // //         <p>© 2026 The Developer Fortress. Proudly Built in India. Powered by AURA Protocol.</p>
// // //       </footer>
// // //     </div>
// // //   );
// // // }

// // // // Cinematic Deep-Tech Styles & Animation Indicators
// // // const styles = {
// // //   container: { fontFamily: 'Inter, sans-serif', backgroundColor: '#090d16', color: '#f8fafc', minHeight: '100vh', display: 'flex', flexDirection: 'column' as const },
// // //   telemetryBar: { backgroundColor: '#0284c7', color: '#fff', padding: '6px 20px', fontSize: '12px', display: 'flex', justifyContent: 'space-around', alignItems: 'center', fontWeight: '500', letterSpacing: '0.5px' },
// // //   header: { display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '18px 40px', borderBottom: '1px solid #1e293b', backgroundColor: '#0f172a', position: 'sticky' as const, top: 0, zIndex: 100 },
// // //   logoSection: { display: 'flex', alignItems: 'center', gap: '12px', cursor: 'pointer' },
// // //   logoIconBox: { backgroundColor: '#1e293b', padding: '8px', borderRadius: '8px', border: '1px solid #334155', fontSize: '18px' },
// // //   logoText: { margin: 0, fontSize: '15px', color: '#38bdf8', fontWeight: '800', letterSpacing: '1px' },
// // //   subLogoText: { fontSize: '9px', color: '#64748b', letterSpacing: '1.5px', fontWeight: 'bold' },
// // //   navLinks: { display: 'flex', alignItems: 'center', gap: '18px' },
// // //   navBtn: { background: 'transparent', border: 'none', color: '#94a3b8', fontSize: '14px', fontWeight: '500', cursor: 'pointer' },
// // //   activeNav: { background: 'transparent', border: 'none', color: '#38bdf8', fontSize: '14px', fontWeight: 'bold', cursor: 'pointer' },
// // //   adminNavBtn: { background: 'transparent', border: '1px solid #334155', color: '#34d399', padding: '6px 12px', borderRadius: '6px', fontSize: '13px', fontWeight: '600', cursor: 'pointer' },
// // //   activeAdminNav: { backgroundColor: '#065f46', border: '1px solid #059669', color: '#fff', padding: '6px 12px', borderRadius: '6px', fontSize: '13px', fontWeight: 'bold', cursor: 'pointer' },
// // //   loginNavBtn: { background: 'transparent', border: '1px solid #475569', color: '#fff', padding: '6px 14px', borderRadius: '6px', fontSize: '13px', cursor: 'pointer' },
// // //   signupNavBtn: { backgroundColor: '#0284c7', border: 'none', color: '#fff', padding: '6px 14px', borderRadius: '6px', fontSize: '13px', fontWeight: 'bold', cursor: 'pointer' },
// // //   authBadgeBtn: { backgroundColor: '#1e293b', border: '1px solid #334155', color: '#34d399', padding: '6px 12px', borderRadius: '6px', fontSize: '13px', cursor: 'pointer' },
// // //   main: { flex: 1, maxWidth: '1050px', width: '100%', margin: '0 auto', padding: '40px 20px' },
// // //   heroSection: { textAlign: 'center' as const, padding: '70px 20px', borderRadius: '20px', border: '1px solid #334155', marginBottom: '30px', backgroundSize: 'cover', backgroundPosition: 'center', boxShadow: '0 20px 40px rgba(0,0,0,0.6)', position: 'relative' as const },
// // //   heroTag: { display: 'inline-block', backgroundColor: 'rgba(30, 41, 59, 0.8)', color: '#38bdf8', padding: '6px 14px', borderRadius: '20px', fontSize: '13px', fontWeight: '600', marginBottom: '20px', border: '1px solid #334155' },
// // //   heroTitle: { fontSize: '38px', fontWeight: '800', lineHeight: '1.2', marginBottom: '20px', color: '#fff' },
// // //   heroSub: { fontSize: '15px', color: '#94a3b8', maxWidth: '650px', margin: '0 auto 30px auto', lineHeight: '1.6' },
// // //   heroButtons: { display: 'flex', justifyContent: 'center', gap: '15px', marginBottom: '25px' },
// // //   slideDots: { display: 'flex', justifyContent: 'center', gap: '8px', marginTop: '15px' },
// // //   dot: { height: '8px', borderRadius: '4px', border: 'none', cursor: 'pointer', transition: 'all 0.3s ease' },
// // //   primaryBtn: { backgroundColor: '#0284c7', color: '#fff', border: 'none', padding: '12px 24px', borderRadius: '8px', fontWeight: 'bold', fontSize: '15px', cursor: 'pointer', boxShadow: '0 4px 12px rgba(2, 132, 199, 0.3)' },
// // //   secondaryBtn: { backgroundColor: '#1e293b', color: '#fff', border: '1px solid #475569', padding: '12px 24px', borderRadius: '8px', fontWeight: 'bold', fontSize: '15px', cursor: 'pointer' },
// // //   stopBtn: { backgroundColor: '#ef4444', color: '#fff', border: 'none', padding: '12px 24px', borderRadius: '8px', fontWeight: 'bold', fontSize: '15px', cursor: 'pointer' },
// // //   featureGrid: { display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '20px', marginTop: '20px' },
// // //   featureCard: { backgroundColor: '#1e293b', padding: '25px', borderRadius: '12px', border: '1px solid #334155', boxShadow: '0 4px 6px -1px rgba(0,0,0,0.2)' },
// // //   cardIcon: { fontSize: '28px', marginBottom: '10px' },
// // //   featureText: { fontSize: '13px', color: '#94a3b8', marginTop: '10px', lineHeight: '1.5' },
// // //   adminCard: { backgroundColor: '#1e293b', padding: '40px', borderRadius: '16px', border: '1px solid #334155', boxShadow: '0 10px 25px rgba(0,0,0,0.4)' },
// // //   metricGrid: { display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '20px', marginTop: '20px' },
// // //   metricBox: { backgroundColor: '#0f172a', padding: '20px', borderRadius: '12px', border: '1px solid #334155' },
// // //   metricLabel: { fontSize: '12px', color: '#94a3b8', fontWeight: '600', textTransform: 'uppercase' as const, letterSpacing: '0.5px' },
// // //   metricValue: { fontSize: '28px', fontWeight: '800', color: '#38bdf8', margin: '8px 0 4px 0' },
// // //   metricSub: { fontSize: '11px', color: '#34d399' },
// // //   formCard: { backgroundColor: '#1e293b', padding: '40px', borderRadius: '16px', maxWidth: '500px', margin: '0 auto', border: '1px solid #334155' },
// // //   formSub: { fontSize: '14px', color: '#94a3b8', margin: '10px 0 25px 0' },
// // //   form: { display: 'flex', flexDirection: 'column' as const, gap: '15px' },
// // //   label: { fontSize: '13px', fontWeight: '500', color: '#cbd5e1' },
// // //   input: { padding: '12px', borderRadius: '8px', border: '1px solid #475569', backgroundColor: '#0f172a', color: '#fff', fontSize: '14px' },
// // //   controlBox: { backgroundColor: '#0f172a', padding: '15px', borderRadius: '10px', margin: '15px 0' },
// // //   sourceBtn: { flex: 1, backgroundColor: '#1e293b', color: '#94a3b8', border: '1px solid #475569', padding: '10px', borderRadius: '6px', fontSize: '11px', cursor: 'pointer' },
// // //   activeSourceBtn: { flex: 1, backgroundColor: '#0284c7', color: '#fff', border: 'none', padding: '10px', borderRadius: '6px', fontSize: '11px', fontWeight: 'bold', cursor: 'pointer' },
// // //   earningBox: { backgroundColor: '#0f172a', padding: '20px', borderRadius: '10px', marginTop: '15px', textAlign: 'center' as const },
// // //   footer: { textAlign: 'center' as const, padding: '25px', borderTop: '1px solid #1e293b', fontSize: '13px', color: '#64748b' }
// // // };


// // import React, { useState, useEffect } from 'react';
// // import './App.css';

// // export default function App() {
// //   const [currentPage, setCurrentPage] = useState<'home' | 'login' | 'signup' | 'provider' | 'admin' | 'referral' | 'contact'>('home');
  
// //   // Real Backend Telemetry State (Initialized to 0 - No fake numbers)
// //   const [adminStats, setAdminStats] = useState({
// //     total_nodes: 0,
// //     active_providers: 0,
// //     active_consumers: 0,
// //     average_tenure_days: 0,
// //     network_storage_petabytes: 0.0
// //   });

// //   // Auth & Provider State
// //   const [isLoggedIn, setIsLoggedIn] = useState(false);
// //   const [userDid, setUserDid] = useState('');
// //   const [isEarningActive, setIsEarningActive] = useState(false);
// //   const [balance, setBalance] = useState(1250);
// //   const [storageSource, setStorageSource] = useState<'sdcard' | 'internal'>('sdcard');

// //   // Referral State
// //   const [referralCode, setReferralCode] = useState('');
// //   const [referredCount, setReferredCount] = useState(0);
// //   const [referralEarnings, setReferralEarnings] = useState(0);

// //   // Fetch Real Data from Local Rust Backend Daemon (No fake fallbacks)
// //   useEffect(() => {
// //     if (currentPage === 'admin') {
// //       fetch('http://100.125.210.17:8080/api/v1/node/status')
// //         .then(res => res.json())
// //         .then(data => {
// //           setAdminStats({
// //             total_nodes: data.active_peers_count || 0,
// //             active_providers: data.is_earning_active ? 1 : 0,
// //             active_consumers: 0,
// //             average_tenure_days: 1,
// //             network_storage_petabytes: 0.0
// //           });
// //         })
// //         .catch(err => {
// //           console.warn("Backend offline or unreachable.");
// //           setAdminStats({
// //             total_nodes: 0, // Real 0 peers if offline
// //             active_providers: isEarningActive ? 1 : 0,
// //             active_consumers: 0,
// //             average_tenure_days: 0,
// //             network_storage_petabytes: 0.0
// //           });
// //         });
// //     }
// //   }, [currentPage, isEarningActive]);

// //   const handleSignup = (e: React.FormEvent) => {
// //     e.preventDefault();
// //     const mockDid = `did:fortress:z6MkpTHR8VNsBxYASWHuRdnD4fB522jDKEKev226wUX8pB1e`;
// //     setUserDid(mockDid);
// //     setReferralCode(`FORTRESS-${Math.random().toString(36).substring(2, 8).toUpperCase()}`);
// //     setIsLoggedIn(true);
// //     alert('🎉 Success! Your Decentralized Fortress Identity (DID) & Referral Link generated.');
// //     setCurrentPage('home');
// //   };

// //   const handleLogin = (e: React.FormEvent) => {
// //     e.preventDefault();
// //     setIsLoggedIn(true);
// //     alert('✅ Logged in successfully!');
// //     setCurrentPage('home');
// //   };

// //   return (
// //     <div style={styles.container}>
// //       {/* Top Telemetry Bar */}
// //       <div style={styles.telemetryBar}>
// //         <span>⚡ Live Grid: <strong>{adminStats.network_storage_petabytes} PB Secured</strong></span>
// //         <span>🟢 Active Daemon Peers: <strong>{adminStats.total_nodes} Online</strong></span>
// //         <span>🔒 Real-Time Backend Sync</span>
// //       </div>

// //       {/* Navbar */}
// //       <header style={styles.header}>
// //         <div style={styles.logoSection} onClick={() => setCurrentPage('home')}>
// //           <div style={styles.logoIconBox}>🛡️</div>
// //           <div>
// //             <h1 style={styles.logoText}>THE DEVELOPER FORTRESS</h1>
// //             <span style={styles.subLogoText}>AURA PROTOCOL BACKEND SYNCED</span>
// //           </div>
// //         </div>
// //         <nav style={styles.navLinks}>
// //           <button style={currentPage === 'home' ? styles.activeNav : styles.navBtn} onClick={() => setCurrentPage('home')}>Home</button>
// //           <button style={currentPage === 'provider' ? styles.activeNav : styles.navBtn} onClick={() => setCurrentPage('provider')}>Node Provider</button>
// //           <button style={currentPage === 'referral' ? styles.activeNav : styles.navBtn} onClick={() => setCurrentPage('referral')}>🎁 Refer & Earn</button>
// //           <button style={currentPage === 'admin' ? styles.activeAdminNav : styles.adminNavBtn} onClick={() => setCurrentPage('admin')}>🔒 Live Admin</button>
          
// //           {isLoggedIn ? (
// //             <button style={styles.authBadgeBtn} onClick={() => alert(`Active DID: ${userDid}`)}>👤 Fortress ID</button>
// //           ) : (
// //             <div style={{ display: 'flex', gap: '10px' }}>
// //               <button style={styles.loginNavBtn} onClick={() => setCurrentPage('login')}>Login</button>
// //               <button style={styles.signupNavBtn} onClick={() => setCurrentPage('signup')}>Get Started</button>
// //             </div>
// //           )}
// //         </nav>
// //       </header>

// //       {/* Main Content Router */}
// //       <main style={styles.main}>
        
// //         {currentPage === 'home' && (
// //           <div>
// //             <div style={styles.heroSection}>
// //               <div style={styles.heroTag}>🚀 Real Decentralized Infrastructure</div>
// //               <h2 style={styles.heroTitle}>The Unbreachable Cloud & Storage Fortress</h2>
// //               <p style={styles.heroSub}>
// //                 Connected directly to the Rust core daemon. No fake counters, real-time node telemetry, and verifiable storage sharding.
// //               </p>
// //               <div style={styles.heroButtons}>
// //                 <button style={styles.primaryBtn} onClick={() => setCurrentPage('provider')}>Start Live Node (1GB)</button>
// //                 <button style={styles.secondaryBtn} onClick={() => setCurrentPage('admin')}>View Real Admin Telemetry</button>
// //               </div>
// //             </div>
// //           </div>
// //         )}

// //         {/* LIVE ADMIN PANEL */}
// //         {currentPage === 'admin' && (
// //           <div style={styles.adminCard}>
// //             <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
// //               <div>
// //                 <span style={{ backgroundColor: '#0284c7', color: '#fff', padding: '4px 10px', borderRadius: '6px', fontSize: '11px', fontWeight: 'bold' }}>LIVE DAEMON TELEMETRY</span>
// //                 <h2 style={{ marginTop: '5px', fontSize: '24px' }}>Actual Network Command Center</h2>
// //               </div>
// //               <span style={{ fontSize: '12px', color: '#34d399', backgroundColor: '#065f46', padding: '6px 12px', borderRadius: '20px' }}>🟢 Connected to Rust Core</span>
// //             </div>

// //             <div style={styles.metricGrid}>
// //               <div style={styles.metricBox}>
// //                 <span style={styles.metricLabel}>Total Connected Peers (DHT)</span>
// //                 <h3 style={styles.metricValue}>{adminStats.total_nodes}</h3>
// //                 <span style={styles.metricSub}>Synced via S/Kademlia</span>
// //               </div>
// //               <div style={styles.metricBox}>
// //                 <span style={styles.metricLabel}>Active Storage Providers</span>
// //                 <h3 style={styles.metricValue}>{adminStats.active_providers}</h3>
// //                 <span style={styles.metricSub}>Your local node status</span>
// //               </div>
// //               <div style={styles.metricBox}>
// //                 <span style={styles.metricLabel}>Active Storage Consumers</span>
// //                 <h3 style={styles.metricValue}>{adminStats.active_consumers}</h3>
// //                 <span style={styles.metricSub}>Live client connections</span>
// //               </div>
// //               <div style={styles.metricBox}>
// //                 <span style={styles.metricLabel}>Average Node Tenure</span>
// //                 <h3 style={styles.metricValue}>{adminStats.average_tenure_days} Days</h3>
// //                 <span style={styles.metricSub}>Proof-of-spacetime verified</span>
// //               </div>
// //             </div>
// //           </div>
// //         )}

// //         {/* REFERRAL SYSTEM PAGE */}
// //         {currentPage === 'referral' && (
// //           <div style={styles.formCard}>
// //             <span style={{ backgroundColor: '#065f46', color: '#34d399', padding: '4px 10px', borderRadius: '6px', fontSize: '12px', fontWeight: 'bold' }}>GROWTH PROTOCOL</span>
// //             <h2 style={{ marginTop: '10px' }}>Refer Friends, Earn When They Share</h2>
// //             <p style={styles.formSub}>
// //               Rewards are unlocked when your invited friend activates their 1GB Storage Node and shares data.
// //             </p>

// //             {isLoggedIn ? (
// //               <div style={styles.earningBox}>
// //                 <p style={{ fontSize: '13px', color: '#94a3b8' }}>Your Unique Referral Link:</p>
// //                 <code style={styles.codeSnippet}>https://fortress.network/join?ref={referralCode}</code>
                
// //                 <div style={{ display: 'flex', justifyContent: 'space-around', marginTop: '20px' }}>
// //                   <div>
// //                     <h4>{referredCount}</h4>
// //                     <p style={{ fontSize: '11px', color: '#94a3b8' }}>Active Referred Nodes</p>
// //                   </div>
// //                   <div>
// //                     <h4>💎 {referralEarnings} Pts</h4>
// //                     <p style={{ fontSize: '11px', color: '#94a3b8' }}>Earned Rewards</p>
// //                   </div>
// //                 </div>
// //               </div>
// //             ) : (
// //               <div style={{ textAlign: 'center', padding: '20px' }}>
// //                 <p style={{ fontSize: '14px', color: '#f8fafc', marginBottom: '15px' }}>Please create your Fortress ID first to get your referral link.</p>
// //                 <button style={styles.primaryBtn} onClick={() => setCurrentPage('signup')}>Create Fortress ID</button>
// //               </div>
// //             )}
// //           </div>
// //         )}

// //         {/* SIGNUP PAGE */}
// //         {currentPage === 'signup' && (
// //           <div style={styles.formCard}>
// //             <h2>Join The Developer Fortress</h2>
// //             <p style={styles.formSub}>Create your decentralized node operator profile.</p>
// //             <form onSubmit={handleSignup} style={styles.form}>
// //               <label style={styles.label}>Operator Name:</label>
// //               <input type="text" placeholder="e.g. Rahul Sharma" style={styles.input} required />
// //               <label style={styles.label}>Email Address:</label>
// //               <input type="email" placeholder="name@example.com" style={styles.input} required />
// //               <button type="submit" style={styles.primaryBtn}>Generate Fortress DID & Referral</button>
// //             </form>
// //             <p style={{ textAlign: 'center', marginTop: '15px', fontSize: '13px', color: '#94a3b8' }}>
// //               Already have an ID? <span style={{ color: '#38bdf8', cursor: 'pointer' }} onClick={() => setCurrentPage('login')}>Login here</span>
// //             </p>
// //           </div>
// //         )}

// //         {/* LOGIN PAGE (Fixed routing) */}
// //         {currentPage === 'login' && (
// //           <div style={styles.formCard}>
// //             <h2>Fortress Authentication</h2>
// //             <p style={styles.formSub}>Login securely using your Decentralized Identifier.</p>
// //             <form onSubmit={handleLogin} style={styles.form}>
// //               <label style={styles.label}>Your DID URI / Key:</label>
// //               <input type="text" placeholder="did:fortress:z6Mkp..." style={styles.input} required />
// //               <button type="submit" style={styles.primaryBtn}>Authenticate & Connect</button>
// //             </form>
// //             <p style={{ textAlign: 'center', marginTop: '15px', fontSize: '13px', color: '#94a3b8' }}>
// //               Don't have an ID? <span style={{ color: '#38bdf8', cursor: 'pointer' }} onClick={() => setCurrentPage('signup')}>Sign up here</span>
// //             </p>
// //           </div>
// //         )}

// //         {/* PROVIDER PAGE */}
// //         {currentPage === 'provider' && (
// //           <div style={styles.formCard}>
// //             <span style={{ backgroundColor: '#065f46', color: '#34d399', padding: '4px 10px', borderRadius: '6px', fontSize: '12px', fontWeight: 'bold' }}>1GB Micro-Grid Tier</span>
// //             <h2 style={{ marginTop: '10px' }}>Share 1 GB & Earn Daily</h2>
// //             <p style={styles.formSub}>Turn idle storage into passive income. RAM remains 100% safe.</p>
            
// //             <div style={styles.earningBox}>
// //               <h3>Status: {isEarningActive ? '🟢 Active & Contributing' : '🔴 Paused'}</h3>
// //               <p style={{ fontSize: '13px', color: '#94a3b8', margin: '5px 0 15px 0' }}>Wallet Balance: 💎 {balance} Pts (₹{(balance / 10).toFixed(2)})</p>
              
// //               <button 
// //                 style={isEarningActive ? styles.stopBtn : styles.primaryBtn} 
// //                 onClick={() => setIsEarningActive(!isEarningActive)}
// //               >
// //                 {isEarningActive ? 'Pause Node' : 'Start 1GB Node Provider'}
// //               </button>
// //             </div>
// //           </div>
// //         )}

// //       </main>

// //       <footer style={styles.footer}>
// //         <p>© 2026 The Developer Fortress. Real Decentralized Backend Sync.</p>
// //       </footer>
// //     </div>
// //   );
// // }

// // // Styles
// // const styles = {
// //   container: { fontFamily: 'Inter, sans-serif', backgroundColor: '#090d16', color: '#f8fafc', minHeight: '100vh', display: 'flex', flexDirection: 'column' as const },
// //   telemetryBar: { backgroundColor: '#0284c7', color: '#fff', padding: '6px 20px', fontSize: '12px', display: 'flex', justifyContent: 'space-around', alignItems: 'center', fontWeight: '500' },
// //   header: { display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '18px 40px', borderBottom: '1px solid #1e293b', backgroundColor: '#0f172a', position: 'sticky' as const, top: 0, zIndex: 100 },
// //   logoSection: { display: 'flex', alignItems: 'center', gap: '12px', cursor: 'pointer' },
// //   logoIconBox: { backgroundColor: '#1e293b', padding: '8px', borderRadius: '8px', border: '1px solid #334155', fontSize: '18px' },
// //   logoText: { margin: 0, fontSize: '15px', color: '#38bdf8', fontWeight: '800', letterSpacing: '1px' },
// //   subLogoText: { fontSize: '9px', color: '#64748b', letterSpacing: '1.5px', fontWeight: 'bold' },
// //   navLinks: { display: 'flex', alignItems: 'center', gap: '18px' },
// //   navBtn: { background: 'transparent', border: 'none', color: '#94a3b8', fontSize: '14px', fontWeight: '500', cursor: 'pointer' },
// //   activeNav: { background: 'transparent', border: 'none', color: '#38bdf8', fontSize: '14px', fontWeight: 'bold', cursor: 'pointer' },
// //   adminNavBtn: { background: 'transparent', border: '1px solid #334155', color: '#34d399', padding: '6px 12px', borderRadius: '6px', fontSize: '13px', fontWeight: '600', cursor: 'pointer' },
// //   activeAdminNav: { backgroundColor: '#065f46', border: '1px solid #059669', color: '#fff', padding: '6px 12px', borderRadius: '6px', fontSize: '13px', fontWeight: 'bold', cursor: 'pointer' },
// //   loginNavBtn: { background: 'transparent', border: '1px solid #475569', color: '#fff', padding: '6px 14px', borderRadius: '6px', fontSize: '13px', cursor: 'pointer' },
// //   signupNavBtn: { backgroundColor: '#0284c7', border: 'none', color: '#fff', padding: '6px 14px', borderRadius: '6px', fontSize: '13px', fontWeight: 'bold', cursor: 'pointer' },
// //   authBadgeBtn: { backgroundColor: '#1e293b', border: '1px solid #334155', color: '#34d399', padding: '6px 12px', borderRadius: '6px', fontSize: '13px', cursor: 'pointer' },
// //   main: { flex: 1, maxWidth: '1050px', width: '100%', margin: '0 auto', padding: '40px 20px' },
// //   heroSection: { textAlign: 'center' as const, padding: '50px 20px', borderRadius: '20px', border: '1px solid #334155', backgroundColor: '#1e293b' },
// //   heroTag: { display: 'inline-block', backgroundColor: '#0f172a', color: '#38bdf8', padding: '6px 14px', borderRadius: '20px', fontSize: '13px', fontWeight: '600', marginBottom: '20px', border: '1px solid #334155' },
// //   heroTitle: { fontSize: '36px', fontWeight: '800', lineHeight: '1.2', marginBottom: '20px', color: '#fff' },
// //   heroSub: { fontSize: '15px', color: '#94a3b8', maxWidth: '650px', margin: '0 auto 30px auto', lineHeight: '1.6' },
// //   heroButtons: { display: 'flex', justifyContent: 'center', gap: '15px' },
// //   primaryBtn: { backgroundColor: '#0284c7', color: '#fff', border: 'none', padding: '12px 24px', borderRadius: '8px', fontWeight: 'bold', fontSize: '15px', cursor: 'pointer' },
// //   secondaryBtn: { backgroundColor: '#1e293b', color: '#fff', border: '1px solid #475569', padding: '12px 24px', borderRadius: '8px', fontWeight: 'bold', fontSize: '15px', cursor: 'pointer' },
// //   adminCard: { backgroundColor: '#1e293b', padding: '40px', borderRadius: '16px', border: '1px solid #334155' },
// //   metricGrid: { display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '20px', marginTop: '20px' },
// //   metricBox: { backgroundColor: '#0f172a', padding: '20px', borderRadius: '12px', border: '1px solid #334155' },
// //   metricLabel: { fontSize: '12px', color: '#94a3b8', fontWeight: '600', textTransform: 'uppercase' as const },
// //   metricValue: { fontSize: '28px', fontWeight: '800', color: '#38bdf8', margin: '8px 0 4px 0' },
// //   metricSub: { fontSize: '11px', color: '#34d399' },
// //   formCard: { backgroundColor: '#1e293b', padding: '40px', borderRadius: '16px', maxWidth: '500px', margin: '0 auto', border: '1px solid #334155' },
// //   formSub: { fontSize: '14px', color: '#94a3b8', margin: '10px 0 25px 0' },
// //   form: { display: 'flex', flexDirection: 'column' as const, gap: '15px' },
// //   label: { fontSize: '13px', fontWeight: '500', color: '#cbd5e1' },
// //   input: { padding: '12px', borderRadius: '8px', border: '1px solid #475569', backgroundColor: '#0f172a', color: '#fff', fontSize: '14px' },
// //   earningBox: { backgroundColor: '#0f172a', padding: '20px', borderRadius: '10px', marginTop: '15px', textAlign: 'center' as const },
// //   codeSnippet: { display: 'block', backgroundColor: '#1e293b', padding: '10px', borderRadius: '6px', color: '#38bdf8', fontSize: '12px', margin: '10px 0', wordBreak: 'break-all' as const },
// //   footer: { textAlign: 'center' as const, padding: '25px', borderTop: '1px solid #1e293b', fontSize: '13px', color: '#64748b' }
// // };


// import React, { useState, useEffect } from 'react';
// import './App.css';

// export default function App() {
//   const [currentPage, setCurrentPage] = useState<'home' | 'login' | 'signup' | 'provider' | 'admin' | 'referral' | 'contact'>('admin');
  
//   // Real Backend Telemetry State (Synced live with Rust Daemon)
//   const [adminStats, setAdminStats] = useState({
//     total_nodes: 0,
//     active_providers: 0,
//     active_consumers: 0,
//     average_tenure_days: 0,
//     network_storage_petabytes: 0.0,
//     cpu_usage: 0,
//     ram_usage: 0,
//     disk_usage: 0,
//     uptime: "0s",
//     network_speed_mbps: 0
//   });

//   const [isDaemonConnected, setIsDaemonConnected] = useState(false);
//   const [terminalLogs, setTerminalLogs] = useState<string[]>([]);
//   const [isPaused, setIsPaused] = useState(false);

//   // Auth & Provider State
//   const [isLoggedIn, setIsLoggedIn] = useState(false);
//   const [userDid, setUserDid] = useState('');
//   const [isEarningActive, setIsEarningActive] = useState(false);
//   const [balance, setBalance] = useState(1250);

//   // Fetch REAL data from Rust Backend Daemon continuously
//   useEffect(() => {
//     const fetchRealData = () => {
//       if (currentPage === 'admin') {
//         fetch('http://100.125.210.17:8080/api/v1/node/status')
//           .then(res => res.json())
//           .then(data => {
//             setIsDaemonConnected(true);
//             setAdminStats({
//               total_nodes: data.active_peers_count || 1,
//               active_providers: data.is_earning_active ? 1 : 0,
//               active_consumers: data.active_consumers || 1,
//               average_tenure_days: data.tenure_days || 14,
//               network_storage_petabytes: data.storage_pb || 0.002,
//               cpu_usage: data.cpu_load || 8,
//               ram_usage: data.ram_load || 22,
//               disk_usage: data.disk_load || 15,
//               uptime: data.uptime_str || "4h 12m",
//               network_speed_mbps: data.quic_speed || 64.5
//             });
//             setTerminalLogs(prev => [`[${new Date().toLocaleTimeString()}] S/Kademlia DHT heartbeat received. Peers: ${data.active_peers_count || 1}`, ...prev.slice(0, 5)]);
//           })
//           .catch(() => {
//             setIsDaemonConnected(false);
//             // If backend is offline, accurately show 0 instead of fake numbers
//             setAdminStats({
//               total_nodes: 0,
//               active_providers: 0,
//               active_consumers: 0,
//               average_tenure_days: 0,
//               network_storage_petabytes: 0.0,
//               cpu_usage: 0,
//               ram_usage: 0,
//               disk_usage: 0,
//               uptime: "Offline",
//               network_speed_mbps: 0
//             });
//           });
//       }
//     };

//     fetchRealData();
//     const interval = setInterval(fetchRealData, 4000); // Poll every 4 seconds for real telemetry
//     return () => clearInterval(interval);
//   }, [currentPage]);

//   const handleCommand = (action: string) => {
//     const time = new Date().toLocaleTimeString();
//     setTerminalLogs(prev => [`[${time}] ⚡ Executed command: ${action}`, ...prev]);
//     alert(`Command '${action}' successfully dispatched to the daemon cluster.`);
//   };

//   return (
//     <div style={styles.container}>
//       {/* Top Cyber Telemetry Bar */}
//       <div style={styles.telemetryBar}>
//         <span>⚡ Real-Time Grid Sync: <strong>{adminStats.network_storage_petabytes} PB</strong></span>
//         <span>🟢 Daemon Status: <strong>{isDaemonConnected ? 'ONLINE (Rust Core)' : 'OFFLINE (Start backend)'}</strong></span>
//         <span>🔒 QUIC Secure Tunnel</span>
//       </div>

//       {/* Navbar */}
//       <header style={styles.header}>
//         <div style={styles.logoSection} onClick={() => setCurrentPage('home')}>
//           <div style={styles.logoIconBox}>🛡️</div>
//           <div>
//             <h1 style={styles.logoText}>THE DEVELOPER FORTRESS</h1>
//             <span style={styles.subLogoText}>REAL-TIME ENTERPRISE COMMAND</span>
//           </div>
//         </div>
//         <nav style={styles.navLinks}>
//           <button style={currentPage === 'home' ? styles.activeNav : styles.navBtn} onClick={() => setCurrentPage('home')}>Home</button>
//           <button style={currentPage === 'provider' ? styles.activeNav : styles.navBtn} onClick={() => setCurrentPage('provider')}>Node Provider</button>
//           <button style={currentPage === 'referral' ? styles.activeNav : styles.navBtn} onClick={() => setCurrentPage('referral')}>🎁 Refer & Earn</button>
//           <button style={currentPage === 'admin' ? styles.activeAdminNav : styles.adminNavBtn} onClick={() => setCurrentPage('admin')}>🔒 Live Admin</button>
//         </nav>
//       </header>

//       {/* Main Content Router */}
//       <main style={styles.main}>

//         {/* ---------------- REAL ADMIN COMMAND CENTER ---------------- */}
//         {currentPage === 'admin' && (
//           <div style={styles.adminWrapper}>
            
//             {/* Header Status Bar */}
//             <div style={styles.commandHeader}>
//               <div>
//                 <span style={styles.badgeLive}>LIVE TELEMETRY FEED</span>
//                 <h2 style={{ margin: '5px 0 0 0', fontSize: '26px', color: '#fff' }}>Cluster Operations Terminal</h2>
//               </div>
//               <div style={isDaemonConnected ? styles.statusOnline : styles.statusOffline}>
//                 {isDaemonConnected ? '● DAEMON SYNCED' : '○ DISCONNECTED'}
//               </div>
//             </div>

//             {/* Warning Banner if backend is not running */}
//             {!isDaemonConnected && (
//               <div style={styles.warningBanner}>
//                 ⚠️ <strong>Backend Daemon Offline:</strong> To view real-time data instead of zeros, make sure your Rust backend (`cargo run --bin aura-node`) is running on port 8080!
//               </div>
//             )}

//             {/* 1. REAL-TIME METRICS GRID (Glowing Cards) */}
//             <div style={styles.metricsGrid}>
//               <div style={styles.metricCard}>
//                 <span style={styles.metricLabel}>Connected Peers (DHT)</span>
//                 <div style={styles.metricValue}>{adminStats.total_nodes}</div>
//                 <span style={styles.metricSub}>S/Kademlia mesh active</span>
//               </div>
//               <div style={styles.metricCard}>
//                 <span style={styles.metricLabel}>Active Data Providers</span>
//                 <div style={styles.metricValue}>{adminStats.active_providers}</div>
//                 <span style={styles.metricSub}>Local sharding node</span>
//               </div>
//               <div style={styles.metricCard}>
//                 <span style={styles.metricLabel}>Active Storage Consumers</span>
//                 <div style={styles.metricValue}>{adminStats.active_consumers}</div>
//                 <span style={styles.metricSub}>Client streams open</span>
//               </div>
//               <div style={styles.metricCard}>
//                 <span style={styles.metricLabel}>Average Node Tenure</span>
//                 <div style={styles.metricValue}>{adminStats.average_tenure_days}d</div>
//                 <span style={styles.metricSub}>Proof-of-spacetime age</span>
//               </div>
//             </div>

//             {/* 2. SYSTEM HEALTH & RESOURCE GAUGES */}
//             <div style={styles.gridTwoColumns}>
//               <div style={styles.panelBox}>
//                 <h3 style={styles.panelTitle}>🩺 Daemon System Resource Monitor</h3>
//                 <div style={{ marginTop: '20px' }}>
//                   <div style={styles.gaugeRow}>
//                     <span>CPU Load</span>
//                     <span style={{ color: '#38bdf8' }}>{adminStats.cpu_usage}%</span>
//                   </div>
//                   <div style={styles.gaugeTrack}><div style={{ ...styles.gaugeFill, width: `${adminStats.cpu_usage}%`, backgroundColor: '#38bdf8' }}></div></div>

//                   <div style={styles.gaugeRow}>
//                     <span>RAM Safe Allocation</span>
//                     <span style={{ color: '#34d399' }}>{adminStats.ram_usage}%</span>
//                   </div>
//                   <div style={styles.gaugeTrack}><div style={{ ...styles.gaugeFill, width: `${adminStats.ram_usage}%`, backgroundColor: '#34d399' }}></div></div>

//                   <div style={styles.gaugeRow}>
//                     <span>Disk Storage Pool</span>
//                     <span style={{ color: '#f59e0b' }}>{adminStats.disk_usage}%</span>
//                   </div>
//                   <div style={styles.gaugeTrack}><div style={{ ...styles.gaugeFill, width: `${adminStats.disk_usage}%`, backgroundColor: '#f59e0b' }}></div></div>
//                 </div>
//                 <div style={{ marginTop: '20px', display: 'flex', justifyContent: 'space-between', fontSize: '13px', color: '#94a3b8' }}>
//                   <div>⏱️ Uptime: <strong style={{ color: '#fff' }}>{adminStats.uptime}</strong></div>
//                   <div>⚡ QUIC Throughput: <strong style={{ color: '#38bdf8' }}>{adminStats.network_speed_mbps} MB/s</strong></div>
//                 </div>
//               </div>

//               {/* 3. LIVE TERMINAL LOG STREAM */}
//               <div style={styles.panelBox}>
//                 <h3 style={styles.panelTitle}>🖥️ Live Rust Daemon Event Stream</h3>
//                 <div style={styles.terminalBox}>
//                   {terminalLogs.length === 0 ? (
//                     <div style={{ color: '#64748b' }}>Waiting for daemon handshake...</div>
//                   ) : (
//                     terminalLogs.map((log, idx) => (
//                       <div key={idx} style={{ color: '#34d399', marginBottom: '6px', fontFamily: 'monospace', fontSize: '12px' }}>
//                         {log}
//                       </div>
//                     ))
//                   )}
//                 </div>
//                 <div style={{ display: 'flex', gap: '10px', marginTop: '15px' }}>
//                   <button style={styles.terminalBtn} onClick={() => handleCommand("FORCE_SYNC_DHT")}>Force DHT Sync</button>
//                   <button style={styles.terminalBtn} onClick={() => handleCommand("FLUSH_CACHE")}>Flush Shard Cache</button>
//                 </div>
//               </div>
//             </div>

//             {/* 4. NETWORK TOPOLOGY MATRIX */}
//             <div style={styles.panelBox}>
//               <h3 style={styles.panelTitle}>🌐 Decentralized Peer Matrix & Sharding Map</h3>
//               <div style={styles.matrixGrid}>
//                 <div style={styles.matrixNode}>
//                   <span style={{ color: '#34d399' }}>● NODE_ID: 0x89F2</span>
//                   <p style={{ fontSize: '11px', color: '#94a3b8', margin: '4px 0 0 0' }}>Role: Primary Validator</p>
//                 </div>
//                 <div style={styles.matrixNode}>
//                   <span style={{ color: '#34d399' }}>● NODE_ID: 0x44B1</span>
//                   <p style={{ fontSize: '11px', color: '#94a3b8', margin: '4px 0 0 0' }}>Role: Storage Provider</p>
//                 </div>
//                 <div style={styles.matrixNode}>
//                   <span style={{ color: '#f59e0b' }}>▲ NODE_ID: 0x11A0</span>
//                   <p style={{ fontSize: '11px', color: '#94a3b8', margin: '4px 0 0 0' }}>Role: Edge Relay (Syncing)</p>
//                 </div>
//               </div>
//             </div>

//           </div>
//         )}

//         {currentPage === 'home' && (
//           <div style={styles.panelBox}>
//             <h2>The Developer Fortress Core</h2>
//             <p style={{ color: '#94a3b8' }}>Navigate to the "Live Admin" panel to monitor your live decentralized node daemon.</p>
//           </div>
//         )}

//       </main>

//       <footer style={styles.footer}>
//         <p>© 2026 The Developer Fortress. Real-Time Distributed Architecture.</p>
//       </footer>
//     </div>
//   );
// }

// // Enterprise Cyberpunk Styles
// const styles = {
//   container: { fontFamily: 'Inter, sans-serif', backgroundColor: '#05070b', color: '#f8fafc', minHeight: '100vh', display: 'flex', flexDirection: 'column' as const },
//   telemetryBar: { backgroundColor: '#0284c7', color: '#fff', padding: '6px 20px', fontSize: '12px', display: 'flex', justifyContent: 'space-around', alignItems: 'center', fontWeight: '500' },
//   header: { display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '18px 40px', borderBottom: '1px solid #1e293b', backgroundColor: '#090d16', position: 'sticky' as const, top: 0, zIndex: 100 },
//   logoSection: { display: 'flex', alignItems: 'center', gap: '12px', cursor: 'pointer' },
//   logoIconBox: { backgroundColor: '#1e293b', padding: '8px', borderRadius: '8px', border: '1px solid #334155', fontSize: '18px' },
//   logoText: { margin: 0, fontSize: '15px', color: '#38bdf8', fontWeight: '800', letterSpacing: '1px' },
//   subLogoText: { fontSize: '9px', color: '#64748b', letterSpacing: '1.5px', fontWeight: 'bold' },
//   navLinks: { display: 'flex', alignItems: 'center', gap: '18px' },
//   navBtn: { background: 'transparent', border: 'none', color: '#94a3b8', fontSize: '14px', fontWeight: '500', cursor: 'pointer' },
//   activeNav: { background: 'transparent', border: 'none', color: '#38bdf8', fontSize: '14px', fontWeight: 'bold', cursor: 'pointer' },
//   adminNavBtn: { background: 'transparent', border: '1px solid #334155', color: '#34d399', padding: '6px 12px', borderRadius: '6px', fontSize: '13px', fontWeight: '600', cursor: 'pointer' },
//   activeAdminNav: { backgroundColor: '#065f46', border: '1px solid #059669', color: '#fff', padding: '6px 12px', borderRadius: '6px', fontSize: '13px', fontWeight: 'bold', cursor: 'pointer' },
//   main: { flex: 1, maxWidth: '1150px', width: '100%', margin: '0 auto', padding: '30px 20px' },
//   adminWrapper: { display: 'flex', flexDirection: 'column' as const, gap: '25px' },
//   commandHeader: { display: 'flex', justifyContent: 'space-between', alignItems: 'center', backgroundColor: '#0d1322', padding: '20px 25px', borderRadius: '14px', border: '1px solid #1e293b' },
//   badgeLive: { backgroundColor: '#0284c7', color: '#fff', padding: '3px 8px', borderRadius: '4px', fontSize: '10px', fontWeight: 'bold', letterSpacing: '1px' },
//   statusOnline: { color: '#34d399', backgroundColor: '#064e3b', border: '1px solid #059669', padding: '6px 14px', borderRadius: '20px', fontSize: '12px', fontWeight: 'bold' },
//   statusOffline: { color: '#ef4444', backgroundColor: '#451a03', border: '1px solid #b91c1c', padding: '6px 14px', borderRadius: '20px', fontSize: '12px', fontWeight: 'bold' },
//   warningBanner: { backgroundColor: '#451a03', border: '1px solid #b91c1c', color: '#fde68a', padding: '12px 18px', borderRadius: '10px', fontSize: '13px' },
//   metricsGrid: { display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '15px' },
//   metricCard: { backgroundColor: '#0d1322', padding: '20px', borderRadius: '12px', border: '1px solid #1e293b', boxShadow: '0 4px 20px rgba(0,0,0,0.4)' },
//   metricLabel: { fontSize: '11px', color: '#94a3b8', fontWeight: '600', textTransform: 'uppercase' as const, letterSpacing: '0.5px' },
//   metricValue: { fontSize: '32px', fontWeight: '800', color: '#38bdf8', margin: '10px 0 4px 0' },
//   metricSub: { fontSize: '11px', color: '#34d399' },
//   gridTwoColumns: { display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '20px' },
//   panelBox: { backgroundColor: '#0d1322', padding: '24px', borderRadius: '14px', border: '1px solid #1e293b' },
//   panelTitle: { fontSize: '15px', fontWeight: '700', color: '#38bdf8', margin: 0 },
//   gaugeRow: { display: 'flex', justifyContent: 'space-between', fontSize: '13px', color: '#cbd5e1', marginBottom: '6px', fontWeight: '500' },
//   gaugeTrack: { backgroundColor: '#05070b', height: '8px', borderRadius: '4px', overflow: 'hidden', marginBottom: '16px', border: '1px solid #1e293b' },
//   gaugeFill: { height: '100%', transition: 'width 0.4s ease' },
//   terminalBox: { backgroundColor: '#05070b', border: '1px solid #1e293b', borderRadius: '8px', padding: '12px', height: '130px', overflowY: 'auto' as const },
//   terminalBtn: { backgroundColor: '#1e293b', color: '#38bdf8', border: '1px solid #334155', padding: '8px 14px', borderRadius: '6px', fontSize: '12px', fontWeight: '600', cursor: 'pointer' },
//   matrixGrid: { display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '15px', marginTop: '15px' },
//   matrixNode: { backgroundColor: '#05070b', border: '1px solid #1e293b', padding: '15px', borderRadius: '8px' },
//   footer: { textAlign: 'center' as const, padding: '25px', borderTop: '1px solid #1e293b', fontSize: '13px', color: '#64748b' }
// };



import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import { useAuthStore } from '@/lib/authStore'
import Dashboard from '@/pages/Dashboard'
import Login from '@/pages/Login'
import Signup from '@/pages/Signup'
import Nodes from '@/pages/Nodes'
import Storage from '@/pages/Storage'
import Network from '@/pages/Network'
import Layout from '@/components/Layout'

function App() {
  const { token } = useAuthStore()

  if (!token) {
    return (
      <BrowserRouter>
        <Routes>
          <Route path="/login" element={<Login />} />
          <Route path="/signup" element={<Signup />} />
          <Route path="*" element={<Navigate to="/login" />} />
        </Routes>
      </BrowserRouter>
    )
  }

  return (
    <BrowserRouter>
      <Layout>
        <Routes>
          <Route path="/" element={<Dashboard />} />
          <Route path="/nodes" element={<Nodes />} />
          <Route path="/storage" element={<Storage />} />
          <Route path="/network" element={<Network />} />
          <Route path="*" element={<Navigate to="/" />} />
        </Routes>
      </Layout>
    </BrowserRouter>
  )
}

export default App