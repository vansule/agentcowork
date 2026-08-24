import React, { useState } from 'react';
import { 
  BarChart, 
  Bar, 
  LineChart, 
  Line, 
  PieChart, 
  Pie, 
  Cell, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer, 
  Legend 
} from 'recharts';
import { 
  BarChart3, 
  TrendingUp, 
  PieChart as PieIcon, 
  Sparkles,
  RefreshCw,
  Layers,
  ChevronDown
} from 'lucide-react';

interface VisualMiniChartsProps {
  reportContent?: string;
  customData?: Array<{ name: string; value: number; [key: string]: any }>;
}

const COLORS = ['#CC6B49', '#D4A373', '#2A9D8F', '#E76F51', '#457B9D', '#E9C46A', '#264653'];

// Heuristic extractor to parse numerical data from markdown tables or text
export const extractDataFromMarkdown = (text: string): Array<{ name: string; value: number; [key: string]: any }> => {
  if (!text || text.trim().startsWith('⚠️') || text.trim().startsWith('### 📋')) return [];

  const lines = text.split('\n');
  const extractedRows: Array<{ name: string; value: number }> = [];

  // Check for markdown table rows: | Name | Number/Value | ...
  for (const line of lines) {
    const trimmed = line.trim();
    if (trimmed.startsWith('|') && trimmed.endsWith('|')) {
      const parts = trimmed.split('|').map(p => p.trim()).filter(Boolean);
      if (parts.length >= 2) {
        const label = parts[0];
        // Clean out header separator rows like '---'
        if (label.includes('---') || label.toLowerCase().includes('tiêu chí') || label.toLowerCase().includes('tên') || label.toLowerCase().includes('tháng') || label.toLowerCase().includes('khoản mục')) {
          continue;
        }

        // Try to parse the second column (or third) as a number
        for (let i = 1; i < parts.length; i++) {
          const rawVal = parts[i].replace(/[^\d.-]/g, '');
          const parsed = parseFloat(rawVal);
          if (!isNaN(parsed) && parsed > 0 && parsed < 1000000000000) {
            extractedRows.push({
              name: label.length > 18 ? label.substring(0, 16) + '...' : label,
              value: parsed > 1000000 ? Math.round(parsed / 1000000) : parsed, // Scale to Millions if huge
            });
            break;
          }
        }
      }
    }
  }

  // Only return if at least 2 real data points were extracted from tables
  if (extractedRows.length < 2) {
    return [];
  }

  return extractedRows.slice(0, 8); // Keep top 8 points for clean visualization
};

export const VisualMiniCharts: React.FC<VisualMiniChartsProps> = ({
  reportContent = '',
  customData,
}) => {
  const [chartType, setChartType] = useState<'bar' | 'line' | 'pie'>('bar');
  const chartData = customData && customData.length > 0 
    ? customData 
    : extractDataFromMarkdown(reportContent);

  if (!chartData || chartData.length === 0) return null;

  return (
    <div className="bg-[#FAF8F5] border border-[#EAE6DF] rounded-2xl p-4 sm:p-5 shadow-2xs space-y-4 my-4 animate-in fade-in duration-200">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-3 border-b border-[#EAE6DF]">
        <div className="flex items-center gap-2">
          <div className="p-1.5 rounded-lg bg-[#FAF0E6] text-[#CC6B49] border border-[#E8C2A8]">
            <BarChart3 className="w-4 h-4" />
          </div>
          <div>
            <h4 className="font-serif font-bold text-xs sm:text-sm text-[#1F1E1D] flex items-center gap-1.5">
              <span>Trực Quan Hóa Số Liệu Đa Chiều (Visual Insight Chart)</span>
              <span className="text-[10px] px-2 py-0.5 rounded-full bg-[#EFEBE4] text-[#8C5D4B] font-mono">
                {chartData.length} chỉ số
              </span>
            </h4>
            <p className="text-[10.5px] text-[#7A7670]">
              Tự động trích xuất và vẽ biểu đồ động từ dữ liệu báo cáo đối soát.
            </p>
          </div>
        </div>

        {/* Chart Type Selector */}
        <div className="flex items-center gap-1 bg-[#FFFFFF] p-1 rounded-xl border border-[#E5DFD5] self-start sm:self-auto">
          <button
            onClick={() => setChartType('bar')}
            className={`px-2.5 py-1 rounded-lg text-[11px] font-medium transition-all flex items-center gap-1 cursor-pointer ${
              chartType === 'bar'
                ? 'bg-[#CC6B49] text-white shadow-2xs'
                : 'text-[#6B665F] hover:text-[#1F1E1D]'
            }`}
          >
            <BarChart3 className="w-3 h-3" />
            <span>Cột</span>
          </button>
          <button
            onClick={() => setChartType('line')}
            className={`px-2.5 py-1 rounded-lg text-[11px] font-medium transition-all flex items-center gap-1 cursor-pointer ${
              chartType === 'line'
                ? 'bg-[#CC6B49] text-white shadow-2xs'
                : 'text-[#6B665F] hover:text-[#1F1E1D]'
            }`}
          >
            <TrendingUp className="w-3 h-3" />
            <span>Xu hướng</span>
          </button>
          <button
            onClick={() => setChartType('pie')}
            className={`px-2.5 py-1 rounded-lg text-[11px] font-medium transition-all flex items-center gap-1 cursor-pointer ${
              chartType === 'pie'
                ? 'bg-[#CC6B49] text-white shadow-2xs'
                : 'text-[#6B665F] hover:text-[#1F1E1D]'
            }`}
          >
            <PieIcon className="w-3 h-3" />
            <span>Tỷ trọng</span>
          </button>
        </div>
      </div>

      {/* Chart Canvas */}
      <div className="h-64 sm:h-72 w-full pt-2">
        <ResponsiveContainer width="100%" height="100%">
          {chartType === 'bar' ? (
            <BarChart data={chartData} margin={{ top: 10, right: 10, left: -20, bottom: 20 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="#EAE6DF" vertical={false} />
              <XAxis 
                dataKey="name" 
                tick={{ fontSize: 11, fill: '#6B665F' }}
                interval={0}
                angle={-15}
                textAnchor="end"
              />
              <YAxis tick={{ fontSize: 11, fill: '#6B665F' }} />
              <Tooltip 
                contentStyle={{ 
                  backgroundColor: '#FFFFFF', 
                  borderColor: '#EAE6DF', 
                  borderRadius: '12px',
                  boxShadow: '0 4px 12px rgba(0,0,0,0.08)',
                  fontSize: '12px'
                }} 
              />
              <Legend wrapperStyle={{ fontSize: '11px', paddingTop: '10px' }} />
              <Bar dataKey="value" name="Chỉ số Giá trị (Triệu / Điểm)" fill="#CC6B49" radius={[6, 6, 0, 0]} />
              {chartData[0]?.chiPhi !== undefined && (
                <Bar dataKey="chiPhi" name="Chi phí" fill="#D4A373" radius={[6, 6, 0, 0]} />
              )}
              {chartData[0]?.loiNhuan !== undefined && (
                <Bar dataKey="loiNhuan" name="Lợi nhuận" fill="#2A9D8F" radius={[6, 6, 0, 0]} />
              )}
            </BarChart>
          ) : chartType === 'line' ? (
            <LineChart data={chartData} margin={{ top: 10, right: 10, left: -20, bottom: 20 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="#EAE6DF" vertical={false} />
              <XAxis 
                dataKey="name" 
                tick={{ fontSize: 11, fill: '#6B665F' }}
                interval={0}
                angle={-15}
                textAnchor="end"
              />
              <YAxis tick={{ fontSize: 11, fill: '#6B665F' }} />
              <Tooltip 
                contentStyle={{ 
                  backgroundColor: '#FFFFFF', 
                  borderColor: '#EAE6DF', 
                  borderRadius: '12px',
                  boxShadow: '0 4px 12px rgba(0,0,0,0.08)',
                  fontSize: '12px'
                }} 
              />
              <Legend wrapperStyle={{ fontSize: '11px', paddingTop: '10px' }} />
              <Line 
                type="monotone" 
                dataKey="value" 
                name="Chỉ số Giá trị" 
                stroke="#CC6B49" 
                strokeWidth={3} 
                dot={{ r: 4, fill: '#CC6B49' }}
                activeDot={{ r: 6 }} 
              />
              {chartData[0]?.loiNhuan !== undefined && (
                <Line 
                  type="monotone" 
                  dataKey="loiNhuan" 
                  name="Lợi nhuận" 
                  stroke="#2A9D8F" 
                  strokeWidth={2} 
                  strokeDasharray="4 4"
                  dot={{ r: 3, fill: '#2A9D8F' }}
                />
              )}
            </LineChart>
          ) : (
            <PieChart>
              <Tooltip 
                contentStyle={{ 
                  backgroundColor: '#FFFFFF', 
                  borderColor: '#EAE6DF', 
                  borderRadius: '12px',
                  fontSize: '12px'
                }} 
              />
              <Legend wrapperStyle={{ fontSize: '11px' }} />
              <Pie
                data={chartData}
                cx="50%"
                cy="50%"
                innerRadius={50}
                outerRadius={85}
                paddingAngle={4}
                dataKey="value"
                nameKey="name"
              >
                {chartData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                ))}
              </Pie>
            </PieChart>
          )}
        </ResponsiveContainer>
      </div>
    </div>
  );
};
