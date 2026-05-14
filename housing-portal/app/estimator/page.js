"use client";
import { useState } from 'react';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid } from 'recharts';

export default function Estimator() {
  const [inputs, setInputs] = useState({
    square_footage: '', bedrooms: '', bathrooms: '', 
    year_built: '', lot_size: '', distance_to_city_center: '', school_rating: ''
  });
  const [history, setHistory] = useState([]);
  const [loading, setLoading] = useState(false);

// app/estimator/page.js
const handlePredict = async (e) => {
  e.preventDefault();
  setLoading(true);
  try {
    const res = await fetch('http://localhost:8001/estimate', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(inputs),
    });
    
    const result = await res.json();
    
    // The ML model likely returns a list or an object with a list
    // Based on standard logic, we grab the first index:
    const priceValue = result.predictions ? result.predictions[0] : (Array.isArray(result) ? result[0] : 0);

    const newEntry = { ...inputs, price: priceValue, id: Date.now() };
    setHistory([newEntry, ...history]);
  } catch (err) {
    console.error("Error fetching prediction:", err);
  } finally {
    setLoading(false);
  }
};

  return (
    <div className="space-y-6 text-slate-900">
      <header>
        <h1 className="text-3xl font-bold text-slate-900">Property Value Estimator</h1>
        <p className="text-slate-500 text-sm">Enter property details for an accurate ML prediction.</p>
      </header>

      <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
        {/* Form - Explicitly setting text-slate-900 on inputs */}
        <form onSubmit={handlePredict} className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm space-y-3">
          <h2 className="text-sm font-bold text-slate-700 uppercase mb-2">Property Features</h2>
          
          <div className="grid grid-cols-2 gap-3">
            <div className="space-y-1">
              <label className="text-[10px] font-bold text-slate-400 uppercase">Sq Footage</label>
              <input type="number" placeholder="1250" required className="w-full p-2 border border-slate-300 rounded text-slate-900 bg-white focus:ring-2 focus:ring-blue-500 outline-none" 
                onChange={e => setInputs({...inputs, square_footage: parseFloat(e.target.value)})} />
            </div>
            <div className="space-y-1">
              <label className="text-[10px] font-bold text-slate-400 uppercase">Lot Size</label>
              <input type="number" placeholder="5200" required className="w-full p-2 border border-slate-300 rounded text-slate-900 bg-white outline-none" 
                onChange={e => setInputs({...inputs, lot_size: parseFloat(e.target.value)})} />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div className="space-y-1">
              <label className="text-[10px] font-bold text-slate-400 uppercase">Bedrooms</label>
              <input type="number" placeholder="2" required className="w-full p-2 border border-slate-300 rounded text-slate-900 bg-white outline-none" 
                onChange={e => setInputs({...inputs, bedrooms: parseInt(e.target.value)})} />
            </div>
            <div className="space-y-1">
              <label className="text-[10px] font-bold text-slate-400 uppercase">Bathrooms</label>
              <input type="number" placeholder="1" required className="w-full p-2 border border-slate-300 rounded text-slate-900 bg-white outline-none" 
                onChange={e => setInputs({...inputs, bathrooms: parseInt(e.target.value)})} />
            </div>
          </div>

          <div className="space-y-1">
            <label className="text-[10px] font-bold text-slate-400 uppercase">Year Built</label>
            <input type="number" placeholder="1985" required className="w-full p-2 border border-slate-300 rounded text-slate-900 bg-white outline-none" 
              onChange={e => setInputs({...inputs, year_built: parseInt(e.target.value)})} />
          </div>

          <div className="space-y-1">
            <label className="text-[10px] font-bold text-slate-400 uppercase">Distance to Center</label>
            <input type="number" step="0.1" placeholder="3.2" required className="w-full p-2 border border-slate-300 rounded text-slate-900 bg-white outline-none" 
              onChange={e => setInputs({...inputs, distance_to_city_center: parseFloat(e.target.value)})} />
          </div>

          <div className="space-y-1">
            <label className="text-[10px] font-bold text-slate-400 uppercase">School Rating</label>
            <input type="number" step="0.1" max="10" placeholder="7.1" required className="w-full p-2 border border-slate-300 rounded text-slate-900 bg-white outline-none" 
              onChange={e => setInputs({...inputs, school_rating: parseFloat(e.target.value)})} />
          </div>
          
          <button className="w-full py-3 bg-blue-600 text-white rounded-lg font-bold hover:bg-blue-700 transition mt-4 shadow-md shadow-blue-200">
            {loading ? "Calculating..." : "Get Estimate"}
          </button>
        </form>

        {/* Chart Section */}
        <div className="xl:col-span-2 bg-white p-6 rounded-xl border border-slate-200 shadow-sm h-full min-h-[400px]">
          <h3 className="text-xs font-bold mb-6 text-slate-400 uppercase tracking-widest">Price Distribution by Sq Ft</h3>
          <div className="h-[300px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={history}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e2e8f0" />
                <XAxis dataKey="square_footage" stroke="#94a3b8" fontSize={12} tickLine={false} axisLine={false} />
                <YAxis stroke="#94a3b8" fontSize={12} tickLine={false} axisLine={false} tickFormatter={(value) => `$${value/1000}k`} />
                <Tooltip 
                  contentStyle={{ backgroundColor: '#fff', borderRadius: '8px', border: '1px solid #e2e8f0' }}
                  formatter={(value) => [`$${value.toLocaleString()}`, 'Estimated Price']} 
                />
                <Bar dataKey="price" fill="#3b82f6" radius={[4, 4, 0, 0]} barSize={40} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {/* History Table */}
      <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
        <div className="p-4 border-b border-slate-100 bg-slate-50 font-bold text-sm text-slate-700">Estimate History Log</div>
        <table className="w-full text-left text-sm">
          <thead className="bg-slate-100 text-slate-500 uppercase text-[10px] font-black tracking-tighter">
            <tr>
              <th className="p-4">Square Footage</th>
              <th className="p-4 text-center">Beds / Baths</th>
              <th className="p-4 text-center">Year</th>
              <th className="p-4 text-right">Market Value</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {history.length === 0 ? (
              <tr><td colSpan="4" className="p-8 text-center text-slate-400 italic">No estimates generated yet.</td></tr>
            ) : (
              history.map(item => (
                <tr key={item.id} className="hover:bg-blue-50/30 transition">
                  <td className="p-4 font-medium text-slate-700">{item.square_footage} sqft</td>
                  <td className="p-4 text-center text-slate-600">{item.bedrooms} / {item.bathrooms}</td>
                  <td className="p-4 text-center text-slate-600">{item.year_built}</td>
                  <td className="p-4 text-right font-bold text-blue-600">${item.price?.toLocaleString()}</td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}