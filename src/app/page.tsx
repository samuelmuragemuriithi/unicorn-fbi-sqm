"use client";
import React, { useState, useEffect } from 'react';
import { 
  ShieldAlert, Zap, Search, AlertTriangle, 
  Database, Award, Terminal, Wallet, Fingerprint 
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { useDatabase } from '@/hooks/useDatabase';

// Extend Window interface
declare global {
  interface Window {
    ethereum?: {
      isMetaMask?: boolean;
      request: (args: { method: string }) => Promise<any>;
    };
  }
}

const useTypewriter = (text: string, speed = 30) => {
  const [displayedText, setDisplayedText] = useState("");
  useEffect(() => {
    let i = 0;
    setDisplayedText("");
    const interval = setInterval(() => {
      setDisplayedText((prev) => prev + text.charAt(i));
      i++;
      if (i >= text.length) clearInterval(interval);
    }, speed);
    return () => clearInterval(interval);
  }, [text, speed]);
  return displayedText;
};

export default function MissionControl() {
  const { runQuery, error: dbError } = useDatabase();
  const [query, setQuery] = useState("");
  const [patience, setPatience] = useState(100);
  const [rank, setRank] = useState("PROBATIONARY AGENT");
  const [level, setLevel] = useState(1);
  const [missionActive, setMissionActive] = useState(true);
  const [results, setResults] = useState<{columns: string[], values: any[][]} | null>(null);
  const [walletAddress, setWalletAddress] = useState<string | null>(null);
  const [isConnecting, setIsConnecting] = useState(false);

  // --- BYPASS LOGIC ---
  const handleManualOverride = () => {
    setWalletAddress("0xDEBUG_MODE_ENABLED_7777");
    console.warn("✔ SYSTEM OVERRIDE: Entering as Guest Agent");
  };

  const connectWallet = async () => {
    if (typeof window === "undefined" || !window.ethereum) {
      alert("MetaMask not found.");
      return;
    }
    setIsConnecting(true);
    try {
      const accounts = await window.ethereum.request({ method: "eth_requestAccounts" });
      if (accounts && accounts.length > 0) {
        setWalletAddress(accounts[0]);
      }
    } catch (err: any) {
      console.error("Connection failed. Use Manual Override if error persists.");
    } finally {
      setIsConnecting(false);
    }
  };

  const briefing = level === 1 
    ? "Agent, locate the mac_address from network_logs for all connections after 14:00."
    : "The associate is NullPointer. Cross-reference 'suspects' and 'transactions' to find names and amounts over 10,000.";
  
  const typedText = useTypewriter(briefing);

  const handleExecute = () => {
    if (!missionActive) return;
    const res = runQuery(query);
    setResults(res || null);
    
    let success = false;
    // Improved logic to check sql.js response values
    if (level === 1) {
      success = !!(res && res.values.length >= 2 && query.toLowerCase().includes('14:00'));
      if (success) {
        setRank("SPECIAL AGENT");
        setLevel(2);
        setQuery(""); 
        setResults(null);
      }
    } else if (level === 2) {
      success = !!(res && res.values.length >= 1 && query.toLowerCase().includes('join'));
      if (success) setRank("SENIOR LEAD");
    }

    if (!success && query.trim() !== "") {
      setPatience(prev => {
        const next = Math.max(0, prev - 20);
        if (next === 0) setMissionActive(false);
        return next;
      });
    }
  };

  if (!walletAddress) {
    return (
      <main className="min-h-screen bg-black flex flex-col items-center justify-center font-mono p-6">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="border border-green-900 bg-zinc-950 p-10 rounded-lg text-center max-w-md shadow-[0_0_50px_rgba(0,255,0,0.1)]"
        >
          <Fingerprint size={64} className="mx-auto mb-6 text-green-500 animate-pulse" />
          <h2 className="text-2xl font-bold text-white mb-4 tracking-tighter italic">IDENTITY_VERIFICATION</h2>
          <p className="text-slate-400 text-sm mb-8 leading-relaxed">
            Access to SIU Secure Intelligence requires an <span className="text-green-500">Encryption Key</span>.
          </p>
          <div className="flex flex-col gap-3">
            <button 
              onClick={connectWallet}
              disabled={isConnecting}
              className="w-full bg-green-600 text-black font-black py-4 hover:bg-green-400 transition-all flex items-center justify-center gap-3 active:scale-95"
            >
              <Wallet size={20} />
              {isConnecting ? "AUTHORIZING..." : "CONNECT SECURE WALLET"}
            </button>
            <button 
              onClick={handleManualOverride}
              className="text-[10px] text-green-900 hover:text-green-500 transition-colors uppercase tracking-[0.2em] mt-2 underline underline-offset-4"
            >
              [ SKIP AUTHENTICATION ]
            </button>
          </div>
        </motion.div>
      </main>
    );
  }

  // Rest of your Main UI remains the same...
  return (
    <main className="min-h-screen bg-black text-green-500 font-mono p-4 flex flex-col gap-4 overflow-hidden">
      <header className="border-b border-green-900 pb-2 flex justify-between items-center bg-black z-10">
        <div className="flex items-center gap-2">
          <ShieldAlert className={patience < 50 ? "text-red-600 animate-pulse" : "text-green-600"} />
          <h1 className="text-xl font-bold tracking-widest uppercase">SIU.UNICORN_V2</h1>
          <span className="text-[10px] bg-green-900/30 px-2 py-0.5 rounded text-green-400 border border-green-900 ml-2">
            AGENT_{walletAddress.slice(2, 6).toUpperCase()}
          </span>
        </div>
        <div className="flex gap-8 text-[10px]">
          <div className="flex items-center gap-2 border border-green-900 px-3 py-1 bg-green-900/10">
            <Award size={14} className="text-yellow-500" />
            <span className="text-white font-bold">{rank}</span>
          </div>
          <div className="flex flex-col items-end w-32">
            <span className="text-slate-500 uppercase italic">Director's Patience</span>
            <div className="w-full bg-slate-900 h-1.5 mt-1 border border-green-900">
              <motion.div 
                className={`h-full ${patience < 30 ? 'bg-red-600' : 'bg-green-500'}`} 
                style={{ width: `${patience}%` }} 
              />
            </div>
          </div>
        </div>
      </header>

      <div className="grid grid-cols-12 gap-4 flex-grow relative overflow-hidden">
        <AnimatePresence>
          {!missionActive && (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="absolute inset-0 z-50 bg-red-950/95 flex flex-col items-center justify-center border-4 border-red-600 backdrop-blur-md">
              <AlertTriangle size={80} className="mb-4 text-red-500 animate-pulse" />
              <h2 className="text-6xl font-black text-white italic">REDACTED</h2>
              <p className="mt-4 text-red-200 tracking-[0.2em]">Your credentials have been neutralized.</p>
              <button onClick={() => window.location.reload()} className="mt-10 px-10 py-4 border-2 border-white text-white font-bold hover:bg-white hover:text-black transition-all uppercase tracking-widest">Re-Initialize</button>
            </motion.div>
          )}
        </AnimatePresence>

        <section className="col-span-4 flex flex-col gap-4">
          <div className="border border-green-900 bg-zinc-950 p-5 rounded relative shadow-[0_0_20px_rgba(0,255,0,0.05)]">
            <div className="flex items-center gap-2 text-yellow-500 mb-4 border-b border-yellow-900/30 pb-2">
              <Search size={16} /> <span className="text-xs font-bold uppercase tracking-tighter">Mission: {level === 1 ? 'Ghost Code' : 'Paper Trail'}</span>
            </div>
            <p className="text-sm leading-relaxed text-slate-300 min-h-[80px]">
              {typedText}
              <span className="inline-block w-2 h-4 bg-green-500 ml-1 animate-pulse align-middle" />
            </p>
          </div>

          <div className="flex-grow border border-blue-900/50 bg-blue-950/5 p-4 rounded overflow-auto font-mono">
             <div className="flex items-center gap-2 text-blue-400 mb-3 text-xs font-bold">
                <Database size={14} /> <span>INTEL_SCHEMA_v2.1</span>
             </div>
             <div className="space-y-4 opacity-80">
                <div>
                   <p className="text-[10px] text-blue-400 underline uppercase">Table: network_logs</p>
                   <p className="text-[9px] text-blue-200/60">cols: mac_address, connection_time</p>
                </div>
                {level >= 2 && (
                  <>
                    <div>
                       <p className="text-[10px] text-blue-400 underline uppercase">Table: suspects</p>
                       <p className="text-[9px] text-blue-200/60">cols: id, name, status</p>
                    </div>
                    <div>
                       <p className="text-[10px] text-blue-400 underline uppercase">Table: transactions</p>
                       <p className="text-[9px] text-blue-200/60">cols: suspect_id, amount, merchant</p>
                    </div>
                  </>
                )}
             </div>
          </div>
        </section>

        <section className="col-span-8 flex flex-col gap-4">
          <div className="h-1/2 border border-green-900/40 bg-black rounded relative overflow-hidden group">
            <textarea 
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              className="w-full h-full bg-transparent p-8 outline-none text-green-400 resize-none font-mono text-sm leading-relaxed"
              placeholder="-- Enter Intelligence Query..."
              spellCheck="false"
            />
            <button 
              onClick={handleExecute}
              className="absolute bottom-6 right-6 bg-green-600 text-black font-black px-8 py-3 hover:bg-green-400 flex items-center gap-2 active:scale-95 transition-all shadow-[0_0_15px_rgba(34,197,94,0.4)]"
            >
              <Zap size={18} fill="black" /> DECRYPT DATA
            </button>
          </div>

          <div className="h-1/2 border border-green-900 bg-zinc-950/50 rounded overflow-auto p-4 flex flex-col backdrop-blur-sm">
            <div className="text-[10px] text-green-900 border-b border-green-900/30 mb-3 pb-1 flex justify-between uppercase font-black">
              <span>Secure Output Console</span>
              {dbError && <span className="text-red-500 animate-pulse">Syntax Error: {dbError}</span>}
            </div>
            
            {!results ? (
              <div className="flex-grow flex flex-col items-center justify-center text-green-900/40 text-xs gap-2">
                <Terminal size={40} strokeWidth={1} />
                <span className="tracking-[0.3em]">AWAITING_INPUT...</span>
              </div>
            ) : (
              <div className="animate-in fade-in slide-in-from-bottom-2 duration-500">
                <table className="w-full text-left border-collapse">
                  <thead>
                    <tr className="border-b border-green-900/50">
                      {results.columns.map(col => (
                        <th key={col} className="p-3 text-green-600 text-[10px] uppercase font-bold tracking-widest">{col}</th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {results.values.map((row, i) => (
                      <tr key={i} className="border-b border-green-900/10 hover:bg-green-500/5 transition-colors">
                        {row.map((cell, j) => (
                          <td key={j} className="p-3 text-slate-300 text-xs font-light">{String(cell)}</td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        </section>
      </div>
    </main>
  );
}