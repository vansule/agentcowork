import React, { useState } from 'react';
import { 
  Folder, 
  FolderOpen, 
  FileText, 
  FileCode, 
  FileSpreadsheet, 
  Image as ImageIcon, 
  ChevronRight, 
  ChevronDown, 
  X, 
  Eye, 
  Code, 
  Layers, 
  Sparkles,
  Search,
  Filter,
  Edit3,
  FilePlus,
  Copy,
  Check
} from 'lucide-react';
import { FileAttachment } from '../types';
import { FileEditorModal } from './FileEditorModal';
import { useLanguage } from '../context/LanguageContext';

interface WorkspaceTreeExplorerProps {
  attachments: FileAttachment[];
  onRemoveAttachment: (index: number) => void;
  onUpdateAttachment?: (index: number, updatedFile: FileAttachment) => void;
  onAddAttachment?: (newFile: FileAttachment) => void;
  onClearAll?: () => void;
  isLoading?: boolean;
}

interface TreeNode {
  name: string;
  fullPath: string;
  isFolder: boolean;
  fileIndex?: number;
  attachment?: FileAttachment;
  children?: { [key: string]: TreeNode };
}

export const WorkspaceTreeExplorer: React.FC<WorkspaceTreeExplorerProps> = ({
  attachments,
  onRemoveAttachment,
  onUpdateAttachment,
  onAddAttachment,
  onClearAll,
  isLoading = false,
}) => {
  const { lang } = useLanguage();
  const [collapsedFolders, setCollapsedFolders] = useState<{ [path: string]: boolean }>({});
  const [previewFile, setPreviewFile] = useState<FileAttachment | null>(null);
  const [editingFile, setEditingFile] = useState<{ file: FileAttachment; index: number } | null>(null);
  const [isCreatingNewFile, setIsCreatingNewFile] = useState(false);
  const [searchFilter, setSearchFilter] = useState('');
  const [categoryFilter, setCategoryFilter] = useState<string>('all');
  const [extFilter, setExtFilter] = useState<string>('all');
  const [searchInContent, setSearchInContent] = useState(false);

  if (attachments.length === 0) return null;

  // Extract unique file extensions
  const uniqueExtensions = Array.from(
    new Set(
      attachments
        .map((att) => {
          const parts = att.name.split('.');
          return parts.length > 1 ? `.${parts.pop()!.toLowerCase()}` : '';
        })
        .filter(Boolean)
    )
  ).slice(0, 6);

  // Build tree from relative paths or folderName
  const rootNode: TreeNode = {
    name: 'root',
    fullPath: '',
    isFolder: true,
    children: {},
  };

  attachments.forEach((att, index) => {
    // Apply search filter (name, path, or deep content search)
    if (searchFilter) {
      const q = searchFilter.toLowerCase();
      const matchName = att.name.toLowerCase().includes(q);
      const matchPath = att.relativePath?.toLowerCase().includes(q);
      const matchContent = searchInContent && (att.textContent?.toLowerCase().includes(q) || false);
      if (!matchName && !matchPath && !matchContent) {
        return;
      }
    }

    if (categoryFilter !== 'all' && att.category !== categoryFilter) {
      return;
    }
    if (extFilter !== 'all') {
      const ext = `.${att.name.split('.').pop()?.toLowerCase()}`;
      if (ext !== extFilter) return;
    }

    const path = att.relativePath || (att.folderName ? `${att.folderName}/${att.name}` : att.name);
    const parts = path.split('/').filter(Boolean);

    let currentNode = rootNode;
    let accumulatedPath = '';

    for (let i = 0; i < parts.length; i++) {
      const part = parts[i];
      accumulatedPath = accumulatedPath ? `${accumulatedPath}/${part}` : part;
      const isLast = i === parts.length - 1;

      if (!currentNode.children) {
        currentNode.children = {};
      }

      if (isLast) {
        currentNode.children[part] = {
          name: part,
          fullPath: accumulatedPath,
          isFolder: false,
          fileIndex: index,
          attachment: att,
        };
      } else {
        if (!currentNode.children[part]) {
          currentNode.children[part] = {
            name: part,
            fullPath: accumulatedPath,
            isFolder: true,
            children: {},
          };
        }
        currentNode = currentNode.children[part];
      }
    }
  });

  const toggleFolder = (path: string) => {
    setCollapsedFolders(prev => ({
      ...prev,
      [path]: !prev[path],
    }));
  };

  const getFileIcon = (att?: FileAttachment) => {
    if (!att) return <FileText className="w-3.5 h-3.5 text-[#CC6B49]" />;
    if (att.category === 'image') return <ImageIcon className="w-3.5 h-3.5 text-amber-600" />;
    if (att.category === 'data') return <FileSpreadsheet className="w-3.5 h-3.5 text-emerald-600" />;
    if (att.category === 'code') return <FileCode className="w-3.5 h-3.5 text-blue-600" />;
    return <FileText className="w-3.5 h-3.5 text-[#CC6B49]" />;
  };

  const formatFileSize = (bytes: number) => {
    if (bytes < 1024) return `${bytes} B`;
    if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
    return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
  };

  // Render tree node recursively
  const renderNode = (node: TreeNode, depth: number = 0): React.ReactNode => {
    if (!node.children) return null;

    const entries = Object.values(node.children).sort((a, b) => {
      // Folders first, then files alphabetically
      if (a.isFolder && !b.isFolder) return -1;
      if (!a.isFolder && b.isFolder) return 1;
      return a.name.localeCompare(b.name);
    });

    return (
      <div className="space-y-0.5">
        {entries.map((child) => {
          if (child.isFolder) {
            const isCollapsed = !!collapsedFolders[child.fullPath];
            return (
              <div key={child.fullPath} className="text-xs">
                <div
                  onClick={() => toggleFolder(child.fullPath)}
                  style={{ paddingLeft: `${depth * 14 + 6}px` }}
                  className="flex items-center gap-1.5 py-1 px-2 rounded-lg hover:bg-[#FAF8F5] cursor-pointer text-[#4A4640] hover:text-[#1F1E1D] select-none group"
                >
                  <span className="text-[#A39E96] group-hover:text-[#CC6B49] transition-colors">
                    {isCollapsed ? <ChevronRight className="w-3.5 h-3.5" /> : <ChevronDown className="w-3.5 h-3.5" />}
                  </span>
                  {isCollapsed ? (
                    <Folder className="w-3.5 h-3.5 text-[#D4A373]" />
                  ) : (
                    <FolderOpen className="w-3.5 h-3.5 text-[#CC6B49]" />
                  )}
                  <span className="font-semibold truncate text-[11.5px]">{child.name}</span>
                </div>
                {!isCollapsed && renderNode(child, depth + 1)}
              </div>
            );
          }

          // File item
          return (
            <div
              key={child.fullPath}
              style={{ paddingLeft: `${depth * 14 + 20}px` }}
              className="flex items-center justify-between py-1 px-2 rounded-lg hover:bg-[#FAF8F5] text-xs text-[#2D2B28] group transition-colors"
            >
              <div 
                className="flex items-center gap-2 min-w-0 flex-1 cursor-pointer"
                onClick={() => child.attachment && setPreviewFile(child.attachment)}
              >
                {getFileIcon(child.attachment)}
                <span className="truncate text-[11.5px] font-medium group-hover:text-[#CC6B49] transition-colors">
                  {child.name}
                </span>
                {child.attachment?.category && (
                  <span className="text-[9px] px-1.5 py-0.2 rounded-full bg-[#FAF8F5] border border-[#E5DFD5] text-[#8C8780] uppercase tracking-wider shrink-0">
                    {child.attachment.category}
                  </span>
                )}
              </div>

              <div className="flex items-center gap-1 shrink-0 ml-2">
                <span className="text-[10px] text-[#A39E96] font-mono mr-1">
                  {child.attachment ? formatFileSize(child.attachment.size) : ''}
                </span>

                {/* Edit file button */}
                {child.attachment && child.fileIndex !== undefined && onUpdateAttachment && (
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      setEditingFile({ file: child.attachment!, index: child.fileIndex! });
                    }}
                    className="p-1 rounded-md text-[#A39E96] hover:text-[#CC6B49] hover:bg-[#F3EFEA] transition-colors opacity-0 group-hover:opacity-100 cursor-pointer"
                    title={lang === 'en' ? "Edit file content" : "Chỉnh sửa nội dung tệp"}
                  >
                    <Edit3 className="w-3 h-3" />
                  </button>
                )}

                <button
                  type="button"
                  onClick={() => child.attachment && setPreviewFile(child.attachment)}
                  className="p-1 rounded-md text-[#A39E96] hover:text-[#CC6B49] hover:bg-[#F3EFEA] transition-colors opacity-0 group-hover:opacity-100 cursor-pointer"
                  title={lang === 'en' ? "Preview file content" : "Xem trước nội dung"}
                >
                  <Eye className="w-3 h-3" />
                </button>

                {!isLoading && child.fileIndex !== undefined && (
                  <button
                    type="button"
                    onClick={() => onRemoveAttachment(child.fileIndex!)}
                    className="p-1 rounded-md text-[#A39E96] hover:text-[#B85B3A] hover:bg-[#F3EFEA] transition-colors opacity-0 group-hover:opacity-100 cursor-pointer"
                    title={lang === 'en' ? "Remove file from workspace" : "Xóa tệp khỏi không gian làm việc"}
                  >
                    <X className="w-3 h-3" />
                  </button>
                )}
              </div>
            </div>
          );
        })}
      </div>
    );
  };

  const totalBytes = attachments.reduce((acc, a) => acc + a.size, 0);
  const totalChars = attachments.reduce((acc, a) => acc + (a.textContent?.length || 0), 0);
  const codeFilesCount = attachments.filter(a => a.category === 'code').length;
  const docFilesCount = attachments.filter(a => a.category === 'document').length;
  const dataFilesCount = attachments.filter(a => a.category === 'data').length;

  return (
    <div className="bg-[#FFFFFF] border border-[#EAE6DF] rounded-2xl p-4 shadow-2xs space-y-3">
      {/* Header with stats & actions */}
      <div className="flex items-center justify-between pb-2 border-b border-[#F0EBE3]">
        <div className="flex items-center gap-2">
          <Layers className="w-4 h-4 text-[#CC6B49]" />
          <span className="font-serif font-bold text-xs text-[#1F1E1D]">
            {lang === 'en' ? `Project File Tree (${attachments.length} files)` : `Cây Dữ Liệu Dự Án (${attachments.length} tệp)`}
          </span>
        </div>
        <div className="flex items-center gap-2 text-[10px] text-[#8C8780]">
          <span className="font-mono">{formatFileSize(totalBytes)}</span>
          {totalChars > 0 && <span>• {totalChars.toLocaleString()} {lang === 'en' ? 'chars' : 'ký tự'}</span>}
          
          {/* New file button */}
          {onAddAttachment && (
            <button
              type="button"
              onClick={() => setIsCreatingNewFile(true)}
              className="flex items-center gap-1 px-2 py-0.5 rounded-md bg-[#FAF8F5] border border-[#E5DFD5] text-[#CC6B49] hover:bg-[#F3EFEA] font-medium ml-1 cursor-pointer transition-colors"
            >
              <FilePlus className="w-3 h-3" />
              {lang === 'en' ? 'New File' : 'Tạo tệp'}
            </button>
          )}

          {onClearAll && (
            <button
              onClick={onClearAll}
              className="text-[#8C8780] hover:text-[#CC6B49] font-medium ml-1 cursor-pointer"
            >
              {lang === 'en' ? 'Clear All' : 'Xóa hết'}
            </button>
          )}
        </div>
      </div>

      {/* Filter and Search Bar */}
      <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2">
        <div className="relative flex-1">
          <Search className="w-3 h-3 text-[#A39E96] absolute left-2.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            placeholder={
              searchInContent 
                ? (lang === 'en' ? "Full-text search in code & file contents..." : "Tìm kiếm toàn văn mã nguồn & nội dung...")
                : (lang === 'en' ? "Filter file name or folder path..." : "Lọc tên tệp hoặc đường dẫn thư mục...")
            }
            value={searchFilter}
            onChange={(e) => setSearchFilter(e.target.value)}
            className="w-full pl-7 pr-2 py-1 text-[11px] bg-[#FAF8F5] border border-[#E5DFD5] rounded-lg outline-none focus:border-[#CC6B49] text-[#1F1E1D]"
          />
        </div>

        {/* Search in content toggle */}
        <button
          type="button"
          onClick={() => setSearchInContent(!searchInContent)}
          className={`px-2 py-1 rounded-lg text-[10px] font-medium transition-colors cursor-pointer shrink-0 flex items-center gap-1 border ${
            searchInContent 
              ? 'bg-[#CC6B49]/10 text-[#CC6B49] border-[#CC6B49]/30 font-semibold' 
              : 'bg-[#FAF8F5] text-[#7A7670] border-[#E5DFD5] hover:bg-[#F3EFEA]'
          }`}
          title={lang === 'en' ? "Toggle deep full-text search inside all code/text files" : "Bật để tìm kiếm từ khóa bên trong nội dung các tệp code/văn bản"}
        >
          <Code className="w-3 h-3" />
          {searchInContent 
            ? (lang === 'en' ? 'Full-Text: ON' : 'Tìm toàn văn: Bật') 
            : (lang === 'en' ? 'Deep Search' : 'Tìm trong file')}
        </button>

        {/* Quick category tags */}
        <div className="flex items-center gap-1 shrink-0 overflow-x-auto">
          <button
            onClick={() => { setCategoryFilter('all'); setExtFilter('all'); }}
            className={`px-2 py-1 rounded-md text-[10px] font-medium transition-colors cursor-pointer ${
              categoryFilter === 'all' && extFilter === 'all'
                ? 'bg-[#CC6B49] text-white'
                : 'bg-[#FAF8F5] text-[#6B665F] hover:bg-[#F3EFEA]'
            }`}
          >
            {lang === 'en' ? 'All' : 'Tất cả'}
          </button>
          {codeFilesCount > 0 && (
            <button
              onClick={() => { setCategoryFilter('code'); setExtFilter('all'); }}
              className={`px-2 py-1 rounded-md text-[10px] font-medium transition-colors cursor-pointer ${
                categoryFilter === 'code'
                  ? 'bg-blue-600 text-white'
                  : 'bg-[#FAF8F5] text-[#6B665F] hover:bg-[#F3EFEA]'
              }`}
            >
              Code ({codeFilesCount})
            </button>
          )}
          {dataFilesCount > 0 && (
            <button
              onClick={() => { setCategoryFilter('data'); setExtFilter('all'); }}
              className={`px-2 py-1 rounded-md text-[10px] font-medium transition-colors cursor-pointer ${
                categoryFilter === 'data'
                  ? 'bg-emerald-600 text-white'
                  : 'bg-[#FAF8F5] text-[#6B665F] hover:bg-[#F3EFEA]'
              }`}
            >
              Data ({dataFilesCount})
            </button>
          )}
          {docFilesCount > 0 && (
            <button
              onClick={() => { setCategoryFilter('document'); setExtFilter('all'); }}
              className={`px-2 py-1 rounded-md text-[10px] font-medium transition-colors cursor-pointer ${
                categoryFilter === 'document'
                  ? 'bg-[#8C5D4B] text-white'
                  : 'bg-[#FAF8F5] text-[#6B665F] hover:bg-[#F3EFEA]'
              }`}
            >
              Docs ({docFilesCount})
            </button>
          )}
        </div>
      </div>

      {/* Optional extension pills if multiple extensions exist */}
      {uniqueExtensions.length > 1 && (
        <div className="flex items-center gap-1.5 overflow-x-auto pb-1 text-[10px] text-[#7A7670]">
          <span className="text-[10px] text-[#A39E96] font-medium shrink-0">
            {lang === 'en' ? 'Ext:' : 'Định dạng:'}
          </span>
          {uniqueExtensions.map((ext) => (
            <button
              key={ext}
              onClick={() => {
                setExtFilter(prev => prev === ext ? 'all' : ext);
                setCategoryFilter('all');
              }}
              className={`px-1.5 py-0.5 rounded text-[10px] font-mono transition-all cursor-pointer ${
                extFilter === ext
                  ? 'bg-[#1F1E1D] text-white font-semibold'
                  : 'bg-[#FAF8F5] hover:bg-[#F0EBE3] text-[#5A554E] border border-[#E5DFD5]'
              }`}
            >
              {ext}
            </button>
          ))}
        </div>
      )}

      {/* Tree Content Container */}
      <div className="max-h-60 overflow-y-auto pr-1 border border-[#F0EBE3] rounded-xl p-2 bg-[#FCFBF9] divide-y divide-transparent">
        {renderNode(rootNode)}
      </div>

      {/* File Content Preview Modal */}
      {previewFile && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/40 backdrop-blur-xs animate-in fade-in duration-150">
          <div className="bg-[#FFFFFF] border border-[#EAE6DF] rounded-2xl max-w-2xl w-full max-h-[80vh] flex flex-col shadow-xl overflow-hidden">
            {/* Modal Header */}
            <div className="p-4 border-b border-[#EAE6DF] bg-[#FAF8F5] flex items-center justify-between">
              <div className="flex items-center gap-2 min-w-0">
                {getFileIcon(previewFile)}
                <div className="min-w-0">
                  <h4 className="font-semibold text-xs sm:text-sm text-[#1F1E1D] truncate">
                    {previewFile.relativePath || previewFile.name}
                  </h4>
                  <p className="text-[10px] text-[#8C8780]">
                    {formatFileSize(previewFile.size)} • {previewFile.type || 'plain text'}
                  </p>
                </div>
              </div>
              <button
                onClick={() => setPreviewFile(null)}
                className="p-1.5 rounded-lg text-[#8C8780] hover:text-[#1F1E1D] hover:bg-[#EFECE6] transition-colors cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Modal Body */}
            <div className="p-4 overflow-y-auto flex-1 bg-[#FFFFFF]">
              {previewFile.category === 'image' && previewFile.dataUrl ? (
                <div className="flex justify-center p-4">
                  <img
                    src={previewFile.dataUrl}
                    alt={previewFile.name}
                    className="max-h-96 rounded-xl object-contain border border-[#E5DFD5]"
                  />
                </div>
              ) : previewFile.textContent ? (
                <pre className="text-xs font-mono text-[#2D2B28] bg-[#FAF8F5] p-3 rounded-xl border border-[#E5DFD5] overflow-x-auto whitespace-pre-wrap leading-relaxed max-h-[50vh]">
                  {previewFile.textContent}
                </pre>
              ) : (
                <div className="text-center py-10 text-xs text-[#8C8780]">
                  {lang === 'en' 
                    ? 'Binary file or PDF document attached as encoded payload.' 
                    : 'Tệp nhị phân hoặc tài liệu PDF được đính kèm dưới dạng mã hóa dữ liệu.'}
                </div>
              )}
            </div>

            {/* Modal Footer */}
            <div className="p-3 border-t border-[#EAE6DF] bg-[#FAF8F5] flex justify-end gap-2">
              <button
                onClick={() => setPreviewFile(null)}
                className="px-4 py-1.5 rounded-xl bg-[#CC6B49] text-white text-xs font-medium hover:bg-[#B85B3A] transition-colors cursor-pointer"
              >
                {lang === 'en' ? 'Close' : 'Đóng'}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Direct File Editor Modal (Edit existing file) */}
      {editingFile && (
        <FileEditorModal
          isOpen={true}
          file={editingFile.file}
          onClose={() => setEditingFile(null)}
          onSave={(updated) => {
            if (onUpdateAttachment) {
              onUpdateAttachment(editingFile.index, updated);
            }
          }}
        />
      )}

      {/* Direct File Editor Modal (Create new file) */}
      {isCreatingNewFile && (
        <FileEditorModal
          isOpen={true}
          file={null}
          isNewFile={true}
          onClose={() => setIsCreatingNewFile(false)}
          onSave={(newFile) => {
            if (onAddAttachment) {
              onAddAttachment(newFile);
            }
          }}
        />
      )}
    </div>
  );
};
