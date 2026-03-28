import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Tag, TrendingDown, ShieldCheck, Truck, Zap, Gavel, ArrowRight } from 'lucide-react';

const Landing = () => {
  const [timers, setTimers] = useState<any>([]);

  useEffect(() => {
    const interval = setInterval(() => {
      setTimers([
        '04:12:09', '01:45:32', '12:05:55'
      ]);
    }, 1000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="py-24 flex flex-col gap-32">
      <section className="max-w-7xl mx-auto px-4 text-center">
        <motion.h1 initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="text-7xl font-black font-display italic mb-8">
          BUY & SELL SURPLUS <br /><span className="text-primary underline">ASSETS AT SCALE</span>
        </motion.h1>
        <p className="text-xl text-surface-400 max-w-2xl mx-auto mb-12">Global liquidation platform for industrial machinery, IT infrastructure, and laboratory equipment. Buy below market value.</p>
        <div className="flex justify-center gap-4">
          <Link to="/listings" className="btn btn-primary px-10 py-4 text-lg">Browse Listings</Link>
          <Link to="/sell" className="btn btn-secondary px-10 py-4 text-lg">Liquidate Now</Link>
        </div>
        <div className="grid grid-cols-3 gap-12 mt-24">
          <div><div className="text-4xl font-bold">150K+</div><div className="text-surface-400 uppercase text-xs tracking-widest mt-2">Active Listings</div></div>
          <div><div className="text-4xl font-bold">$180M+</div><div className="text-surface-400 uppercase text-xs tracking-widest mt-2">Assets Liquidated</div></div>
          <div><div className="text-4xl font-bold">65%</div><div className="text-surface-400 uppercase text-xs tracking-widest mt-2">Below Market Avg</div></div>
        </div>
      </section>

      <section className="bg-surface-50 border-y border-surface-100 py-12">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex items-center gap-4 mb-8">
            <div className="w-3 h-3 bg-red-500 rounded-full animate-pulse" />
            <h2 className="text-xl font-bold font-display uppercase italic tracking-wider">Live Auctions Ending Soon</h2>
          </div>
          <div className="grid md:grid-cols-3 gap-6">
            {['Industrial CNC Lathe', 'IT Server Lot', 'Lab Equipment Bundle'].map((item, i) => (
              <div key={i} className="bg-surface border border-surface-100 p-6 rounded-2xl flex justify-between items-center group hover:border-primary transition-all">
                <div>
                  <div className="font-bold text-lg group-hover:text-primary transition-colors">{item}</div>
                  <div className="text-sm text-surface-400">Current Bid: ${$((i+1)*5000).toLocaleString()}</div>
                </div>
                <div className="text-right">
                  <div className="text-primary font-mono font-bold">{timers[i] || '00:00:00'}</div>
                  <Link to="/listings" className="text-xs text-surface-300 hover:text-white">View Auction</Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4 grid md:grid-cols-2 lg:grid-cols-4 gap-8">
        {[
          { icon: Zap, title: 'Rapid Liquidation', desc: 'Convert assets to cash in under 14 days.' },
          { icon: TrendingDown, title: 'Value Capture', desc: 'Secure assets at significant discounts.' },
          { icon: ShieldCheck, title: 'Verified Condition', desc: 'Inspection reports for all major assets.' },
          { icon: Truck, title: 'Global Logistics', desc: 'Nationwide pickup and global shipping.' },
        ].map(f => (
          <div key={f.title} className="p-8 bg-surface-50 rounded-3xl border border-surface-100 hover:bg-surface-100 transition-colors">
            <f.icon className="w-10 h-10 text-primary mb-6" />
            <h3 className="text-lg font-bold mb-3">{f.title}</h3>
            <p className="text-sm text-surface-400 leading-relaxed">{f.desc}</p>
          </div>
        ))}
      </section>

      <section className="max-w-7xl mx-auto px-4 text-center">
        <div className="bg-gradient-to-br from-primary/20 to-surface-50 p-16 rounded-[3rem] border border-primary/20">
          <h2 className="text-5xl font-black font-display mb-8">Ready to clear your inventory?</h2>
          <Link to="/register" className="btn btn-primary px-12 py-5 text-xl rounded-2xl group">
            Start Selling <ArrowRight className="group-hover:translate-x-2 transition-transform" />
          </Link>
        </div>
      </section>
    </div>
  );
};
export default Landing;
