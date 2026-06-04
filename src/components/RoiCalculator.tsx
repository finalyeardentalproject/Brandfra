import { useState } from "react";
import { motion } from "framer-motion";
import { DollarSign, Landmark, Coins, TrendingUp } from "lucide-react";

export default function RoiCalculator() {
  const [budget, setBudget] = useState(100000); // 1,00,000 INR baseline
  const [expectedCpl, setExpectedCpl] = useState(250); // 250 rs cost per lead
  const [closeRate, setCloseRate] = useState(10); // 10% average close rate
  const [contractValue, setContractValue] = useState(75000); // 75,000 INR average deal size

  // Real calculations
  const totalLeads = Math.round(budget / expectedCpl);
  const totalCloses = Math.round(totalLeads * (closeRate / 100));
  const estimatedRevenue = totalCloses * contractValue;
  const roas = budget > 0 ? (estimatedRevenue / budget).toFixed(1) : "0.0";
  const netEarnings = estimatedRevenue - budget;

  return (
    <div className="glass rounded-3xl p-6 md:p-8 backdrop-blur-md shadow-2xl relative overflow-hidden flex flex-col justify-between min-h-[420px]">
      <div className="absolute top-0 left-0 w-32 h-32 bg-indigo-500/5 rounded-full filter blur-2xl pointer-events-none" />

      <div>
        <div className="flex items-center justify-between border-b border-white/5 pb-4 mb-6">
          <span className="text-xs font-mono font-bold text-indigo-400 flex items-center gap-1.5">
            <TrendingUp className="w-3.5 h-3.5" />
            ROI & ROAS Forecasting Matrix
          </span>
          <span className="text-[9px] font-mono text-zinc-500">
            INR MODEL
          </span>
        </div>

        <div className="space-y-5">
          {/* Sliders group */}
          <div className="space-y-4">
            {/* Monthly Budget */}
            <div>
              <div className="flex justify-between items-center text-xs mb-1.5 font-sans">
                <span className="text-zinc-400 font-semibold">Monthly Campaign Budget</span>
                <span className="text-white font-extrabold">₹{budget.toLocaleString()}</span>
              </div>
              <input
                type="range"
                min="10000"
                max="500000"
                step="5000"
                value={budget}
                onChange={(e) => setBudget(Number(e.target.value))}
                className="w-full accent-indigo-500 h-1 bg-zinc-900 rounded-lg cursor-pointer"
              />
            </div>

            {/* expected CPL */}
            <div>
              <div className="flex justify-between items-center text-xs mb-1.5 font-sans">
                <span className="text-zinc-400 font-semibold">Projected Cost Per Lead (CPL)</span>
                <span className="text-indigo-400 font-extrabold">₹{expectedCpl}</span>
              </div>
              <input
                type="range"
                min="50"
                max="1000"
                step="10"
                value={expectedCpl}
                onChange={(e) => setExpectedCpl(Number(e.target.value))}
                className="w-full accent-indigo-500 h-1 bg-zinc-900 rounded-lg cursor-pointer"
              />
            </div>

            {/* close rate */}
            <div>
              <div className="flex justify-between items-center text-xs mb-1.5 font-sans">
                <span className="text-zinc-400 font-semibold">Lead-to-Close Client Ratio</span>
                <span className="text-indigo-400 font-extrabold">{closeRate}%</span>
              </div>
              <input
                type="range"
                min="1"
                max="50"
                value={closeRate}
                onChange={(e) => setCloseRate(Number(e.target.value))}
                className="w-full accent-indigo-500 h-1 bg-zinc-900 rounded-lg cursor-pointer"
              />
            </div>

            {/* target deal size */}
            <div>
              <div className="flex justify-between items-center text-xs mb-1.5 font-sans">
                <span className="text-zinc-400 font-semibold">Average Contract Value (Deal Size)</span>
                <span className="text-indigo-400 font-extrabold">₹{contractValue.toLocaleString()}</span>
              </div>
              <input
                type="range"
                min="10000"
                max="500000"
                step="5000"
                value={contractValue}
                onChange={(e) => setContractValue(Number(e.target.value))}
                className="w-full accent-indigo-500 h-1 bg-zinc-900 rounded-lg cursor-pointer"
              />
            </div>
          </div>

          {/* Results grid */}
          <div className="bg-[#08080C] border border-white/5 rounded-2xl p-4 grid grid-cols-2 gap-4 mt-6">
            <div>
              <span className="text-[9px] font-mono text-zinc-500 uppercase tracking-wider block">
                Qualified Leads/Mo
              </span>
              <span className="text-lg font-sans font-black text-white mt-1 block leading-tight">
                {totalLeads}
              </span>
            </div>
            <div>
              <span className="text-[9px] font-mono text-zinc-500 uppercase tracking-wider block">
                Closed Customers
              </span>
              <span className="text-lg font-sans font-black text-emerald-400 mt-1 block leading-tight">
                {totalCloses}
              </span>
            </div>
            <div className="border-t border-white/5 pt-3">
              <span className="text-[9px] font-mono text-zinc-500 uppercase tracking-wider block">
                Estimated Revenues
              </span>
              <span className="text-lg font-sans font-black text-white mt-1 block leading-tight">
                ₹{estimatedRevenue.toLocaleString()}
              </span>
            </div>
            <div className="border-t border-white/5 pt-3">
              <span className="text-[9px] font-mono text-zinc-500 uppercase tracking-wider block">
                ROAS MULTIPLIER
              </span>
              <span className="text-lg font-sans font-black text-indigo-400 mt-1 block leading-tight">
                {roas}X
              </span>
            </div>
          </div>
        </div>
      </div>

      <div className="border-t border-white/5 pt-4 text-[9px] font-mono text-zinc-500 flex justify-between uppercase mt-6">
        <span>Strategic growth mapping</span>
        <span className={`${netEarnings >= 0 ? "text-emerald-400 font-bold" : "text-rose-400"}`}>
          NET GAIN: ₹{netEarnings.toLocaleString()}
        </span>
      </div>
    </div>
  );
}
