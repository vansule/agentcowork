import React, { useState, useEffect } from 'react';
import { 
  X, 
  Save, 
  FileCode, 
  FileText, 
  FileSpreadsheet, 
  Image as ImageIcon,
  Copy, 
  Check, 
  Sparkles,
  Info,
  Maximize2,
  Minimize2
} from 'lucide-react';
import { FileAttachment } from '../types';
import { useLanguage } from '../context/LanguageContext';

interface FileEditorModalProps {
  file: FileAttachment | null;
  isOpen: boolean;
  onClose: () => void;
  onSave: (updatedFile: FileAttachment) => void;
  isNewFile?: boolean;
}

export const FileEditorModal: React.FC<FileEditorModalProps> = ({
  file,
  isOpen,
  onClose,
  onSave,
  isNewFile = false,
}) => {
  const { lang } = useLanguage();
  const [fileName, setFileName] = useState('');
  const [relativePath, setRelativePath] = useState('');
  const [content, setContent] = useState('');
  const [category, setCategory] = useState<FileAttachment['category']>('code');
  const [isCopied, setIsCopied] = useState(false);
  const [isFullscreen, setIsFullscreen] = useState(false);

  useEffect(() => {
    if (file) {
      setFileName(file.name || '');
      setRelativePath(file.relativePath || file.name || '');
      setContent(file.textContent || '');
      setCategory(file.category || 'code');
    } else if (isNewFile) {
      setFileName('new_script.py');
      setRelativePath('src/new_script.py');
      setContent('');
      setCategory('code');
    }
  }, [file, isNewFile, isOpen]);

  if (!isOpen) return null;

  const handleFileNameChange = (val: string) => {
    setFileName(val);
    if (!relativePath || relativePath === fileName) {
      setRelativePath(val);
    }
    // Auto detect category by extension
    const ext = val.split('.').pop()?.toLowerCase();
    if (['py', 'ts', 'js', 'jsx', 'tsx', 'cpp', 'c', 'java', 'html', 'css', 'sql', 'sh', 'json', 'yaml', 'yml'].includes(ext || '')) {
      setCategory('code');
    } else if (['csv', 'tsv', 'xlsx', 'xls'].includes(ext || '')) {
      setCategory('data');
    } else if (['md', 'txt', 'tex', 'doc', 'docx', 'pdf'].includes(ext || '')) {
      setCategory('document');
    }
  };

  const handleSave = () => {
    const trimmedName = fileName.trim() || 'untitled_file.txt';
    const trimmedPath = relativePath.trim() || trimmedName;
    const blobSize = new Blob([content]).size;

    const updatedFile: FileAttachment = {
      name: trimmedName,
      relativePath: trimmedPath,
      folderName: trimmedPath.includes('/') ? trimmedPath.split('/')[0] : undefined,
      size: blobSize,
      textContent: content,
      category: category,
      type: category === 'code' ? 'text/plain' : category === 'data' ? 'text/csv' : 'text/markdown',
      dataUrl: file?.dataUrl,
    };

    onSave(updatedFile);
    onClose();
  };

  const handleCopy = () => {
    navigator.clipboard.writeText(content);
    setIsCopied(true);
    setTimeout(() => setIsCopied(false), 2000);
  };

  const lineCount = content.split('\n').length;
  const charCount = content.length;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-2 sm:p-4 bg-black/50 backdrop-blur-xs animate-in fade-in duration-150">
      <div 
        className={`bg-[#FFFFFF] border border-[#EAE6DF] rounded-2xl flex flex-col shadow-2xl overflow-hidden transition-all duration-200 ${
          isFullscreen 
            ? 'w-full h-full max-w-none max-h-none rounded-none' 
            : 'max-w-4xl w-full max-h-[88vh]'
        }`}
      >
        {/* Header */}
        <div className="p-3.5 sm:p-4 border-b border-[#EAE6DF] bg-[#FAF8F5] flex items-center justify-between gap-3">
          <div className="flex items-center gap-2.5 min-w-0 flex-1">
            <div className="p-2 rounded-xl bg-[#F0EBE3] text-[#CC6B49] shrink-0">
              {category === 'code' ? (
                <FileCode className="w-4 h-4" />
              ) : category === 'data' ? (
                <FileSpreadsheet className="w-4 h-4" />
              ) : (
                <FileText className="w-4 h-4" />
              )}
            </div>
            <div className="min-w-0 flex-1">
              <h3 className="font-serif font-bold text-sm text-[#1F1E1D] truncate">
                {isNewFile 
                  ? (lang === 'en' ? 'Create New Workspace File' : 'Tạo Tệp Mới Vào Không Gian Làm Việc') 
                  : (lang === 'en' ? 'Edit File Content' : 'Chỉnh Sửa Nội Dung Tệp')}
              </h3>
              <p className="text-[10.5px] text-[#8C8780] font-mono truncate">
                {lineCount} {lang === 'en' ? 'lines' : 'dòng'} • {charCount} {lang === 'en' ? 'characters' : 'ký tự'}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-1.5 shrink-0">
            <button
              type="button"
              onClick={() => setIsFullscreen(!isFullscreen)}
              className="p-1.5 rounded-lg text-[#8C8780] hover:text-[#1F1E1D] hover:bg-[#EFECE6] transition-colors cursor-pointer hidden sm:flex"
              title={isFullscreen ? 'Thu nhỏ' : 'Toàn màn hình'}
            >
              {isFullscreen ? <Minimize2 className="w-4 h-4" /> : <Maximize2 className="w-4 h-4" />}
            </button>
            <button
              type="button"
              onClick={onClose}
              className="p-1.5 rounded-lg text-[#8C8780] hover:text-[#1F1E1D] hover:bg-[#EFECE6] transition-colors cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Path and Metadata inputs */}
        <div className="px-4 py-2.5 bg-[#FAF8F5]/60 border-b border-[#F0EBE3] flex flex-wrap items-center gap-2 text-xs">
          <div className="flex-1 min-w-[180px]">
            <label className="block text-[10px] uppercase font-semibold text-[#8C8780] mb-0.5">
              {lang === 'en' ? 'File Name' : 'Tên tệp'}
            </label>
            <input
              type="text"
              value={fileName}
              onChange={(e) => handleFileNameChange(e.target.value)}
              placeholder="e.g. model.py, data.csv"
              className="w-full px-2.5 py-1 text-xs font-mono bg-white border border-[#E5DFD5] rounded-lg focus:border-[#CC6B49] outline-none text-[#1F1E1D]"
            />
          </div>

          <div className="flex-1 min-w-[200px]">
            <label className="block text-[10px] uppercase font-semibold text-[#8C8780] mb-0.5">
              {lang === 'en' ? 'Relative Path / Folder' : 'Đường dẫn thư mục'}
            </label>
            <input
              type="text"
              value={relativePath}
              onChange={(e) => setRelativePath(e.target.value)}
              placeholder="e.g. src/models/model.py"
              className="w-full px-2.5 py-1 text-xs font-mono bg-white border border-[#E5DFD5] rounded-lg focus:border-[#CC6B49] outline-none text-[#1F1E1D]"
            />
          </div>

          <div className="w-auto">
            <label className="block text-[10px] uppercase font-semibold text-[#8C8780] mb-0.5">
              {lang === 'en' ? 'Category' : 'Phân loại'}
            </label>
            <select
              value={category}
              onChange={(e) => setCategory(e.target.value as FileAttachment['category'])}
              className="px-2.5 py-1 text-xs bg-white border border-[#E5DFD5] rounded-lg focus:border-[#CC6B49] outline-none text-[#1F1E1D] cursor-pointer"
            >
              <option value="code">Source Code</option>
              <option value="data">Data / Matrix</option>
              <option value="document">Document / LaTeX</option>
              <option value="other">Other</option>
            </select>
          </div>
        </div>

        {/* Editor Body */}
        <div className="flex-1 p-3 sm:p-4 flex flex-col bg-[#FFFFFF] min-h-[300px] overflow-hidden">
          <div className="flex items-center justify-between mb-2">
            <span className="text-[11px] font-medium text-[#6B665F] flex items-center gap-1.5">
              <Sparkles className="w-3 h-3 text-[#CC6B49]" />
              {lang === 'en' ? 'Direct Code & Text Editor' : 'Trình soạn thảo trực tiếp'}
            </span>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={handleCopy}
                className="flex items-center gap-1 px-2 py-1 rounded-md text-[11px] font-medium text-[#6B665F] hover:text-[#1F1E1D] hover:bg-[#FAF8F5] border border-[#EAE6DF] transition-colors cursor-pointer"
              >
                {isCopied ? <Check className="w-3 h-3 text-emerald-600" /> : <Copy className="w-3 h-3" />}
                {isCopied ? (lang === 'en' ? 'Copied' : 'Đã chép') : (lang === 'en' ? 'Copy Content' : 'Sao chép')}
              </button>
            </div>
          </div>

          <div className="flex-1 relative flex">
            <textarea
              value={content}
              onChange={(e) => setContent(e.target.value)}
              placeholder={lang === 'en' ? 'Paste or write code, formulas, CSV data, or Markdown here...' : 'Dán hoặc viết mã nguồn, công thức LaTeX, dữ liệu CSV hoặc tài liệu tại đây...'}
              className="w-full h-full min-h-[260px] p-3 text-xs sm:text-[13px] font-mono leading-relaxed bg-[#FAF8F5] border border-[#E5DFD5] rounded-xl focus:border-[#CC6B49] focus:ring-1 focus:ring-[#CC6B49]/20 outline-none text-[#1F1E1D] resize-none overflow-y-auto"
              spellCheck={false}
            />
          </div>
        </div>

        {/* Footer */}
        <div className="p-3 sm:p-4 border-t border-[#EAE6DF] bg-[#FAF8F5] flex items-center justify-between gap-2">
          <div className="flex items-center gap-1 text-[11px] text-[#8C8780]">
            <Info className="w-3.5 h-3.5 text-[#A39E96]" />
            <span>
              {lang === 'en' 
                ? 'File updates immediately sync to the Workspace Multi-File Tree' 
                : 'Tệp lưu sẽ đồng bộ ngay lập tức vào Cây Dự Án'}
            </span>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={onClose}
              className="px-3.5 py-1.5 rounded-xl border border-[#E5DFD5] text-[#6B665F] hover:text-[#1F1E1D] hover:bg-[#EFECE6] text-xs font-medium transition-colors cursor-pointer"
            >
              {lang === 'en' ? 'Cancel' : 'Hủy'}
            </button>
            <button
              type="button"
              onClick={handleSave}
              className="flex items-center gap-1.5 px-4 py-1.5 rounded-xl bg-[#CC6B49] hover:bg-[#B85B3A] text-white text-xs font-semibold shadow-xs transition-colors cursor-pointer"
            >
              <Save className="w-3.5 h-3.5" />
              {isNewFile 
                ? (lang === 'en' ? 'Add to Workspace' : 'Thêm vào Workspace') 
                : (lang === 'en' ? 'Save Changes' : 'Lưu Thay Đổi')}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
