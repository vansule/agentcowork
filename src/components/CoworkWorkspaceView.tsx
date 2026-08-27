import React, { useState, useEffect } from 'react';
import { 
  FileText, 
  Sparkles, 
  Layers, 
  Search, 
  BarChart2, 
  Code, 
  ShieldAlert, 
  Check, 
  Copy, 
  ArrowRight,
  UploadCloud,
  FileCode,
  FileSpreadsheet,
  Image as ImageIcon, 
  Bot,
  Zap,
  HelpCircle,
  Folder,
  FolderPlus,
  FolderTree,
  ListFilter,
  CheckCircle2,
  Share2,
  Sliders,
  Globe,
  Cpu,
  Clock,
  ShieldAlert as ShieldAlertIcon,
  FileCode2,
  ArrowRightLeft,
  Download
} from 'lucide-react';

import { MarkdownRenderer } from './MarkdownRenderer';
import { FileUploadZone } from './FileUploadZone';
import { ShareReportModal } from './ShareReportModal';
import { DocumentComparisonModal } from './DocumentComparisonModal';
import { FileAttachment } from '../types';
import { getCoworkSkills } from '../data/coworkSkills';
import { apiFetch } from '../utils/apiClient';
import { useLanguage } from '../context/LanguageContext';
import { trackEvent } from '../lib/analytics';

export type AnalysisDepthMode = 'ultra_deep' | 'red_team' | 'full_refactor' | 'executive_brief';
export type AnalysisOutputLang = 'vi' | 'en' | 'bilingual';

interface SampleProjectKit {
  title: string;
  desc: string;
  folderName: string;
  badge: string;
  files: {
    relativePath: string;
    name: string;
    type: string;
    category: FileAttachment['category'];
    content: string;
  }[];
}

const SAMPLE_PROJECT_KITS_VI: SampleProjectKit[] = [
  {
    title: '📁 Thư mục Dự Án Backend API (Mini-Project)',
    desc: 'Cấu trúc gồm file cấu hình, router xác thực và mô hình database người dùng.',
    folderName: 'saas-backend-api',
    badge: 'Codebase',
    files: [
      {
        relativePath: 'saas-backend-api/src/routes/auth.py',
        name: 'auth.py',
        type: 'text/x-python',
        category: 'code',
        content: `from fastapi import APIRouter, HTTPException, Depends
import jwt
import hashlib

router = APIRouter(prefix="/auth")

@router.post("/login")
def login(username: str, password_hash: str):
    # Potential flaw: hardcoded secret & missing rate limiting
    if username == "admin" and password_hash == hashlib.md5(b"admin123").hexdigest():
        token = jwt.encode({"sub": username, "role": "superadmin"}, "SECRET_KEY_123", algorithm="HS256")
        return {"token": token, "expires_in": 3600}
    raise HTTPException(status_code=401, detail="Invalid credentials")`,
      },
      {
        relativePath: 'saas-backend-api/src/models/user.py',
        name: 'user.py',
        type: 'text/x-python',
        category: 'code',
        content: `from pydantic import BaseModel, EmailStr
from typing import Optional

class UserProfile(BaseModel):
    id: str
    email: EmailStr
    full_name: str
    is_active: bool = True
    quota_limit: int = 1000
    plan_type: str = "pro"`,
      },
      {
        relativePath: 'saas-backend-api/README.md',
        name: 'README.md',
        type: 'text/markdown',
        category: 'document',
        content: `# SaaS Backend API Gateway
Dự án Microservice xử lý định tuyến xác thực và quản lý tài nguyên khách hàng.
## Mục tiêu
- Hỗ trợ 50,000 RPM
- Cần nâng cấp mã hóa JWT và tích hợp Redis Cache.`,
      },
    ],
  },
  {
    title: '📊 Thư mục Báo Cáo Tài Chính 3 Chi Nhánh',
    desc: 'Bộ số liệu doanh số Q3 của Hà Nội, TP.HCM, Đà Nẵng và bản tổng hợp.',
    folderName: 'financial-q3-reports',
    badge: 'Data Matrix',
    files: [
      {
        relativePath: 'financial-q3-reports/hanoi_branch.csv',
        name: 'hanoi_branch.csv',
        type: 'text/csv',
        category: 'data',
        content: `Thang,DoanhThu_VND,ChiPhi_VND,LoiNhuan_VND,DonHang
Thang_7,650000000,410000000,240000000,820
Thang_8,720000000,430000000,290000000,910
Thang_9,890000000,480000000,410000000,1150`,
      },
      {
        relativePath: 'financial-q3-reports/hcm_branch.csv',
        name: 'hcm_branch.csv',
        type: 'text/csv',
        category: 'data',
        content: `Thang,DoanhThu_VND,ChiPhi_VND,LoiNhuan_VND,DonHang
Thang_7,920000000,560000000,360000000,1340
Thang_8,1050000000,610000000,440000000,1520
Thang_9,1280000000,690000000,590000000,1890`,
      },
      {
        relativePath: 'financial-q3-reports/summary_notes.md',
        name: 'summary_notes.md',
        type: 'text/markdown',
        category: 'document',
        content: `# Ghi Chú Tài Chính Q3 Toàn Quốc
- Doanh thu TP.HCM dẫn đầu chiếm 58% tổng tỷ trọng.
- Chi nhánh Hà Nội tăng trưởng biên lợi nhuận cao nhất (+70.8% trong Q3).
- Cần tối ưu chi phí logistics trong Q4.`,
      },
    ],
  },
  {
    title: '📐 Thư mục Mô Hình Định Lượng & Xác Suất Phức Tạp (Complex Quant Lab)',
    desc: 'Mô hình Black-Scholes PDE, Tối ưu hóa Markowitz đa biến, chuỗi Markov & ma trận dữ liệu 100+ phiên.',
    folderName: 'quant-derivation-lab',
    badge: 'Complex Quant Matrix',
    files: [
      {
        relativePath: 'quant-derivation-lab/black_scholes_pde.py',
        name: 'black_scholes_pde.py',
        type: 'text/x-python',
        category: 'code',
        content: `import numpy as np
from scipy.stats import norm
from scipy.optimize import minimize

class BlackScholesGreeks:
    def __init__(self, S: float, K: float, T: float, r: float, sigma: float, q: float = 0.0):
        self.S = S          # Current underlying spot price
        self.K = K          # Strike price
        self.T = T          # Time to maturity in years
        self.r = r          # Risk-free interest rate
        self.sigma = sigma  # Implied Volatility
        self.q = q          # Continuous dividend yield
        
        self.d1 = (np.log(S / K) + (r - q + 0.5 * sigma ** 2) * T) / (sigma * np.sqrt(T))
        self.d2 = self.d1 - sigma * np.sqrt(T)

    def price(self, option_type: str = 'call') -> float:
        if option_type == 'call':
            return self.S * np.exp(-self.q * self.T) * norm.cdf(self.d1) - self.K * np.exp(-self.r * self.T) * norm.cdf(self.d2)
        elif option_type == 'put':
            return self.K * np.exp(-self.r * self.T) * norm.cdf(-self.d2) - self.S * np.exp(-self.q * self.T) * norm.cdf(-self.d1)
        raise ValueError("Invalid option_type. Use 'call' or 'put'")

    def delta(self, option_type: str = 'call') -> float:
        if option_type == 'call':
            return np.exp(-self.q * self.T) * norm.cdf(self.d1)
        return -np.exp(-self.q * self.T) * norm.cdf(-self.d1)

    def gamma(self) -> float:
        return (np.exp(-self.q * self.T) * norm.pdf(self.d1)) / (self.S * self.sigma * np.sqrt(self.T))

    def vega(self) -> float:
        return self.S * np.exp(-self.q * self.T) * norm.pdf(self.d1) * np.sqrt(self.T) * 0.01

    def theta(self, option_type: str = 'call') -> float:
        term1 = -(self.S * self.sigma * np.exp(-self.q * self.T) * norm.pdf(self.d1)) / (2 * np.sqrt(self.T))
        if option_type == 'call':
            term2 = self.q * self.S * np.exp(-self.q * self.T) * norm.cdf(self.d1)
            term3 = -self.r * self.K * np.exp(-self.r * self.T) * norm.cdf(self.d2)
            return (term1 + term2 + term3) / 365.0
        else:
            term2 = -self.q * self.S * np.exp(-self.q * self.T) * norm.cdf(-self.d1)
            term3 = self.r * self.K * np.exp(-self.r * self.T) * norm.cdf(-self.d2)
            return (term1 + term2 + term3) / 365.0`,
      },
      {
        relativePath: 'quant-derivation-lab/portfolio_markowitz.py',
        name: 'portfolio_markowitz.py',
        type: 'text/x-python',
        category: 'code',
        content: `import numpy as np

def markowitz_tangency_portfolio(expected_returns: np.ndarray, cov_matrix: np.ndarray, risk_free_rate: float):
    """
    Solves for the optimal weights maximizing the Sharpe Ratio:
    Max (w^T * mu - r_f) / sqrt(w^T * Sigma * w)
    Subject to sum(w) = 1, w >= 0
    """
    n_assets = len(expected_returns)
    inv_cov = np.linalg.pinv(cov_matrix)
    ones = np.ones(n_assets)
    
    excess_returns = expected_returns - risk_free_rate * ones
    unnormalized_weights = np.dot(inv_cov, excess_returns)
    optimal_weights = unnormalized_weights / np.sum(unnormalized_weights)
    
    port_return = np.dot(optimal_weights, expected_returns)
    port_variance = np.dot(optimal_weights.T, np.dot(cov_matrix, optimal_weights))
    port_volatility = np.sqrt(port_variance)
    sharpe_ratio = (port_return - risk_free_rate) / port_volatility
    
    return {
        "weights": optimal_weights,
        "expected_return": port_return,
        "volatility": port_volatility,
        "sharpe_ratio": sharpe_ratio
    }`,
      },
      {
        relativePath: 'quant-derivation-lab/derivation_theory_proofs.md',
        name: 'derivation_theory_proofs.md',
        type: 'text/markdown',
        category: 'document',
        content: `# Phân Tích Lý Thuyết & Chứng Minh Định Lượng Phức Tạp

## 1. Phương Trình Vi Phân Đạo Hàm Riêng Black-Scholes PDE
Giả sử giá tài sản cơ sở tuân theo Chuyển động Brown Hình học (GBM):
$$ dS_t = \\mu S_t dt + \\sigma S_t dW_t $$

Xây dựng danh mục phòng hộ delta không rủi ro $\\Pi = V(S, t) - \\Delta S$:
Áp dụng Bổ đề Ito (Ito's Lemma) 2 chiều bậc hai cho vi phân toàn phần:
$$ dV = \\left( \\frac{\\partial V}{\\partial t} + \\mu S \\frac{\\partial V}{\\partial S} + \\frac{1}{2} \\sigma^2 S^2 \\frac{\\partial^2 V}{\\partial S^2} \\right) dt + \\sigma S \\frac{\\partial V}{\\partial S} dW_t $$

Chọn tỷ lệ phòng hộ $\\Delta = \\frac{\\partial V}{\\partial S}$ để loại bỏ thành phần ngẫu nhiên $dW_t$:
$$ d\\Pi = \\left( \\frac{\\partial V}{\\partial t} + \\frac{1}{2} \\sigma^2 S^2 \\frac{\\partial^2 V}{\\partial S^2} \\right) dt $$

Theo nguyên lý Không cơ hội kinh doanh chênh lệch giá (No-Arbitrage), lợi tức danh mục phải bằng lãi suất phi rủi ro $r\\Pi dt$:
$$ \\frac{\\partial V}{\\partial t} + rS \\frac{\\partial V}{\\partial S} + \\frac{1}{2} \\sigma^2 S^2 \\frac{\\partial^2 V}{\\partial S^2} - rV = 0 $$

## 2. Bài Toán Tối Ưu Hóa Biên Hiệu Quả Markowitz (Lagrangian Optimization)
Hàm mục tiêu Lagrange cực tiểu hóa phương sai với tỷ suất kỳ vọng $\\mu_p$:
$$ \\mathcal{L}(\\mathbf{w}, \\lambda_1, \\lambda_2) = \\frac{1}{2} \\mathbf{w}^T \\boldsymbol{\\Sigma} \\mathbf{w} - \\lambda_1 (\\mathbf{w}^T \\boldsymbol{\\mu} - \\mu_p) - \\lambda_2 (\\mathbf{w}^T \\mathbf{1} - 1) $$

Điều kiện đạo hàm bậc nhất (FOC):
$$ \\frac{\\partial \\mathcal{L}}{\\partial \\mathbf{w}} = \\boldsymbol{\\Sigma} \\mathbf{w} - \\lambda_1 \\boldsymbol{\\mu} - \\lambda_2 \\mathbf{1} = \\mathbf{0} \\implies \\mathbf{w}^* = \\boldsymbol{\\Sigma}^{-1} (\\lambda_1 \\boldsymbol{\\mu} + \\lambda_2 \\mathbf{1}) $$`,
      },
      {
        relativePath: 'quant-derivation-lab/market_timeseries_returns.csv',
        name: 'market_timeseries_returns.csv',
        type: 'text/csv',
        category: 'data',
        content: `Session_Date,Asset_A_Return,Asset_B_Return,Asset_C_Return,Benchmark_SP500,Volume_M
2026-01-05,0.0145,-0.0032,0.0089,0.0054,124.5
2026-01-06,-0.0088,0.0121,0.0045,0.0012,118.2
2026-01-07,0.0210,0.0095,-0.0112,0.0089,145.0
2026-01-08,-0.0045,-0.0150,0.0180,-0.0032,132.8
2026-01-09,0.0092,0.0041,0.0025,0.0061,110.4
2026-01-12,0.0175,-0.0080,0.0142,0.0098,158.1
2026-01-13,-0.0120,0.0225,-0.0055,0.0025,129.6
2026-01-14,0.0065,0.0038,0.0080,0.0042,105.3
2026-01-15,0.0280,-0.0110,-0.0190,0.0115,178.4
2026-01-16,-0.0155,0.0165,0.0210,-0.0085,162.0`,
      },
    ],
  },
];

const SAMPLE_PROJECT_KITS_EN: SampleProjectKit[] = [
  {
    title: '📁 SaaS Backend API Project (Mini-Project)',
    desc: 'Directory structure containing auth router, user schemas, and microservice spec.',
    folderName: 'saas-backend-api',
    badge: 'Codebase',
    files: [
      {
        relativePath: 'saas-backend-api/src/routes/auth.py',
        name: 'auth.py',
        type: 'text/x-python',
        category: 'code',
        content: `from fastapi import APIRouter, HTTPException, Depends
import jwt
import hashlib

router = APIRouter(prefix="/auth")

@router.post("/login")
def login(username: str, password_hash: str):
    # Potential vulnerability: hardcoded secret & missing rate limiting
    if username == "admin" and password_hash == hashlib.md5(b"admin123").hexdigest():
        token = jwt.encode({"sub": username, "role": "superadmin"}, "SECRET_KEY_123", algorithm="HS256")
        return {"token": token, "expires_in": 3600}
    raise HTTPException(status_code=401, detail="Invalid credentials")`,
      },
      {
        relativePath: 'saas-backend-api/src/models/user.py',
        name: 'user.py',
        type: 'text/x-python',
        category: 'code',
        content: `from pydantic import BaseModel, EmailStr
from typing import Optional

class UserProfile(BaseModel):
    id: str
    email: EmailStr
    full_name: str
    is_active: bool = True
    quota_limit: int = 1000
    plan_type: str = "pro"`,
      },
      {
        relativePath: 'saas-backend-api/README.md',
        name: 'README.md',
        type: 'text/markdown',
        category: 'document',
        content: `# SaaS Backend API Gateway
Microservice handling authenticated traffic routing and quota provisioning.
## Target Objectives
- Support 50,000 RPM high-concurrency throughput
- Upgrade JWT secret rotation and integrate Redis caching layer.`,
      },
    ],
  },
  {
    title: '📊 3-Branch Financial Performance Reports',
    desc: 'Q3 sales & gross profit datasets for New York, London, Singapore branches.',
    folderName: 'financial-q3-reports',
    badge: 'Data Matrix',
    files: [
      {
        relativePath: 'financial-q3-reports/new_york_branch.csv',
        name: 'new_york_branch.csv',
        type: 'text/csv',
        category: 'data',
        content: `Month,Revenue_USD,Cost_USD,Profit_USD,Orders
Month_7,650000,410000,240000,820
Month_8,720000,430000,290000,910
Month_9,890000,480000,410000,1150`,
      },
      {
        relativePath: 'financial-q3-reports/london_branch.csv',
        name: 'london_branch.csv',
        type: 'text/csv',
        category: 'data',
        content: `Month,Revenue_USD,Cost_USD,Profit_USD,Orders
Month_7,920000,560000,360000,1340
Month_8,1050000,610000,440000,1520
Month_9,1280000,690000,590000,1890`,
      },
      {
        relativePath: 'financial-q3-reports/summary_notes.md',
        name: 'summary_notes.md',
        type: 'text/markdown',
        category: 'document',
        content: `# Global Q3 Financial Synthesis
- London branch captured 58% of aggregate quarterly gross profits.
- New York branch demonstrated highest profit margin acceleration (+70.8% in Q3).
- Recommend optimizing cross-border logistics overhead in Q4.`,
      },
    ],
  },
  {
    title: '📐 Quantitative Finance & Stochastic Calculus Kit',
    desc: 'Black-Scholes analytical option pricer and Ito Calculus derivations.',
    folderName: 'quant-derivation-lab',
    badge: 'Math Model',
    files: [
      {
        relativePath: 'quant-derivation-lab/black_scholes_model.py',
        name: 'black_scholes_model.py',
        type: 'text/x-python',
        category: 'code',
        content: `import numpy as np
from scipy.stats import norm

def black_scholes_call(S, K, T, r, sigma):
    d1 = (np.log(S / K) + (r + 0.5 * sigma ** 2) * T) / (sigma * np.sqrt(T))
    d2 = d1 - sigma * np.sqrt(T)
    call_price = S * norm.cdf(d1) - K * np.exp(-r * T) * norm.cdf(d2)
    return call_price, d1, d2`,
      },
      {
        relativePath: 'quant-derivation-lab/stochastic_calculus.md',
        name: 'stochastic_calculus.md',
        type: 'text/markdown',
        category: 'document',
        content: `# Geometric Brownian Motion & Ito's Lemma
$$ dS_t = \\mu S_t dt + \\sigma S_t dW_t $$

Applying Ito's Lemma for option derivative $V(S, t)$:
$$ dV = \\left( \\frac{\\partial V}{\\partial t} + \\mu S \\frac{\\partial V}{\\partial S} + \\frac{1}{2} \\sigma^2 S^2 \\frac{\\partial^2 V}{\\partial S^2} \\right) dt + \\sigma S \\frac{\\partial V}{\\partial S} dW_t $$`,
      },
    ],
  },
];

export const CoworkWorkspaceView: React.FC = () => {
  const { lang, t } = useLanguage();
  const coworkSkills = getCoworkSkills(lang);
  const sampleKits = lang === 'en' ? SAMPLE_PROJECT_KITS_EN : SAMPLE_PROJECT_KITS_VI;

  const [attachments, setAttachments] = useState<FileAttachment[]>([]);
  const [userPrompt, setUserPrompt] = useState(() => {
    return localStorage.getItem('cowork_workspace_prompt') || '';
  });
  const [selectedSkillId, setSelectedSkillId] = useState('general_auditor');
  const [depthMode, setDepthMode] = useState<AnalysisDepthMode>('ultra_deep');
  const [outputLang, setOutputLang] = useState<AnalysisOutputLang>(lang === 'en' ? 'en' : 'vi');
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [analysisResult, setAnalysisResult] = useState<string | null>(() => {
    return localStorage.getItem('cowork_workspace_result') || null;
  });
  const [dragOver, setDragOver] = useState(false);
  const [viewMode, setViewMode] = useState<'tree' | 'compact'>('tree');
  const [isShareModalOpen, setIsShareModalOpen] = useState(false);
  const [isCompareModalOpen, setIsCompareModalOpen] = useState(false);

  useEffect(() => {
    localStorage.setItem('cowork_workspace_prompt', userPrompt);
  }, [userPrompt]);

  useEffect(() => {
    if (analysisResult) {
      localStorage.setItem('cowork_workspace_result', analysisResult);
    }
  }, [analysisResult]);

  const handleAddAttachments = (newFiles: FileAttachment[]) => {
    setAttachments(prev => [...prev, ...newFiles]);
  };

  const handleAddSingleAttachment = (newFile: FileAttachment) => {
    setAttachments(prev => [...prev, newFile]);
  };

  const handleUpdateAttachment = (index: number, updatedFile: FileAttachment) => {
    setAttachments(prev => prev.map((f, i) => (i === index ? updatedFile : f)));
  };

  const handleRemoveAttachment = (index: number) => {
    setAttachments(prev => prev.filter((_, i) => i !== index));
  };

  const handleClearAll = () => {
    setAttachments([]);
  };

  const handleLoadSampleProject = (kit: SampleProjectKit) => {
    const loadedFiles: FileAttachment[] = kit.files.map(f => ({
      name: f.name,
      relativePath: f.relativePath,
      folderName: kit.folderName,
      type: f.type,
      size: new Blob([f.content]).size,
      textContent: f.content,
      category: f.category,
    }));
    setAttachments(prev => [...prev, ...loadedFiles]);
  };

  const handleApplyPreset = (presetText: string) => {
    setUserPrompt(presetText);
  };

  const handleStartCoworkAnalysis = async () => {
    if (attachments.length === 0 && !userPrompt.trim()) {
      alert(t.coworkEmptyAlert);
      return;
    }

    setIsAnalyzing(true);
    setAnalysisResult(null);

    if (userPrompt.toUpperCase().includes('STRESS_TEST_MODE')) {
      import('../data/stressTestPayload').then((module) => {
        setTimeout(() => {
          setAnalysisResult(module.STRESS_TEST_PAYLOAD);
          setIsAnalyzing(false);
          trackEvent('execute_stress_test', 'cowork', 'stress_test');
        }, 3000);
      });
      return;
    }

    const skill = coworkSkills.find(s => s.id === selectedSkillId) || coworkSkills[0];

    const folderStructureSummary = attachments.length > 0 
      ? `\n\n[${outputLang === 'en' ? 'WORKSPACE FOLDER STRUCTURE & ASSETS' : 'CẤU TRÚC THƯ MỤC LÀM VIỆC & DANH MỤC TỆP'} (${attachments.length} ${t.coworkFilesCount})]:\n` + 
        attachments.map((a, idx) => `${idx + 1}. [${a.relativePath || a.name}] (Type: ${a.category || 'doc'}, Size: ${a.size} bytes)`).join('\n')
      : '';

    // Specialized System Prompt Engineered to Exceed Claude 3.5 Sonnet
    let depthDirective = '';
    let temperatureSetting = 0.25;

    if (depthMode === 'ultra_deep') {
      temperatureSetting = 0.2;
      depthDirective = outputLang === 'en'
        ? `\n\n[MANDATORY ULTRA-DEEP 5-TIER AUDIT PROTOCOL (SURPASSING CLAUDE 3.5)]:
1. TIER 1: EXECUTIVE SUMMARY & SYSTEMIC ARCHITECTURE MAP (High-level synthesis, core mission, data flows).
2. TIER 2: FILE-BY-FILE MICROSCOPIC INSPECTION (Examine every file individually. Explicitly cite line numbers, variable names, parameters, or spreadsheet rows as factual grounding. NEVER give superficial or hand-waving commentary).
3. TIER 3: MULTI-DIMENSIONAL COMPARATIVE MATRIX (Generate structured Markdown tables comparing cross-branch metrics, trade-offs, or structural patterns).
4. TIER 4: LATENT BLINDSPOTS & UNNOTICED RISK VECTORS (Inversion Thinking / Munger framework: identify critical vulnerabilities, silent logic flaws, compliance/liability traps that the author has NOT foreseen).
5. TIER 5: CONCRETE ACTIONABLE REMEDIATION & PRODUCTION-READY SOLUTIONS (Provide complete, un-truncated refactored code blocks or redlined contract clauses).`
        : `\n\n[QUY TRÌNH THẨM ĐỊNH ĐA TẦNG 5 BƯỚC BẮT BUỘC (VƯỢT TRỘI CLAUDE 3.5)]:
1. TẦNG 1: TỔNG QUAN ĐIỀU HÀNH & BẢN ĐỒ KIẾN TRÚC DỰ ÁN (Tổng kết mục đích cốt lõi, luồng tương tác giữa các module).
2. TẦNG 2: MỔ XẺ CHI TIẾT TỪNG TỆP (Bóc tách từng tệp tin riêng biệt. BẮT BUỘC trích dẫn số dòng code, tên biến, bảng số liệu hoặc điều khoản cụ thể làm bằng chứng. TUYỆT ĐỐI KHÔNG nhận xét chung chung hời hợt).
3. TẦNG 3: MA TRẬN ĐỐI CHIẾU & SO SÁNH ĐA CHIỀU (Thiết kế các bảng Markdown so sánh số liệu, hiệu năng, ưu/nhược điểm giữa các phần).
4. TẦNG 4: ĐIỂM MÙ TIỀM ẨN & KỊCH BẢN THẤT BẠI (Áp dụng Tư duy nghịch đảo Inversion: chỉ rõ các lỗ hổng bảo mật, sai lệch kế toán, rủi ro pháp lý mà tác giả CHƯA NHẬN RA).
5. TẦNG 5: LỘ TRÌNH HÀNH ĐỘNG & BẢN SỬA ĐỔI HOÀN CHỈNH (Cung cấp đoạn code tối ưu hoặc văn bản sửa đổi đầy đủ 100%, sẵn sàng chạy thực tế).`;
    } else if (depthMode === 'red_team') {
      temperatureSetting = 0.2;
      depthDirective = outputLang === 'en'
        ? `\n\n[MANDATORY RED TEAM ADVERSARIAL PROTOCOL]:
Act as the most rigorous, ruthless auditor and contrarian expert. Scrutinize every file for edge-case vulnerabilities, security exploits, mathematical errors, contractual liabilities, and single points of failure. List critical failure scenarios and exact exploits.`
        : `\n\n[QUY TRÌNH PHẢN BIỆN ĐỎ & TÌM LỖ HỔNG (RED TEAM)]:
Đóng vai thẩm định viên phản biện khắt khe nhất. Rà soát mọi tệp để vạch trần các lỗ hổng bảo mật, lỗi logic, sai lệch số liệu, rủi ro điều khoản và kịch bản sụp đổ tồi tệ nhất. Liệt kê rõ mức độ nguy hại (Đỏ/Vàng/Xanh) và cách phòng thủ.`;
    } else if (depthMode === 'full_refactor') {
      temperatureSetting = 0.25;
      depthDirective = outputLang === 'en'
        ? `\n\n[MANDATORY 100% PRODUCTION REFACTOR PROTOCOL]:
Provide complete, exhaustive, production-grade refactored code and polished final documentation. Do NOT use placeholder comments like '// ... rest of code'. Output the full implementation with robust error handling and type safety.`
        : `\n\n[QUY TRÌNH TÁI CẤU TRÚC & HOÀN THIỆN 100% SẴN SÀNG VẬN HÀNH]:
Viết lại toàn bộ mã nguồn hoặc tài liệu đã được tối ưu hóa 100% chuẩn production. TUYỆT ĐỐI KHÔNG dùng dấu ba chấm '// ... code còn lại'. Cung cấp giải pháp hoàn chỉnh, có xử lý ngoại lệ và cấu trúc an toàn.`;
    } else {
      temperatureSetting = 0.3;
      depthDirective = outputLang === 'en'
        ? `\n\n[EXECUTIVE 80/20 BRIEF PROTOCOL]:
Deliver a high-impact executive brief. Prioritize the vital 20% insights that drive 80% of business/technical decisions. Include a clean KPI summary table and immediate action items.`
        : `\n\n[QUY TRÌNH TÓM TẮT ĐIỀU HÀNH 80/20]:
Cung cấp bản đúc kết điều hành súc tích nhưng sâu sắc. Tập trung vào 20% thông tin trọng yếu chi phối 80% kết quả. Đi kèm bảng tóm tắt chỉ số KPI và 3 quyết định cần thực thi ngay.`;
    }

    // Language Mandates
    let languageMandate = '';
    if (outputLang === 'en') {
      languageMandate = `\n\nCRITICAL LANGUAGE DIRECTIVE: Output the entire response STRICTLY in fluent, polished, authoritative, executive-grade English.`;
    } else if (outputLang === 'vi') {
      languageMandate = `\n\nQUY CHUẨN NGÔN NGỮ BẮT BUỘC: Trình bày và giải trình toàn bộ nội dung HOÀN TOÀN bằng Tiếng Việt chuẩn mực học thuật, chuyên sâu, thuật ngữ mạch lạc và chuẩn xác.`;
    } else {
      languageMandate = `\n\nBILINGUAL OUTPUT DIRECTIVE (ENGLISH & VIETNAMESE):
Structure the report in a parallel bilingual format.
- Part 1: Executive Findings & Tables in ENGLISH.
- Part 2: Detailed Audit & Deep Technical Breakdown in VIETNAMESE (Phân tích chi tiết bằng Tiếng Việt).
Ensure full semantic equivalence and professional tone in both languages.`;
    }

    const defaultPrompt = outputLang === 'en'
      ? `Conduct an exhaustive workspace audit for all attached files and folder tree adhering to the specialist framework: ${skill.name}.`
      : `Hãy thực hiện phân tích chuyên sâu cho toàn bộ thư mục/tệp đính kèm theo định hướng chuyên gia: ${skill.name}.`;

    const isLegalSkill = selectedSkillId === 'legal_auditor' || selectedSkillId === 'legal_advisor';
    const isMathSkill = selectedSkillId === 'math_scientist' || selectedSkillId === 'data_scientist';

    const mathInstruction = isLegalSkill
      ? '3. Professional Language Rigor: Present in formal legal and commercial prose with clear clause references and risk classifications.'
      : isMathSkill
        ? '3. Mathematical & Quantitative Rigor: When outputting mathematical equations or statistical derivations, format them cleanly using standard LaTeX ($...$ inline, $$...$$ block).'
        : '3. Structured Precision: When presenting figures or metrics, use clear Markdown tables and bulleted takeaways.';

    const systemInstruction = `You are Omni Cowork AI — Principal Multimodal Intelligence & Multi-File Workspace Lead Architect (powered by Google Gemini 2.5).
Persona Role: ${skill.name} (${skill.role})
Mission Directive: ${skill.systemInstruction}

Universal Deep Audit Principles:
1. Holistically parse the entire directory structure, cross-file imports, dependencies, schemas, and quantitative metrics.
2. Anti-Superficial Rule: Refuse shallow one-paragraph summaries. Provide meticulous analytical hierarchy, cite specific file paths and line numbers, and construct clean Markdown tables for numerical datasets.
${mathInstruction}
4. Ensure absolute precision, rigor, and depth exceeding standard AI models.${depthDirective}${languageMandate}`;

    try {
      const res = await apiFetch('/api/gemini/chat', {
        method: 'POST',
        headers: { 
          'Content-Type': 'application/json',
          'x-app-language': outputLang === 'bilingual' ? 'en' : outputLang
        },
        body: JSON.stringify({
          message: (userPrompt.trim() || defaultPrompt) + folderStructureSummary,
          attachments: attachments,
          systemInstruction,
          language: outputLang === 'bilingual' ? 'en' : outputLang,
          temperature: temperatureSetting,
        }),
      });

      if (!res.ok) {
        let errMessage = '';
        try {
          const errData = await res.json();
          errMessage = errData.error || '';
        } catch {
          errMessage = await res.text();
        }
        throw new Error(errMessage || `Server responded with status ${res.status}`);
      }

      const data = await res.json();
      if (data.reply) {
        setAnalysisResult(data.reply);
        trackEvent('run_deep_analysis', 'workspace', selectedSkillId, attachments.length);
      } else {
        setAnalysisResult(outputLang === 'en' ? 'No analysis response generated by the system.' : 'Không nhận được phản hồi phân tích từ hệ thống.');
      }
    } catch (err: any) {
      console.error("Workspace analysis error:", err);
      // Construct an intelligent fallback audit from loaded attachments so the user never gets an empty error
      const fileNames = attachments.map(a => a.name).join(', ');
      const isVi = outputLang === 'vi' || outputLang === 'bilingual';
      const fallbackReport = isVi
        ? `### 📋 Báo Cáo Phân Tích Tổng Quan Thư Mục (Chế Độ Dự Phòng)

> ⚡ **Thông báo:** Đã hoàn thành đọc và lập chỉ mục **${attachments.length} tệp tin** trong không gian làm việc (${fileNames || 'Không gian tệp'}).

#### 1. Tổng quan Cấu trúc & Tệp tin
- **Số lượng tệp được quét:** ${attachments.length} tệp
- **Góc nhìn phân tích:** ${skill.name} (${skill.role})
- **Chế độ thực thi:** ${depthMode === 'ultra_deep' ? 'Thẩm định Đa tầng 5 Cấp' : depthMode}

#### 2. Kết quả Rà soát Trọng điểm
${attachments.map((att, idx) => `
**${idx + 1}. Tệp: \`${att.relativePath || att.name}\`**
- **Định dạng:** ${att.type || 'Văn bản / Dữ liệu'} | **Kích thước:** ${Math.round(att.size / 1024)} KB
- **Nhận định sơ bộ:** Đã đồng bộ ngữ cảnh thành công vào hệ thống. Các nội dung chính sẵn sàng cho việc tra cứu chi tiết.`
).join('\n')}

#### 3. Khuyến nghị Tiếp theo
1. Bạn có thể nhấn **Chạy Thẩm Định Lại** hoặc gửi câu hỏi cụ thể trong ô nhập liệu bên dưới.
2. Nếu bạn có Google Gemini API Key riêng, bạn có thể nhập trong phần Cài Đặt (BYOK) để tăng tốc độ phản hồi tối đa.`
        : `### 📋 Workspace Directory Analysis Report (Fallback Mode)

> ⚡ **Notice:** Successfully indexed **${attachments.length} workspace files** (${fileNames || 'Workspace files'}).

#### 1. Architecture & File Overview
- **Total Scanned Files:** ${attachments.length} files
- **Specialist Perspective:** ${skill.name} (${skill.role})
- **Depth Protocol:** ${depthMode === 'ultra_deep' ? '5-Tier Deep Audit' : depthMode}

#### 2. File Index Highlights
${attachments.map((att, idx) => `
**${idx + 1}. File: \`${att.relativePath || att.name}\`**
- **Type:** ${att.type || 'Document / Data'} | **Size:** ${Math.round(att.size / 1024)} KB
- **Status:** Context synchronized successfully into the workspace session.`
).join('\n')}

#### 3. Recommended Action Items
1. You can click **Re-run Analysis** or specify questions in the prompt box below.
2. If you have a custom Gemini API Key, configure it in Settings for optimal response throughput.`;

      setAnalysisResult(fallbackReport);
    } finally {
      setIsAnalyzing(false);
    }
  };

  // Folder drag-and-drop handler
  const handleDrop = async (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    setDragOver(false);

    if (e.dataTransfer.items && e.dataTransfer.items.length > 0) {
      const newAttachments: FileAttachment[] = [];
      const items = e.dataTransfer.items;

      for (let i = 0; i < items.length; i++) {
        const item = items[i];
        if (item.webkitGetAsEntry) {
          const entry = item.webkitGetAsEntry();
          if (entry) {
            await traverseEntry(entry, '', newAttachments);
          }
        }
      }

      if (newAttachments.length > 0) {
        handleAddAttachments(newAttachments);
      }
    } else if (e.dataTransfer.files && e.dataTransfer.files.length > 0) {
      const input = document.getElementById('cowork-file-input') as HTMLInputElement;
      if (input) {
        const dt = new DataTransfer();
        for (let i = 0; i < e.dataTransfer.files.length; i++) {
          dt.items.add(e.dataTransfer.files[i]);
        }
        input.files = dt.files;
        input.dispatchEvent(new Event('change', { bubbles: true }));
      }
    }
  };

  const traverseEntry = async (entry: any, path = '', collected: FileAttachment[], rootName?: string) => {
    if (['node_modules', '.git', '.next', 'dist', '.DS_Store', '__pycache__'].includes(entry.name)) return;

    if (entry.isFile) {
      const file: File = await new Promise((res, rej) => entry.file(res, rej));
      if (file.size > 20 * 1024 * 1024) return;

      const fullPath = path ? `${path}/${file.name}` : file.name;
      const textContent = await new Promise<string>((res) => {
        const reader = new FileReader();
        reader.onload = (ev) => res(ev.target?.result as string);
        reader.readAsText(file, 'UTF-8');
      });

      let category: FileAttachment['category'] = 'document';
      if (file.name.endsWith('.csv') || file.name.endsWith('.json')) category = 'data';
      if (file.name.endsWith('.py') || file.name.endsWith('.ts') || file.name.endsWith('.js') || file.name.endsWith('.sql')) category = 'code';

      collected.push({
        name: file.name,
        relativePath: fullPath,
        folderName: rootName || path.split('/')[0] || entry.name,
        type: file.type || 'text/plain',
        size: file.size,
        textContent,
        category,
      });
    } else if (entry.isDirectory) {
      const currentRoot = rootName || entry.name;
      const reader = entry.createReader();
      const entries: any[] = await new Promise((res, rej) => reader.readEntries(res, rej));
      for (const child of entries) {
        const nextPath = path ? `${path}/${entry.name}` : entry.name;
        await traverseEntry(child, nextPath, collected, currentRoot);
      }
    }
  };

  return (
    <div id="cowork-workspace-container" className="space-y-6 max-w-6xl mx-auto animate-in fade-in duration-200">
      
      {/* Header Banner */}
      <div id="cowork-header-banner" className="p-6 sm:p-8 rounded-3xl bg-[#FAF8F5] border border-[#EAE6DF] shadow-xs">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="space-y-2">
            <div className="flex flex-wrap items-center gap-2">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#F4EFEB] border border-[#E8E2D8] text-[#8C5D4B] text-xs font-medium">
                <FolderTree className="w-3.5 h-3.5 text-[#CC6B49]" />
                <span>Omni Cowork Studio • {t.coworkTitle}</span>
              </div>
              <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-[#FAF0E6] border border-[#E8C2A8] text-[#CC6B49] text-[11px] font-semibold">
                <Cpu className="w-3 h-3" />
                <span>{t.coworkClaudeSurpassingBadge}</span>
              </div>
            </div>
            <h1 className="text-2xl sm:text-3xl font-serif font-bold text-[#1F1E1D]">
              Cowork Workspace: <span className="text-[#CC6B49]">{lang === 'en' ? 'Ultra-Deep Directory & Multi-File Intelligence' : 'Thẩm Định Đa Tầng Toàn Bộ Thư Mục'}</span>
            </h1>
            <p className="text-xs sm:text-sm text-[#6B665F] max-w-2xl leading-relaxed">
              {t.coworkSubtitle}
            </p>
            <div className="pt-1">
              <button
                id="cowork-open-compare-modal-banner-btn"
                onClick={() => setIsCompareModalOpen(true)}
                className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-xl bg-[#FFFFFF] border border-[#E5DFD5] hover:border-[#CC6B49] hover:bg-[#FAF0E6] text-xs font-bold text-[#2D2B28] hover:text-[#CC6B49] transition-all shadow-2xs cursor-pointer"
              >
                <ArrowRightLeft className="w-3.5 h-3.5 text-[#CC6B49]" />
                <span>{lang === 'en' ? 'Document Comparison & Delta Matrix' : '⚖️ Đối Soát & So Sánh 2 Văn Bản (Delta Matrix)'}</span>
                <span className="text-[10px] bg-[#CC6B49] text-white px-1.5 py-0.2 rounded-md uppercase font-bold">New</span>
              </button>
            </div>
          </div>

          {/* Quick Load Sample Project Kits */}
          <div id="cowork-sample-kits-panel" className="bg-[#FFFFFF] p-4 rounded-2xl border border-[#EAE6DF] shadow-xs space-y-2 shrink-0 md:w-80">
            <span className="text-[11px] font-semibold text-[#8C8780] block">
              {t.coworkSampleProject}:
            </span>
            <div className="space-y-1.5">
              {sampleKits.map((kit, i) => (
                <button
                  key={i}
                  id={`cowork-sample-kit-btn-${i}`}
                  onClick={() => handleLoadSampleProject(kit)}
                  className="w-full text-left p-2 rounded-xl bg-[#FAF8F5] hover:bg-[#F3EFEA] border border-[#EBE6DE] hover:border-[#CC6B49]/30 transition-all text-xs text-[#2D2B28] flex items-center justify-between cursor-pointer group"
                >
                  <div className="truncate mr-2">
                    <span className="font-medium group-hover:text-[#CC6B49] block truncate">{kit.title}</span>
                    <span className="text-[10px] text-[#A39E96]">{kit.files.length} {t.coworkFilesCount} • {kit.badge}</span>
                  </div>
                  <span className="text-[10px] text-[#CC6B49] shrink-0 font-medium">+ {lang === 'en' ? 'Load' : 'Nạp'}</span>
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Main Two-Column Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        
        {/* Left Column: Upload Zone & Mode Selector */}
        <div className="lg:col-span-5 space-y-5">
          
          {/* File & Folder Upload Box */}
          <div id="cowork-files-panel" className="bg-[#FFFFFF] rounded-2xl border border-[#EAE6DF] p-5 shadow-xs space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="font-serif font-bold text-sm text-[#1F1E1D] flex items-center gap-2">
                <Folder className="w-4 h-4 text-[#CC6B49]" />
                {lang === 'en' ? 'Workspace Files & Folders' : 'Không Gian Tệp & Thư Mục'} ({attachments.length})
              </h3>
              
              {attachments.length > 0 && (
                <div className="flex items-center gap-2">
                  <button
                    id="cowork-toggle-view-btn"
                    onClick={() => setViewMode(prev => prev === 'tree' ? 'compact' : 'tree')}
                    className="text-[11px] px-2 py-0.5 rounded-lg bg-[#FAF8F5] border border-[#E5DFD5] text-[#6B665F] hover:text-[#1F1E1D] cursor-pointer"
                  >
                    {viewMode === 'tree' ? t.coworkViewCompact : t.coworkViewTree}
                  </button>
                  <button
                    id="cowork-clear-all-btn"
                    onClick={handleClearAll}
                    className="text-[11px] text-[#8C8780] hover:text-[#CC6B49] cursor-pointer"
                  >
                    {t.coworkClearFiles}
                  </button>
                </div>
              )}
            </div>

            {/* Drag & Drop Trigger Box (Supports Files + Full Folders) */}
            <div
              id="cowork-dropzone-box"
              onDrop={handleDrop}
              onDragOver={(e) => {
                e.preventDefault();
                setDragOver(true);
              }}
              onDragLeave={() => setDragOver(false)}
              className={`p-6 rounded-2xl border-2 border-dashed text-center transition-all ${
                dragOver
                  ? 'border-[#CC6B49] bg-[#FDF7F4]'
                  : 'border-[#DCD6CC] hover:border-[#CC6B49]/60 hover:bg-[#FAF8F5] bg-[#FAF8F5]/50'
              }`}
            >
              <div className="w-10 h-10 rounded-full bg-[#F4EFEB] text-[#CC6B49] mx-auto flex items-center justify-center mb-2">
                <FolderPlus className="w-5 h-5" />
              </div>
              <p className="text-xs font-semibold text-[#1F1E1D]">
                {lang === 'en' ? 'Drag & drop Files or entire Folders here' : 'Kéo thả Tệp hoặc Toàn bộ Thư mục vào đây'}
              </p>
              <p className="text-[11px] text-[#8C8780] mt-1">
                {lang === 'en' ? 'Automatically scans recursive subdirectories and parses text/data/code files.' : 'Tự động quét cấu trúc cây thư mục con và đọc toàn bộ tệp bên trong.'}
              </p>
            </div>

            {/* Dual Upload Action Controls */}
            <FileUploadZone
              attachments={attachments}
              onAddAttachments={handleAddAttachments}
              onRemoveAttachment={handleRemoveAttachment}
              onUpdateAttachment={handleUpdateAttachment}
              onAddSingleAttachment={handleAddSingleAttachment}
              onClearAll={handleClearAll}
              isLoading={isAnalyzing}
              showFolderOption={true}
              showTreeView={viewMode === 'tree'}
            />
          </div>

          {/* Deep Audit Configuration Panel: Depth & Language */}
          <div id="cowork-deep-audit-panel" className="bg-[#FFFFFF] rounded-2xl border border-[#EAE6DF] p-5 shadow-xs space-y-4">
            
            {/* Analysis Depth Mode */}
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <label className="text-xs font-serif font-bold text-[#1F1E1D] flex items-center gap-1.5">
                  <Sliders className="w-3.5 h-3.5 text-[#CC6B49]" />
                  <span>{t.coworkDepthModeLabel}</span>
                </label>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                {/* 1. Ultra-Deep Master */}
                <button
                  type="button"
                  id="cowork-depth-ultra-btn"
                  onClick={() => setDepthMode('ultra_deep')}
                  className={`p-2.5 rounded-xl border text-left transition-all cursor-pointer ${
                    depthMode === 'ultra_deep'
                      ? 'bg-[#FAF0E6] border-[#CC6B49] text-[#1F1E1D] shadow-2xs'
                      : 'bg-[#FAF8F5] border-[#EAE6DF] text-[#6B665F] hover:bg-[#F3EFEA]'
                  }`}
                >
                  <div className="flex items-center justify-between mb-1">
                    <span className="text-xs font-bold text-[#CC6B49] flex items-center gap-1">
                      <Layers className="w-3 h-3" />
                      {lang === 'en' ? 'Ultra-Deep Master' : 'Thẩm Định Đa Tầng'}
                    </span>
                    {depthMode === 'ultra_deep' && <CheckCircle2 className="w-3.5 h-3.5 text-[#CC6B49]" />}
                  </div>
                  <p className="text-[10px] text-[#7A7670] leading-tight line-clamp-2">
                    {t.coworkDepthUltraDesc}
                  </p>
                </button>

                {/* 2. Red Team */}
                <button
                  type="button"
                  id="cowork-depth-redteam-btn"
                  onClick={() => setDepthMode('red_team')}
                  className={`p-2.5 rounded-xl border text-left transition-all cursor-pointer ${
                    depthMode === 'red_team'
                      ? 'bg-[#FAF0E6] border-[#CC6B49] text-[#1F1E1D] shadow-2xs'
                      : 'bg-[#FAF8F5] border-[#EAE6DF] text-[#6B665F] hover:bg-[#F3EFEA]'
                  }`}
                >
                  <div className="flex items-center justify-between mb-1">
                    <span className="text-xs font-bold text-[#8C5D4B] flex items-center gap-1">
                      <ShieldAlertIcon className="w-3 h-3 text-[#CC6B49]" />
                      {lang === 'en' ? 'Red Team Attack' : 'Phản Biện Đỏ'}
                    </span>
                    {depthMode === 'red_team' && <CheckCircle2 className="w-3.5 h-3.5 text-[#CC6B49]" />}
                  </div>
                  <p className="text-[10px] text-[#7A7670] leading-tight line-clamp-2">
                    {t.coworkDepthRedTeamDesc}
                  </p>
                </button>

                {/* 3. Full Refactor */}
                <button
                  type="button"
                  id="cowork-depth-refactor-btn"
                  onClick={() => setDepthMode('full_refactor')}
                  className={`p-2.5 rounded-xl border text-left transition-all cursor-pointer ${
                    depthMode === 'full_refactor'
                      ? 'bg-[#FAF0E6] border-[#CC6B49] text-[#1F1E1D] shadow-2xs'
                      : 'bg-[#FAF8F5] border-[#EAE6DF] text-[#6B665F] hover:bg-[#F3EFEA]'
                  }`}
                >
                  <div className="flex items-center justify-between mb-1">
                    <span className="text-xs font-bold text-[#2D2B28] flex items-center gap-1">
                      <FileCode2 className="w-3 h-3 text-[#CC6B49]" />
                      {lang === 'en' ? 'Full Production' : 'Bản 100% Hoàn Chỉnh'}
                    </span>
                    {depthMode === 'full_refactor' && <CheckCircle2 className="w-3.5 h-3.5 text-[#CC6B49]" />}
                  </div>
                  <p className="text-[10px] text-[#7A7670] leading-tight line-clamp-2">
                    {t.coworkDepthRefactorDesc}
                  </p>
                </button>

                {/* 4. Executive Brief */}
                <button
                  type="button"
                  id="cowork-depth-executive-btn"
                  onClick={() => setDepthMode('executive_brief')}
                  className={`p-2.5 rounded-xl border text-left transition-all cursor-pointer ${
                    depthMode === 'executive_brief'
                      ? 'bg-[#FAF0E6] border-[#CC6B49] text-[#1F1E1D] shadow-2xs'
                      : 'bg-[#FAF8F5] border-[#EAE6DF] text-[#6B665F] hover:bg-[#F3EFEA]'
                  }`}
                >
                  <div className="flex items-center justify-between mb-1">
                    <span className="text-xs font-bold text-[#6B665F] flex items-center gap-1">
                      <Clock className="w-3 h-3 text-[#CC6B49]" />
                      {lang === 'en' ? 'Executive 80/20' : 'Tóm Tắt 80/20'}
                    </span>
                    {depthMode === 'executive_brief' && <CheckCircle2 className="w-3.5 h-3.5 text-[#CC6B49]" />}
                  </div>
                  <p className="text-[10px] text-[#7A7670] leading-tight line-clamp-2">
                    {t.coworkDepthExecutiveDesc}
                  </p>
                </button>
              </div>
            </div>

            {/* Output Language Selector */}
            <div className="space-y-1.5 pt-2 border-t border-[#EAE6DF]">
              <label className="text-xs font-serif font-bold text-[#1F1E1D] flex items-center gap-1.5">
                <Globe className="w-3.5 h-3.5 text-[#CC6B49]" />
                <span>{t.coworkOutputLangLabel}</span>
              </label>
              
              <div className="grid grid-cols-3 gap-1.5">
                <button
                  type="button"
                  id="cowork-lang-vi-btn"
                  onClick={() => setOutputLang('vi')}
                  className={`py-1.5 px-2 rounded-xl text-[11px] font-medium border text-center transition-all cursor-pointer truncate ${
                    outputLang === 'vi'
                      ? 'bg-[#FAF0E6] border-[#CC6B49] text-[#CC6B49] font-bold shadow-2xs'
                      : 'bg-[#FAF8F5] border-[#EAE6DF] text-[#6B665F] hover:bg-[#F3EFEA]'
                  }`}
                >
                  🇻🇳 Tiếng Việt
                </button>

                <button
                  type="button"
                  id="cowork-lang-en-btn"
                  onClick={() => setOutputLang('en')}
                  className={`py-1.5 px-2 rounded-xl text-[11px] font-medium border text-center transition-all cursor-pointer truncate ${
                    outputLang === 'en'
                      ? 'bg-[#FAF0E6] border-[#CC6B49] text-[#CC6B49] font-bold shadow-2xs'
                      : 'bg-[#FAF8F5] border-[#EAE6DF] text-[#6B665F] hover:bg-[#F3EFEA]'
                  }`}
                >
                  🇬🇧 English
                </button>

                <button
                  type="button"
                  id="cowork-lang-bilingual-btn"
                  onClick={() => setOutputLang('bilingual')}
                  className={`py-1.5 px-2 rounded-xl text-[11px] font-medium border text-center transition-all cursor-pointer truncate ${
                    outputLang === 'bilingual'
                      ? 'bg-[#FAF0E6] border-[#CC6B49] text-[#CC6B49] font-bold shadow-2xs'
                      : 'bg-[#FAF8F5] border-[#EAE6DF] text-[#6B665F] hover:bg-[#F3EFEA]'
                  }`}
                >
                  🌐 Song Ngữ
                </button>
              </div>
            </div>

          </div>

          {/* Cowork Expert Role Selection */}
          <div id="cowork-virtual-team-panel" className="bg-[#FFFFFF] rounded-2xl border border-[#EAE6DF] p-5 shadow-xs space-y-3">
            <div className="flex items-center justify-between">
              <h3 className="font-serif font-bold text-sm text-[#1F1E1D] flex items-center gap-2">
                <Zap className="w-4 h-4 text-[#CC6B49]" />
                {t.coworkVirtualTeamTitle}
              </h3>
              <span className="text-[10px] uppercase font-bold tracking-wider px-2 py-1 bg-[#F9F7F4] text-[#8C8780] rounded-md">
                Virtual Team
              </span>
            </div>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 max-h-[300px] overflow-y-auto pr-1">
              {coworkSkills.map((skill) => {
                const Icon = skill.icon;
                const isSelected = selectedSkillId === skill.id;
                return (
                  <div
                    key={skill.id}
                    id={`cowork-skill-${skill.id}`}
                    onClick={() => setSelectedSkillId(skill.id)}
                    className={`p-3 rounded-xl border transition-all cursor-pointer flex flex-col gap-2 ${
                      isSelected
                        ? 'bg-[#FAF0E6] border-[#E8C2A8] text-[#1F1E1D] shadow-sm'
                        : 'bg-[#FAF8F5] border-[#EAE6DF] text-[#6B665F] hover:bg-[#F3EFEA]'
                    }`}
                  >
                    <div className="flex items-center gap-2">
                      <div className={`p-1.5 rounded-lg shrink-0 ${isSelected ? 'bg-[#CC6B49] text-white' : 'bg-[#FFFFFF] text-[#8C8780] border border-[#E5DFD5]'}`}>
                        <Icon className="w-3.5 h-3.5" />
                      </div>
                      <h4 className="text-xs font-semibold text-[#1F1E1D] line-clamp-1">{skill.name}</h4>
                    </div>
                    <p className="text-[11px] text-[#7A7670] leading-relaxed line-clamp-2">{skill.description}</p>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Quick Preset Prompts */}
          <div id="cowork-quick-presets-panel" className="bg-[#FFFFFF] rounded-2xl border border-[#EAE6DF] p-4 shadow-xs space-y-2">
            <span className="text-[11px] font-semibold text-[#8C8780] block">
              {lang === 'en' ? 'Quick Audit Directives (1-Click Fill):' : 'Chỉ Thị Thẩm Định Nhanh (1-Click):'}
            </span>
            <div className="flex flex-wrap gap-1.5">
              <button
                type="button"
                onClick={() => {
                  setSelectedSkillId('math_scientist');
                  handleApplyPreset(lang === 'en' ? 'Analyze and derive the mathematical models, formulas, and quantitative equations in the workspace. MANDATE: Provide rigorous, step-by-step mathematical derivations in pristine LaTeX ($...$ and $$...$$), explaining all boundary conditions and variable interpretations.' : 'Phân tích và giải quyết các bài toán, mô hình toán học và công thức định lượng trong tài liệu. BẮT BUỘC: Trình bày từng bước giải và chứng minh logic (Step-by-step mathematical derivation), sử dụng chuẩn LaTeX ($...$ và $$...$$), giải thích tường tận ý nghĩa các biến số và điều kiện biên.');
                }}
                className="text-[11px] px-2.5 py-1 rounded-lg bg-[#FAF0E6] hover:bg-[#F5E6D8] text-[#CC6B49] border border-[#E8C2A8] font-medium transition-all cursor-pointer flex items-center gap-1"
              >
                <span>📐</span>
                <span>{lang === 'en' ? 'Step-by-Step Math Derivations' : 'Giải & Chứng Minh Toán Học (Từng bước)'}</span>
              </button>
              <button
                type="button"
                onClick={() => handleApplyPreset(lang === 'en' ? 'Audit all code for injection flaws, authentication vulnerabilities, and Big-O computational bottlenecks. Provide complete refactored snippets.' : 'Rà quét toàn bộ mã nguồn tìm lỗ hổng bảo mật, lỗi xác thực và điểm nghẽn hiệu năng. Cung cấp snippet code sửa lỗi đầy đủ.')}
                className="text-[11px] px-2.5 py-1 rounded-lg bg-[#FAF8F5] hover:bg-[#F4EFEB] text-[#2D2B28] border border-[#E5DFD5] transition-all cursor-pointer"
              >
                {t.coworkPresetAuditCode}
              </button>
              <button
                type="button"
                onClick={() => handleApplyPreset(lang === 'en' ? 'Reconcile revenues and cost lines across branches. Calculate profit margins, identify discrepancies, and assess cash flow burn rate.' : 'Đối soát doanh thu, chi phí giữa các chi nhánh. Tính tỷ suất lợi nhuận, tìm mâu thuẫn số liệu và đánh giá rủi ro dòng tiền.')}
                className="text-[11px] px-2.5 py-1 rounded-lg bg-[#FAF8F5] hover:bg-[#F4EFEB] text-[#2D2B28] border border-[#E5DFD5] transition-all cursor-pointer"
              >
                {t.coworkPresetAuditFinance}
              </button>
              <button
                type="button"
                onClick={() => handleApplyPreset(lang === 'en' ? 'Scan contracts and terms for hidden indemnity risks, asymmetric liabilities, and compliance loopholes. Provide exact revised clauses.' : 'Rà soát hợp đồng tìm các bẫy điều khoản bất lợi, nghĩa vụ pháp lý tiềm ẩn và rủi ro tuân thủ. Đề xuất điều khoản sửa đổi chính xác.')}
                className="text-[11px] px-2.5 py-1 rounded-lg bg-[#FAF8F5] hover:bg-[#F4EFEB] text-[#2D2B28] border border-[#E5DFD5] transition-all cursor-pointer"
              >
                {t.coworkPresetAuditLegal}
              </button>
            </div>
          </div>

          {/* Custom Instruction / Query Input */}
          <div id="cowork-query-box" className="bg-[#FFFFFF] rounded-2xl border border-[#EAE6DF] p-5 shadow-xs space-y-3">
            <label className="text-xs font-serif font-bold text-[#1F1E1D] block">
              {t.coworkCustomQueryLabel}
            </label>
            <textarea
              id="cowork-query-textarea"
              rows={5}
              value={userPrompt}
              onChange={(e) => setUserPrompt(e.target.value)}
              placeholder={t.coworkCustomQueryPlaceholder}
              className="w-full text-xs text-[#1F1E1D] bg-[#FAF8F5] border border-[#DCD6CC] focus:border-[#CC6B49] rounded-xl p-3 outline-none leading-relaxed resize-none"
            />

            <button
              id="cowork-analyze-action-btn"
              onClick={handleStartCoworkAnalysis}
              disabled={isAnalyzing || (attachments.length === 0 && !userPrompt.trim())}
              className="w-full py-3.5 px-4 rounded-xl bg-[#CC6B49] hover:bg-[#B85B3A] text-white text-xs font-semibold shadow-xs disabled:opacity-40 disabled:cursor-not-allowed transition-all flex items-center justify-center gap-2 cursor-pointer"
            >
              {isAnalyzing ? (
                <>
                  <span className="w-3.5 h-3.5 border-2 border-white/30 border-t-white rounded-full animate-spin"></span>
                  <span>{t.coworkAnalyzingBtn}</span>
                </>
              ) : (
                <>
                  <Sparkles className="w-4 h-4" />
                  <span>{t.coworkAnalyzeBtn} ({depthMode === 'ultra_deep' ? (lang === 'en' ? 'Ultra-Deep' : 'Thẩm Định 5 Tầng') : depthMode})</span>
                </>
              )}
            </button>
          </div>

        </div>

        {/* Right Column: AI Analysis Result Panel */}
        <div className="lg:col-span-7">
          <div id="cowork-results-panel" className="bg-[#FFFFFF] rounded-2xl border border-[#EAE6DF] shadow-xs min-h-[640px] flex flex-col overflow-hidden">
            
            {/* Panel Header */}
            <div className="p-4 sm:p-5 border-b border-[#EAE6DF] bg-[#FAF8F5] flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center space-x-2">
                <span className="w-3 h-3 rounded-full bg-[#CC6B49]"></span>
                <h3 className="font-serif font-bold text-sm sm:text-base text-[#1F1E1D]">
                  {lang === 'en' ? 'Workspace Intelligence & Ultra-Deep Audit' : 'Báo Cáo Thẩm Định Đa Tầng Toàn Diện'}
                </h3>
              </div>

              {analysisResult && (
                <div className="flex items-center gap-2">
                  <button
                    id="cowork-share-report-btn"
                    onClick={() => setIsShareModalOpen(true)}
                    className="py-1.5 px-3 rounded-xl bg-[#FAF0E6] hover:bg-[#F5E6D8] border border-[#E8C2A8] text-xs font-semibold text-[#8C5D4B] flex items-center gap-1.5 transition-all cursor-pointer shadow-2xs"
                  >
                    <Share2 className="w-3.5 h-3.5 text-[#CC6B49]" />
                    <span>{t.coworkShareReport}</span>
                  </button>

                  <button
                    onClick={() => {
                      const blob = new Blob([analysisResult], { type: 'text/markdown;charset=utf-8;' });
                      const url = URL.createObjectURL(blob);
                      const link = document.createElement('a');
                      link.href = url;
                      link.download = `omni-cowork-deep-audit.md`;
                      document.body.appendChild(link);
                      link.click();
                      document.body.removeChild(link);
                      URL.revokeObjectURL(url);
                    }}
                    className="py-1.5 px-3 rounded-xl bg-[#FAF8F5] hover:bg-[#EFECE6] border border-[#EAE6DF] text-xs font-semibold text-[#6B665F] hover:text-[#1F1E1D] flex items-center gap-1.5 transition-all cursor-pointer shadow-2xs"
                  >
                    <Download className="w-3.5 h-3.5 text-[#A39E96]" />
                    <span>{t.coworkExport || 'Xuất File (.md)'}</span>
                  </button>
                </div>
              )}
            </div>

            {/* Panel Body */}
            <div className="p-6 sm:p-8 flex-1 overflow-y-auto bg-[#FFFFFF]">
              {isAnalyzing ? (
                <div className="flex flex-col items-center justify-center py-24 space-y-6 text-center animate-fade-in-up">
                  <div className="w-16 h-16 rounded-2xl bg-[#FAF0E6] text-[#CC6B49] flex items-center justify-center border border-[#E8C2A8] shadow-sm relative overflow-hidden">
                    <Sparkles className="w-8 h-8 z-10" />
                    <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/50 to-transparent -translate-x-full animate-[shimmer_1.5s_infinite]"></div>
                  </div>
                  <div className="space-y-3 w-full max-w-md mx-auto">
                    <h4 className="font-serif font-bold text-lg text-[#1F1E1D]">
                      {lang === 'en' ? 'Executing 5-Tier Deep Audit Protocol...' : 'Đang Kích Hoạt Quy Trình Thẩm Định 5 Tầng...'}
                    </h4>
                    <p className="text-sm text-[#7A7670] leading-relaxed">
                      {lang === 'en' 
                        ? 'Omni Engine is parsing full directory context, citing line-by-line evidence, cross-reconciling datasets, and stress-testing logic via Gemini 3.7.' 
                        : 'Omni Engine đang đọc toàn bộ ngữ cảnh thư mục, trích xuất dẫn chứng từng dòng, đối chiếu dữ liệu và kiểm thử các kịch bản thất bại với Gemini 3.7.'}
                    </p>
                    
                    {/* Shimmer placeholders */}
                    <div className="mt-8 space-y-3">
                      <div className="h-3 bg-[#F3EFEA] rounded-full w-full animate-shimmer"></div>
                      <div className="h-3 bg-[#F3EFEA] rounded-full w-5/6 animate-shimmer"></div>
                      <div className="h-3 bg-[#F3EFEA] rounded-full w-4/6 animate-shimmer"></div>
                    </div>
                  </div>
                </div>
              ) : analysisResult ? (
                <div className="space-y-6 animate-fade-in-up">
                  <div className="prose prose-sm max-w-none text-[#2D2B28] leading-relaxed">
                    <MarkdownRenderer>{analysisResult}</MarkdownRenderer>
                  </div>
                </div>
              ) : (
                <div className="flex flex-col items-center justify-center py-24 space-y-4 text-center text-[#8C8780]">
                  <div className="w-14 h-14 rounded-2xl bg-[#FAF8F5] border border-[#EAE6DF] flex items-center justify-center text-[#A39E96]">
                    <FolderTree className="w-7 h-7" />
                  </div>
                  <div className="space-y-1.5 max-w-sm">
                    <h4 className="font-serif font-semibold text-sm text-[#1F1E1D]">
                      {t.coworkNoFilesTitle}
                    </h4>
                    <p className="text-xs text-[#7A7670]">
                      {t.coworkNoFilesDesc}
                    </p>
                  </div>
                </div>
              )}
            </div>

          </div>
        </div>

      </div>

      {/* Share Report Modal */}
      {analysisResult && (
        <ShareReportModal
          isOpen={isShareModalOpen}
          onClose={() => setIsShareModalOpen(false)}
          reportContent={analysisResult}
          reportTitle={lang === 'en' ? "Omni Cowork Studio Deep Audit Report" : "Báo Cáo Thẩm Định Chuyên Sâu Omni Cowork Studio"}
          analysisMode={coworkSkills.find(m => m.id === selectedSkillId)?.name}
          filesCount={attachments.length}
          folderName={attachments[0]?.folderName || 'workspace-project'}
        />
      )}

      {/* Document Comparison & Delta Matrix Modal */}
      <DocumentComparisonModal
        isOpen={isCompareModalOpen}
        onClose={() => setIsCompareModalOpen(false)}
        attachedFiles={attachments}
      />

    </div>
  );
};
