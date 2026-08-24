import { IndustryPromptTemplate } from '../types';
import { Language } from '../context/LanguageContext';

const INDUSTRY_PROMPT_TEMPLATES_VI: IndustryPromptTemplate[] = [
  // 1. Marketing & Growth
  {
    id: 'mkt-growth-strategy',
    industry: 'marketing',
    title: 'Chiến Lược Tăng Trưởng & Phễu Chuyển Đổi Đa Kênh',
    badge: 'Marketing Matrix',
    role: 'Giám Đốc Tăng Trưởng & CMO (Chief Marketing Officer) Chuyên Gia Brand & Performance Marketing',
    contextDesc: 'Xây dựng kế hoạch ra mắt sản phẩm/chiến dịch marketing toàn diện kết hợp Paid Ads, SEO, KOC/KOL, Email Nurturing và tối ưu tỷ lệ chuyển đổi (CRO).',
    promptText: `Hãy xây dựng một Bản Chiến Lược Marketing & Tăng Trưởng Toàn Diện cho:
- **Sản phẩm / Dịch vụ**: {product_name}
- **Khách hàng mục tiêu (Target Persona)**: {target_audience}
- **Ngân sách & Mục tiêu doanh số**: {budget_and_goals}
- **Lợi thế cạnh tranh độc nhất (USP)**: {usp_advantage}

Yêu cầu đầu ra theo ma trận 5 phần:
1. **Phân Tích Chân Dung Khách Hàng (Customer Persona Deep Dive)**: Nỗi đau (Pains), Khát vọng (Gains), Rào cản tâm lý mua hàng (Barriers).
2. **Kiến Trúc Phễu Chuyển Đổi (Full-Funnel TOFU-MOFU-BOFU)**: Thông điệp cốt lõi và định dạng content cho từng tầng phễu.
3. **Kế Hoạch Phân Bổ Kênh & Ngân Sách (Channel Mix)**: Tỷ lệ phân bổ ngân sách giữa Meta Ads, Google Ads, TikTok, SEO, Referral.
4. **Mẫu Kịch Bản Quảng Cáo Đột Phá (High-Converting Ad Angles)**: 3 kịch bản video hook 3s đầu tiên và 2 mẫu bài viết AIDA.
5. **Bộ Chỉ Số Đo Lường & Tối Ưu (KPIs & Metrics Table)**: CPA, CAC, ROAS, LTV và phương án A/B Testing liên tục.`,
    inputs: [
      { key: 'product_name', label: 'Tên Sản Phẩm / Dịch Vụ', placeholder: 'Ví dụ: Ứng dụng quản lý tài chính cá nhân thông minh FinEase', defaultValue: 'SaaS Quản lý Bán hàng Đa kênh Thông Minh' },
      { key: 'target_audience', label: 'Đối Tượng Mục Tiêu', placeholder: 'Ví dụ: Chủ shop online và doanh nghiệp bán lẻ vừa & nhỏ 25-40 tuổi', defaultValue: 'Chủ shop bán lẻ, kinh doanh online TikTok/Shopee tại Việt Nam' },
      { key: 'budget_and_goals', label: 'Ngân Sách & Mục Tiêu', placeholder: 'Ví dụ: 50 triệu/tháng, mục tiêu 1000 khách hàng đăng ký dùng thử', defaultValue: 'Ngân sách 100 triệu VNĐ/tháng, mục tiêu 1,500 khách hàng đăng ký dùng thử' },
      { key: 'usp_advantage', label: 'Lợi Thế Cạnh Tranh (USP)', placeholder: 'Ví dụ: Tự động đồng bộ tồn kho thời gian thực với AI dự đoán xu hướng', defaultValue: 'Tự động đồng bộ kho đa sàn trong 1 giây, tích hợp AI viết content livestream' }
    ],
    expectedOutputFormat: 'Bảng ma trận chiến lược Markdown, phân bổ tỷ lệ ngân sách chi tiết và 3 mẫu kịch bản quảng cáo hoàn chỉnh.',
    tags: ['Marketing', 'Performance', 'Full-Funnel', 'Ad Copy', 'CRO']
  },
  {
    id: 'mkt-viral-content',
    industry: 'marketing',
    title: 'Kịch Bản Video Ngắn Triệu View & Ma Trận Content 30 Ngày',
    badge: 'Viral Engine',
    role: 'Chuyên Gia Sáng Tạo Nội Dung Viral TikTok & Reels / Shorts Top Tier',
    contextDesc: 'Thiết kế chuỗi kịch bản video ngắn giữ chân người xem từ 3 giây đầu, phân loại theo thang cảm xúc và lộ trình 30 ngày.',
    promptText: `Thiết kế Ma Trận Content & Kịch Bản Video Ngắn TikTok/Reels/Shorts cho chủ đề:
- **Chủ đề / Ngành hàng**: {niche_topic}
- **Phong cách thương hiệu**: {brand_voice}
- **Mục tiêu chuyển đổi**: {conversion_goal}

Đầu ra bao gồm:
1. **10 Hook Câu Dẫn 3 Giây Đầu Bắt Buộc Dừng Lướt**: Phân loại theo (Gây tò mò, Đập tan hiểu lầm, Đánh trúng nỗi đau, Cảnh báo nguy hiểm).
2. **Kịch Bản Chi Tiết Cho 3 Video Trọng Tâm**: Bao gồm [Góc Máy / Visual] - [Lời Thoại Voiceover / Sound FX] - [Text On Screen] - [CTA Call to action].
3. **Lịch Biên Tập Content 30 Ngày (Content Calendar Table)**: Phân bố theo công thức 40% Giáo dục/Giá trị, 30% Hậu trường/Xây dựng lòng tin, 20% Giải trí/Bắt trend, 10% Bán hàng trực diện.`,
    inputs: [
      { key: 'niche_topic', label: 'Chủ đề / Ngành Hàng', placeholder: 'Ví dụ: Khóa học lập trình AI cho người mới bắt đầu', defaultValue: 'Thời trang nam tối giản & phong cách sống công sở hiện đại' },
      { key: 'brand_voice', label: 'Tone Giọng & Phong Cách', placeholder: 'Ví dụ: Trẻ trung, hóm hỉnh, thực tế', defaultValue: 'Lịch lãm, thông minh, tinh tế, truyền cảm hứng' },
      { key: 'conversion_goal', label: 'Mục Tiêu Chuyển Đổi', placeholder: 'Ví dụ: Thu hút 500 comment tư vấn mua combo áo sơ mi', defaultValue: 'Kéo traffic vào gian hàng Shopee Mall và nhận mã giảm giá' }
    ],
    expectedOutputFormat: 'Bảng lịch 30 ngày và 3 kịch bản phân cảnh chi tiết (Visual / Audio / CTA).',
    tags: ['TikTok', 'Reels', 'Shorts', 'Viral Content', 'Hook 3s']
  },

  // 2. Real Estate (Bất Động Sản)
  {
    id: 'real-estate-project-pitch',
    industry: 'real_estate',
    title: 'Thuyết Minh Dự Án & Hồ Sơ Phân Tích Tiềm Năng Đầu Tư BĐS',
    badge: 'BĐS Chuyên Nghiệp',
    role: 'Chuyên Gia Tư Vấn Đầu Tư Bất Động Sản Cao Cấp & Định Giá Tài Sản',
    contextDesc: 'Biên soạn bài thuyết minh phân tích pháp lý, hạ tầng, bài toán dòng tiền cho thuê và tiềm năng tăng giá cho nhà đầu tư.',
    promptText: `Hãy lập Bản Thuyết Minh Dự Án & Phân Tích Tiềm Năng Đầu Tư cho Bất Động Sản sau:
- **Tên dự án / Khu vực**: {project_location}
- **Loại hình & Giá bán dự kiến**: {property_type_price}
- **Hạ tầng & Tiện ích nổi bật**: {infrastructure_amenities}
- **Hồ sơ pháp lý & Tiến độ**: {legal_and_progress}

Cấu trúc phân tích chuyên sâu:
1. **Đánh Giá Vị Trí Kim Cương & Đòn Bẩy Hạ Tầng**: Khả năng kết nối giao thông, các dự án hạ tầng trọng điểm sắp triển khai trong 2-5 năm tới.
2. **Bảng Phân Tích Bài Toán Dòng Tiền & Tỷ Suất Sinh Lời (ROI / Cap Rate)**: Dự phóng tỷ suất cho thuê (%) và tiềm năng tăng giá vốn (Capital Gain) theo 3 kịch bản: Thận trọng (Conservative), Cơ sở (Base), Lạc quan (Optimistic).
3. **Thẩm Định Pháp Lý & Biện Pháp Giảm Thiểu Rủi Ro**: Giấy phép xây dựng, sổ hồng/sổ đỏ, uy tín chủ đầu tư.
4. **Bộ Tài Liệu Sales Pitch Cho Môi Giới (Sales Talking Points)**: 5 câu trả lời đắt giá khi khách hàng chê "Giá cao", "Vị trí xa", "Lo ngại thị trường chững".`,
    inputs: [
      { key: 'project_location', label: 'Tên Dự Án / Khu Vực', placeholder: 'Ví dụ: Phân khu The Beverly - Vinhomes Grand Park, TP. Thủ Đức', defaultValue: 'Khu Đô Thị Sinh Thái Eco River - TP. Thủ Đức, TP.HCM' },
      { key: 'property_type_price', label: 'Loại Hình & Mức Giá', placeholder: 'Ví dụ: Căn hộ 2PN 70m2, giá 4.2 tỷ VNĐ', defaultValue: 'Nhà phố thương mại Shophouse 1 trệt 3 lầu, 120m2, giá 12.5 tỷ VNĐ' },
      { key: 'infrastructure_amenities', label: 'Hạ Tầng & Tiện Ích', placeholder: 'Ví dụ: Nằm cạnh Vành Đai 3, TTTM Vincom Megamall lớn nhất miền Nam', defaultValue: 'Mặt tiền đường trục 40m, kết nối Vành Đai 3 và tuyến Metro số 1, công viên ven sông 5ha' },
      { key: 'legal_and_progress', label: 'Pháp Lý & Tiến Độ', placeholder: 'Ví dụ: Đã có giấy phép 1/500, bàn giao quý 4/2026', defaultValue: 'Đã hoàn thiện pháp lý 1/500 và giấy phép xây dựng, dự kiến cất nóc Q2/2027, sổ hồng sở hữu lâu dài' }
    ],
    expectedOutputFormat: 'Bảng đối chiếu kịch bản sinh lời ROI, phân tích hạ tầng vĩ mô và kịch bản đối thoại xử lý từ chối của khách hàng.',
    tags: ['Bất Động Sản', 'Đầu Tư BĐS', 'Phân Tích ROI', 'Sales Pitch', 'Pháp Lý']
  },

  // 3. Legal & Corporate Compliance (Luật & Pháp Lý Doanh Nghiệp)
  {
    id: 'legal-contract-audit',
    industry: 'legal',
    title: 'Rà Soát Rủi Ro Hợp Đồng & Thẩm Định Pháp Lý (Contract Audit)',
    badge: 'Legal Shield',
    role: 'Luật Sư Cao Cấp Chuyên Ngành Hợp Đồng Thương Mại & M&A Doanh Nghiệp',
    contextDesc: 'Rà soát toàn diện các điều khoản bất lợi, nguy cơ phạt vi phạm, cơ chế bồi thường thiệt hại và giải quyết tranh chấp.',
    promptText: `Hãy thực hiện Thẩm Tra & Rà Soát Rủi Ro Pháp Lý Cho Bản Dự Thảo Hợp Đồng / Tình Huống Pháp Lý sau:
- **Loại hợp đồng / Thỏa thuận**: {contract_type}
- **Các bên tham gia**: {contract_parties}
- **Nội dung / Điều khoản trọng yếu cần kiểm tra**: {key_terms_content}
- **Luật điều chỉnh mong muốn**: {governing_law}

Yêu cầu báo cáo thẩm tra pháp lý:
1. **Bảng Đánh Giá Rủi Ro 3 Cấp Độ (Cao - Trung Bình - Thấp)**: Xác định rõ điều khoản nào có bẫy ngôn từ, bất lợi đơn phương hoặc trái luật định.
2. **Đề Xuất Soạn Thảo Lại (Redline / Revised Clauses)**: Cung cấp trực tiếp câu chữ (wording) sửa đổi để bảo vệ quyền lợi tối đa cho thân chủ.
3. **Rà Soát Cơ Chế Phạt Vi Phạm & Bồi Thường Thiệt Hại (Liquidated Damages & Penalties)**: Phù hợp với Bộ luật Dân sự và Luật Thương mại hiện hành.
4. **Quy Trình Xử Lý Tranh Chấp & Bất Khả Kháng (Force Majeure & Dispute Resolution)**: Tối ưu lựa chọn giữa Tòa án nhân dân và Trọng tài Thương mại (VIAC).`,
    inputs: [
      { key: 'contract_type', label: 'Loại Hợp Đồng', placeholder: 'Ví dụ: Hợp đồng hợp tác kinh doanh (BCC) phân chia lợi nhuận', defaultValue: 'Hợp Đồng Cung Cấp Dịch Vụ Phát Triển Phần Mềm & Chuyển Giao Quyền Sở Hữu Trí Tuệ' },
      { key: 'contract_parties', label: 'Các Bên Tham Gia', placeholder: 'Ví dụ: Bên Thuê (Bên A) và Bên Cung Cấp Dịch Vụ (Bên B)', defaultValue: 'Bên Đặt Hàng (Doanh nghiệp bán lẻ) và Bên Gia Công Công Nghệ (Software House)' },
      { key: 'key_terms_content', label: 'Tóm Tắt Nội Dung / Điều Khoản Cần Thẩm Định', placeholder: 'Ví dụ: Điều khoản thanh toán theo tiến độ, bảo hành 12 tháng, bảo mật thông tin NDA', defaultValue: 'Quy định bàn giao mã nguồn nguồn mở, bảo hành lỗi trọn đời, phạt 30% giá trị hợp đồng nếu chậm tiến độ 7 ngày, quyền sở hữu bản quyền thuộc về bên A ngay khi ký hợp đồng' },
      { key: 'governing_law', label: 'Luật Điều Chỉnh', placeholder: 'Ví dụ: Pháp luật Việt Nam (Luật Thương mại & Luật SHTT)', defaultValue: 'Pháp luật Nước Cộng Hòa Xã Hội Chủ Nghĩa Việt Nam (Luật Sở Hữu Trí Tuệ & Luật Thương Mại)' }
    ],
    expectedOutputFormat: 'Bảng đối chiếu 3 cột: [Điều khoản hiện tại] - [Rủi ro tiềm ẩn] - [Điều khoản soạn lại đề xuất (Redline)].',
    tags: ['Pháp Lý', 'Hợp Đồng', 'Thẩm Định Rủi Ro', 'Sở Hữu Trí Tuệ', 'Thương Mại']
  },

  // 4. Finance & Corporate Forensics (Tài Chính & Thẩm Định Doanh Nghiệp)
  {
    id: 'fin-statement-forensics',
    industry: 'finance',
    title: 'Thẩm Định Báo Cáo Tài Chính & Bóc Tách Rủi Ro Dòng Tiền (Forensic Analysis)',
    badge: 'Tài Chính Chuyên Sâu',
    role: 'Giám Đốc Tài Chính (CFO) & Chuyên Gia Thẩm Định Tài Chính Doanh Nghiệp (CFA)',
    contextDesc: 'Phân tích toàn diện 3 báo cáo tài chính (CĐKT, KQKD, LCTT), phát hiện dòng tiền âm bất thường, bẫy nợ vay, tỷ số DuPont và chỉ số sức khỏe tài chính Altman Z-Score.',
    promptText: `Hãy thực hiện Phân Tích & Thẩm Định Báo Cáo Tài Chính Doanh Nghiệp cho:
- **Tên Doanh Nghiệp / Ngành Nghề**: {company_industry}
- **Giai đoạn phân tích / Số liệu chính**: {financial_period_data}
- **Mối quan ngại trọng tâm**: {core_concern}
- **Mục tiêu báo cáo**: {analysis_objective}

Yêu cầu báo cáo phân tích tài chính chuyên nghiệp:
1. **Phân Tích Sức Khỏe Dòng Tiền (Cash Flow Deep Dive)**: Đối chiếu Lợi nhuận thuần vs Dòng tiền thuần từ hoạt động kinh doanh (CFO). Đánh giá tính bền vững của dòng tiền.
2. **Bộ Chỉ Số Tài Chính Cốt Lõi (Financial Ratios Matrix)**:
   - Khả năng thanh toán: Quick Ratio, Current Ratio.
   - Hiệu quả hoạt động: Vòng quay hàng tồn kho, Kỳ thu tiền bình quân (DSO).
   - Đòn bẩy tài chính: Debt/Equity, Khả năng chi trả lãi vay (ICR).
   - Phân tích DuPont 3 nhân tố: Tỷ suất sinh lời ROE = Biên lợi nhuận ròng × Vòng quay tài sản × Đòn bẩy tài chính.
3. **Cảnh Báo Dấu Hiệu Bất Thường (Red Flags & Forensic Checks)**: Các khoản phải thu tăng đột biến, hàng tồn kho ứ đọng, nợ vay ngắn hạn tài trợ tài sản dài hạn.
4. **Kết Luận & Khuyến Nghị Quản Trị / Đầu Tư**: Chấm điểm rủi ro (Thấp - Trung bình - Cao) và hành động cụ thể.`,
    inputs: [
      { key: 'company_industry', label: 'Doanh Nghiệp / Ngành Nghề', placeholder: 'Ví dụ: Công ty Cổ phần Sản xuất & Bán lẻ FMCG', defaultValue: 'Công ty Cổ phần Thương mại & Bán lẻ Công nghệ' },
      { key: 'financial_period_data', label: 'Giai Đoạn & Số Liệu Chính', placeholder: 'Ví dụ: Doanh thu 500 tỷ, LNST 25 tỷ, Dòng tiền HĐKD âm 15 tỷ, Nợ vay 300 tỷ', defaultValue: 'Doanh thu 850 tỷ (tăng 20%), LNST 45 tỷ, CFO âm 32 tỷ, Phải thu khách hàng tăng 65%, Nợ vay ngân hàng 420 tỷ' },
      { key: 'core_concern', label: 'Mối Quan Ngại Trọng Tâm', placeholder: 'Ví dụ: Dòng tiền kinh doanh âm kéo dài, nợ vay áp lực lớn', defaultValue: 'Chất lượng lợi nhuận có dấu hiệu bị thổi phồng qua nợ phải thu, rủi ro mất thanh khoản ngắn hạn' },
      { key: 'analysis_objective', label: 'Mục Tiêu Báo Cáo', placeholder: 'Ví dụ: Đánh giá khả năng cấp tín dụng hạn mức 50 tỷ', defaultValue: 'Thẩm định cấp hạn mức tín dụng tài trợ vốn lưu động và xếp hạng tín nhiệm nội bộ' }
    ],
    expectedOutputFormat: 'Bảng ma trận chỉ số tài chính, phân tích DuPont 3 tầng, danh mục 5 cảnh báo đỏ và khuyến nghị xếp hạng tín dụng.',
    tags: ['Tài Chính', 'BCTC', 'Dòng Tiền', 'DuPont', 'Định Giá', 'Thẩm Định']
  },

  // 5. Procurement & Tender Bidding (Đấu Thầu & Quản Lý Dự Án)
  {
    id: 'procurement-tender-audit',
    industry: 'procurement',
    title: 'Bóc Tách Hồ Sơ Mời Thầu (HSMT) & Lập Ma Trận Đối Chiếu Năng Lực',
    badge: 'Đấu Thầu Chuẩn',
    role: 'Trưởng Ban Đấu Thầu & Chuyên Gia Mua Sắm Chiến Lược Doanh Nghiệp',
    contextDesc: 'Phân tích chi tiết HSMT, bóc tách các điều kiện tiên quyết (Go/No-go), ma trận chấm điểm kỹ thuật - tài chính, bẫy hồ sơ và chiến lược trúng thầu.',
    promptText: `Hãy thực hiện Bóc Tách Hồ Sơ Mời Thầu (HSMT) & Lập Ma Trận Đấu Thầu cho gói thầu sau:
- **Tên Gói Thầu / Dự Án**: {tender_project_name}
- **Chủ Đầu Tư / Bên Mời Thầu**: {procuring_entity}
- **Tiêu Chí Trọng Yếu Trong HSMT**: {key_requirements}
- **Năng Lực Hiện Tại Của Nhà Thầu**: {contractor_capacity}

Yêu cầu tài liệu phân tích đấu thầu:
1. **Phân Tích Điều Kiện Tiên Quyết (Go / No-Go Criteria)**: Đánh giá tính hợp lệ tư cách pháp nhân, năng lực tài chính (doanh thu bình quân, hạn mức tín dụng cam kết), kinh nghiệm thực hiện hợp đồng tương tự.
2. **Ma Trận Chấm Điểm Kỹ Thuật (Technical Scoring Breakdown)**:
   - Nhân sự chủ chốt & chứng chỉ hành nghề.
   - Thiết bị, giải pháp thi công / triển khai.
   - Biện pháp đảm bảo chất lượng, ATLĐ và tiến độ.
3. **Phát Hiện Điểm Bất Lợi & Bẫy Kỹ Thuật Trong HSMT (Hazard Identification)**: Những điều khoản có nguy cơ làm trượt thầu hoặc gây phát sinh chi phí phạt tiến độ.
4. **Chiến Lược Chào Giá & Lập Hồ Sơ Dự Thầu (HSDT) Thắng Lợi**: Tối ưu hóa đơn giá dự thầu, phương án thương thảo kỹ thuật và danh sách câu hỏi làm rõ HSMT gửi Chủ đầu tư.`,
    inputs: [
      { key: 'tender_project_name', label: 'Tên Gói Thầu / Dự Án', placeholder: 'Ví dụ: Cung cấp & Triển khai Hệ thống ERP Toàn diện', defaultValue: 'Gói thầu số 08: Cung cấp thiết bị CNTT và Triển khai Trung tâm Dữ liệu Đám mây' },
      { key: 'procuring_entity', label: 'Bên Mời Thầu / Chủ Đầu Tư', placeholder: 'Ví dụ: Tập đoàn Điện lực Việt Nam', defaultValue: 'Tổng Công ty Viễn thông & Công nghệ Thông tin Doanh Nghiệp' },
      { key: 'key_requirements', label: 'Tiêu Chí Trọng Yếu HSMT', placeholder: 'Ví dụ: Doanh thu 3 năm gần nhất > 100 tỷ, 2 hợp đồng tương tự > 30 tỷ', defaultValue: 'Doanh thu trung bình 3 năm >= 120 tỷ, tối thiểu 2 hợp đồng tương tự cấp 1 có giá trị >= 40 tỷ, thời gian thi công 90 ngày, bảo lãnh dự thầu 2.5 tỷ' },
      { key: 'contractor_capacity', label: 'Năng Lực Nhà Thầu', placeholder: 'Ví dụ: Doanh thu 150 tỷ, có 3 hợp đồng tương tự', defaultValue: 'Doanh thu trung bình 135 tỷ, có 2 hợp đồng tương tự giá trị 35 tỷ và 50 tỷ, đội ngũ 25 kỹ sư đạt chứng chỉ quốc tế' }
    ],
    expectedOutputFormat: 'Bảng ma trận Go/No-go, checklist 10 tiêu chí chấm điểm kỹ thuật và văn bản dự thảo câu hỏi làm rõ HSMT.',
    tags: ['Đấu Thầu', 'HSMT', 'HSDT', 'Mua Sắm', 'Dự Án', 'Ma Trận Năng Lực']
  },

  // 6. Education & Academic Pedagogy (Giáo Dục & Đào Tạo)
  {
    id: 'edu-curriculum-design',
    industry: 'education',
    title: 'Thiết Kế Giáo Án Bloom & Khung Năng Lực Đào Tạo Chuẩn Quốc Tế',
    badge: 'Edu Architect',
    role: 'Chuyên Gia Thiết Kế Chương Trình Học (Instructional Designer) & Sư Phạm Hiện Đại',
    contextDesc: 'Xây dựng giáo án bài bản tích hợp thang đo nhận thức Bloom (Bloom Taxonomy), phương pháp học chủ động (Active Learning) và hệ thống bài tập thực hành theo dự án (PBL).',
    promptText: `Hãy thiết kế Khung Chương Trình Đào Tạo & Kế Hoạch Bài Giảng Chuyên Nghiệp cho:
- **Tên khóa học / Môn học**: {course_name}
- **Trình độ học viên & Thời lượng**: {target_level_duration}
- **Mục tiêu đầu ra (Learning Outcomes)**: {learning_outcomes}
- **Phương pháp giảng dạy chủ đạo**: {teaching_methodology}

Yêu cầu tài liệu sư phạm hoàn chỉnh:
1. **Bảng Khung Ma Trận Năng Lực (Competency Matrix)**: Áp dụng thang đo Bloom (Nhận biết -> Thấu hiểu -> Vận dụng -> Phân tích -> Đánh giá -> Sáng tạo).
2. **Kế Hoạch Giảng Dạy Từng Buổi (Syllabus Breakdown)**: Tên bài học, mục tiêu cụ thể, hoạt động trên lớp (Classroom Activities), thời gian phân bổ 70% thực hành - 30% lý thuyết.
3. **Thiết Kế Đề Bài Thực Hành Theo Dự Án (Project-Based Assignment)**: Đề tài thực tế giải quyết vấn đề doanh nghiệp, kèm tiêu chí đánh giá (Rubric Chấm Điểm 4 mức độ: Xuất sắc - Đạt - Cần cải thiện - Chưa đạt).
4. **Bộ Câu Hỏi Gợi Mở Tư Duy Phản Biện (Socratic Questions)**: 5 câu hỏi tình huống kích thích tranh luận sâu trên lớp.`,
    inputs: [
      { key: 'course_name', label: 'Tên Khóa Học / Môn Học', placeholder: 'Ví dụ: Ứng Dụng AI & Tự Động Hóa Trong Quản Trị Doanh Nghiệp', defaultValue: 'Ứng Dụng Generative AI & Tư Duy Prompt Kỹ Thuật Số Trong Doanh Nghiệp' },
      { key: 'target_level_duration', label: 'Trình Độ Học Viên & Thời Lượng', placeholder: 'Ví dụ: 8 buổi (mỗi buổi 2 giờ), dành cho người đi làm', defaultValue: 'Khóa học 6 tuần (12 buổi, mỗi buổi 2.5 giờ), dành cho Quản lý cấp trung và Chuyên viên' },
      { key: 'learning_outcomes', label: 'Mục Tiêu Chuẩn Đầu Ra', placeholder: 'Ví dụ: Học viên tự động hóa được 5 quy trình hàng ngày và tăng 30% năng suất', defaultValue: 'Tự thiết kế được trợ lý AI chuyên biệt cho phòng ban, tối ưu hóa quy trình viết báo cáo và phân tích dữ liệu tự động' },
      { key: 'teaching_methodology', label: 'Phương Pháp Giảng Dạy', placeholder: 'Ví dụ: Học qua dự án PBL, thảo luận nhóm tương tác', defaultValue: 'Project-Based Learning (PBL) kết hợp Micro-learning và thực hành Case Study thực tế' }
    ],
    expectedOutputFormat: 'Khung Syllabus chi tiết từng buổi học, Rubric đánh giá năng lực 4 cấp độ và kịch bản sư phạm vấn đáp Socratic.',
    tags: ['Giáo Dục', 'Thiết Kế Giáo Án', 'Bloom Taxonomy', 'Rubric Đánh Giá', 'PBL']
  }
];

const INDUSTRY_PROMPT_TEMPLATES_EN: IndustryPromptTemplate[] = [
  // 1. Marketing & Growth
  {
    id: 'mkt-growth-strategy',
    industry: 'marketing',
    title: 'Multi-Channel Growth Strategy & Full-Funnel Conversion Matrix',
    badge: 'Marketing Matrix',
    role: 'Principal Chief Marketing Officer (CMO) & Growth Performance Architect',
    contextDesc: 'Architects an end-to-end multi-channel launch campaign integrating Paid Acquisition, Organic SEO, Influencer Nurturing, and Conversion Rate Optimization (CRO).',
    promptText: `Construct an end-to-end Comprehensive Marketing & Growth Strategy for:
- **Product / Service**: {product_name}
- **Target Customer Persona**: {target_audience}
- **Budget & Revenue Milestone**: {budget_and_goals}
- **Unique Selling Proposition (USP)**: {usp_advantage}

Deliver a structured 5-part strategic matrix in English:
1. **Target Customer Persona Deep Dive**: Core Pains, Aspirations, and Psychological Friction Points.
2. **Full-Funnel Architecture (TOFU-MOFU-BOFU)**: Value propositions, narrative angles, and content formats for each stage.
3. **Channel Allocation & Budget Mix**: Recommended percentage split across Meta Ads, Google Search/PMax, TikTok, Organic SEO, and Referral engines.
4. **High-Converting Creative Concepts**: 3 high-retention 3-second hook video storyboards and 2 AIDA copy frameworks.
5. **Measurement & Testing Matrix**: CAC, ROAS targets, LTV benchmarks, and a high-velocity A/B testing roadmap.`,
    inputs: [
      { key: 'product_name', label: 'Product / Service Name', placeholder: 'e.g., FinEase Smart Personal Wealth Engine', defaultValue: 'Enterprise Omnichannel Commerce SaaS Platform' },
      { key: 'target_audience', label: 'Target Audience Persona', placeholder: 'e.g., SMB E-commerce founders aged 25-45 managing $50k-$500k ARR', defaultValue: 'E-commerce Brand Owners & D2C Operators scaling multi-marketplace stores' },
      { key: 'budget_and_goals', label: 'Budget & Target Milestones', placeholder: 'e.g., $10,000/month budget aiming for 2,000 qualified trials', defaultValue: '$15,000 monthly ad spend aiming for 1,800 qualified trial signups' },
      { key: 'usp_advantage', label: 'Unique Competitive Edge (USP)', placeholder: 'e.g., Real-time inventory sync under 1 second with predictive AI demand forecasting', defaultValue: 'Real-time multi-channel inventory reconciliation with autonomous AI livestream copywriter' }
    ],
    expectedOutputFormat: 'Markdown strategic matrix table, budget allocation breakdowns, and 3 full creative ad copy scripts in English.',
    tags: ['Marketing', 'Growth', 'Full-Funnel', 'Ad Copy', 'CRO']
  },
  {
    id: 'mkt-viral-content',
    industry: 'marketing',
    title: 'Viral Short-Form Storyboard & 30-Day Content Matrix',
    badge: 'Viral Engine',
    role: 'Principal Short-Form Creative Director (TikTok, Reels, YouTube Shorts)',
    contextDesc: 'Engineers high-retention short-form video storyboards with 3-second psychological hooks and a complete 30-day editorial calendar.',
    promptText: `Design a High-Retention Short-Form Video Matrix for:
- **Niche / Industry**: {niche_topic}
- **Brand Voice & Aesthetic**: {brand_voice}
- **Conversion Objective**: {conversion_goal}

Provide deliverables in structured English:
1. **10 High-Stopping-Power 3-Second Hooks**: Categorized by (Curiosity Gap, Myth Busting, Pain Trigger, Warning/Urgency).
2. **Detailed Shot-by-Shot Storyboards for 3 Core Videos**: Including [Visual Angle / Camera Shot] - [Voiceover / Sound FX] - [On-Screen Text Overlay] - [CTA Call to Action].
3. **30-Day Editorial Content Calendar Table**: Structured via 40% High-Value Education, 30% Proof & Trust-Building, 20% Trend Hijacking, 10% Direct Conversion Pitch.`,
    inputs: [
      { key: 'niche_topic', label: 'Niche / Product Focus', placeholder: 'e.g., Applied AI & Prompt Engineering for Knowledge Workers', defaultValue: 'Minimalist Men\'s Capsule Wardrobe & Modern Executive Lifestyle' },
      { key: 'brand_voice', label: 'Brand Voice & Tone', placeholder: 'e.g., Sophisticated, witty, highly analytical, inspiring', defaultValue: 'Refined, articulate, minimalist, authoritative yet relatable' },
      { key: 'conversion_goal', label: 'Primary Conversion Goal', placeholder: 'e.g., Drive 500 email subscribers to private newsletter', defaultValue: 'Direct traffic to flagship storefront with a VIP promo code claim' }
    ],
    expectedOutputFormat: '30-day editorial calendar table and 3 production-ready shot-by-shot storyboards in English.',
    tags: ['TikTok', 'Reels', 'Shorts', 'Viral Engine', 'Hooks']
  },

  // 2. Real Estate (Bất Động Sản)
  {
    id: 'real-estate-project-pitch',
    industry: 'real_estate',
    title: 'Commercial Property Prospectus & Asset Valuation Analysis',
    badge: 'Real Estate Matrix',
    role: 'Senior Real Estate Investment Banker & Asset Valuation Specialist',
    contextDesc: 'Compiles institutional-grade investment memorandums covering zoning, cap rates, cash-on-cash returns, and downside protection scenarios.',
    promptText: `Generate a Comprehensive Real Estate Investment Prospectus for:
- **Project Name & Micro-Location**: {project_location}
- **Asset Type & Price Point**: {property_type_price}
- **Infrastructure & Masterplan Catalyst**: {infrastructure_amenities}
- **Zoning, Permits & Delivery Timeline**: {legal_and_progress}

Deliver an institutional analysis in English:
1. **Prime Location & Infrastructure Macro Tailwinds**: Regional connectivity, key public transit nodes, and planned civic investments over the next 2-5 years.
2. **Cash Flow & Capital Gain Pro-Forma (Cap Rate & IRR)**: Projected rental yield (%) and capital appreciation across 3 scenarios: Conservative, Base Case, Optimistic.
3. **Legal Due Diligence & Risk Mitigation**: Title insurance, building permit compliance, and developer track record underwriting.
4. **Broker Sales Playbook & Objection Handler**: 5 high-leverage rebuttals for customer hesitations regarding "High pricing", "Macro interest rates", or "Delivery delays".`,
    inputs: [
      { key: 'project_location', label: 'Project Name / Location', placeholder: 'e.g., The Luminary Residences - Financial District, Downtown', defaultValue: 'EcoRiver Waterfront Urban District - Metro Corridor' },
      { key: 'property_type_price', label: 'Property Type & Price', placeholder: 'e.g., 2-Bedroom Luxury Suite, 85 sqm, $550,000 USD', defaultValue: 'Mixed-Use Commercial Shophouse, 4 Levels, 160 sqm, $1.2M USD' },
      { key: 'infrastructure_amenities', label: 'Infrastructure & Amenities', placeholder: 'e.g., Adjacent to Line 1 Subway station, 10-acre central botanical park', defaultValue: 'Direct access to Transit Ring Expressway, 10-minute walk to Metro Station, 5-hectare waterfront promenade' },
      { key: 'legal_and_progress', label: 'Permits & Delivery Status', placeholder: 'e.g., Fully permitted masterplan, estimated topping off Q4 2026', defaultValue: 'Approved Masterplan zoning & foundation permit granted, structural completion projected Q2 2027, freehold title' }
    ],
    expectedOutputFormat: 'Pro-forma financial returns table, infrastructure catalyst matrix, and executive objection handling scripts.',
    tags: ['Real Estate', 'ROI Analysis', 'Investment Prospectus', 'Asset Valuation', 'Sales Pitch']
  },

  // 3. Legal & Corporate Compliance (Luật & Pháp Lý Doanh Nghiệp)
  {
    id: 'legal-contract-audit',
    industry: 'legal',
    title: 'Contract Risk Audit & Redline Clause Review',
    badge: 'Legal Shield',
    role: 'Principal Commercial Transactions Counsel & M&A Legal Auditor',
    contextDesc: 'Conducts a thorough audit of contractual exposure, indemnities, limitation of liability caps, IP assignment, and dispute resolution venues.',
    promptText: `Execute a Comprehensive Legal Risk Audit for the following contract / transaction:
- **Contract Type / Agreement**: {contract_type}
- **Contracting Parties**: {contract_parties}
- **Key Terms / High-Risk Clauses to Inspect**: {key_terms_content}
- **Governing Law / Jurisdiction**: {governing_law}

Provide an exhaustive legal memorandum in English:
1. **Tiered Risk Audit Matrix (High - Medium - Low)**: Pinpointing ambiguous wording, unilateral liabilities, or statutory conflicts.
2. **Proposed Redline / Revised Clause Language**: Exact replacement drafting language to insulate the client from unbounded exposure.
3. **Liquidated Damages & Indemnity Assessment**: Enforceability analysis under governing law and standard commercial precedents.
4. **Dispute Resolution & Force Majeure Architecture**: Optimized forum selection between institutional commercial arbitration (e.g., AAA/ICC/VIAC) vs judicial courts.`,
    inputs: [
      { key: 'contract_type', label: 'Agreement Type', placeholder: 'e.g., Master Services Agreement (MSA) with SaaS Licensing & IP Transfer', defaultValue: 'Enterprise Software Development & Intellectual Property Assignment Agreement' },
      { key: 'contract_parties', label: 'Contracting Parties', placeholder: 'e.g., Enterprise Client (Party A) and Technology Vendor (Party B)', defaultValue: 'Enterprise Retail Client (Client) and Specialist Software Development Agency (Vendor)' },
      { key: 'key_terms_content', label: 'Key Clauses to Audit', placeholder: 'e.g., Milestone payments, uncapped IP indemnities, perpetual warranty, 30% liquidated penalty', defaultValue: 'Uncapped warranty for software bugs, transfer of open-source components, 30% contract penalty for 7-day schedule delay, full IP assignment prior to final payment' },
      { key: 'governing_law', label: 'Governing Jurisdiction', placeholder: 'e.g., State of Delaware / International Commercial Law', defaultValue: 'State of Delaware Commercial Law & International Trade Principles' }
    ],
    expectedOutputFormat: '3-column Markdown audit table: [Existing Clause] - [Identified Legal Hazard] - [Proposed Redline Drafting].',
    tags: ['Legal Audit', 'Contract Review', 'Indemnity', 'Intellectual Property', 'Commercial Law']
  },

  // 4. Finance & Corporate Forensics (Tài Chính & Thẩm Định Doanh Nghiệp)
  {
    id: 'fin-statement-forensics',
    industry: 'finance',
    title: 'Financial Statement Forensics & Cash Flow Risk Audit',
    badge: 'Finance Matrix',
    role: 'Chief Financial Officer (CFO) & Chartered Financial Analyst (CFA) Forensics Specialist',
    contextDesc: 'Performs forensic analysis of 3 financial statements (Balance Sheet, P&L, Cash Flow), detecting unbacked net revenue, negative operating cash flows, debt covenants, DuPont multipliers, and Altman Z-Scores.',
    promptText: `Execute a Forensic Financial Statement & Corporate Solvency Audit for:
- **Company Name / Industry Sector**: {company_industry}
- **Financial Period & Key Metric Overview**: {financial_period_data}
- **Core Governance Concern**: {core_concern}
- **Audit Objective**: {analysis_objective}

Deliver an institutional financial intelligence memorandum in English:
1. **Cash Flow Quality Deep Dive**: Reconcile Net Income with Operating Cash Flow (CFO). Pinpoint discrepancies and working capital drags.
2. **Core Financial Ratio Matrix**:
   - Liquidity: Quick Ratio, Current Ratio, Cash Ratio.
   - Operating Efficiency: Days Sales Outstanding (DSO), Inventory Turnover.
   - Solvency: Debt-to-Equity, Interest Coverage Ratio (ICR).
   - 3-Stage DuPont Decomposition: ROE = Net Profit Margin × Asset Turnover × Financial Leverage.
3. **Forensic Red Flags**: Surge in uncollected receivables, off-balance sheet exposure, short-term debt funding illiquid assets.
4. **Strategic Recommendations & Credit Rating Assessment**: Quantitative risk rating (Low - Medium - High) with defensive board-level action steps.`,
    inputs: [
      { key: 'company_industry', label: 'Company / Industry Sector', placeholder: 'e.g., Enterprise Retail FMCG & Consumer Goods Conglomerate', defaultValue: 'Enterprise Multi-Brand Retail & Hardware Distribution Corp' },
      { key: 'financial_period_data', label: 'Period & Key Financial Metrics', placeholder: 'e.g., Revenue $40M, Net Margin 4%, Negative CFO -$2.5M, Debt $18M', defaultValue: 'Revenue $65M (+18% YoY), Net Income $3.8M, Operating Cash Flow negative -$2.9M, Accounts Receivable up 55%, Total Bank Debt $32M' },
      { key: 'core_concern', label: 'Primary Concern to Audit', placeholder: 'e.g., Deteriorating cash conversion cycle, debt repayment cliff', defaultValue: 'Earning quality suspected to be inflated via aggressive revenue recognition; impending working capital liquidity squeeze' },
      { key: 'analysis_objective', label: 'Audit Objective', placeholder: 'e.g., Underwrite $10M revolving credit facility', defaultValue: 'Institutional credit underwriting for working capital loan approval and internal default scoring' }
    ],
    expectedOutputFormat: '3-stage DuPont decomposition table, liquidity ratio matrix, 5 forensic red flags, and credit risk rating memorandum in English.',
    tags: ['Finance', 'Forensic Analysis', 'Cash Flow', 'DuPont', 'Credit Rating', 'Valuation']
  },

  // 5. Procurement & Tender Bidding (Đấu Thầu & Quản Lý Dự Án)
  {
    id: 'procurement-tender-audit',
    industry: 'procurement',
    title: 'RFP/Tender Dossier Audit & Contractor Competency Matrix',
    badge: 'Tender Matrix',
    role: 'Principal Procurement Director & Strategic Commercial Bidding Lead',
    contextDesc: 'Deconstructs complex Request for Proposals (RFP/Tender Dossiers), isolating prerequisite Go/No-go hurdles, technical-financial scoring rubrics, contract traps, and winning bid strategies.',
    promptText: `Execute a Comprehensive Tender & RFP Dossier Audit for:
- **Tender Package / Project Name**: {tender_project_name}
- **Procuring Entity / Client**: {procuring_entity}
- **Core RFP Mandatory Criteria**: {key_requirements}
- **Contractor Qualifications & Capacity**: {contractor_capacity}

Deliver an actionable commercial bidding memorandum in English:
1. **Prerequisite Go / No-Go Gate Analysis**: Statutory compliance, legal standing, average annual turnover, credit line availability, and similar past project threshold.
2. **Technical Scoring Matrix Breakdown**:
   - Key Personnel & Professional Certifications.
   - Execution methodology, QA/QC, and HSE compliance.
   - Delivery milestone schedule and contingency buffers.
3. **Hazardous Contract Traps & Ambiguities**: Identifying liquidated damage exposure, unbacked milestone dependencies, or scope creep traps.
4. **Winning Bid Pricing & Negotiation Playbook**: Unit price optimization, value engineering alternatives, and formal RFP clarification inquiry drafts.`,
    inputs: [
      { key: 'tender_project_name', label: 'Tender Package Name', placeholder: 'e.g., Enterprise Core Cloud ERP Implementation', defaultValue: 'Package 08: Enterprise Cloud Infrastructure & Multi-Region Datacenter Modernization' },
      { key: 'procuring_entity', label: 'Procuring Entity / Client', placeholder: 'e.g., National Energy Corporation', defaultValue: 'National Telecommunications & Infrastructure Enterprise' },
      { key: 'key_requirements', label: 'Mandatory RFP Criteria', placeholder: 'e.g., $15M average turnover, 2 similar tier-1 contracts > $5M', defaultValue: '3-year average turnover >= $20M, minimum 2 tier-1 reference projects >= $8M each, 90-day turnaround, $500k bid bond' },
      { key: 'contractor_capacity', label: 'Contractor Capacity', placeholder: 'e.g., $22M average turnover, 3 similar contracts', defaultValue: '3-year average turnover $24M, 2 similar reference contracts ($7M & $11M), 35 certified senior cloud architects' }
    ],
    expectedOutputFormat: 'Go/No-go gate matrix table, 10-point technical scoring checklist, and formal RFP clarification inquiry draft in English.',
    tags: ['Procurement', 'Tender', 'RFP', 'Bidding', 'Project Management', 'Scoring Matrix']
  },

  // 6. Education & Academic Pedagogy (Giáo Dục & Đào Tạo)
  {
    id: 'edu-curriculum-design',
    industry: 'education',
    title: 'Bloom Taxonomy Curriculum Design & Competency Rubric',
    badge: 'Edu Architect',
    role: 'Principal Instructional Designer & Modern Pedagogical Strategist',
    contextDesc: 'Develops curriculum architectures grounded in Bloom\'s Cognitive Taxonomy, active project-based learning (PBL), and 4-tier assessment rubrics.',
    promptText: `Design a Pedagogical Curriculum Framework & Instructional Syllabus for:
- **Course / Discipline Title**: {course_name}
- **Learner Cohort & Duration**: {target_level_duration}
- **Standard Learning Outcomes**: {learning_outcomes}
- **Pedagogical Methodology**: {teaching_methodology}

Provide the complete instructional architecture in English:
1. **Competency Matrix & Bloom Cognitive Ladder**: Progression across (Remember -> Understand -> Apply -> Analyze -> Evaluate -> Create).
2. **Modular Syllabus Breakdown**: Session titles, behavioral objectives, classroom interactive workshops, with a 70% active application - 30% theory ratio.
3. **Capstone Project-Based Assignment (PBL)**: Real-world business simulation assignment accompanied by a 4-Tier Assessment Rubric (Exemplary - Proficient - Developing - Inadequate).
4. **Socratic Discussion Framework**: 5 open-ended cognitive inquiry prompts to stimulate deep peer debate.`,
    inputs: [
      { key: 'course_name', label: 'Course Title', placeholder: 'e.g., Generative AI Integration & Prompt Engineering for Enterprise Workflows', defaultValue: 'Applied Generative AI Architecture & Digital Systems Prompting for Enterprises' },
      { key: 'target_level_duration', label: 'Learner Cohort & Format', placeholder: 'e.g., 6-week cohort (12 sessions, 2 hours each) for Mid-to-Senior Managers', defaultValue: '6-Week Professional Certificate (12 intensive workshops, 2.5 hours each) for Tech Leads and Product Managers' },
      { key: 'learning_outcomes', label: 'Target Learning Outcomes', placeholder: 'e.g., Build custom department AI workflows and achieve a 30% automated efficiency lift', defaultValue: 'Architect specialized departmental AI assistants, streamline complex document synthesis, and automate multi-step data pipelines' },
      { key: 'teaching_methodology', label: 'Instructional Method', placeholder: 'e.g., Project-Based Learning (PBL) with real-world case simulations', defaultValue: 'Project-Based Learning (PBL) paired with micro-coaching and live case simulations' }
    ],
    expectedOutputFormat: 'Detailed multi-session syllabus breakdown, 4-tier competency rubric, and Socratic classroom discussion prompts.',
    tags: ['Education', 'Instructional Design', 'Bloom Taxonomy', 'Rubric Matrix', 'PBL']
  }
];

export const getIndustryPrompts = (lang: Language = 'vi'): IndustryPromptTemplate[] => {
  return lang === 'en' ? INDUSTRY_PROMPT_TEMPLATES_EN : INDUSTRY_PROMPT_TEMPLATES_VI;
};

export const INDUSTRY_PROMPT_TEMPLATES = INDUSTRY_PROMPT_TEMPLATES_VI;
