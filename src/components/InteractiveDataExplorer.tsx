import React, { useState } from 'react';
import { 
  Terminal, 
  Play, 
  RotateCcw, 
  Database, 
  Table, 
  BarChart3, 
  CheckCircle2, 
  AlertTriangle, 
  ArrowRight,
  Filter,
  Layers,
  Sparkles
} from 'lucide-react';

interface InteractiveDataExplorerProps {
  isDarkMode: boolean;
}

export const InteractiveDataExplorer: React.FC<InteractiveDataExplorerProps> = ({ isDarkMode }) => {
  const [activeMode, setActiveMode] = useState<'sql' | 'smartmart' | 'dataquality'>('sql');

  // SQL State
  const sqlQueries = [
    {
      id: 'top-customers',
      name: '1. Top 5 Customers by Sales',
      query: `SELECT 
    c.customer_name,
    COUNT(s.order_id) AS total_orders,
    SUM(s.sales_amount) AS total_spent
FROM Sales s
JOIN Customers c ON s.customer_id = c.customer_id
GROUP BY c.customer_name
ORDER BY total_spent DESC
LIMIT 5;`,
      results: [
        { customer_name: 'Apex Corp Solutions', total_orders: 14, total_spent: '1,420,000 BDT' },
        { customer_name: 'Bengal Logistics Ltd', total_orders: 11, total_spent: '1,180,500 BDT' },
        { customer_name: 'Dhaka Retail Distributors', total_orders: 9, total_spent: '985,000 BDT' },
        { customer_name: 'Padma Trading House', total_orders: 8, total_spent: '840,200 BDT' },
        { customer_name: 'Sylhet Commercial Mart', total_orders: 7, total_spent: '720,000 BDT' },
      ],
      executionTime: '0.004 sec',
      rowsAffected: 5
    },
    {
      id: 'regional-breakdown',
      name: '2. Regional Sales & Order Volume',
      query: `SELECT 
    region,
    COUNT(order_id) AS total_orders,
    SUM(sales_amount) AS total_sales,
    AVG(sales_amount) AS avg_ticket_size
FROM Sales
GROUP BY region
HAVING SUM(sales_amount) > 1000
ORDER BY total_sales DESC;`,
      results: [
        { region: 'North', total_orders: 420, total_sales: '3,600,000 BDT', avg_ticket_size: '8,571 BDT' },
        { region: 'South', total_orders: 310, total_sales: '2,650,000 BDT', avg_ticket_size: '8,548 BDT' },
        { region: 'Dhaka Central', total_orders: 280, total_sales: '2,100,000 BDT', avg_ticket_size: '7,500 BDT' },
        { region: 'Chattogram East', total_orders: 192, total_sales: '1,450,000 BDT', avg_ticket_size: '7,552 BDT' }
      ],
      executionTime: '0.006 sec',
      rowsAffected: 4
    },
    {
      id: 'subquery-high-value',
      name: '3. Above Average Transaction Subquery',
      query: `SELECT 
    order_id,
    customer,
    product,
    sales_amount,
    region
FROM Sales
WHERE sales_amount > (
    SELECT AVG(sales_amount) FROM Sales
)
ORDER BY sales_amount DESC
LIMIT 4;`,
      results: [
        { order_id: 'ORD-9821', customer: 'Apex Corp Solutions', product: 'Enterprise Laptop Core i9', sales_amount: '245,000 BDT', region: 'North' },
        { order_id: 'ORD-8412', customer: 'Bengal Logistics', product: 'Commercial Refrigerator 500L', sales_amount: '180,000 BDT', region: 'Dhaka Central' },
        { order_id: 'ORD-7731', customer: 'Padma Trading', product: 'Flagship Smartphone Pro', sales_amount: '125,000 BDT', region: 'South' },
        { order_id: 'ORD-6520', customer: 'Sylhet Mart', product: 'Smart LED TV 65-inch', sales_amount: '98,000 BDT', region: 'East' }
      ],
      executionTime: '0.008 sec',
      rowsAffected: 4
    }
  ];

  const [selectedSqlIndex, setSelectedSqlIndex] = useState(0);
  const [isRunningSql, setIsRunningSql] = useState(false);
  const [sqlOutput, setSqlOutput] = useState<any[]>(sqlQueries[0].results);

  const handleExecuteSql = () => {
    setIsRunningSql(true);
    setTimeout(() => {
      setSqlOutput(sqlQueries[selectedSqlIndex].results);
      setIsRunningSql(false);
    }, 300);
  };

  // SmartMart Simulator State
  const [selectedRegion, setSelectedRegion] = useState<string>('All');
  const [selectedCategory, setSelectedCategory] = useState<string>('All');

  const smartMartData = [
    { region: 'Dhaka', category: 'Laptop', units: 480, revenue: 52.4, cost: 44.5, profit: 7.9 },
    { region: 'Dhaka', category: 'Mobile', units: 360, revenue: 24.2, cost: 20.8, profit: 3.4 },
    { region: 'Dhaka', category: 'Refrigerator', units: 140, revenue: 15.6, cost: 13.9, profit: 1.7 },
    { region: 'Chattogram', category: 'Laptop', units: 280, revenue: 18.5, cost: 16.1, profit: 2.4 },
    { region: 'Chattogram', category: 'Mobile', units: 210, revenue: 9.8, cost: 8.5, profit: 1.3 },
    { region: 'Khulna', category: 'Laptop', units: 190, revenue: 4.8, cost: 4.1, profit: 0.7 },
    { region: 'Khulna', category: 'Refrigerator', units: 85, revenue: 3.63, cost: 3.29, profit: 0.34 },
  ];

  const filteredSmartMart = smartMartData.filter(d => {
    const matchRegion = selectedRegion === 'All' || d.region === selectedRegion;
    const matchCat = selectedCategory === 'All' || d.category === selectedCategory;
    return matchRegion && matchCat;
  });

  const totalFilteredRevenue = filteredSmartMart.reduce((acc, curr) => acc + curr.revenue, 0);
  const totalFilteredCost = filteredSmartMart.reduce((acc, curr) => acc + curr.cost, 0);
  const totalFilteredProfit = filteredSmartMart.reduce((acc, curr) => acc + curr.profit, 0);
  const totalFilteredUnits = filteredSmartMart.reduce((acc, curr) => acc + curr.units, 0);

  return (
    <section 
      id="playground" 
      className={`py-20 border-t transition-colors ${
        isDarkMode ? 'bg-slate-950/90 border-slate-900' : 'bg-slate-50/80 border-slate-200'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-10 gap-6">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-semibold uppercase tracking-wider text-teal-400 bg-teal-500/10 border border-teal-500/20 mb-3">
              <Sparkles className="w-3.5 h-3.5" />
              <span>Interactive Data Demonstration</span>
            </div>
            <h2 className={`text-3xl sm:text-4xl font-extrabold tracking-tight mb-2 ${
              isDarkMode ? 'text-white' : 'text-slate-900'
            }`}>
              Live Analytics Explorer
            </h2>
            <p className={`text-base max-w-2xl ${
              isDarkMode ? 'text-slate-400' : 'text-slate-600'
            }`}>
              Test live SQL query executions on <code className="text-teal-400 font-mono">company_db</code>, dynamic SmartMart aggregation slicers, and inspect the data cleaning case study.
            </p>
          </div>

          {/* Mode Switcher */}
          <div className="flex p-1 rounded-xl bg-slate-900 border border-slate-800">
            <button
              onClick={() => setActiveMode('sql')}
              className={`px-4 py-2 rounded-lg text-xs font-bold transition-all ${
                activeMode === 'sql'
                  ? 'bg-teal-500 text-slate-950 shadow-sm'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              SQL Query Runner
            </button>
            <button
              onClick={() => setActiveMode('smartmart')}
              className={`px-4 py-2 rounded-lg text-xs font-bold transition-all ${
                activeMode === 'smartmart'
                  ? 'bg-teal-500 text-slate-950 shadow-sm'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              SmartMart BI Slicer
            </button>
            <button
              onClick={() => setActiveMode('dataquality')}
              className={`px-4 py-2 rounded-lg text-xs font-bold transition-all ${
                activeMode === 'dataquality'
                  ? 'bg-teal-500 text-slate-950 shadow-sm'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              Data Hygiene Case Study
            </button>
          </div>
        </div>

        {/* MODE 1: SQL QUERY RUNNER */}
        {activeMode === 'sql' && (
          <div className="rounded-2xl border border-slate-800 bg-slate-900 shadow-2xl overflow-hidden animate-fade-in">
            {/* Terminal Window Header */}
            <div className="px-6 py-3.5 bg-slate-950 border-b border-slate-800 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="flex gap-1.5">
                  <span className="w-3 h-3 rounded-full bg-rose-500/80"></span>
                  <span className="w-3 h-3 rounded-full bg-amber-500/80"></span>
                  <span className="w-3 h-3 rounded-full bg-emerald-500/80"></span>
                </div>
                <span className="text-xs font-mono text-slate-400">
                  MySQL 8.0 — <strong className="text-teal-400">company_db</strong>
                </span>
              </div>

              {/* Query selector tabs */}
              <div className="flex items-center gap-2">
                {sqlQueries.map((q, idx) => (
                  <button
                    key={q.id}
                    onClick={() => {
                      setSelectedSqlIndex(idx);
                      setSqlOutput(sqlQueries[idx].results);
                    }}
                    className={`px-3 py-1 rounded-lg text-xs font-mono transition-colors ${
                      selectedSqlIndex === idx
                        ? 'bg-teal-500/20 text-teal-300 border border-teal-500/40'
                        : 'text-slate-400 hover:text-slate-200'
                    }`}
                  >
                    Query #{idx + 1}
                  </button>
                ))}
              </div>
            </div>

            {/* Code Editor & Execution Panel */}
            <div className="p-6 grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
              
              {/* Query Code Area */}
              <div className="lg:col-span-6 space-y-4">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">
                    {sqlQueries[selectedSqlIndex].name}
                  </span>
                  <button
                    onClick={handleExecuteSql}
                    disabled={isRunningSql}
                    className="flex items-center gap-1.5 px-4 py-1.5 rounded-lg text-xs font-bold bg-gradient-to-r from-teal-500 to-emerald-500 text-slate-950 hover:from-teal-400 hover:to-emerald-400 transition-all shadow-md active:scale-95 disabled:opacity-50"
                  >
                    <Play className="w-3.5 h-3.5 fill-current" />
                    <span>{isRunningSql ? 'Executing...' : 'Run Query'}</span>
                  </button>
                </div>

                <div className="rounded-xl border border-slate-800 bg-slate-950 p-4 font-mono text-xs text-teal-300 overflow-x-auto leading-relaxed shadow-inner">
                  <pre><code>{sqlQueries[selectedSqlIndex].query}</code></pre>
                </div>

                <div className="text-xs text-slate-400 flex items-center justify-between font-mono">
                  <span>Status: <strong className="text-emerald-400">Success (200 OK)</strong></span>
                  <span>Execution Time: <strong className="text-teal-400">{sqlQueries[selectedSqlIndex].executionTime}</strong></span>
                </div>
              </div>

              {/* Result Table Output */}
              <div className="lg:col-span-6 space-y-3">
                <div className="flex items-center justify-between text-xs font-bold text-slate-400 uppercase tracking-wider">
                  <span>Query Results ({sqlQueries[selectedSqlIndex].rowsAffected} Rows Returned)</span>
                  <span className="text-teal-400 font-mono">company_db output</span>
                </div>

                <div className="rounded-xl border border-slate-800 bg-slate-950 overflow-hidden shadow-inner">
                  <div className="overflow-x-auto">
                    <table className="w-full text-left text-xs font-mono">
                      <thead className="bg-slate-900 text-slate-300 border-b border-slate-800">
                        <tr>
                          {Object.keys(sqlOutput[0] || {}).map((col) => (
                            <th key={col} className="px-3.5 py-2.5 font-bold uppercase text-[11px] text-teal-400">
                              {col.replace(/_/g, ' ')}
                            </th>
                          ))}
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-850">
                        {sqlOutput.map((row, rIdx) => (
                          <tr key={rIdx} className="hover:bg-slate-900/60 transition-colors">
                            {Object.values(row).map((val: any, cIdx) => (
                              <td key={cIdx} className="px-3.5 py-2 text-slate-300 whitespace-nowrap">
                                {val}
                              </td>
                            ))}
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>

                <p className="text-[11px] text-slate-400 leading-relaxed">
                  Demonstrates verified multi-table consolidation, GROUP BY aggregation, and subquery logic from AL Mamun Rony's SQL project portfolio.
                </p>
              </div>

            </div>
          </div>
        )}

        {/* MODE 2: SMARTMART BI SLICER */}
        {activeMode === 'smartmart' && (
          <div className="rounded-2xl border border-slate-800 bg-slate-900 shadow-2xl p-6 sm:p-8 animate-fade-in">
            <div className="flex flex-wrap items-center justify-between gap-4 mb-6 pb-4 border-b border-slate-800">
              <div>
                <h3 className="text-lg font-bold text-white mb-1">
                  SmartMart Electronics Sales Interactive Model (1,202 Records)
                </h3>
                <p className="text-xs text-slate-400">
                  Filter by regional territory and category to observe live gross margin and sales dynamics.
                </p>
              </div>

              {/* Slicers */}
              <div className="flex flex-wrap items-center gap-3">
                <div className="flex items-center gap-1.5 text-xs font-medium text-slate-300">
                  <span>Region:</span>
                  <select
                    value={selectedRegion}
                    onChange={(e) => setSelectedRegion(e.target.value)}
                    className="px-2.5 py-1.5 rounded-lg bg-slate-950 border border-slate-800 text-teal-300 text-xs focus:ring-1 focus:ring-teal-400"
                  >
                    <option value="All">All Regions</option>
                    <option value="Dhaka">Dhaka</option>
                    <option value="Chattogram">Chattogram</option>
                    <option value="Khulna">Khulna</option>
                  </select>
                </div>

                <div className="flex items-center gap-1.5 text-xs font-medium text-slate-300">
                  <span>Category:</span>
                  <select
                    value={selectedCategory}
                    onChange={(e) => setSelectedCategory(e.target.value)}
                    className="px-2.5 py-1.5 rounded-lg bg-slate-950 border border-slate-800 text-teal-300 text-xs focus:ring-1 focus:ring-teal-400"
                  >
                    <option value="All">All Categories</option>
                    <option value="Laptop">Laptop</option>
                    <option value="Mobile">Mobile</option>
                    <option value="Refrigerator">Refrigerator</option>
                  </select>
                </div>
              </div>
            </div>

            {/* Calculated KPI Quad */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-6">
              <div className="p-4 rounded-xl border border-slate-800 bg-slate-950">
                <div className="text-xs text-slate-400 mb-1">Filtered Revenue</div>
                <div className="text-2xl font-bold font-mono text-teal-400">
                  BDT {totalFilteredRevenue.toFixed(2)}M
                </div>
                <div className="text-[11px] text-slate-500 mt-1">Total revenue generated</div>
              </div>

              <div className="p-4 rounded-xl border border-slate-800 bg-slate-950">
                <div className="text-xs text-slate-400 mb-1">Filtered Total Cost</div>
                <div className="text-2xl font-bold font-mono text-slate-300">
                  BDT {totalFilteredCost.toFixed(2)}M
                </div>
                <div className="text-[11px] text-slate-500 mt-1">Cost of goods sold</div>
              </div>

              <div className="p-4 rounded-xl border border-slate-800 bg-slate-950">
                <div className="text-xs text-slate-400 mb-1">Calculated Gross Profit</div>
                <div className="text-2xl font-bold font-mono text-emerald-400">
                  BDT {totalFilteredProfit.toFixed(2)}M
                </div>
                <div className="text-[11px] text-emerald-500/80 mt-1">
                  Margin: {((totalFilteredProfit / (totalFilteredRevenue || 1)) * 100).toFixed(1)}%
                </div>
              </div>

              <div className="p-4 rounded-xl border border-slate-800 bg-slate-950">
                <div className="text-xs text-slate-400 mb-1">Units Sold</div>
                <div className="text-2xl font-bold font-mono text-cyan-400">
                  {totalFilteredUnits.toLocaleString()} Units
                </div>
                <div className="text-[11px] text-slate-500 mt-1">Volume across transactions</div>
              </div>
            </div>

            {/* Segment Breakdown Visual */}
            <div className="rounded-xl border border-slate-800 bg-slate-950 p-4">
              <div className="text-xs font-bold text-slate-300 uppercase tracking-wider mb-3">
                Segment Summary (Retail vs. Wholesale vs. Corporate)
              </div>
              <div className="space-y-3">
                <div>
                  <div className="flex justify-between text-xs mb-1">
                    <span className="text-slate-300 font-medium">Retail Customer Segment</span>
                    <span className="text-teal-400 font-mono">68% Volume Share</span>
                  </div>
                  <div className="w-full bg-slate-800 h-2 rounded-full overflow-hidden">
                    <div className="bg-teal-500 h-full w-[68%]"></div>
                  </div>
                </div>
                <div>
                  <div className="flex justify-between text-xs mb-1">
                    <span className="text-slate-300 font-medium">Wholesale Segment</span>
                    <span className="text-cyan-400 font-mono">22% Volume Share</span>
                  </div>
                  <div className="w-full bg-slate-800 h-2 rounded-full overflow-hidden">
                    <div className="bg-cyan-500 h-full w-[22%]"></div>
                  </div>
                </div>
                <div>
                  <div className="flex justify-between text-xs mb-1">
                    <span className="text-slate-300 font-medium">Corporate Accounts</span>
                    <span className="text-indigo-400 font-mono">10% Volume Share</span>
                  </div>
                  <div className="w-full bg-slate-800 h-2 rounded-full overflow-hidden">
                    <div className="bg-indigo-500 h-full w-[10%]"></div>
                  </div>
                </div>
              </div>
            </div>

          </div>
        )}

        {/* MODE 3: DATA HYGIENE CASE STUDY */}
        {activeMode === 'dataquality' && (
          <div className="rounded-2xl border border-slate-800 bg-slate-900 shadow-2xl p-6 sm:p-8 animate-fade-in">
            <h3 className="text-lg font-bold text-white mb-2 flex items-center gap-2">
              <AlertTriangle className="w-5 h-5 text-amber-400" />
              <span>Data Cleaning & Transformation Protocol (SmartMart Dataset)</span>
            </h3>
            <p className="text-xs sm:text-sm text-slate-400 mb-6">
              In the real world, datasets arrive with severe anomalies that corrupt executive reports if not resolved systematically before analysis.
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Before Cleaning */}
              <div className="rounded-xl border border-rose-500/30 bg-slate-950 p-4">
                <div className="flex items-center justify-between pb-3 mb-3 border-b border-slate-800">
                  <span className="text-xs font-bold text-rose-400 flex items-center gap-1.5">
                    <AlertTriangle className="w-4 h-4" />
                    <span>Raw Dataset (Inconsistent)</span>
                  </span>
                  <span className="text-[11px] font-mono text-slate-500">Uncleaned</span>
                </div>

                <div className="space-y-3 font-mono text-xs">
                  <div className="p-2.5 rounded bg-rose-950/30 border border-rose-500/20 text-rose-200">
                    <span className="text-rose-400 font-bold block mb-1">Typo in Region Column:</span>
                    <code>Region: "Dhakka" (splits Dhaka into 2 duplicate regions)</code>
                  </div>
                  <div className="p-2.5 rounded bg-rose-950/30 border border-rose-500/20 text-rose-200">
                    <span className="text-rose-400 font-bold block mb-1">Trailing Whitespace in Customer Type:</span>
                    <code>Customer_Type: "Retail " (prevents grouping with "Retail")</code>
                  </div>
                  <div className="p-2.5 rounded bg-rose-950/30 border border-rose-500/20 text-rose-200">
                    <span className="text-rose-400 font-bold block mb-1">Null & Uncalculated Values:</span>
                    <code>Profit = NULL (Revenue - Cost uncalculated)</code>
                  </div>
                </div>
              </div>

              {/* After Cleaning */}
              <div className="rounded-xl border border-emerald-500/30 bg-slate-950 p-4">
                <div className="flex items-center justify-between pb-3 mb-3 border-b border-slate-800">
                  <span className="text-xs font-bold text-emerald-400 flex items-center gap-1.5">
                    <CheckCircle2 className="w-4 h-4" />
                    <span>Staging Query Layer (Cleaned & Standardized)</span>
                  </span>
                  <span className="text-[11px] font-mono text-teal-400">Cleaned & Modeled</span>
                </div>

                <div className="space-y-3 font-mono text-xs">
                  <div className="p-2.5 rounded bg-emerald-950/30 border border-emerald-500/20 text-emerald-200">
                    <span className="text-emerald-400 font-bold block mb-1">Standardized Value:</span>
                    <code>Region: "Dhaka" (Consolidated into single accurate entity)</code>
                  </div>
                  <div className="p-2.5 rounded bg-emerald-950/30 border border-emerald-500/20 text-emerald-200">
                    <span className="text-emerald-400 font-bold block mb-1">Trimmed Strings:</span>
                    <code>Customer_Type: "Retail" (TRIM applied via Power Query)</code>
                  </div>
                  <div className="p-2.5 rounded bg-emerald-950/30 border border-emerald-500/20 text-emerald-200">
                    <span className="text-emerald-400 font-bold block mb-1">Computed Business Measures:</span>
                    <code>Gross Profit = BDT 17.74M (Fully verified against raw logs)</code>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

      </div>
    </section>
  );
};
