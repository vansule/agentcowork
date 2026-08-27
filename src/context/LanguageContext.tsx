import React, { createContext, useContext, useState } from 'react';

export type Language = 'vi' | 'en';

export interface Translations {
  // Brand & General
  appName: string;
  appBadge: string;
  appSubtitle: string;
  globalFreeTitle: string;
  globalFreeDesc: string;
  
  // Navigation Tabs
  navChat: string;
  navCowork: string;
  navCoworkBadge: string;
  navIndustryPrompts: string;
  navLibrary: string;
  navAlchemist: string;
  navAlchemistShort: string;
  navWorkflows: string;
  navWorkflowsShort: string;
  navGenerator: string;
  navGeneratorShort: string;
  navRadar: string;
  navRadarShort: string;
  navSaved: string;
  
  // API Key Settings
  apiKeyModalTitle: string;
  apiKeyModalDesc: string;
  apiKeyStatusServer: string;
  apiKeyStatusCustom: string;
  apiKeyLabel: string;
  apiKeyPlaceholder: string;
  apiKeyHelpText: string;
  apiKeyGetFreeLink: string;
  apiKeySaveBtn: string;
  apiKeyRemoveBtn: string;
  apiKeyTestBtn: string;
  apiKeyTesting: string;
  apiKeyValidSuccess: string;
  apiKeyInvalidError: string;
  apiKeyUsingDefault: string;
  apiKeyUsingCustom: string;
  apiKeyBtnTooltip: string;
  apiKeyUnlimitedPromo: string;
  apiKeyGuideTitle: string;
  apiKeyGuideStep1: string;
  apiKeyGuideStep2: string;
  apiKeyGuideStep3: string;
  
  // Cowork Workspace
  coworkTitle: string;
  coworkSubtitle: string;
  coworkUploadFolderBtn: string;
  coworkUploadFilesBtn: string;
  coworkSampleProject: string;
  coworkNoFilesTitle: string;
  coworkNoFilesDesc: string;
  coworkVirtualTeamTitle: string;
  coworkVirtualTeamDesc: string;
  coworkCustomQueryLabel: string;
  coworkCustomQueryPlaceholder: string;
  coworkAnalyzeBtn: string;
  coworkAnalyzingBtn: string;
  coworkShareReport: string;
  coworkCopyReport: string;
  coworkCopied: string;
  coworkExport: string;
  coworkClearFiles: string;
  coworkViewTree: string;
  coworkViewCompact: string;
  coworkFilesCount: string;
  coworkSampleKitSaasTitle: string;
  coworkSampleKitSaasDesc: string;
  coworkSampleKitFinTitle: string;
  coworkSampleKitFinDesc: string;
  coworkFilesAddedAlert: string;
  coworkEmptyAlert: string;
  coworkDepthModeLabel: string;
  coworkDepthUltra: string;
  coworkDepthUltraDesc: string;
  coworkDepthRedTeam: string;
  coworkDepthRedTeamDesc: string;
  coworkDepthRefactor: string;
  coworkDepthRefactorDesc: string;
  coworkDepthExecutive: string;
  coworkDepthExecutiveDesc: string;
  coworkOutputLangLabel: string;
  coworkLangVi: string;
  coworkLangEn: string;
  coworkLangBilingual: string;
  coworkClaudeSurpassingBadge: string;
  coworkPresetAuditCode: string;
  coworkPresetAuditFinance: string;
  coworkPresetAuditLegal: string;
  coworkPresetAuditStrategy: string;
  
  // Chat View
  chatPlaceholder: string;
  chatSendBtn: string;
  chatClearBtn: string;
  chatClearConfirm: string;
  chatModeGeneral: string;
  chatModeResearch: string;
  chatModeWriter: string;
  chatModeVideo: string;
  chatModeCritic: string;
  chatAttachFiles: string;
  chatDropzoneText: string;
  chatGreetingTitle: string;
  chatGreetingDesc: string;
  chatSuggestion1: string;
  chatSuggestion2: string;
  chatSuggestion3: string;
  chatSuggestion4: string;
  
  // Prompt Alchemist
  alchemistTitle: string;
  alchemistSubtitle: string;
  alchemistRawPromptLabel: string;
  alchemistRawPromptPlaceholder: string;
  alchemistRawLabel: string;
  alchemistRawPlaceholder: string;
  alchemistGoalLabel: string;
  alchemistGoalPlaceholder: string;
  alchemistEnhanceBtn: string;
  alchemistEnhancingBtn: string;
  alchemistEnhancedTitle: string;
  alchemistTechniquesLabel: string;
  alchemistTechniques: string;
  alchemistWhySuperiorLabel: string;
  alchemistWhySuperior: string;
  alchemistSystemInstructionLabel: string;
  alchemistRunBtn: string;
  alchemistRun: string;
  alchemistRunningBtn: string;
  alchemistTestResultsTitle: string;
  alchemistCopyPrompt: string;
  alchemistCopy: string;
  alchemistSamplePresets: string;
  alchemistSampleRaw1: string;
  alchemistSampleGoal1: string;
  
  // Workflow Chains
  workflowsTitle: string;
  workflowsSubtitle: string;
  chainsTitle: string;
  chainsSubtitle: string;
  chainsStepsProcess: string;
  chainsStepPrefix: string;
  chainsInputLabel: string;
  chainsRunningBtn: string;
  chainsRunBtn: string;
  chainsStepResultsHeader: string;
  chainsCopyStep: string;
  workflowInitialInputLabel: string;
  workflowExecuteChainBtn: string;
  workflowExecutingChainBtn: string;
  workflowStepNum: string;
  workflowStepDone: string;
  workflowResultsTitle: string;
  workflowCopyResults: string;
  
  // Custom Tip Generator
  generatorTitle: string;
  generateTitle: string;
  generatorSubtitle: string;
  generateSubtitle: string;
  generatePresetHeader: string;
  generatorTopicLabel: string;
  generateTopicLabel: string;
  generatorTopicPlaceholder: string;
  generatorCategoryLabel: string;
  generatorDifficultyLabel: string;
  generatorGoalLabel: string;
  generateGoalLabel: string;
  generatorGoalPlaceholder: string;
  generatorSubmitBtn: string;
  generatorSubmittingBtn: string;
  generateRunningBtn: string;
  generateRunBtn: string;
  generateSaveLibBtn: string;
  generateTestAiBtn: string;
  
  // Live Radar
  radarTitle: string;
  radarSubtitle: string;
  radarScanBtn: string;
  radarScanningBtn: string;
  radarLiveFeedTitle: string;
  radarEmptyFeed: string;
  
  // Tip Card & Modal
  tipRunModalTitle: string;
  tipRunBtn: string;
  tipRunningBtn: string;
  tipResultTitle: string;
  tipCopyPrompt: string;
  tipCopyResult: string;
  tipMechanismLabel: string;
  tipMechanicsHeader: string;
  tipAdvantageLabel: string;
  tipCoreAdvantage: string;
  tipHowToUseLabel: string;
  tipHowToUseHeader: string;
  tipFollowUpLabel: string;
  tipFollowUpChains: string;
  tipVariablesLabel: string;
  tipVariablesTitle: string;
  tipPromptReadyLabel: string;
  tipDemoLabel: string;
  tipSampleOutputHeader: string;
  tipTagsLabel: string;
  tipBookmark: string;
  tipBookmarked: string;
  tipTestWithAi: string;
  tipTabPlayground: string;
  tipTabMechanics: string;
  tipTabDemo: string;
  modalClose: string;
  
  // Saved View
  savedTitle: string;
  savedSubtitle: string;
  savedEmptyTitle: string;
  savedEmptyDesc: string;
  savedCopyAll: string;
  savedExportMd: string;
  
  // Industry Playbooks
  industryTitle: string;
  industrySubtitle: string;
  industryRoleLabel: string;
  industryFillInputs: string;
  industryGenerateBtn: string;
  industryGeneratingBtn: string;
  industryResultTitle: string;
  industryExpectedFormatLabel: string;
  industryFilterAll: string;
  industryFilterMarketing: string;
  industryFilterRealEstate: string;
  industryFilterLegal: string;
  industryFilterFinance: string;
  industryFilterProcurement: string;
  industryFilterEducation: string;
  industryFilterHealthcare: string;
  industryFilterTechArchitecture: string;
  industryFilterSupplyChain: string;
  industrySendToCowork: string;
  industryExportMd: string;
  industryExportAllMatrix: string;
  industryTierExecutive: string;
  industryTierSpecialist: string;
  industryTierOperational: string;
  industryStandardLabel: string;
  industryFollowUpChainsLabel: string;
  industryModelEngineLabel: string;
  industryTemplateList: string;
  industryCustomizeTitle: string;
  industryCompiledLabel: string;
  industryCopyBtn: string;
  industryRunningBtn: string;
  industryRunBtn: string;
  industrySendToChat: string;
  industryAnalysisResult: string;
  
  // Categories & Difficulties
  categoryWork: string;
  categoryLearning: string;
  categoryLifestyle: string;
  categoryCreative: string;
  categorySystemHack: string;
  catAll: string;
  catWork: string;
  catLearning: string;
  catLifestyle: string;
  catCreative: string;
  catSystemHack: string;
  
  // Shared & Status
  onlineUsers: string;
  realtimeConnected: string;
  realtimeReconnecting: string;
  searchPlaceholder: string;
  allCategories: string;
  allDifficulties: string;
  diffIntermediate: string;
  diffAdvanced: string;
  diffMastery: string;
  copySuccess: string;
  close: string;
  cancel: string;
  save: string;
  footerText: string;
  authorBadge: string;
  authorCredit: string;
  authorTag: string;
  poweredByGemini: string;
}

export const translations: Record<Language, Translations> = {
  vi: {
    // Brand & General
    appName: 'Omni Cowork',
    appBadge: 'Studio 3.7',
    appSubtitle: 'Không Gian Trí Tuệ AI & Cowork Đa Tệp',
    globalFreeTitle: 'Nền Tảng AI Toàn Cầu Miễn Phí',
    globalFreeDesc: 'Tự do phân tích thư mục dữ liệu, tối ưu hóa câu lệnh và tiếp cận tri thức AI thời gian thực.',
    
    // Navigation Tabs
    navChat: 'Chat AI',
    navCowork: 'Cowork Workspace',
    navCoworkBadge: 'Mới',
    navIndustryPrompts: 'Gói Ngành Nghề',
    navLibrary: 'Kho Tri Thức',
    navAlchemist: 'Lò Luyện Prompt',
    navAlchemistShort: 'Luyện Prompt',
    navWorkflows: 'Chuỗi Lệnh',
    navWorkflowsShort: 'Chuỗi Lệnh',
    navGenerator: 'Sinh Tip Độc Bản',
    navGeneratorShort: 'Sinh Tip',
    navRadar: 'Radar AI',
    navRadarShort: 'Radar',
    navSaved: 'Đã Lưu',
    
    // API Key Settings
    apiKeyModalTitle: 'Cài Đặt Gemini API Key Toàn Cầu',
    apiKeyModalDesc: 'Ứng dụng hoàn toàn miễn phí! Mặc định hệ thống dùng sẵn Key máy chủ. Bạn cũng có thể dùng API Key Google Gemini cá nhân để có hạn mức cao và tốc độ riêng biệt.',
    apiKeyStatusServer: 'Đang dùng Key Máy Chủ Miễn Phí (Mặc định)',
    apiKeyStatusCustom: 'Đang dùng API Key Cá Nhân Riêng (Không giới hạn)',
    apiKeyLabel: 'Nhập Google Gemini API Key của bạn:',
    apiKeyPlaceholder: 'Dán mã API Key dạng AIzaSy...',
    apiKeyHelpText: 'API Key được lưu an toàn 100% trên trình duyệt của bạn (Client-side localStorage) và truyền thẳng qua giao thức bảo mật.',
    apiKeyGetFreeLink: 'Nhận API Key Miễn Phí 100% tại Google AI Studio',
    apiKeySaveBtn: 'Lưu API Key',
    apiKeyRemoveBtn: 'Xóa & Về Key Mặc Định',
    apiKeyTestBtn: 'Kiểm Tra Key',
    apiKeyTesting: 'Đang kiểm tra kết nối...',
    apiKeyValidSuccess: 'API Key hoàn toàn hợp lệ và hoạt động xuất sắc!',
    apiKeyInvalidError: 'Key không hợp lệ hoặc đã bị vô hiệu hóa.',
    apiKeyUsingDefault: 'Key Mặc Định (Free)',
    apiKeyUsingCustom: 'Key Riêng Active',
    apiKeyBtnTooltip: 'Cấu hình Gemini API Key cá nhân (BYOK)',
    apiKeyUnlimitedPromo: '💡 Để dùng miễn phí không giới hạn thư mục, hãy lấy API Key Gemini miễn phí từ Google AI Studio và dán vào góc phải.',
    apiKeyGuideTitle: 'Hướng dẫn lấy API Key Miễn Phí (Rất dễ, mất 30s):',
    apiKeyGuideStep1: '1. Bấm vào link bên trên để đến trang Google AI Studio.',
    apiKeyGuideStep2: '2. Đăng nhập bằng Gmail, bấm nút "Create API key" màu xanh.',
    apiKeyGuideStep3: '3. Copy mã khoá (bắt đầu bằng AIza...), dán vào ô trên và Lưu.',
    
    // Cowork Workspace
    coworkTitle: 'Không Gian Cowork & Phân Tích Đa Tệp Chuyên Sâu',
    coworkSubtitle: 'Kéo thả thư mục dự án, tệp PDF, CSV, Excel, mã nguồn. Hệ thống Virtual Team AI sẽ bóc tách và phân tích toàn diện.',
    coworkUploadFolderBtn: 'Thêm Thư Mục',
    coworkUploadFilesBtn: 'Thêm Tệp Tin',
    coworkSampleProject: 'Thử Thư Mục Mẫu',
    coworkNoFilesTitle: 'Chưa có phiên làm việc nào',
    coworkNoFilesDesc: 'Nhấn "Thêm Thư Mục", "Thêm Tệp Tin" hoặc kéo thả tệp vào khung bên trái để bắt đầu.',
    coworkVirtualTeamTitle: 'Đội Ngũ Chuyên Gia Ảo (Virtual Team)',
    coworkVirtualTeamDesc: 'Chọn phong cách và góc nhìn phân tích theo đúng nhu cầu chuyên môn:',
    coworkCustomQueryLabel: 'Yêu Cầu Hoặc Câu Hỏi Cụ Thể Về Thư Mục:',
    coworkCustomQueryPlaceholder: "💡 Gợi ý viết lệnh (Prompt) hiệu quả:\n- 🎯 Hành động cụ thể: 'Tìm và khắc phục lỗ hổng SQL Injection trong file...' hoặc 'Tối ưu hóa vòng lặp tính toán...'\n- 🎭 Bối cảnh / Vai trò: 'Dưới góc độ Giám đốc Tài chính, hãy phân tích bảng dòng tiền...'\n- 📊 Định dạng đầu ra: 'Lập bảng so sánh ưu/nhược điểm', 'Viết dưới dạng báo cáo Executive Summary ngắn gọn...'",
    coworkAnalyzeBtn: 'Bóc Tách Dữ Liệu & Tổng Hợp',
    coworkAnalyzingBtn: 'Omni Engine đang đối soát toàn bộ thư mục...',
    coworkShareReport: 'Chia sẻ báo cáo',
    coworkCopyReport: 'Sao chép kết quả',
    coworkCopied: 'Đã sao chép!',
    coworkExport: 'Xuất Báo Cáo',
    coworkClearFiles: 'Xóa toàn bộ tệp',
    coworkViewTree: 'Cây thư mục',
    coworkViewCompact: 'Gọn gàng',
    coworkFilesCount: 'tệp',
    coworkSampleKitSaasTitle: '📁 Thư mục Dự Án Backend API (Mini-Project)',
    coworkSampleKitSaasDesc: 'Cấu trúc gồm file cấu hình, router xác thực và mô hình database người dùng.',
    coworkSampleKitFinTitle: '📊 Thư mục Báo Cáo Tài Chính 3 Chi Nhánh',
    coworkSampleKitFinDesc: 'Bộ số liệu doanh số Q3 của Hà Nội, TP.HCM, Đà Nẵng và bản tổng hợp.',
    coworkFilesAddedAlert: 'Đã thêm thành công các tệp vào phiên làm việc Cowork.',
    coworkEmptyAlert: 'Vui lòng tải lên ít nhất 1 tệp tin/thư mục hoặc nhập câu hỏi phân tích.',
    coworkDepthModeLabel: 'Chế Độ Thẩm Định Chuyên Sâu (Deep Reasoning Protocol):',
    coworkDepthUltra: '🔬 Thẩm Định Đa Tầng Cực Sâu (Ultra-Deep Master)',
    coworkDepthUltraDesc: 'Bóc tách 5 tầng toàn diện, trích dẫn chi tiết từng file, lập bảng so sánh và chỉ ra lỗ hổng ngầm (Vượt trội Claude 3.5 Sonnet).',
    coworkDepthRedTeam: '🛡️ Phản Biện Đỏ & Vạch Lỗ Hổng (Red Team Adversarial)',
    coworkDepthRedTeamDesc: 'Đóng vai thẩm định viên khắt khe nhất, tìm kiếm mọi rủi ro bảo mật, sai lệch logic và kịch bản sụp đổ tiềm ẩn.',
    coworkDepthRefactor: '🎯 Tái Cấu Trúc & Viết Bản Hoàn Chỉnh (Full Production Output)',
    coworkDepthRefactorDesc: 'Viết lại toàn bộ mã nguồn hoặc văn bản hoàn chỉnh 100%, sẵn sàng chạy thực tế, không dùng dấu ba chấm rút gọn.',
    coworkDepthExecutive: '⚡ Tóm Tắt Điều Hành 80/20 (Executive Brief)',
    coworkDepthExecutiveDesc: 'Bản đúc kết cô đọng dành cho cấp lãnh đạo, tập trung vào các quyết định trọng yếu và biểu đồ số liệu.',
    coworkOutputLangLabel: 'Ngôn Ngữ Báo Cáo Thẩm Định:',
    coworkLangVi: '🇻🇳 Tiếng Việt Chuyên Sâu (Academic & Executive)',
    coworkLangEn: '🇬🇧 English (Global Executive & Research Grade)',
    coworkLangBilingual: '🌐 Song Ngữ Anh - Việt (Bilingual Parallel Synthesis)',
    coworkClaudeSurpassingBadge: 'Vượt Trội Claude 3.5: Cửa sổ ngữ cảnh 1M+ Tokens & Thẩm định 5 tầng',
    coworkPresetAuditCode: '🛠️ Rà soát mã nguồn & Lỗ hổng bảo mật toàn diện',
    coworkPresetAuditFinance: '📈 Đối chiếu số liệu, tính biên lợi nhuận & Cảnh báo dòng tiền',
    coworkPresetAuditLegal: '⚖️ Thẩm định rủi ro pháp lý, bẫy điều khoản & Đề xuất sửa đổi',
    coworkPresetAuditStrategy: '🧭 Bóc tách kiến trúc dự án, điểm nghẽn & Lộ trình hành động',
    
    // Chat View
    chatPlaceholder: 'Nhập câu hỏi nghiên cứu, yêu cầu viết bài, hoặc bóc tách tài liệu...',
    chatSendBtn: 'Gửi',
    chatClearBtn: 'Xóa hội thoại',
    chatClearConfirm: 'Bạn có chắc chắn muốn làm mới toàn bộ cuộc trò chuyện này?',
    chatModeGeneral: 'Toàn năng',
    chatModeResearch: 'Nghiên cứu & Tóm lược',
    chatModeWriter: 'Viết bài & Sáng tạo',
    chatModeVideo: 'Kịch bản Video & Visual',
    chatModeCritic: 'Phản biện sắc bén',
    chatAttachFiles: 'Đính kèm tệp',
    chatDropzoneText: 'Kéo & thả ảnh, PDF, CSV hoặc mã nguồn vào đây',
    chatGreetingTitle: 'Xin chào! Tôi là Trợ lý Omni Cowork AI.',
    chatGreetingDesc: 'Tôi có thể hỗ trợ bạn bóc tách tài liệu, tối ưu prompt, phân tích dữ liệu đa tệp và lập chiến lược chuyên sâu.',
    chatSuggestion1: 'Bóc tách rủi ro tiềm ẩn trong hợp đồng thương mại',
    chatSuggestion2: 'Tối ưu câu lệnh prompt để đạt chất lượng tối đa',
    chatSuggestion3: 'Phân tích xu hướng tăng trưởng doanh thu quý 3',
    chatSuggestion4: 'Xây dựng kịch bản video ngắn viral 30 ngày',
    
    // Prompt Alchemist
    alchemistTitle: 'Lò Luyện Master Prompt (Prompt Alchemist)',
    alchemistSubtitle: 'Biến câu lệnh thô của bạn thành Master Prompt đẳng cấp với các kỹ thuật đảo ngược, ma trận vai trò và chống ảo giác.',
    alchemistRawPromptLabel: 'Câu lệnh gốc (Raw Prompt):',
    alchemistRawPromptPlaceholder: 'Ví dụ: Viết cho tôi bài đăng bán hàng sản phẩm...',
    alchemistRawLabel: 'Câu lệnh thô ban đầu:',
    alchemistRawPlaceholder: 'Nhập prompt bạn thường dùng hàng ngày...',
    alchemistGoalLabel: 'Mục tiêu mong muốn (Tùy chọn):',
    alchemistGoalPlaceholder: 'Ví dụ: Đạt chuyển đổi cao, văn phong chuyên nghiệp, không sáo rỗng...',
    alchemistEnhanceBtn: 'Nâng Cấp Master Prompt',
    alchemistEnhancingBtn: 'Đang biến đổi & tối ưu hóa câu lệnh...',
    alchemistEnhancedTitle: 'Master Prompt Đã Được Tinh Luyện',
    alchemistTechniquesLabel: 'Kỹ Thuật Cao Cấp Đã Áp Dụng:',
    alchemistTechniques: 'Kỹ thuật Prompt Engineering áp dụng:',
    alchemistWhySuperiorLabel: 'Vì Sao Bản Nâng Cấp Này Vượt Trội:',
    alchemistWhySuperior: 'Lợi thế vượt trội so với bản gốc:',
    alchemistSystemInstructionLabel: 'System Instruction Đi Kèm (Khuyên dùng):',
    alchemistRunBtn: 'Thử Nghiệm Ngay Với Gemini',
    alchemistRun: 'Chạy Thử Nghiệm Ngay',
    alchemistRunningBtn: 'Gemini đang suy luận & thực thi câu lệnh...',
    alchemistTestResultsTitle: 'Kết Quả Thử Nghiệm Thực Tế:',
    alchemistCopyPrompt: 'Sao chép Master Prompt',
    alchemistCopy: 'Sao chép Master Prompt',
    alchemistSamplePresets: 'Gợi ý câu lệnh mẫu:',
    alchemistSampleRaw1: 'Tạo kế hoạch marketing cho sản phẩm mới',
    alchemistSampleGoal1: 'Cụ thể hóa từng kênh, có bảng ngân sách và kịch bản video',
    
    // Workflow Chains
    workflowsTitle: 'Chuỗi Quy Trình Tự Động Hóa (Workflow Chains)',
    workflowsSubtitle: 'Thực thi các chuỗi lệnh liên hoàn nhiều bước để giải quyết bài toán phức tạp từ đầu đến cuối.',
    chainsTitle: 'Chuỗi Quy Trình Tự Động Hóa (Workflow Chains)',
    chainsSubtitle: 'Thực thi các chuỗi lệnh liên hoàn nhiều bước để giải quyết bài toán phức tạp từ đầu đến cuối.',
    chainsStepsProcess: 'Quy Trình Các Bước Trong Chuỗi:',
    chainsStepPrefix: 'Bước',
    chainsInputLabel: 'Dữ Liệu Đầu Vào Khởi Tạo:',
    chainsRunningBtn: 'Đang thực thi chuỗi lệnh liên hoàn...',
    chainsRunBtn: 'Chạy Toàn Bộ Chuỗi Lệnh',
    chainsStepResultsHeader: 'Báo Cáo Từng Bước Đã Hoàn Thành:',
    chainsCopyStep: 'Sao chép kết quả bước này',
    workflowInitialInputLabel: 'Dữ liệu đầu vào ban đầu (Initial Input):',
    workflowExecuteChainBtn: 'Chạy Toàn Bộ Chuỗi Lệnh',
    workflowExecutingChainBtn: 'Đang thực thi từng bước trong chuỗi...',
    workflowStepNum: 'Bước',
    workflowStepDone: 'Đã hoàn thành',
    workflowResultsTitle: 'Báo Cáo Kết Quả Chuỗi Quy Trình',
    workflowCopyResults: 'Sao chép toàn bộ kết quả chuỗi',
    
    // Custom Tip Generator
    generatorTitle: 'Sinh Bí Quyết & Prompt Độc Bản (AI Tailored)',
    generateTitle: 'Sinh Bí Quyết & Prompt Độc Bản (AI Tailored)',
    generatorSubtitle: 'Nhập lĩnh vực và mục tiêu cụ thể, AI sẽ kiến tạo 01 bí quyết độc lạ chưa từng thấy dành riêng cho bạn.',
    generateSubtitle: 'Nhập lĩnh vực và mục tiêu cụ thể, AI sẽ kiến tạo 01 bí quyết độc lạ chưa từng thấy dành riêng cho bạn.',
    generatePresetHeader: 'Gợi ý chủ đề & mục tiêu mẫu',
    generatorTopicLabel: 'Nghề Nghiệp / Lĩnh Vực / Vấn Đề Cần Giải Quyết:',
    generateTopicLabel: 'Nghề Nghiệp / Lĩnh Vực Cần Đột Phá:',
    generatorTopicPlaceholder: 'Ví dụ: Giám đốc Marketing B2B, Bác sĩ Nhi khoa, Lập trình viên Backend...',
    generatorCategoryLabel: 'Phân loại danh mục:',
    generatorDifficultyLabel: 'Cấp độ tinh thông:',
    generatorGoalLabel: 'Mục tiêu cụ thể mong muốn đạt được:',
    generateGoalLabel: 'Mục tiêu cụ thể cần đạt được:',
    generatorGoalPlaceholder: 'Ví dụ: Tăng x3 tốc độ viết tài liệu kỹ thuật, tự động hóa báo cáo tuần...',
    generatorSubmitBtn: 'Kiến Tạo Bí Quyết Độc Bản',
    generatorSubmittingBtn: 'Đang kích hoạt AI tổng hợp kỹ thuật...',
    generateRunningBtn: 'Đang khởi tạo cấu trúc bí quyết...',
    generateRunBtn: 'Kiến Tạo Bí Quyết Độc Bản',
    generateSaveLibBtn: 'Lưu Vào Thư Viện',
    generateTestAiBtn: 'Thử Nghiệm Với Gemini AI',
    
    // Live Radar
    radarTitle: 'Radar AI Khám Phá Thời Gian Thực (Live Stream)',
    radarSubtitle: 'Quét và phát kiến các kỹ thuật Prompt Engineering đột phá chưa từng được công bố trên toàn cầu.',
    radarScanBtn: 'Quét Tìm Kỹ Thuật Đột Phá Mới',
    radarScanningBtn: 'Radar đang rà quét các cơ chế suy luận...',
    radarLiveFeedTitle: 'Dòng Chảy Khám Phá Trực Tiếp',
    radarEmptyFeed: 'Chưa có kỹ thuật mới được quét. Nhấn nút quét ở trên để kích hoạt Radar.',
    
    // Tip Card & Modal
    tipRunModalTitle: 'Thực Thi Bí Quyết Trực Tiếp Với Gemini',
    tipRunBtn: 'Chạy Prompt Ngay',
    tipRunningBtn: 'Đang phân tích & thực thi...',
    tipResultTitle: 'Kết Quả Thực Thi Từ Gemini:',
    tipCopyPrompt: 'Sao Chép Prompt',
    tipCopyResult: 'Sao Chép Kết Quả',
    tipMechanismLabel: 'Cơ Chế Khoa Học LLM:',
    tipMechanicsHeader: 'Cơ Chế Suy Luận LLM Chuyên Sâu:',
    tipAdvantageLabel: 'Sức Mạnh & Lợi Thế Vượt Trội:',
    tipCoreAdvantage: 'Lợi thế vượt trội:',
    tipHowToUseLabel: 'Hướng Dẫn Ứng Dụng:',
    tipHowToUseHeader: 'Hướng Dẫn Ứng Dụng Thực Chiến:',
    tipFollowUpLabel: 'Thủ Thuật Mở Rộng (Follow-up):',
    tipFollowUpChains: 'Chuỗi Lệnh Đào Sâu (Follow-Up Chains):',
    tipVariablesLabel: 'Tùy Chỉnh Biến Số (Variables):',
    tipVariablesTitle: 'Tùy Biến Biến Số Trong Prompt:',
    tipPromptReadyLabel: 'Nội Dung Master Prompt Đã Chuẩn Hóa:',
    tipDemoLabel: 'Kết Quả Mẫu Minh Họa:',
    tipSampleOutputHeader: 'Kết Quả Mẫu Minh Họa:',
    tipTagsLabel: 'Thẻ phân loại:',
    tipBookmark: 'Lưu vào mục Yêu thích',
    tipBookmarked: 'Đã lưu',
    tipTestWithAi: 'Thực thi ngay với Gemini',
    tipTabPlayground: 'Thực Thi & Tùy Biến',
    tipTabMechanics: 'Cơ Chế Chuyên Sâu',
    tipTabDemo: 'Kết Quả Mẫu',
    modalClose: 'Đóng lại',
    
    // Saved View
    savedTitle: 'Kho Bí Quyết & Prompt Đã Lưu',
    savedSubtitle: 'Tất cả các Master Prompt và kỹ thuật bạn đã đánh dấu để sử dụng nhanh hàng ngày.',
    savedEmptyTitle: 'Chưa có bí quyết nào được lưu',
    savedEmptyDesc: 'Nhấn vào biểu tượng Bookmark trên bất kỳ thẻ tip nào để lưu vào danh sách truy cập nhanh của bạn.',
    savedCopyAll: 'Sao Chép Toàn Bộ Danh Sách',
    savedExportMd: 'Xuất Tệp Markdown',
    
    // Industry Playbooks
    industryTitle: 'Gói Prompt Mẫu Theo Ngành Nghề Chuyên Sâu',
    industrySubtitle: 'Các bộ khung prompt chuẩn hóa dành riêng cho Marketing, Bất Động Sản, Pháp Lý và Giáo Dục.',
    industryRoleLabel: 'Vai Trò Chuyên Môn (Expert Persona):',
    industryFillInputs: 'Điền Thông Số Đầu Vào:',
    industryGenerateBtn: 'Tạo Báo Cáo Chuyên Môn Ngay',
    industryGeneratingBtn: 'Đang phân tích và khởi tạo báo cáo...',
    industryResultTitle: 'Báo Cáo Chuyên Môn Đã Khởi Tạo',
    industryExpectedFormatLabel: 'Định dạng đầu ra chuẩn:',
    industryFilterAll: 'Tất cả ngành nghề',
    industryFilterMarketing: 'Marketing & Tăng Trưởng',
    industryFilterRealEstate: 'Bất Động Sản & Định Giá',
    industryFilterLegal: 'Pháp Lý & Hợp Đồng',
    industryFilterFinance: 'Tài Chính & Thẩm Định BCTC',
    industryFilterProcurement: 'Đấu Thầu & Quản Lý Dự Án',
    industryFilterEducation: 'Giáo Dục & Đào Tạo',
    industryFilterHealthcare: 'Y Tế & Dược Sinh Học',
    industryFilterTechArchitecture: 'Kiến Trúc Cloud & An Ninh',
    industryFilterSupplyChain: 'Chuỗi Cung Ứng & Sản Xuất',
    industrySendToCowork: 'Đưa Vào Thẩm Định Đa Tệp',
    industryExportMd: 'Xuất Báo Cáo (.md)',
    industryExportAllMatrix: 'Xuất Toàn Bộ Ma Trận (.md)',
    industryTierExecutive: 'Cấp Điều Hành (Executive)',
    industryTierSpecialist: 'Cấp Chuyên Gia (Specialist)',
    industryTierOperational: 'Cấp Vận Hành (Operations)',
    industryStandardLabel: 'Chuẩn Tuân Thủ:',
    industryFollowUpChainsLabel: 'Chuỗi Phân Tích Mở Rộng:',
    industryModelEngineLabel: 'Mô Hình Trực Thi:',
    industryTemplateList: 'Mẫu Prompt Chuyên Ngành:',
    industryCustomizeTitle: 'Tùy Biến Thông Số Thực Chiến:',
    industryCompiledLabel: 'Prompt Đã Tinh Chỉnh:',
    industryCopyBtn: 'Sao Chép Prompt',
    industryRunningBtn: 'Gemini đang phân tích chuyên môn...',
    industryRunBtn: 'Thực Thi Với Gemini Ngay',
    industrySendToChat: 'Gửi Sang Chat AI',
    industryAnalysisResult: 'Kết Quả Phân Tích Chuyên Sâu:',
    
    // Categories & Difficulties
    categoryWork: 'Công Việc & Năng Suất',
    categoryLearning: 'Tư Duy & Học Siêu Tốc',
    categoryLifestyle: 'Cuộc Sống & Ẩm Thực',
    categoryCreative: 'Sáng Tạo & Visual',
    categorySystemHack: 'System Hack & Prompting',
    catAll: '✨ Tất Cả Bí Quyết',
    catWork: '💼 Công Việc & Năng Suất',
    catLearning: '🧠 Tư Duy & Học Siêu Tốc',
    catLifestyle: '🏡 Cuộc Sống & Ẩm Thực',
    catCreative: '🎨 Sáng Tạo & Visual',
    catSystemHack: '⚡ System Hack & Prompting',
    
    // Shared & Status
    onlineUsers: 'đang trực tuyến',
    realtimeConnected: 'Kết nối thời gian thực',
    realtimeReconnecting: 'Đang kết nối lại...',
    searchPlaceholder: 'Tìm kiếm bí quyết, từ khóa, prompt...',
    allCategories: 'Tất cả danh mục',
    allDifficulties: 'Tất cả cấp độ',
    diffIntermediate: 'Trung Cấp',
    diffAdvanced: 'Nâng Cao',
    diffMastery: 'Bậc Thầy',
    copySuccess: 'Đã sao chép vào bộ nhớ tạm!',
    close: 'Đóng',
    cancel: 'Hủy',
    save: 'Lưu',
    footerText: 'Omni Cowork Studio • Nền tảng Trí tuệ AI Đa tệp & Cowork thời gian thực',
    authorBadge: 'Kiến tạo bởi Lê văn Sự - Việt Nam 🇻🇳',
    authorCredit: 'Được tuyển chọn & phát triển bởi Lê văn Sự (Việt Nam)',
    authorTag: 'Lê văn Sự - Việt Nam',
    poweredByGemini: 'Được hỗ trợ bởi Google Gemini 3.7 Flash',
  },
  en: {
    // Brand & General
    appName: 'Omni Cowork',
    appBadge: 'Studio 3.7',
    appSubtitle: 'Multimodal AI Intelligence & Workspace',
    globalFreeTitle: 'Global AI Intelligence & Workspace',
    globalFreeDesc: 'Analyze multi-file workspaces, engineer elite prompt frameworks, and stream real-time AI intelligence.',
    
    // Navigation Tabs
    navChat: 'AI Chat',
    navCowork: 'Cowork Workspace',
    navCoworkBadge: 'New',
    navIndustryPrompts: 'Industry Playbooks',
    navLibrary: 'Prompt Playbook',
    navAlchemist: 'Prompt Alchemist',
    navAlchemistShort: 'Alchemist',
    navWorkflows: 'Workflows',
    navWorkflowsShort: 'Workflows',
    navGenerator: 'Custom Playbook Gen',
    navGeneratorShort: 'Gen Playbook',
    navRadar: 'Live Radar',
    navRadarShort: 'Radar',
    navSaved: 'Saved',
    
    // API Key Settings
    apiKeyModalTitle: 'Global Gemini API Key Settings',
    apiKeyModalDesc: 'This platform is 100% free! By default, it uses the shared server key. You can also connect your personal Google Gemini API Key for dedicated high-speed quotas.',
    apiKeyStatusServer: 'Using Free Server Key (Default)',
    apiKeyStatusCustom: 'Using Personal Gemini API Key (Dedicated Quota)',
    apiKeyLabel: 'Enter your personal Google Gemini API Key:',
    apiKeyPlaceholder: 'Paste API Key starting with AIzaSy...',
    apiKeyHelpText: 'Your API key is securely stored in your browser (Client-side localStorage) and transmitted exclusively via encrypted headers.',
    apiKeyGetFreeLink: 'Get 100% Free API Key at Google AI Studio',
    apiKeySaveBtn: 'Save API Key',
    apiKeyRemoveBtn: 'Remove & Use Default',
    apiKeyTestBtn: 'Test Connection',
    apiKeyTesting: 'Validating key with Gemini...',
    apiKeyValidSuccess: 'API Key is valid and connected successfully!',
    apiKeyInvalidError: 'Invalid key or quota exceeded.',
    apiKeyUsingDefault: 'Server Key (Free)',
    apiKeyUsingCustom: 'Custom Key Active',
    apiKeyBtnTooltip: 'Configure personal Gemini API Key (BYOK)',
    apiKeyUnlimitedPromo: '💡 To use unlimited folders for free, get a free Gemini API Key from Google AI Studio and paste it in the top right corner.',
    apiKeyGuideTitle: 'How to get a Free API Key (Takes 30s):',
    apiKeyGuideStep1: '1. Click the link above to visit Google AI Studio.',
    apiKeyGuideStep2: '2. Sign in with Gmail and click the blue "Create API key" button.',
    apiKeyGuideStep3: '3. Copy the key (starts with AIza...), paste it above, and Save.',
    
    // Cowork Workspace
    coworkTitle: 'Cowork Workspace & Multimodal File Intelligence',
    coworkSubtitle: 'Drag & drop entire project directories, PDFs, CSVs, Excel, or source code. The Virtual Team will inspect and synthesize comprehensive findings.',
    coworkUploadFolderBtn: 'Add Folder',
    coworkUploadFilesBtn: 'Add Files',
    coworkSampleProject: 'Load Sample Kit',
    coworkNoFilesTitle: 'No Workspace Session Loaded',
    coworkNoFilesDesc: 'Click "Add Folder", "Add Files", or drag & drop files into the left panel to begin.',
    coworkVirtualTeamTitle: 'Virtual Team & Specialized Roles',
    coworkVirtualTeamDesc: 'Select an expert persona to tailor the analytical framework and deliverables:',
    coworkCustomQueryLabel: 'Specific Directives or Workspace Query:',
    coworkCustomQueryPlaceholder: "💡 Prompt Engineering Tips:\n- 🎯 Specific Action: 'Find and fix SQL Injection vulnerabilities in...' or 'Optimize the calculation loop...'\n- 🎭 Context / Role: 'Acting as Chief Financial Officer, analyze the cash flow statement...'\n- 📊 Output Format: 'Create a pros/cons comparison matrix', 'Write a concise Executive Summary...'",
    coworkAnalyzeBtn: 'Extract Insights & Synthesize',
    coworkAnalyzingBtn: 'Omni Engine is auditing & synthesizing workspace...',
    coworkShareReport: 'Share Report',
    coworkCopyReport: 'Copy Findings',
    coworkCopied: 'Copied!',
    coworkExport: 'Export Report',
    coworkClearFiles: 'Clear All Files',
    coworkViewTree: 'Directory Tree',
    coworkViewCompact: 'Compact View',
    coworkFilesCount: 'files',
    coworkSampleKitSaasTitle: '📁 SaaS Backend API Project (Mini-Project)',
    coworkSampleKitSaasDesc: 'Structure includes configuration files, auth router, and user database models.',
    coworkSampleKitFinTitle: '📊 3-Branch Financial Performance Reports',
    coworkSampleKitFinDesc: 'Q3 revenue matrices for New York, London, Singapore and consolidation notes.',
    coworkFilesAddedAlert: 'Files successfully added to your Cowork workspace.',
    coworkEmptyAlert: 'Please upload at least 1 file/folder or enter an analysis prompt.',
    coworkDepthModeLabel: 'Deep Reasoning & Audit Protocol:',
    coworkDepthUltra: '🔬 Ultra-Deep Master Audit',
    coworkDepthUltraDesc: 'Exhaustive 5-tier audit, file-by-file citations, comparative data matrices, and blindspot identification (Outperforming Claude 3.5 Sonnet).',
    coworkDepthRedTeam: '🛡️ Red Team Adversarial Audit',
    coworkDepthRedTeamDesc: 'Acts as the most rigorous contrarian auditor, discovering security vulnerabilities, logic fallacies, and catastrophic failure modes.',
    coworkDepthRefactor: '🎯 Full Production Output & Refactor',
    coworkDepthRefactorDesc: 'Outputs 100% complete refactored code or legal/business drafts ready for production with zero truncation.',
    coworkDepthExecutive: '⚡ Executive 80/20 Brief',
    coworkDepthExecutiveDesc: 'Concise executive synthesis focused on pivotal decisions, key metrics, and strategic takeaways.',
    coworkOutputLangLabel: 'Audit Report Language:',
    coworkLangVi: '🇻🇳 Academic & Executive Vietnamese',
    coworkLangEn: '🇬🇧 Global Executive & Research English',
    coworkLangBilingual: '🌐 Bilingual Parallel Synthesis (EN - VI)',
    coworkClaudeSurpassingBadge: 'Exceeding Claude 3.5: 1M+ Token Context & 5-Tier Audit Engine',
    coworkPresetAuditCode: '🛠️ Deep Codebase & Security Vulnerability Audit',
    coworkPresetAuditFinance: '📈 Cross-Reconciliation, Margins & Cash Flow Vulnerability',
    coworkPresetAuditLegal: '⚖️ Legal Liability, Indemnity Traps & Exact Redlines',
    coworkPresetAuditStrategy: '🧭 Systemic Architecture, Bottlenecks & Execution Roadmap',
    
    // Chat View
    chatPlaceholder: 'Ask research inquiries, drafting directives, or document synthesis questions...',
    chatSendBtn: 'Send',
    chatClearBtn: 'Clear Chat',
    chatClearConfirm: 'Are you sure you want to reset this conversation?',
    chatModeGeneral: 'Omni Generalist',
    chatModeResearch: 'Deep Research & Digest',
    chatModeWriter: 'Master Prose & Copy',
    chatModeVideo: 'Cinematic Storyboard',
    chatModeCritic: 'Devil\'s Advocate Logic',
    chatAttachFiles: 'Attach Files',
    chatDropzoneText: 'Drag & drop images, PDFs, CSVs, or code files here',
    chatGreetingTitle: 'Welcome! I am Omni Cowork AI Assistant.',
    chatGreetingDesc: 'I can assist you with multimodal document synthesis, prompt alchemy, multi-file workspace audits, and strategic intelligence.',
    chatSuggestion1: 'Audit commercial agreements for liability exposures',
    chatSuggestion2: 'Engineer an elite prompt matrix for complex analysis',
    chatSuggestion3: 'Analyze quarterly financial growth trajectories',
    chatSuggestion4: 'Design a 30-day viral short-form video roadmap',
    
    // Prompt Alchemist
    alchemistTitle: 'Master Prompt Alchemist',
    alchemistSubtitle: 'Transform raw inquiries into elite Master Prompts equipped with role matrices, cognitive constraints, and anti-hallucination protocols.',
    alchemistRawPromptLabel: 'Raw User Prompt:',
    alchemistRawPromptPlaceholder: 'e.g., Write me a sales launch email for our new product...',
    alchemistRawLabel: 'Raw User Prompt:',
    alchemistRawPlaceholder: 'Enter the prompt you use on a daily basis...',
    alchemistGoalLabel: 'Target Strategic Outcome (Optional):',
    alchemistGoalPlaceholder: 'e.g., Maximum conversion rate, executive tone, zero corporate fluff...',
    alchemistEnhanceBtn: 'Alchemize Master Prompt',
    alchemistEnhancingBtn: 'Synthesizing and engineering elite prompt...',
    alchemistEnhancedTitle: 'Refined Master Prompt',
    alchemistTechniquesLabel: 'Advanced Frameworks Applied:',
    alchemistTechniques: 'Advanced Frameworks Applied:',
    alchemistWhySuperiorLabel: 'Why This Version Delivers 10x Results:',
    alchemistWhySuperior: 'Why This Version Outperforms The Original:',
    alchemistSystemInstructionLabel: 'Recommended System Instruction:',
    alchemistRunBtn: 'Test Prompt with Gemini',
    alchemistRun: 'Execute Test Run Now',
    alchemistRunningBtn: 'Gemini is reasoning and executing...',
    alchemistTestResultsTitle: 'Real-World Execution Output:',
    alchemistCopyPrompt: 'Copy Master Prompt',
    alchemistCopy: 'Copy Master Prompt',
    alchemistSamplePresets: 'Preset Sample Inquiries:',
    alchemistSampleRaw1: 'Create a launch marketing plan for our new product',
    alchemistSampleGoal1: 'Multi-channel breakdown with budget allocation and video scripts',
    
    // Workflow Chains
    workflowsTitle: 'Multi-Step Workflow Chains',
    workflowsSubtitle: 'Execute coordinated sequential prompts to systematically solve complex multi-layered challenges.',
    chainsTitle: 'Multi-Step Workflow Chains',
    chainsSubtitle: 'Execute coordinated sequential prompts to systematically solve complex multi-layered challenges.',
    chainsStepsProcess: 'Workflow Sequence Pipeline:',
    chainsStepPrefix: 'Step',
    chainsInputLabel: 'Initial Baseline Context Input:',
    chainsRunningBtn: 'Executing multi-step automated chain...',
    chainsRunBtn: 'Run Full Workflow Chain',
    chainsStepResultsHeader: 'Step-by-Step Execution Report:',
    chainsCopyStep: 'Copy step output',
    workflowInitialInputLabel: 'Initial Input / Baseline Context:',
    workflowExecuteChainBtn: 'Execute Workflow Chain',
    workflowExecutingChainBtn: 'Running sequential chain steps...',
    workflowStepNum: 'Step',
    workflowStepDone: 'Completed',
    workflowResultsTitle: 'Workflow Execution Report',
    workflowCopyResults: 'Copy All Results',
    
    // Custom Tip Generator
    generatorTitle: 'Custom AI Playbook & Tip Generator',
    generateTitle: 'Custom AI Playbook & Tip Generator',
    generatorSubtitle: 'Specify your domain and target goals; AI will synthesize an original, bespoke prompt engineering framework just for you.',
    generateSubtitle: 'Specify your domain and target goals; AI will synthesize an original, bespoke prompt engineering framework just for you.',
    generatePresetHeader: 'Suggested Topics & Target Scenarios',
    generatorTopicLabel: 'Profession / Topic / Domain Challenge:',
    generateTopicLabel: 'Profession / Domain Focus Area:',
    generatorTopicPlaceholder: 'e.g., B2B Marketing Director, Pediatrician, Backend Cloud Architect...',
    generatorCategoryLabel: 'Category:',
    generatorDifficultyLabel: 'Difficulty Level:',
    generatorGoalLabel: 'Specific Measurable Objective:',
    generateGoalLabel: 'Target Operational Objective:',
    generatorGoalPlaceholder: 'e.g., Triple technical spec drafting speed, automate weekly board briefs...',
    generatorSubmitBtn: 'Generate Bespoke Playbook',
    generatorSubmittingBtn: 'Synthesizing original framework...',
    generateRunningBtn: 'Synthesizing bespoke framework structure...',
    generateRunBtn: 'Generate Bespoke Playbook',
    generateSaveLibBtn: 'Save to Playbook Library',
    generateTestAiBtn: 'Test with Gemini AI',
    
    // Live Radar
    radarTitle: 'Live Real-Time AI Radar Stream',
    radarSubtitle: 'Scours and generates groundbreaking, undiscovered prompt engineering techniques in real time.',
    radarScanBtn: 'Scan for Novel AI Techniques',
    radarScanningBtn: 'Radar is exploring reasoning frontiers...',
    radarLiveFeedTitle: 'Live Discovery Feed',
    radarEmptyFeed: 'No new techniques scanned yet. Click the scan button above to activate the radar.',
    
    // Tip Card & Modal
    tipRunModalTitle: 'Execute Playbook Directly with Gemini',
    tipRunBtn: 'Run Prompt Now',
    tipRunningBtn: 'Reasoning & executing...',
    tipResultTitle: 'Execution Output from Gemini:',
    tipCopyPrompt: 'Copy Prompt',
    tipCopyResult: 'Copy Output',
    tipMechanismLabel: 'LLM Scientific Mechanism:',
    tipMechanicsHeader: 'Deep Reasoning LLM Mechanics:',
    tipAdvantageLabel: 'Unique Edge & Leverage:',
    tipCoreAdvantage: 'Core strategic edge:',
    tipHowToUseLabel: 'Application Guide:',
    tipHowToUseHeader: 'Practical Application Guide:',
    tipFollowUpLabel: 'Follow-Up Techniques:',
    tipFollowUpChains: 'Deep-Dive Follow-Up Chains:',
    tipVariablesLabel: 'Customizable Variables:',
    tipVariablesTitle: 'Customize Scenario Variables:',
    tipPromptReadyLabel: 'Standardized Master Prompt Template:',
    tipDemoLabel: 'Sample Output Demonstration:',
    tipSampleOutputHeader: 'Sample Demonstration Output:',
    tipTagsLabel: 'Tags:',
    tipBookmark: 'Bookmark to Favorites',
    tipBookmarked: 'Bookmarked',
    tipTestWithAi: 'Execute now with Gemini',
    tipTabPlayground: 'Playground & Customization',
    tipTabMechanics: 'Deep Mechanics',
    tipTabDemo: 'Sample Output',
    modalClose: 'Close',
    
    // Saved View
    savedTitle: 'Saved Playbooks & Master Prompts',
    savedSubtitle: 'All your bookmarked master prompts and execution strategies ready for instant daily retrieval.',
    savedEmptyTitle: 'No saved playbooks yet',
    savedEmptyDesc: 'Click the Bookmark icon on any tip card in the library to save it here for quick daily access.',
    savedCopyAll: 'Copy All Saved Prompts',
    savedExportMd: 'Export Markdown File',
    
    // Industry Playbooks
    industryTitle: 'Industry Specialized Playbooks',
    industrySubtitle: 'Standardized prompt architectures tailored for Marketing, Real Estate, Legal & Compliance, and Pedagogy.',
    industryRoleLabel: 'Expert Persona:',
    industryFillInputs: 'Customize Scenario Parameters:',
    industryGenerateBtn: 'Generate Professional Report Now',
    industryGeneratingBtn: 'Analyzing and compiling report...',
    industryResultTitle: 'Generated Professional Report',
    industryExpectedFormatLabel: 'Standard Output Architecture:',
    industryFilterAll: 'All Industries',
    industryFilterMarketing: 'Marketing & Growth',
    industryFilterRealEstate: 'Real Estate & Valuation',
    industryFilterLegal: 'Legal & Contract Audit',
    industryFilterFinance: 'Finance & Forensic Audit',
    industryFilterProcurement: 'Procurement & Tender Bidding',
    industryFilterEducation: 'Education & Pedagogy',
    industryFilterHealthcare: 'Healthcare & BioTech',
    industryFilterTechArchitecture: 'Cloud & Cyber Security',
    industryFilterSupplyChain: 'Supply Chain & Manufacturing',
    industrySendToCowork: 'Send to Multi-File Workspace',
    industryExportMd: 'Export Report (.md)',
    industryExportAllMatrix: 'Export Full Matrix (.md)',
    industryTierExecutive: 'Executive Tier (C-Level)',
    industryTierSpecialist: 'Specialist Tier (Principal)',
    industryTierOperational: 'Operational Tier',
    industryStandardLabel: 'Standard Compliance:',
    industryFollowUpChainsLabel: 'Extended Analytical Chains:',
    industryModelEngineLabel: 'Execution Model:',
    industryTemplateList: 'Industry Master Templates:',
    industryCustomizeTitle: 'Customize Execution Parameters:',
    industryCompiledLabel: 'Compiled Master Prompt:',
    industryCopyBtn: 'Copy Prompt',
    industryRunningBtn: 'Gemini is synthesizing findings...',
    industryRunBtn: 'Execute with Gemini Now',
    industrySendToChat: 'Send to AI Chat',
    industryAnalysisResult: 'Specialized Analytical Findings:',
    
    // Categories & Difficulties
    categoryWork: 'Work & Productivity',
    categoryLearning: 'Reasoning & Hyper-Learning',
    categoryLifestyle: 'Life & Culinary',
    categoryCreative: 'Creative & Visual Arts',
    categorySystemHack: 'System Hacks & Prompting',
    catAll: '✨ All Secret Tips',
    catWork: '💼 Work & Productivity',
    catLearning: '🧠 Reasoning & Hyper-Learning',
    catLifestyle: '🏡 Life & Culinary',
    catCreative: '🎨 Creative & Visual Arts',
    catSystemHack: '⚡ System Hacks & Prompting',
    
    // Shared & Status
    onlineUsers: 'active globally',
    realtimeConnected: 'Real-time Connected',
    realtimeReconnecting: 'Reconnecting...',
    searchPlaceholder: 'Search playbook, keywords, master prompts...',
    allCategories: 'All Categories',
    allDifficulties: 'All Difficulties',
    diffIntermediate: 'Intermediate',
    diffAdvanced: 'Advanced',
    diffMastery: 'Mastery',
    copySuccess: 'Copied to clipboard!',
    close: 'Close',
    cancel: 'Cancel',
    save: 'Save',
    footerText: 'Omni Cowork Studio • Multimodal AI Intelligence & Workspace Platform',
    authorBadge: 'Architected by Le van Su - Vietnam 🇻🇳',
    authorCredit: 'Curated & Built by Le van Su (Vietnam)',
    authorTag: 'Le van Su - Vietnam',
    poweredByGemini: 'Powered by Google Gemini 3.7 Flash',
  }
};

interface LanguageContextType {
  lang: Language;
  setLang: (lang: Language) => void;
  t: Translations;
  toggleLang: () => void;
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export const LanguageProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [lang, setLangState] = useState<Language>(() => {
    try {
      const stored = localStorage.getItem('gem_app_lang');
      if (stored === 'en' || stored === 'vi') return stored;
      if (typeof navigator !== 'undefined' && navigator.language && !navigator.language.startsWith('vi')) {
        return 'en';
      }
    } catch (e) {}
    return 'vi';
  });

  const setLang = (newLang: Language) => {
    setLangState(newLang);
    try {
      localStorage.setItem('gem_app_lang', newLang);
    } catch (e) {}
  };

  const toggleLang = () => {
    setLang(lang === 'vi' ? 'en' : 'vi');
  };

  const value = {
    lang,
    setLang,
    t: translations[lang],
    toggleLang,
  };

  return (
    <LanguageContext.Provider value={value}>
      {children}
    </LanguageContext.Provider>
  );
};

export const useLanguage = (): LanguageContextType => {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
};
