import React, { useRef, useState } from 'react';
import { 
  Paperclip, 
  FileText, 
  Folder,
  FolderPlus,
  Image as ImageIcon, 
  Code, 
  Table, 
  X, 
  UploadCloud, 
  Sparkles,
  FileCode,
  FileSpreadsheet,
  Layers,
  CheckCircle2,
  AlertCircle
} from 'lucide-react';
import { FileAttachment } from '../types';
import { WorkspaceTreeExplorer } from './WorkspaceTreeExplorer';
import { useLanguage } from '../context/LanguageContext';

interface FileUploadZoneProps {
  attachments: FileAttachment[];
  onAddAttachments: (files: FileAttachment[]) => void;
  onRemoveAttachment: (index: number) => void;
  onUpdateAttachment?: (index: number, updatedFile: FileAttachment) => void;
  onAddSingleAttachment?: (newFile: FileAttachment) => void;
  onClearAll?: () => void;
  isLoading?: boolean;
  inputId?: string;
  showFolderOption?: boolean;
  showTreeView?: boolean;
}

// Common directories and binary patterns to ignore when uploading a folder
const IGNORE_PATTERNS = [
  'node_modules',
  '.git',
  '.next',
  '.nuxt',
  'dist',
  'build',
  '.DS_Store',
  'Thumbs.db',
  '__pycache__',
  '.venv',
  'venv',
  '.idea',
  '.vscode',
  'package-lock.json',
  'yarn.lock',
  'pnpm-lock.yaml',
  'bun.lockb',
  'bun.lock',
];

export const FileUploadZone: React.FC<FileUploadZoneProps> = ({
  attachments,
  onAddAttachments,
  onRemoveAttachment,
  onUpdateAttachment,
  onAddSingleAttachment,
  onClearAll,
  isLoading = false,
  inputId = 'cowork-file-input',
  showFolderOption = true,
  showTreeView = false,
}) => {
  const { lang, t } = useLanguage();
  const fileInputRef = useRef<HTMLInputElement>(null);
  const folderInputRef = useRef<HTMLInputElement>(null);
  const [isReadingFolder, setIsReadingFolder] = useState(false);
  const [uploadNotification, setUploadNotification] = useState<string | null>(null);

  const notify = (msg: string) => {
    setUploadNotification(msg);
    setTimeout(() => setUploadNotification(null), 4000);
  };

  const processSingleFile = async (
    file: File, 
    relativePath?: string, 
    folderName?: string
  ): Promise<FileAttachment | null> => {
    // Ignore hidden files or junk
    const checkPath = relativePath || file.name;
    if (IGNORE_PATTERNS.some(pat => checkPath.includes(`/${pat}/`) || checkPath.startsWith(`${pat}/`) || checkPath === pat)) {
      return null;
    }

    if (file.size > 20 * 1024 * 1024) {
      return null;
    }

    const mimeType = file.type || 'application/octet-stream';
    const name = file.name;
    const size = file.size;

    let category: FileAttachment['category'] = 'document';
    if (mimeType.startsWith('image/')) category = 'image';
    else if (name.endsWith('.csv') || name.endsWith('.tsv') || name.endsWith('.xlsx') || name.endsWith('.xls')) category = 'data';
    else if (
      name.endsWith('.js') || 
      name.endsWith('.ts') || 
      name.endsWith('.tsx') || 
      name.endsWith('.jsx') || 
      name.endsWith('.py') || 
      name.endsWith('.html') || 
      name.endsWith('.css') || 
      name.endsWith('.json') || 
      name.endsWith('.sql') ||
      name.endsWith('.sh') ||
      name.endsWith('.yml') ||
      name.endsWith('.yaml') ||
      name.endsWith('.go') ||
      name.endsWith('.rs') ||
      name.endsWith('.java') ||
      name.endsWith('.cpp') ||
      name.endsWith('.c') ||
      name.endsWith('.env.example')
    ) category = 'code';

    if (mimeType.startsWith('image/')) {
      const dataUrl = await new Promise<string>((resolve) => {
        const reader = new FileReader();
        reader.onload = (e) => resolve(e.target?.result as string);
        reader.readAsDataURL(file);
      });
      return { name, type: mimeType, size, dataUrl, category, relativePath, folderName };
    } else if (
      mimeType.startsWith('text/') || 
      name.endsWith('.txt') || 
      name.endsWith('.md') || 
      name.endsWith('.csv') || 
      name.endsWith('.tsv') || 
      name.endsWith('.json') ||
      name.endsWith('.js') ||
      name.endsWith('.ts') ||
      name.endsWith('.tsx') ||
      name.endsWith('.jsx') ||
      name.endsWith('.py') ||
      name.endsWith('.html') ||
      name.endsWith('.css') ||
      name.endsWith('.sql') ||
      name.endsWith('.sh') ||
      name.endsWith('.yml') ||
      name.endsWith('.yaml') ||
      name.endsWith('.go') ||
      name.endsWith('.rs') ||
      name.endsWith('.java') ||
      name.endsWith('.cpp') ||
      name.endsWith('.c') ||
      name.endsWith('.xml')
    ) {
      const textContent = await new Promise<string>((resolve) => {
        const reader = new FileReader();
        reader.onload = (e) => resolve(e.target?.result as string);
        reader.readAsText(file, 'UTF-8');
      });
      return { name, type: mimeType, size, textContent, category, relativePath, folderName };
    } else {
      // PDF or binary documents
      const dataUrl = await new Promise<string>((resolve) => {
        const reader = new FileReader();
        reader.onload = (e) => resolve(e.target?.result as string);
        reader.readAsDataURL(file);
      });
      return { name, type: mimeType, size, dataUrl, category, relativePath, folderName };
    }
  };

  const processFileList = async (files: FileList | File[]) => {
    setIsReadingFolder(true);
    const newAttachments: FileAttachment[] = [];

    for (let i = 0; i < files.length; i++) {
      const file = files[i];
      // File.webkitRelativePath is populated when folder input is used
      const webkitPath = (file as any).webkitRelativePath as string | undefined;
      const rootFolder = webkitPath ? webkitPath.split('/')[0] : undefined;

      const att = await processSingleFile(file, webkitPath, rootFolder);
      if (att) {
        newAttachments.push(att);
      }
    }

    setIsReadingFolder(false);
    if (newAttachments.length > 0) {
      onAddAttachments(newAttachments);
      notify(`Đã nạp thành công ${newAttachments.length} tệp tin vào không gian Cowork.`);
    }
  };

  // HTML5 Drag & Drop Recursive Entry Traverser
  const traverseDirectoryEntry = async (
    entry: any, 
    path = '', 
    collectedFiles: FileAttachment[], 
    rootFolderName?: string
  ) => {
    if (IGNORE_PATTERNS.some(pat => entry.name === pat)) {
      return;
    }

    if (entry.isFile) {
      const file: File = await new Promise((resolve, reject) => entry.file(resolve, reject));
      const fullPath = path ? `${path}/${file.name}` : file.name;
      const att = await processSingleFile(file, fullPath, rootFolderName);
      if (att) {
        collectedFiles.push(att);
      }
    } else if (entry.isDirectory) {
      const currentRoot = rootFolderName || entry.name;
      const dirReader = entry.createReader();
      const entries: any[] = await new Promise((resolve, reject) => {
        dirReader.readEntries(resolve, reject);
      });

      for (const childEntry of entries) {
        const nextPath = path ? `${path}/${entry.name}` : entry.name;
        await traverseDirectoryEntry(childEntry, nextPath, collectedFiles, currentRoot);
      }
    }
  };

  const handleFolderChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files.length > 0) {
      processFileList(e.target.files);
      if (folderInputRef.current) folderInputRef.current.value = '';
    }
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files.length > 0) {
      processFileList(e.target.files);
      if (fileInputRef.current) fileInputRef.current.value = '';
    }
  };

  const getFileIcon = (att: FileAttachment) => {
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

  return (
    <div className="space-y-3">
      {/* Hidden standard file input */}
      <input
        ref={fileInputRef}
        type="file"
        multiple
        accept=".txt,.md,.pdf,.csv,.tsv,.json,.js,.ts,.tsx,.jsx,.py,.html,.css,.sql,.sh,.yml,.yaml,image/*"
        onChange={handleFileChange}
        className="hidden"
        id={inputId}
      />

      {/* Hidden folder input (webkitdirectory) */}
      <input
        ref={folderInputRef}
        type="file"
        multiple
        // @ts-ignore
        webkitdirectory="true"
        directory="true"
        onChange={handleFolderChange}
        className="hidden"
        id={`${inputId}-folder`}
      />

      {/* Loading state indicator */}
      {isReadingFolder && (
        <div className="p-3 bg-[#FAF0E6] border border-[#E8C2A8] rounded-xl flex items-center gap-2 text-xs text-[#8C5D4B] animate-pulse">
          <span className="w-3.5 h-3.5 border-2 border-[#CC6B49] border-t-transparent rounded-full animate-spin"></span>
          <span>{lang === 'en' ? 'Scanning & syncing project folder hierarchy...' : 'Đang quét và đồng bộ cấu trúc thư mục dự án...'}</span>
        </div>
      )}

      {/* Notification banner */}
      {uploadNotification && (
        <div className="p-2.5 bg-emerald-50 border border-emerald-200 rounded-xl flex items-center gap-2 text-xs text-emerald-800 animate-in fade-in duration-150">
          <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
          <span>{uploadNotification}</span>
        </div>
      )}

      {/* Action Buttons for Files and Folders (if showFolderOption enabled) */}
      {showFolderOption && (
        <div className="grid grid-cols-2 gap-2">
          <button
            type="button"
            id="cowork-add-files-btn"
            onClick={() => fileInputRef.current?.click()}
            disabled={isLoading || isReadingFolder}
            className="py-2.5 px-3 rounded-xl bg-[#FFFFFF] hover:bg-[#FAF8F5] border border-[#DCD6CC] hover:border-[#CC6B49] text-xs font-semibold text-[#2D2B28] flex items-center justify-center gap-2 transition-all cursor-pointer shadow-2xs group"
          >
            <Paperclip className="w-4 h-4 text-[#CC6B49] group-hover:scale-110 transition-transform" />
            <span>{t.coworkUploadFilesBtn}</span>
          </button>

          <button
            type="button"
            id="cowork-add-folder-btn"
            onClick={() => folderInputRef.current?.click()}
            disabled={isLoading || isReadingFolder}
            className="py-2.5 px-3 rounded-xl bg-[#FAF0EB] hover:bg-[#F5E5DC] border border-[#E8C2A8] hover:border-[#CC6B49] text-xs font-bold text-[#8C4A32] flex items-center justify-center gap-2 transition-all cursor-pointer shadow-xs group"
          >
            <FolderPlus className="w-4 h-4 text-[#CC6B49] group-hover:scale-110 transition-transform" />
            <span>{t.coworkUploadFolderBtn}</span>
          </button>
        </div>
      )}

      {/* API Key Promotion Banner */}
      <div className="mt-3 px-3 py-2 bg-[#F3EFEA] border border-[#E5DFD5] rounded-xl flex items-start gap-2">
        <p className="text-[11px] leading-relaxed text-[#5C5852] font-medium">
          {t.apiKeyUnlimitedPromo || '💡 Để dùng miễn phí không giới hạn thư mục, hãy lấy API Key Gemini miễn phí từ Google AI Studio và dán vào góc phải.'}
        </p>
      </div>

      {/* Rich Tree Explorer View OR Compact Chips */}
      {attachments.length > 0 && (
        showTreeView ? (
          <WorkspaceTreeExplorer
            attachments={attachments}
            onRemoveAttachment={onRemoveAttachment}
            onUpdateAttachment={onUpdateAttachment}
            onAddAttachment={onAddSingleAttachment}
            onClearAll={onClearAll}
            isLoading={isLoading}
          />
        ) : (
          <div className="flex flex-wrap gap-2 pt-1">
            {attachments.map((att, idx) => (
              <div
                key={idx}
                className="flex items-center gap-2 px-3 py-1.5 rounded-xl bg-[#FAF8F5] border border-[#E5DFD5] text-xs text-[#2D2B28] shadow-2xs group animate-in fade-in zoom-in-95 duration-150"
              >
                {getFileIcon(att)}
                
                {att.category === 'image' && att.dataUrl && (
                  <img 
                    src={att.dataUrl} 
                    alt={att.name} 
                    className="w-5 h-5 rounded object-cover border border-[#E5DFD5]"
                  />
                )}

                <div className="flex flex-col max-w-[160px] sm:max-w-[220px]">
                  <span className="font-medium truncate text-[12px]">
                    {att.relativePath || att.name}
                  </span>
                  <span className="text-[10px] text-[#8C8780]">
                    {formatFileSize(att.size)} {att.textContent ? `• ${att.textContent.length.toLocaleString()} ký tự` : ''}
                  </span>
                </div>

                {!isLoading && (
                  <button
                    type="button"
                    onClick={() => onRemoveAttachment(idx)}
                    className="p-1 rounded-full text-[#8C8780] hover:text-[#CC6B49] hover:bg-[#EFECE6] transition-colors cursor-pointer"
                    title="Xóa tệp"
                  >
                    <X className="w-3.5 h-3.5" />
                  </button>
                )}
              </div>
            ))}
          </div>
        )
      )}
    </div>
  );
};
