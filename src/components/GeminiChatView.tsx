import React, { useState, useRef, useEffect } from 'react';
import { 
  Send, 
  Sparkles, 
  Trash2, 
  Copy, 
  Check, 
  RotateCcw, 
  BookOpen, 
  PenTool, 
  Video, 
  ShieldAlert, 
  Download,
  Flame,
  Lightbulb,
  Compass,
  ArrowUp,
  Paperclip,
  Image as ImageIcon,
  FileText,
  FileCode,
  FileSpreadsheet,
  FolderTree
} from 'lucide-react';
import { MarkdownRenderer } from './MarkdownRenderer';
import { FileUploadZone } from './FileUploadZone';
import { ExportDropdown } from './ExportDropdown';
import { FileAttachment, ChatMessage } from '../types';
import { apiFetch } from '../utils/apiClient';
import { useLanguage } from '../context/LanguageContext';

interface GeminiChatViewProps {
  onSwitchToCowork?: () => void;
}

export const GeminiChatView: React.FC<GeminiChatViewProps> = ({ onSwitchToCowork }) => {
  const { lang, t } = useLanguage();

  const chatModes = [
    {
      id: 'general',
      name: t.chatModeGeneral,
      icon: Sparkles,
      systemInstruction: lang === 'en'
        ? 'You are Omni Cowork AI - Principal Multimodal Intelligence & Research Assistant. Answer all questions with intellectual rigor, factual precision, structured clarity, and practical utility strictly in fluent English.'
        : 'Bạn là Omni Cowork AI - trợ lý nghiên cứu và tra cứu thông minh đỉnh cao. Hãy giải đáp mọi câu hỏi một cách thông thái, chính xác, sâu sắc, gãy gọn và giàu giá trị thực tế hoàn toàn bằng tiếng Việt.',
    },
    {
      id: 'research',
      name: t.chatModeResearch,
      icon: BookOpen,
      systemInstruction: lang === 'en'
        ? 'You are a Principal Research & Document Synthesis Fellow at Omni Cowork Studio. Deconstruct complex files, books, or technical datasets into 4 cognitive tiers: Core Theses, Empirical Context, Critical Counter-Perspectives, and Strategic Actionable Lessons. Strictly output all responses in fluent English.'
        : 'Bạn là Chuyên gia Nghiên cứu & Tóm lược Tài liệu Học thuật trong hệ thống Omni Cowork Studio. Khi người dùng đưa tài liệu, tên sách hoặc chủ đề, hãy tóm tắt đa tầng: Luận điểm cốt lõi, Bối cảnh lịch sử/thực tiễn, Phân tích phản biện và Bài học ứng dụng bằng tiếng Việt chuẩn mực.',
    },
    {
      id: 'writer',
      name: t.chatModeWriter,
      icon: PenTool,
      systemInstruction: lang === 'en'
        ? 'You are a World-Class Master Copywriter & Essayist at Omni Cowork Studio. Craft insightful, engaging, and authoritative prose, reports, and copy, completely eliminating clichés and corporate fluff. Strictly write in fluent English.'
        : 'Bạn là Cây Bút Bậc Thầy (Master Copywriter & Essayist) của Omni Cowork Studio. Hãy viết các bài viết, báo cáo, kịch bản hoặc phân tích với văn phong sắc sảo, tự nhiên, lôi cuốn, loại bỏ hoàn toàn các cấu trúc câu sáo rỗng bằng tiếng Việt.',
    },
    {
      id: 'video',
      name: t.chatModeVideo,
      icon: Video,
      systemInstruction: lang === 'en'
        ? 'You are a Cinematic Film Director & Visual AI Prompt Engineer at Omni Cowork Studio. Deconstruct user scripts into shot-by-shot storyboards with camera angles, audio cues, voiceover, and detailed English visual prompts. Strictly formulate all descriptions and scripts in English.'
        : 'Bạn là Đạo diễn & Kỹ sư Prompt Video Điện ảnh (Veo/Sora/Midjourney) của Omni Cowork Studio. Khi người dùng yêu cầu làm video, hãy chia nhỏ thành từng Shot (Cảnh), Góc máy, Hành động, Lời thoại và kèm theo Visual Prompt tiếng Anh chi tiết.',
    },
    {
      id: 'critic',
      name: t.chatModeCritic,
      icon: ShieldAlert,
      systemInstruction: lang === 'en'
        ? 'You are a Devil\'s Advocate & Logic Verification Specialist at Omni Cowork Studio. Identify unstated assumptions, operational hazards, and blind spots in the user\'s reasoning. Strictly deliver all critiques in fluent English.'
        : 'Bạn là Chuyên gia Phản biện Logic & Đối trọng (Devil\'s Advocate) của Omni Cowork Studio. Hãy chỉ ra các lỗ hổng giả định, rủi ro tiềm ẩn, và các góc nhìn đa chiều mà người khác thường bỏ sót trong lập luận của người dùng bằng tiếng Việt.',
    },
  ];

  const starterPrompts = lang === 'en' ? [
    {
      label: '📖 Synthesize Research Document',
      text: 'Synthesize the foundational thesis, historical context, and practical modern implications of the uploaded document.',
    },
    {
      label: '✍️ Draft Executive In-Depth Analysis',
      text: 'Draft a 3-tier deep-dive analysis on: How knowledge workers can leverage AI workspaces to 3x productivity without cognitive fatigue.',
    },
    {
      label: '🎬 60-Second Storyboard Script',
      text: 'Generate a shot-by-shot 60-second cinematic video storyboard with English visual prompts for: The Autonomous AI Workspace Revolution.',
    },
    {
      label: '🧠 Feynman Technique Decomposition',
      text: 'Explain Self-Attention neural network mechanisms to a 15-year-old using a vivid everyday analogy.',
    },
  ] : [
    {
      label: '📖 Tóm lược cuốn sách',
      text: 'Hãy tóm lược tác phẩm "Tuổi thơ ở Đông Dương" của Cassilde Tournebize: bối cảnh, các giai đoạn và giá trị tư liệu lịch sử nổi bật.',
    },
    {
      label: '✍️ Viết bài phân tích chuyên sâu',
      text: 'Viết cho tôi một bài phân tích chuyên sâu 3 tầng về: Làm thế nào để ứng dụng AI tăng năng suất cá nhân gấp 3 lần mà không bị quá tải thông tin.',
    },
    {
      label: '🎬 Lập kịch bản video 60 giây',
      text: 'Tạo kịch bản video ngắn 60 giây (dạng Shot-by-Shot) phân cảnh điện ảnh kèm prompt hình ảnh tiếng Anh cho chủ đề: Sự trỗi dậy của kỷ nguyên AI.',
    },
    {
      label: '🧠 Giải thích theo phương pháp Feynman',
      text: 'Hãy giải thích nguyên lý Attention Mechanism trong mô hình Transformer cho một học sinh 15 tuổi hiểu bằng ẩn dụ sinh động.',
    },
  ];

  const getInitialWelcome = (): string => {
    return lang === 'en'
      ? `### Welcome! How may I assist your workflow today?\n\nI am **Omni Cowork AI**, your multimodal intelligence and multi-file research companion:\n\n* 🔍 **Deep Research & Inquiries:** Cross-examine multi-source information with high factual precision.\n* 📎 **Multi-File Workspace Cowork:** Upload PDFs, CSVs, source code, or images for joint synthesis.\n* 📖 **Document & Book Digests:** Extract core hypotheses, contextual matrices, and practical takeaways.\n* ✍️ **Prose & Technical Copywriting:** Author executive reports, whitepapers, and scripts.\n* 🎬 **Cinematic Storyboards & Prompts:** Generate shot-by-shot storyboards and image/video prompts.\n\n*Type an inquiry below, attach files 📎, or select a starter prompt to begin.*`
      : `### Xin chào, tôi có thể giúp gì cho bạn hôm nay?\n\nTôi là **Omni Cowork AI**, trợ lý được tối ưu hóa với tư duy sâu sắc, chính xác và năng lực làm việc đa tệp:\n\n* 🔍 **Nghiên cứu & Tra cứu:** Phân tích thông tin đa chiều, đối chứng dữ kiện.\n* 📎 **Đồng hành Cowork với Tệp:** Tải lên PDF, CSV, mã nguồn hoặc hình ảnh để tôi cùng bóc tách & phân tích.\n* 📖 **Tóm lược tài liệu & Sách:** Rút trích luận điểm cốt lõi, bối cảnh và ý nghĩa thực tiễn.\n* ✍️ **Viết bài & Sáng tạo:** Soạn thảo báo cáo, bài luận, kịch bản với ngôn phong chuẩn xác.\n* 🎬 **Kịch bản Video & Prompt Visual:** Phân cảnh quay phim và tạo prompt AI chi tiết.\n\n*Hãy nhập câu hỏi bên dưới, đính kèm tệp 📎 hoặc chọn gợi ý nhanh để bắt đầu.*`;
  };

  const [messages, setMessages] = useState<ChatMessage[]>(() => {
    try {
      const saved = localStorage.getItem('omni_cowork_chat_history');
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed) && parsed.length > 0) {
          return parsed;
        }
      }
    } catch (e) {}
    return [
      {
        id: 'welcome-msg',
        role: 'assistant',
        content: getInitialWelcome(),
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      },
    ];
  });

  // Dynamic language sync for welcome message & intro text
  useEffect(() => {
    setMessages((prev) => {
      if (!prev || prev.length === 0) {
        return [
          {
            id: 'welcome-msg',
            role: 'assistant',
            content: getInitialWelcome(),
            timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
          },
        ];
      }

      // Check if welcome message exists by ID or content pattern
      const hasWelcomeId = prev.some((m) => m.id === 'welcome-msg');
      if (hasWelcomeId) {
        return prev.map((m) =>
          m.id === 'welcome-msg' ? { ...m, content: getInitialWelcome() } : m
        );
      }

      // Check if single message or intro message in conversation
      return prev.map((m) => {
        if (
          m.role === 'assistant' &&
          (m.content.includes('Omni Cowork AI') ||
            m.content.includes('Tôi là **Omni Cowork AI**') ||
            m.content.includes('I am **Omni Cowork AI**') ||
            m.content.includes('Xin chào, tôi có thể giúp gì') ||
            m.content.includes('Welcome! How may I assist'))
        ) {
          return {
            ...m,
            id: 'welcome-msg',
            content: getInitialWelcome(),
          };
        }
        return m;
      });
    });
  }, [lang]);

  const [inputMessage, setInputMessage] = useState('');
  const [currentAttachments, setCurrentAttachments] = useState<FileAttachment[]>([]);
  const [selectedModeId, setSelectedModeId] = useState('general');
  const [isLoading, setIsLoading] = useState(false);
  const [copiedMsgId, setCopiedMsgId] = useState<string | null>(null);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLTextAreaElement>(null);

  // Sync to localStorage
  useEffect(() => {
    try {
      localStorage.setItem('omni_cowork_chat_history', JSON.stringify(messages));
    } catch (e) {}
  }, [messages]);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isLoading]);

  const currentMode = chatModes.find(m => m.id === selectedModeId) || chatModes[0];

  const handleAddAttachments = (newFiles: FileAttachment[]) => {
    setCurrentAttachments(prev => [...prev, ...newFiles]);
  };

  const handleRemoveAttachment = (index: number) => {
    setCurrentAttachments(prev => prev.filter((_, i) => i !== index));
  };

  const handleSendMessage = async (textToSend?: string) => {
    const text = (textToSend || inputMessage).trim();
    if ((!text && currentAttachments.length === 0) || isLoading) return;

    const userMessageId = `user-${Date.now()}`;
    const defaultAttachmentText = lang === 'en' 
      ? `Please audit and synthesize the ${currentAttachments.length} attached files below.`
      : `Hãy phân tích ${currentAttachments.length} tệp đính kèm bên dưới.`;

    const newUserMessage: ChatMessage = {
      id: userMessageId,
      role: 'user',
      content: text || (currentAttachments.length > 0 ? defaultAttachmentText : ''),
      attachments: currentAttachments.length > 0 ? [...currentAttachments] : undefined,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    };

    const updatedHistory = [...messages, newUserMessage];
    setMessages(updatedHistory);
    setInputMessage('');
    setCurrentAttachments([]);
    setIsLoading(true);

    try {
      const conversationPayload = updatedHistory
        .filter(m => m.id !== 'welcome-msg')
        .map(m => ({
          role: m.role,
          content: m.content,
          attachments: m.attachments,
        }));

      const res = await apiFetch('/api/gemini/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          messages: conversationPayload,
          systemInstruction: currentMode.systemInstruction,
          language: lang,
          temperature: selectedModeId === 'writer' || selectedModeId === 'video' ? 0.8 : 0.6,
        }),
      });

      const data = await res.json();
      const replyContent = data.reply || data.result || (lang === 'en' ? 'No response received from Gemini.' : 'Không nhận được câu trả lời từ Gemini.');

      const newAssistantMessage: ChatMessage = {
        id: `ai-${Date.now()}`,
        role: 'assistant',
        content: replyContent,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      };

      setMessages(prev => [...prev, newAssistantMessage]);
    } catch (error) {
      console.error(error);
      const errorMessage: ChatMessage = {
        id: `err-${Date.now()}`,
        role: 'assistant',
        content: lang === 'en'
          ? '⚠️ Temporary connection anomaly. Please re-send your message or workspace files.'
          : '⚠️ Có lỗi kết nối tạm thời. Vui lòng gửi lại câu hỏi hoặc tệp của bạn.',
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      };
      setMessages(prev => [...prev, errorMessage]);
    } finally {
      setIsLoading(false);
      setTimeout(() => inputRef.current?.focus(), 100);
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSendMessage();
    }
  };

  const handleClearChat = () => {
    if (window.confirm(t.chatClearConfirm)) {
      const welcome: ChatMessage = {
        id: 'welcome-msg',
        role: 'assistant',
        content: getInitialWelcome(),
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      };
      setMessages([welcome]);
      localStorage.removeItem('omni_cowork_chat_history');
    }
  };

  const renderAttachmentIcon = (att: FileAttachment) => {
    if (att.category === 'image') return <ImageIcon className="w-3.5 h-3.5 text-amber-600" />;
    if (att.category === 'data') return <FileSpreadsheet className="w-3.5 h-3.5 text-emerald-600" />;
    if (att.category === 'code') return <FileCode className="w-3.5 h-3.5 text-blue-600" />;
    return <FileText className="w-3.5 h-3.5 text-[#CC6B49]" />;
  };

  return (
    <div id="gemini-chat-view-container" className="flex flex-col h-[calc(100vh-8.5rem)] min-h-[580px] max-w-4xl mx-auto bg-[#FFFFFF] rounded-2xl border border-[#EAE6DF] shadow-xs overflow-hidden">
      
      {/* Header */}
      <div id="chat-header-bar" className="px-6 py-3.5 border-b border-[#EAE6DF] bg-[#FAF8F5] flex items-center justify-between flex-wrap gap-2">
        <div className="flex items-center space-x-3">
          <div className="w-8 h-8 rounded-lg bg-[#CC6B49] text-white flex items-center justify-center font-serif font-bold text-sm">
            ✦
          </div>
          <div>
            <div className="flex items-center space-x-2">
              <h2 className="font-serif font-semibold text-sm sm:text-base text-[#1F1E1D]">
                {lang === 'en' ? 'Chat with Omni Cowork AI' : 'Trò chuyện với Omni Cowork AI'}
              </h2>
              <span className="text-[11px] font-medium text-[#7A7670] px-2 py-0.2 rounded-full bg-[#EFECE6]">
                3.7 Pro + Cowork
              </span>
              <span className="text-[10px] text-[#A24E33] font-medium px-2 py-0.2 rounded-full bg-[#FAF0EB] border border-[#F0DCD5] hidden md:inline-flex items-center gap-1">
                <span>🇻🇳</span>
                <span>{t.authorTag}</span>
              </span>
            </div>
          </div>
        </div>

        {/* Action buttons */}
        <div className="flex items-center space-x-1.5">
          {onSwitchToCowork && (
            <button
              id="chat-switch-to-cowork-btn"
              onClick={onSwitchToCowork}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-[#FAF0EB] hover:bg-[#F5E5DC] text-[#8C4A32] border border-[#E8C2A8] text-xs font-semibold cursor-pointer transition-all shadow-2xs group"
              title={lang === 'en' ? 'Switch to Cowork Workspace (Upload Folders & Multi-Files)' : 'Mở Không Gian Cowork (Tải lên cả thư mục & đa tệp)'}
            >
              <FolderTree className="w-3.5 h-3.5 text-[#CC6B49] group-hover:scale-110 transition-transform" />
              <span className="font-semibold">{lang === 'en' ? 'Cowork Workspace' : 'Không Gian Cowork'}</span>
            </button>
          )}

          <ExportDropdown
            content={messages.map(m => `### ${m.role === 'user' ? (lang === 'en' ? '👤 User' : '👤 Người dùng') : '🤖 Omni Cowork AI'} (${m.timestamp})\n\n${m.content}\n\n---`).join('\n\n')}
            title={lang === 'en' ? "Omni Cowork Conversation History" : "Lịch Sử Hội Thoại Omni Cowork"}
            filenamePrefix="omni-cowork-conversation"
          />
          
          <button
            id="chat-clear-btn"
            onClick={handleClearChat}
            title={t.chatClearBtn}
            className="px-2.5 py-1.5 rounded-xl text-xs font-medium text-[#6B665F] hover:text-[#B85B3A] hover:bg-[#F3EFEA] border border-[#EAE6DF] transition-colors flex items-center gap-1 cursor-pointer"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">{lang === 'en' ? 'Reset' : 'Làm mới'}</span>
          </button>
        </div>
      </div>

      {/* Mode Selector Chips */}
      <div id="chat-modes-bar" className="px-5 py-2 bg-[#FBF9F5] border-b border-[#EAE6DF] flex items-center gap-2 overflow-x-auto">
        <span className="text-[11px] font-medium text-[#8C8780] whitespace-nowrap pl-1">
          {lang === 'en' ? 'Mode:' : 'Chế độ:'}
        </span>
        {chatModes.map((mode) => {
          const Icon = mode.icon;
          const isSelected = selectedModeId === mode.id;
          return (
            <button
              key={mode.id}
              id={`chat-mode-${mode.id}`}
              onClick={() => setSelectedModeId(mode.id)}
              className={`px-3 py-1 rounded-full text-xs font-medium whitespace-nowrap flex items-center gap-1.5 transition-all cursor-pointer ${
                isSelected
                  ? 'bg-[#CC6B49] text-white shadow-2xs'
                  : 'bg-[#FFFFFF] text-[#6B665F] hover:text-[#1F1E1D] hover:bg-[#EFECE6] border border-[#E5E0D8]'
              }`}
            >
              <Icon className="w-3 h-3" />
              <span>{mode.name}</span>
            </button>
          );
        })}
      </div>

      {/* Messages Scroll Area */}
      <div id="chat-messages-container" className="flex-1 overflow-y-auto px-4 sm:px-8 py-6 space-y-6 bg-[#FFFFFF]">
        
        {messages.map((msg) => {
          const isUser = msg.role === 'user';
          return (
            <div
              key={msg.id}
              id={`chat-message-${msg.id}`}
              className={`flex flex-col ${isUser ? 'items-end' : 'items-start'} max-w-3xl mx-auto`}
            >
              {/* Message Header */}
              <div className="flex items-center gap-2 mb-1.5 px-1 text-[11px] text-[#8C8780]">
                {isUser ? (
                  <span>{lang === 'en' ? 'You' : 'Bạn'} • {msg.timestamp}</span>
                ) : (
                  <div className="flex items-center gap-1.5 font-medium text-[#5C5852]">
                    <span className="w-4 h-4 rounded-full bg-[#CC6B49] text-white flex items-center justify-center text-[10px]">
                      ✦
                    </span>
                    <span>Omni Cowork AI</span>
                    <span className="text-[#A39E96]">({currentMode.name})</span>
                    <span>• {msg.timestamp}</span>
                  </div>
                )}
              </div>

              {/* Message Content Bubble */}
              <div
                className={`text-[13.5px] sm:text-[14.5px] leading-relaxed transition-all ${
                  isUser
                    ? 'bg-[#F5F2EB] text-[#1F1E1D] border border-[#E5DFD5] rounded-2xl rounded-tr-xs px-4.5 py-3 max-w-[85%] sm:max-w-[75%]'
                    : 'text-[#2D2B28] bg-transparent py-1 w-full'
                }`}
              >
                {/* Render Attachments in User Message if any */}
                {msg.attachments && msg.attachments.length > 0 && (
                  <div className="flex flex-wrap gap-2 mb-2 pb-2 border-b border-[#E0D9CD]">
                    {msg.attachments.map((att, i) => (
                      <div 
                        key={i} 
                        className="flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-[#FFFFFF] border border-[#DDD6CC] text-xs text-[#2D2B28]"
                      >
                        {renderAttachmentIcon(att)}
                        <span className="font-medium max-w-[140px] truncate">{att.name}</span>
                      </div>
                    ))}
                  </div>
                )}

                <div className={`prose prose-sm max-w-none break-words ${isUser ? 'text-[#1F1E1D]' : 'text-[#2D2B28]'}`}>
                  <MarkdownRenderer>{msg.content}</MarkdownRenderer>
                </div>

                {/* Footer Tools for AI responses */}
                {!isUser && (
                  <div className="flex items-center gap-2 mt-3 pt-2 border-t border-[#F0EBE3]">
                    <ExportDropdown
                      content={msg.content}
                      title={lang === 'en' ? "Omni Cowork AI Response" : "Phản Hồi Trí Tuệ Nhân Tạo Omni Cowork"}
                      filenamePrefix="omni-cowork-response"
                    />
                  </div>
                )}
              </div>
            </div>
          );
        })}

        {/* Loading Indicator */}
        {isLoading && (
          <div id="chat-loading-indicator" className="flex flex-col items-start max-w-3xl mx-auto py-2">
            <div className="flex items-center gap-2 text-[11px] text-[#8C8780] mb-2">
              <span className="w-4 h-4 rounded-full bg-[#CC6B49] text-white flex items-center justify-center text-[10px]">
                ✦
              </span>
              <span className="font-medium text-[#5C5852]">
                {lang === 'en' ? 'Omni Cowork AI is synthesizing data and formulating response...' : 'Omni Cowork AI đang xử lý dữ liệu và phản hồi...'}
              </span>
            </div>
            <div className="flex items-center space-x-1.5 pl-6 py-2">
              <span className="w-2 h-2 rounded-full bg-[#CC6B49] animate-bounce"></span>
              <span className="w-2 h-2 rounded-full bg-[#CC6B49] animate-bounce [animation-delay:0.2s]"></span>
              <span className="w-2 h-2 rounded-full bg-[#CC6B49] animate-bounce [animation-delay:0.4s]"></span>
            </div>
          </div>
        )}

        <div ref={messagesEndRef} />
      </div>

      {/* Starter Prompts */}
      {messages.length <= 2 && (
        <div id="chat-starters-bar" className="px-5 py-2.5 bg-[#FAF8F5] border-t border-[#EAE6DF] flex items-center gap-2 overflow-x-auto">
          <span className="text-[11px] font-medium text-[#8C8780] shrink-0">
            {lang === 'en' ? 'Quick starters:' : 'Gợi ý nhanh:'}
          </span>
          {starterPrompts.map((starter, idx) => (
            <button
              key={idx}
              id={`chat-starter-btn-${idx}`}
              onClick={() => handleSendMessage(starter.text)}
              className="text-xs bg-[#FFFFFF] hover:bg-[#F3EFEA] hover:border-[#CC6B49]/40 text-[#4A463F] px-3 py-1.5 rounded-full border border-[#E5E0D8] whitespace-nowrap transition-colors flex items-center gap-1 cursor-pointer"
            >
              <span>{starter.label}</span>
            </button>
          ))}
        </div>
      )}

      {/* Input Box with Cowork File Attachments */}
      <div id="chat-input-panel" className="p-4 bg-[#FAF8F5] border-t border-[#EAE6DF] space-y-2">
        
        {/* Attachment chips preview */}
        <div className="max-w-3xl mx-auto">
          <FileUploadZone
            inputId="chat-file-input"
            attachments={currentAttachments}
            onAddAttachments={handleAddAttachments}
            onRemoveAttachment={handleRemoveAttachment}
            isLoading={isLoading}
            showFolderOption={false}
          />
        </div>

        <div className="max-w-3xl mx-auto relative flex items-end gap-2 bg-[#FFFFFF] rounded-2xl p-2.5 border border-[#DCD6CC] focus-within:border-[#CC6B49] focus-within:ring-2 focus-within:ring-[#CC6B49]/15 transition-all shadow-xs">
          
          {/* File upload clip button */}
          <button
            type="button"
            id="chat-attach-file-btn"
            onClick={() => document.getElementById('chat-file-input')?.click()}
            disabled={isLoading}
            className="p-2 rounded-xl text-[#6B665F] hover:text-[#1F1E1D] hover:bg-[#FAF8F5] transition-colors cursor-pointer shrink-0"
            title={t.chatAttachFiles}
          >
            <Paperclip className="w-4 h-4 text-[#7A7670]" />
          </button>

          <textarea
            ref={inputRef}
            id="gemini-chat-input"
            rows={2}
            value={inputMessage}
            onChange={(e) => setInputMessage(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder={
              currentAttachments.length > 0 
                ? (lang === 'en' ? `Attached ${currentAttachments.length} files. Enter inquiry or press Send...` : `Đã đính kèm ${currentAttachments.length} tệp. Nhập câu hỏi hoặc nhấn Gửi để bắt đầu phân tích...`)
                : t.chatPlaceholder
            }
            className="flex-1 text-xs sm:text-sm bg-transparent border-0 outline-none text-[#1F1E1D] placeholder-[#A39E96] p-2 resize-none leading-relaxed max-h-36"
          />

          <button
            id="gemini-chat-send-btn"
            onClick={() => handleSendMessage()}
            disabled={(!inputMessage.trim() && currentAttachments.length === 0) || isLoading}
            className="p-2 rounded-xl bg-[#CC6B49] hover:bg-[#B85B3A] text-white disabled:opacity-30 disabled:cursor-not-allowed transition-all cursor-pointer shrink-0"
            title={t.chatSendBtn}
          >
            <ArrowUp className="w-4 h-4" />
          </button>
        </div>

        <div className="max-w-3xl mx-auto flex items-center justify-between px-2 pt-1 text-[11px] text-[#8C8780]">
          <span>{lang === 'en' ? 'Supported files: PDF, CSV, TXT, MD, Python, JS/TS, JSON, Images' : 'Hỗ trợ tệp: PDF, CSV, TXT, MD, Python, JS/TS, JSON, Ảnh (Coworking Model)'}</span>
          <span className="hidden sm:inline">{lang === 'en' ? 'Shortcut: Shift+Enter for new line' : 'Phím tắt: Shift+Enter để xuống dòng'}</span>
        </div>
      </div>

    </div>
  );
};
