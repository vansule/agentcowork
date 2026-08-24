import { GeminiTip, WorkflowChain } from '../types';
import { Language } from '../context/LanguageContext';

export const CURATED_GEMINI_TIPS_VI: GeminiTip[] = [
  {
    id: 'anti-hallucination-audit',
    title: 'Epistemic Audit: Tam Giác Hóa Kiểm Tra Ảo Giác & Thang Đo Độ Tin Cậy',
    tagline: 'Buộc Gemini tự chấm điểm độ tin cậy từng luận điểm và vạch trần lỗ hổng lập luận ngầm.',
    category: 'system_hack',
    difficulty: 'mastery',
    secretAdvantage: 'Hầu hết mọi người chỉ hỏi rồi tin ngay kết quả. Kỹ thuật này ép Gemini kích hoạt cơ chế Metacognition (siêu nhận thức) để tự kiểm toán sự thật, phân định rõ cái gì là sự thật tuyệt đối vs suy đoán.',
    mechanism: 'Khai thác Token-level Confidence Calibration và kỹ thuật Epistemic Self-Critique để Gemini tự phân tích các xác suất sai số trước khi xuất câu trả lời.',
    promptTemplate: `Bạn là Chuyên gia Thẩm định Tri thức & Giám định Logic Cấp cao.
Hãy phân tích và trả lời câu hỏi/vấn đề sau:
"""
[TOPIC_OR_QUESTION]
"""

YÊU CẦU BẮT BUỘC THEO KHUNG [EPISTEMIC AUDIT]:
1. [KẾT LUẬN CỐT LÕI]: Trình bày câu trả lời toàn diện, sâu sắc, ngắn gọn.
2. [MA TRẬN ĐỘ TIN CẬY & NGUỒN]:
   - Luận điểm nào chắc chắn 100% (Facts dựa trên nguyên lý cơ bản / dữ liệu khoa học)?
   - Luận điểm nào là suy luận xác suất (Confidence 60-80%)?
   - Luận điểm nào là phỏng đoán hoặc có khả năng tranh cãi / lỗi thời?
3. [GÓC NHÌN PHẢN BIỆN (Counter-Perspective)]: Nếu câu trả lời trên sai hoặc có ngoại lệ cực đoan, điểm mù chí mạng nằm ở đâu?
4. [BỘ LỌC ĐỘC LẬP]: Đưa ra 2 cách nhanh nhất để tôi tự kiểm chứng tính đúng đắn ngoài đời thực.`,
    variables: [
      {
        name: 'TOPIC_OR_QUESTION',
        label: 'Vấn đề / Câu hỏi cần thẩm định',
        defaultValue: 'Chiến lược phân bổ tài sản phòng thủ khi lạm phát và lãi suất đảo chiều đột ngột trong 12 tháng tới.',
        placeholder: 'Nhập câu hỏi học thuật, chiến lược kinh doanh hoặc vấn đề phức tạp...'
      }
    ],
    sampleOutputDemo: `### 1. KẾT LUẬN CỐT LÕI
Chiến lược tối ưu là cấu trúc "Barbell Strategy": Giữ 70-80% tài sản thanh khoản cao siêu an toàn (T-bills ngắn hạn, tiền gửi USD/VND) và 20% vào tài sản chiết khấu sâu có dòng tiền thực.

### 2. MA TRẬN ĐỘ TIN CẬY
- **Độ tin cậy 95% (Facts):** Lãi suất cao hút thanh khoản khỏi thị trường vốn rủi ro; chi phí vốn vay của doanh nghiệp tăng cơ học.
- **Độ tin cậy 70% (Xác suất cao):** Bất động sản đòn bẩy cao sẽ bước vào chu kỳ thanh lý bắt buộc trong quý 3-4.
- **Độ tin cậy 50% (Phỏng đoán):** Tốc độ nới lỏng chính sách tiền tệ của các ngân hàng trung ương có thể bị trì hoãn do áp lực địa chính trị.

### 3. GÓC NHÌN PHẢN BIỆN (Điểm mù)
Nếu lạm phát đình trệ (Stagflation) kéo dài, cả trái phiếu lẫn tiền mặt đều bị xói mòn sức mua; khi đó tài sản cứng (năng lượng, vàng) mới là cứu cánh duy nhất.

### 4. BỘ LỌC KIỂM CHỨNG NGOÀI ĐỜI
1. Theo dõi chênh lệch lợi suất trái phiếu 10Y - 2Y (Yield Curve Inversion).
2. Kiểm tra biên độ đòn bẩy ròng của các quỹ đầu tư tương hỗ lớn qua báo cáo 13F.`,
    howToUse: [
      'Áp dụng khi cần ra quyết định tài chính, chiến lược kinh doanh hoặc tra cứu thông tin y tế / kỹ thuật quan trọng.',
      'Sao chép prompt vào Gemini, thay thế phần [TOPIC_OR_QUESTION] bằng vấn đề của bạn.',
      'Sử dụng phần "Ma trận độ tin cậy" để xác định ngay các rủi ro cần kiểm chứng thêm.'
    ],
    followUpTricks: [
      'Gõ tiếp: "Hãy tập trung vào luận điểm 50% ở trên và xây dựng kịch bản ứng phó rủi ro tồi tệ nhất."',
      'Gõ tiếp: "Đóng vai người có lợi ích ngược lại với kết luận này và tìm ra 3 sơ hở pháp lý/thực thi."'
    ],
    tags: ['Chống ảo giác', 'Tư duy phản biện', 'Quyết định chiến lược', 'Thẩm định'],
    icon: 'ShieldCheck',
    isFeatured: true,
    isCommunityFavorite: true,
    rating: 4.98,
    votesCount: 1420
  },
  {
    id: 'reverse-interrogation-engine',
    title: 'Đảo Ngược Truy Vấn: Biến Gemini Thành Chuyên Gia Phỏng Vấn Sâu',
    tagline: 'Thay vì tự nghĩ prompt dài dòng, bắt Gemini đặt 5 câu hỏi thông minh nhất để bóc tách bài toán của bạn.',
    category: 'work',
    difficulty: 'advanced',
    secretAdvantage: 'Người dùng thường thất bại vì không cung cấp đủ ngữ cảnh ẩn (implicit context). Kỹ thuật này đảo ngược vai trò: Gemini trở thành Master Consultant chủ động phỏng vấn và trích xuất dữ liệu mấu chốt trước khi ra đề xuất.',
    mechanism: 'Kích hoạt kỹ thuật Dynamic Context Gathering và Adaptive Diagnostic Tree trong LLM.',
    promptTemplate: `Tôi muốn đạt được mục tiêu sau:
"""
[MY_GOAL]
"""
Bối cảnh hiện tại:
"""
[MY_CURRENT_CONTEXT]
"""

QUY TẮC BẮT BUỘC:
1. ĐỪNG đưa ra giải pháp hay lời khuyên ngay lúc này.
2. Hãy đóng vai một Cố vấn Chiến lược Đỉnh cao (Top Tier Strategy Consultant).
3. Đặt cho tôi chính xác 5 câu hỏi chẩn đoán sâu sắc nhất (mỗi câu hỏi kèm 2-3 gợi ý lựa chọn) để đào sâu vào:
   - Rào cản ngầm / Nút thắt cổ chai lớn nhất
   - Nguồn lực thực tế (thời gian, ngân sách, nhân sự)
   - Tiêu chí thành công không thể thỏa hiệp
   - Điểm khác biệt cạnh tranh / USP
4. Sau khi tôi trả lời 5 câu hỏi này, bạn sẽ xuất bản Blueprint hành động chi tiết 100% may đo riêng cho tôi.

Bây giờ, hãy bắt đầu bằng 5 câu hỏi chẩn đoán!`,
    variables: [
      {
        name: 'MY_GOAL',
        label: 'Mục tiêu của bạn',
        defaultValue: 'Tăng gấp đôi doanh thu khóa học online B2B trong 90 ngày tới mà không tăng ngân sách quảng cáo.',
        placeholder: 'Nhập mục tiêu cụ thể và có mốc thời gian...'
      },
      {
        name: 'MY_CURRENT_CONTEXT',
        label: 'Bối cảnh / Thực trạng hiện tại',
        defaultValue: 'Doanh thu hiện tại 150tr/tháng, có tệp 5.000 email người đăng ký cũ, đội ngũ gồm 1 founder + 1 content + 1 sales.',
        placeholder: 'Mô tả đội ngũ, số liệu hiện tại, điểm mạnh...'
      }
    ],
    sampleOutputDemo: `Chào bạn, để xây dựng Blueprint bứt phá doanh thu chuẩn xác nhất, tôi cần bạn làm rõ 5 câu hỏi chẩn đoán sau:

**Câu 1: Điểm rò rỉ chuyển đổi lớn nhất trong phễu hiện tại?**
- A) Tỷ lệ mở email & tương tác từ tệp 5.000 lead thấp (<15%).
- B) Khách hàng tham gia webinar/demo nhiều nhưng tỷ lệ chốt sales bị nghẽn ở khâu báo giá.
- C) Khách hàng hài lòng nhưng không có hệ thống giới thiệu (Referral) hoặc bán kèm (Upsell).

**Câu 2: Cơ chế định giá và giá trị đơn hàng trung bình (AOV)?**
- A) Gói giá thấp ($100 - $300/khóa cá nhân).
- B) Gói doanh nghiệp trọn gói ($1,000 - $3,000/nhóm).
- C) Chưa có mô hình retainer / subscription hàng tháng.

**Câu 3: Đòn bẩy thời gian của Sales?**
- A) Sales đang phải tư vấn 1-1 thủ công mất 45 phút/lead không chọn lọc.
- B) Đã có kịch bản lọc tự động, chỉ nói chuyện với lead đủ điều kiện (BANT).`,
    howToUse: [
      'Dùng khi bạn có một bài toán khó nhưng chưa biết bắt đầu diễn đạt thế nào cho AI hiểu hết ngóc ngách.',
      'Gửi prompt, sau đó trả lời nhanh các câu hỏi trắc nghiệm A/B/C hoặc gõ tự do.',
      'Xem Gemini xuất bản bản đồ chiến lược cá nhân hóa 100%.'
    ],
    followUpTricks: [
      'Sau khi trả lời, thêm: "Hãy xây dựng thêm bảng phân bổ KPI theo tuần và kịch bản thoại chi tiết cho bước 1."'
    ],
    tags: ['Tư vấn chiến lược', 'Đảo ngược câu hỏi', 'Tối ưu ngữ cảnh', 'Năng suất'],
    icon: 'MessageSquareShare',
    isFeatured: true,
    isCommunityFavorite: true,
    rating: 4.95,
    votesCount: 980
  },
  {
    id: 'constraint-inversion-failure-analysis',
    title: 'Kỹ Thuật Đảo Ngược Ràng Buộc (Inversion): Khắc Phục Thất Bại Trước Khi Xảy Ra',
    tagline: 'Áp dụng tư duy Charlie Munger để Gemini chỉ ra 10 cách chắc chắn phá hỏng kế hoạch và giải pháp phòng thủ.',
    category: 'work',
    difficulty: 'advanced',
    secretAdvantage: 'Não bộ con người thường lạc quan thái quá (Optimism Bias). Prompt này ép Gemini phân tích theo hướng "Pre-Mortem" (khám nghiệm tử thi dự án trước khi sinh ra), lật tẩy những lỗi ngớ ngẩn mà các bản kế hoạch thông thường bỏ qua.',
    mechanism: 'Inversion Thinking Prompting kết hợp Red Teaming Simulation.',
    promptTemplate: `Tôi đang chuẩn bị thực hiện kế hoạch sau:
"""
[PROJECT_PLAN]
"""

HÃY ĐÓNG VAI "THIÊN THẦN DIỆT VONG" (THE DEVIL'S ADVOCATE & RED TEAM LEADER):
1. **[10 CÁCH PHÁ HỦY CHẮC CHẮN]**: Hãy liệt kê 10 điều ngu ngốc, sai lầm vô tình hoặc giả định sai lệch nhất có thể khiến kế hoạch này THẤT BẠI HOÀN TOÀN trong 30-60 ngày tới.
2. **[MA TRẬN NGHỊCH ĐẢO CHIẾN LƯỢC]**: Với mỗi nguyên nhân thất bại ở trên, hãy thực hiện phép đảo ngược (Mathematical Inversion) để tạo ra 01 QUY TẮC PHÒNG THỦ KHÔNG THỂ BỊ XÂM PHẠM (Ironclad Rule).
3. **[HỆ THỐNG CẢNH BÁO SỚM (Tripwires)]**: 3 chỉ số tín hiệu yếu cho thấy kế hoạch bắt đầu chệch hướng trước khi quá muộn.`,
    variables: [
      {
        name: 'PROJECT_PLAN',
        label: 'Kế hoạch / Dự án của bạn',
        defaultValue: 'Ra mắt tính năng AI mới cho ứng dụng SaaS B2B, mục tiêu chuyển đổi 20% người dùng miễn phí sang gói $49/tháng trong tuần đầu.',
        placeholder: 'Mô tả kế hoạch, tính năng hoặc chiến dịch ra mắt...'
      }
    ],
    sampleOutputDemo: `### 10 CÁCH CHẮC CHẮN KHIẾN DỰ ÁN THẤT BẠI & QUY TẮC NGHỊCH ĐẢO:

1. **Sai lầm:** Tung tính năng AI chung chung không giải quyết nỗi đau cụ thể -> Người dùng thử 1 lần rồi bỏ.
   👉 *Quy tắc Nghịch đảo #1:* Tính năng AI phải tích hợp trực tiếp vào quy trình làm việc hiện tại, rút ngắn thời gian hoàn thành tác vụ từ 10 phút xuống <30 giây với đúng 1 cú click.

2. **Sai lầm:** Chặn tường phí ($49) ngay khi người dùng chưa thấy "Khoảnh khắc Aha".
   👉 *Quy tắc Nghịch đảo #2:* Cho trải nghiệm miễn phí 3 lượt tạo kết quả hoàn hảo đầu tiên, sau đó mới hiện bảng so sánh giá trị ROI.

3. **Sai lầm:** Thời gian phản hồi AI quá chậm (>8 giây) khiến người dùng nghĩ hệ thống lỗi.
   👉 *Quy tắc Nghịch đảo #3:* Thêm cơ chế Streaming Text tức thì và thanh hiển thị trạng thái tư duy minh bạch.`,
    howToUse: [
      'Áp dụng trước khi ký hợp đồng, launching sản phẩm, đầu tư lớn hoặc đổi nghề.',
      'Đọc kỹ các quy tắc nghịch đảo để bổ sung vào checklist thực thi.'
    ],
    followUpTricks: [
      'Gõ tiếp: "Hãy viết 1 trang Checklist kiểm tra an toàn vận hành dựa trên các quy tắc nghịch đảo trên."'
    ],
    tags: ['Tư duy nghịch đảo', 'Pre-Mortem', 'Quản trị rủi ro', 'Charlie Munger'],
    icon: 'Flame',
    isFeatured: true,
    rating: 4.92,
    votesCount: 810
  },
  {
    id: 'chain-of-density-compressor',
    title: 'Chain-of-Density: Thuật Nén Thông Tin 5 Tầng Đậm Đặc',
    tagline: 'Biến tài liệu 50 trang thành 1 bản tóm tắt siêu cô đọng, giàu thông tin thực thể mà không mất một chi tiết quan trọng nào.',
    category: 'learning',
    difficulty: 'mastery',
    secretAdvantage: 'Tóm tắt thông thường bị mất thông tin quan trọng hoặc quá dài. Kỹ thuật CoD (Chain of Density) của các nhà nghiên cứu AI buộc Gemini lặp lại 5 vòng, mỗi vòng chèn thêm 3-5 thực thể/số liệu mới vào cùng một độ dài từ cố định.',
    mechanism: 'Entity-Dense Iterative Prompting Framework độc quyền khai thác khả năng nén ngữ nghĩa cao cấp của Gemini 3.7.',
    promptTemplate: `Tôi sẽ cung cấp bài viết/báo cáo/tài liệu sau:
"""
[SOURCE_DOCUMENT]
"""

HÃY THỰC HIỆN KỸ THUẬT [CHAIN OF DENSITY - COD] QUA 5 BƯỚC LẶP:
- Giới hạn: Mỗi bản tóm tắt chính xác khoảng 80-100 từ.
- Quy trình:
  + Lần 1: Tóm tắt tổng quan cơ bản.
  + Lần 2: Xác định 3 thực thể/số liệu quan trọng bị thiếu ở Lần 1 và viết lại bản tóm tắt tích hợp chúng mà KHÔNG làm tăng số từ (cắt bỏ từ thừa).
  + Lần 3, 4, 5: Tiếp tục bổ sung thêm 3 thực thể/dữ kiện mới vào mỗi lần lặp, tinh chế câu chữ đạt mật độ thông tin tối đa.
- Xuất ra bảng đối chiếu và làm nổi bật [BẢN TÓM TẮT MẬT ĐỘ CAO NHẤT CUỐI CÙNG (LẦN 5)] kèm danh sách các Key Takeaways cốt lõi.`,
    variables: [
      {
        name: 'SOURCE_DOCUMENT',
        label: 'Văn bản / Tài liệu cần tóm tắt',
        defaultValue: 'Báo cáo tài chính và triển vọng ngành bán lẻ thương mại điện tử 2026: Doanh thu toàn cầu đạt 6.3 ngàn tỷ USD, tăng trưởng 8.9% YoY. Chi phí thu hút khách hàng (CAC) tăng 45% do các chính sách quyền riêng tư dữ liệu của Apple và Google. Xu hướng Live Commerce và Social Commerce chiếm 28% tổng GMV tại Đông Nam Á, trong khi mô hình Quick Commerce giao hàng dưới 30 phút tăng trưởng 120% tại các đô thị loại 1. Tỷ lệ hoàn hàng trung bình ngành thời trang đạt 24.5%, gây thâm hụt 18% biên lợi nhuận gộp của các sàn.',
        placeholder: 'Dán bài báo, hợp đồng, báo cáo phân tích hoặc ghi chú cuộc họp...'
      }
    ],
    sampleOutputDemo: `**BẢN TÓM TẮT MẬT ĐỘ TỐI ĐA (LẦN 5 - Tinh hoa):**
"Thương mại điện tử toàn cầu đạt $6.3T (+8.9% YoY) dù CAC tăng 45% vì chính sách bảo mật Apple/Google. Đông Nam Á chứng kiến Social/Live Commerce bùng nổ chiếm 28% GMV, còn Quick-Commerce (<30 phút) tăng 120% tại đô thị loại 1. Điểm nghẽn tài chính nghiêm trọng nằm ở tỷ lệ hoàn hàng thời trang 24.5%, bào mòn 18% biên lợi nhuận gộp."

**Mật độ thực thể (Entity Density):** Đạt 14 thực thể trọng yếu / 65 từ (Tối ưu 100% không chứa từ sáo rỗng).`,
    howToUse: [
      'Dùng để đọc nhanh báo cáo tài chính, tài liệu nghiên cứu dày cộp, email dài của đối tác.',
      'Tiết kiệm 90% thời gian đọc của sếp hoặc bản thân.'
    ],
    followUpTricks: [
      'Gõ tiếp: "Chuyển bản Lần 5 thành 1 bảng Infographic text 3 cột: Số liệu | Xu hướng | Rủi ro."'
    ],
    tags: ['Tóm tắt siêu tốc', 'Chain of Density', 'Đọc tài liệu', 'Học tập'],
    icon: 'Layers',
    isFeatured: true,
    rating: 4.96,
    votesCount: 1120
  },
  {
    id: 'feynman-sparring-mental-models',
    title: 'Đấu Kiếm Feynman: Nạp Tri Thức Phức Tạp Bằng 7 Lăng Kính Tư Duy',
    tagline: 'Học bất kỳ khái niệm khó nào (AI, Tài chính, Triết học, Y sinh) trong 10 phút qua phép ẩn dụ cấp tiến.',
    category: 'learning',
    difficulty: 'advanced',
    secretAdvantage: 'Bỏ qua định nghĩa học thuật buồn ngủ. Kỹ thuật này kích hoạt 7 tầng nhận thức: từ đứa trẻ 8 tuổi, đến kiến trúc sư hệ thống, đến mô phỏng tình huống thảm họa thực tế.',
    mechanism: 'Multi-Perspective Cognitive Decomposition Framework.',
    promptTemplate: `Tôi muốn thấu hiểu sâu sắc khái niệm/chủ đề sau:
"""
[COMPLEX_CONCEPT]
"""

HÃY GIẢNG DẠY THEO QUY TRÌNH [7 COGNITIVE LAYERS]:
1. **[BẢN CHẤT CỐT LÕI CHO TRẺ 8 TUỔI (Feynman 2.0)]**: Dùng 1 phép ẩn dụ đời thường cực kỳ sinh động để giải thích bản chất mà không dùng từ chuyên môn.
2. **[NGUYÊN LÝ VẬN HÀNH THỰC SỰ (First Principles)]**: Bóc tách thành 3 khối gạch cơ bản nhất cấu thành nên nó.
3. **[QUY LUẬT 80/20]**: 20% kiến thức quan trọng nhất giúp tôi làm chủ 80% ứng dụng thực tiễn của khái niệm này là gì?
4. **[HIỂU LẦM PHỔ BIẾN NHẤT]**: 90% người mới học thường hiểu sai điều gì về nó?
5. **[TRẮC NGHIỆM ĐỐ VUI GÂY BẤT NGỜ]**: Đưa ra 1 câu hỏi tình huống thực tế để kiểm tra xem tôi đã thực sự "thấm" chưa.`,
    variables: [
      {
        name: 'COMPLEX_CONCEPT',
        label: 'Khái niệm / Kiến thức phức tạp',
        defaultValue: 'Cơ chế Attention (Tự chú ý - Self-Attention) trong mạng Transformer của các mô hình AI hiện đại.',
        placeholder: 'Nhập chủ đề: Blockchain Consensus, Thuế thu nhập hoãn lại, CRISPR Cas9...'
      }
    ],
    sampleOutputDemo: `### 1. PHÉP ẨN DỤ CHO TRẺ 8 TUỔI
Hãy tưởng tượng bạn đang ở trong một bữa tiệc sinh nhật ồn ào với 50 người cùng nói chuyện. Khi ai đó nói từ "Bánh kem!", tai bạn tự động bỏ qua 49 người còn lại và dỏng tai về phía người cầm đĩa bánh. **Self-Attention** chính là đôi tai thông minh đó của AI: Khi đọc một câu dài, nó biết từ nào cần "chú ý" đặc biệt đến từ nào khác để hiểu trọn vẹn ngữ cảnh.

### 2. BỐC TÁCH NGUYÊN LÝ FIRST PRINCIPLES
- **Query (Câu hỏi):** Từ hiện tại đang tìm kiếm điều gì?
- **Key (Nhãn dán):** Mỗi từ khác trong câu đại diện cho thông tin gì?
- **Value (Giá trị nội dung):** Khi Query khớp với Key, lượng thông tin được chuyển giao là bao nhiêu.`,
    howToUse: [
      'Dùng khi học môn mới, chuẩn bị thuyết trình, đọc sách chuyên ngành hoặc dạy con học.'
    ],
    followUpTricks: [
      'Gõ tiếp: "Tôi trả lời câu đố trắc nghiệm trên là [Đáp án], hãy chấm điểm và phân tích điểm mù của tôi."'
    ],
    tags: ['Kỹ thuật Feynman', 'Học siêu tốc', 'Tư duy mô hình', 'Tri thức'],
    icon: 'GraduationCap',
    isFeatured: true,
    rating: 4.94,
    votesCount: 930
  }
];

export const CURATED_GEMINI_TIPS_EN: GeminiTip[] = [
  {
    id: 'anti-hallucination-audit',
    title: 'Epistemic Audit: Anti-Hallucination & Confidence Calibration Matrix',
    tagline: 'Forces Gemini to score confidence across each claim and uncover implicit reasoning flaws.',
    category: 'system_hack',
    difficulty: 'mastery',
    secretAdvantage: 'Most users blindly trust AI outputs. This framework compels Gemini to activate metacognition, self-auditing its factual claims and clearly separating axiomatic facts from probabilistic conjecture.',
    mechanism: 'Leverages token-level confidence calibration and epistemic self-critique to eliminate hallucinations before output.',
    promptTemplate: `You are a Principal Epistemic Auditor and Logic Verification Specialist.
Analyze and address the following thesis/problem:
"""
[TOPIC_OR_QUESTION]
"""

MANDATORY OUTPUT FORMAT [EPISTEMIC AUDIT FRAMEWORK]:
1. [CORE SYNTHESIS]: Provide a comprehensive, rigorous, high-signal response.
2. [CONFIDENCE & SOURCE MATRIX]:
   - Which assertions are 100% verifiable (Axiomatic facts based on first principles/verified empirical data)?
   - Which assertions are probabilistic deductions (Confidence 60-80%)?
   - Which assertions are speculative hypotheses or subject to controversy/obsolescence?
3. [COUNTER-PERSPECTIVE & FATAL BLIND SPOTS]: If this thesis fails in extreme edge cases, where is the critical blind spot?
4. [REAL-WORLD VERIFICATION FILTER]: Provide 2 rapid real-world tests to empirically verify this conclusion independently.`,
    variables: [
      {
        name: 'TOPIC_OR_QUESTION',
        label: 'Subject / Strategic Question to Audit',
        defaultValue: 'Defensive asset allocation strategy under stagflation and sudden interest rate inversion over the next 12 months.',
        placeholder: 'Enter academic inquiry, business strategy, or complex thesis...'
      }
    ],
    sampleOutputDemo: `### 1. CORE SYNTHESIS
The optimal defensive posture is a "Barbell Allocation": Maintain 70-80% in ultra-safe short-duration liquidity (T-bills, sovereign money market instruments) and 20% in deeply discounted cash-flow producing assets.

### 2. CONFIDENCE & SOURCE MATRIX
- **95% Confidence (Axiomatic Facts):** Elevated nominal rates mechanically compress risk asset multiples and increase corporate debt refinancing friction.
- **70% Confidence (Probabilistic):** Highly levered commercial real estate portfolios face mandatory recapitalization cycles in Q3-Q4.
- **50% Confidence (Speculative):** Central bank pivot timing may be extended due to exogenous commodity and geopolitical supply shocks.

### 3. FATAL BLIND SPOT (Counter-Perspective)
If persistent stagflation entrenches, both sovereign bonds and fiat cash suffer purchasing power dilution; real assets (energy, bullion) become the only true hedge.

### 4. INDEPENDENT VERIFICATION FILTER
1. Track the 10Y-2Y Treasury Yield Curve spread and SOFR volatility.
2. Audit quarterly 13F institutional disclosures for net leverage shifts.`,
    howToUse: [
      'Deploy when making capital allocation decisions, strategic pivots, or evaluating critical legal/technical data.',
      'Copy the prompt into Gemini, replacing [TOPIC_OR_QUESTION] with your core inquiry.',
      'Examine the Confidence Matrix to immediately isolate assumptions requiring independent verification.'
    ],
    followUpTricks: [
      'Type: "Focus on the 50% confidence claim above and construct a worst-case tail-risk stress test."',
      'Type: "Roleplay as a counter-party with inverse incentives and find 3 legal/execution vulnerabilities."'
    ],
    tags: ['Anti-Hallucination', 'Critical Thinking', 'Epistemic Audit', 'Decision Architecture'],
    icon: 'ShieldCheck',
    isFeatured: true,
    isCommunityFavorite: true,
    rating: 4.98,
    votesCount: 1420
  },
  {
    id: 'reverse-interrogation-engine',
    title: 'Reverse Interrogation Engine: Transform Gemini into an Elite Diagnostic Consultant',
    tagline: 'Instead of writing long prompts, compel Gemini to ask you 5 probing diagnostic questions first.',
    category: 'work',
    difficulty: 'advanced',
    secretAdvantage: 'AI prompts fail because users lack the time to supply implicit context. This technique inverts the relationship: Gemini becomes an Engagement Partner proactively interviewing you for mission-critical variables.',
    mechanism: 'Triggers Dynamic Context Gathering and Adaptive Diagnostic Decision Trees in LLMs.',
    promptTemplate: `I want to achieve the following objective:
"""
[MY_GOAL]
"""
My current operational context:
"""
[MY_CURRENT_CONTEXT]
"""

STRICT OPERATIONAL PROTOCOL:
1. DO NOT provide recommendations or solutions immediately.
2. Act as a Tier-1 Strategy Consultant (McKinsey / BCG Engagement Partner).
3. Ask me EXACTLY 5 penetrating diagnostic questions (each question with 2-3 structured multiple-choice options) to uncover:
   - Hidden bottlenecks / Root constraints
   - Realistic resource bandwidth (budget, team, time)
   - Non-negotiable definition of success
   - Unique competitive edge / Defensibility
4. Once I answer these 5 questions, you will synthesize a 100% bespoke, step-by-step Action Blueprint.

Begin now by presenting the 5 diagnostic questions!`,
    variables: [
      {
        name: 'MY_GOAL',
        label: 'Your Target Objective',
        defaultValue: 'Double B2B software annual recurring revenue (ARR) over the next 90 days without increasing paid acquisition spend.',
        placeholder: 'Enter measurable goal and target timeline...'
      },
      {
        name: 'MY_CURRENT_CONTEXT',
        label: 'Current Operational Baseline',
        defaultValue: '$12,000 monthly recurring revenue, dormant email list of 5,000 qualified enterprise leads, team of 1 founder + 1 growth lead + 1 engineer.',
        placeholder: 'Describe team, current metrics, pipeline...'
      }
    ],
    sampleOutputDemo: `Hello! To architect a precision revenue acceleration blueprint, I need you to clarify 5 diagnostic inflection points:

**Question 1: Where is the primary drop-off in your existing sales funnel?**
- A) Open & click engagement on the 5,000 lead database is low (<15%).
- B) Demo conversion is strong, but deals stall at proposal / procurement pricing stage.
- C) Net promoter score is high, but structured referral loops and expansion tiers are non-existent.

**Question 2: Contract pricing structure and Average Order Value (AOV)?**
- A) Low-tier single-seat self-serve ($50 - $150/mo).
- B) Annual team contracts ($5,000 - $15,000/yr).
- C) Usage-based billing with no minimum commitments.

*(Reply with A/B/C or specific commentary to trigger your tailored Action Blueprint!)*`,
    howToUse: [
      'Use when confronting complex business or technical hurdles where standard prompting produces generic advice.',
      'Send the prompt, then answer the multiple-choice diagnostic options.',
      'Receive a completely customized, high-signal execution roadmap.'
    ],
    followUpTricks: [
      'Type: "Synthesize a week-by-week KPI allocation matrix and objection handling scripts based on these answers."'
    ],
    tags: ['Strategy Consulting', 'Reverse Prompting', 'Context Extraction', 'Productivity'],
    icon: 'MessageSquareShare',
    isFeatured: true,
    isCommunityFavorite: true,
    rating: 4.95,
    votesCount: 980
  },
  {
    id: 'constraint-inversion-failure-analysis',
    title: 'Constraint Inversion Matrix: Pre-Mortem Failure Neutralization',
    tagline: 'Channel Charlie Munger\'s inversion doctrine to uncover 10 fatal pitfalls and build bulletproof guardrails.',
    category: 'work',
    difficulty: 'advanced',
    secretAdvantage: 'Human planning suffers from optimism bias. This prompt forces Gemini into a rigorous Pre-Mortem simulation, stress-testing blind spots before capital is deployed.',
    mechanism: 'Inversion Thinking Prompting combined with Red Teaming Adversarial Simulation.',
    promptTemplate: `I am preparing to execute the following initiative:
"""
[PROJECT_PLAN]
"""

ACT AS THE "DEVIL\'S ADVOCATE" & RED TEAM COMMANDER:
1. **[10 GUARANTEED FAILURE MODES]**: List the 10 most destructive cognitive biases, operational oversights, or flawed assumptions that could cause this project to FAIL CATASTROPHICALLY within 30-60 days.
2. **[INVERSION DEFENSE MATRIX]**: For each failure mode, perform a mathematical inversion to construct an IRONCLAD OPERATIONAL RULE that prevents it.
3. **[EARLY-WARNING TRIPWIRES]**: 3 subtle leading indicators that signal the project is drifting off course before it is too late.`,
    variables: [
      {
        name: 'PROJECT_PLAN',
        label: 'Your Project Plan / Initiative',
        defaultValue: 'Launch enterprise AI copilots for B2B logistics managers, targeting a 25% paid pilot conversion in month 1.',
        placeholder: 'Describe your rollout, product launch, or investment...'
      }
    ],
    sampleOutputDemo: `### 10 GUARANTEED FAILURE MODES & INVERSION DEFENSE RULES:

1. **Failure Mode:** Generic copilot output requiring manual rework -> User churns after 2 sessions.
   👉 *Inversion Rule #1:* Copilot must embed directly into ERP workflows and reduce a 15-minute data reconciliation task to <20 seconds with one click.

2. **Failure Mode:** Paywalling pilot before the customer experiences an indisputable "Aha Moment".
   👉 *Inversion Rule #2:* Deliver 3 automated audit wins showing verifiable cost reduction before displaying the enterprise contract tier.

3. **Failure Mode:** Latency spikes (>5s) degrading user trust in real-time operations.
   👉 *Inversion Rule #3:* Implement streaming responses with transparent step-by-step progress status.`,
    howToUse: [
      'Deploy before signing major agreements, launching products, or pivoting corporate strategy.',
      'Incorporate the inverted rules directly into your operational execution checklist.'
    ],
    followUpTricks: [
      'Type: "Generate a 1-page operational safety checklist based on these inversion rules."'
    ],
    tags: ['Inversion Thinking', 'Pre-Mortem', 'Risk Management', 'Charlie Munger'],
    icon: 'Flame',
    isFeatured: true,
    rating: 4.92,
    votesCount: 810
  },
  {
    id: 'chain-of-density-compressor',
    title: 'Chain-of-Density: 5-Tier Hyper-Condensed Knowledge Synthesizer',
    tagline: 'Condenses a 50-page document into a high-signal brief packed with essential entities without losing nuance.',
    category: 'learning',
    difficulty: 'mastery',
    secretAdvantage: 'Standard summaries drop critical metrics or drone on. The Chain of Density (CoD) framework compels Gemini through 5 recursive loops, injecting 3-5 new entity-dense facts per iteration without expanding word count.',
    mechanism: 'Entity-Dense Iterative Prompting Framework exploiting Gemini 3.7 semantic compression.',
    promptTemplate: `I will provide the following source document/report:
"""
[SOURCE_DOCUMENT]
"""

EXECUTE THE [CHAIN OF DENSITY - COD] PROTOCOL ACROSS 5 ITERATIVE LOOPS:
- Constraint: Each summary must be exactly 80-100 words.
- Iterative Steps:
  + Loop 1: Draft an informative baseline summary.
  + Loop 2: Identify 3 missing pivotal entities/metrics from Loop 1 and rewrite the summary integrating them WITHOUT increasing word count (prune filler words).
  + Loops 3, 4, 5: Recursively integrate 3 additional entity-dense data points per loop, fusing sentences into maximum information density.
- Highlight the [FINAL MAXIMUM DENSITY SUMMARY (LOOP 5)] and list the extracted Core Actionable Insights.`,
    variables: [
      {
        name: 'SOURCE_DOCUMENT',
        label: 'Source Document / Text to Compress',
        defaultValue: 'Global E-commerce Industry Outlook 2026: Worldwide e-commerce revenues reached $6.3 trillion (+8.9% YoY) despite customer acquisition costs (CAC) surging 45% following privacy policy shifts by Apple and Google. Social and live commerce captured 28% of total GMV in Southeast Asia, while instant quick-commerce (<30 minute delivery) expanded 120% in Tier-1 metros. Average returns in apparel peaked at 24.5%, eroding 18% of gross retail margins.',
        placeholder: 'Paste research report, legal agreement, earnings transcript...'
      }
    ],
    sampleOutputDemo: `**MAXIMUM INFORMATION DENSITY SUMMARY (LOOP 5):**
"Global e-commerce expanded to $6.3T (+8.9% YoY) despite a 45% CAC escalation under Apple/Google privacy regimes. Southeast Asia witnessed live/social commerce capture 28% GMV, alongside a 120% quick-commerce (<30 min) surge in Tier-1 metros. Severe structural margin erosion stems from a 24.5% apparel return rate, absorbing 18% of gross retail profitability."

**Entity Density:** 14 pivotal quantitative entities / 62 words (100% signal, zero filler phrasing).`,
    howToUse: [
      'Use to ingest financial reports, scientific literature, board minutes, and partner agreements in seconds.'
    ],
    followUpTricks: [
      'Type: "Convert Loop 5 into a 3-column structured matrix: Quantitative Metrics | Emerging Trajectories | Operational Hazards."'
    ],
    tags: ['Hyper-Summarization', 'Chain of Density', 'Executive Briefing', 'Learning'],
    icon: 'Layers',
    isFeatured: true,
    rating: 4.96,
    votesCount: 1120
  },
  {
    id: 'feynman-sparring-mental-models',
    title: 'Feynman Sparring: 7-Layer Cognitive Mental Model Accelerator',
    tagline: 'Master any complex concept (AI, Quantitative Finance, CRISPR) in 10 minutes via radical multi-angle analogies.',
    category: 'learning',
    difficulty: 'advanced',
    secretAdvantage: 'Bypasses dry textbook jargon. This framework decomposes difficult concepts across 7 cognitive layers: from an 8-year-old child analogy to first principles mechanics and real-world failure simulations.',
    mechanism: 'Multi-Perspective Cognitive Decomposition Framework.',
    promptTemplate: `I want to deeply understand the following concept:
"""
[COMPLEX_CONCEPT]
"""

TEACH THIS CONCEPT THROUGH THE [7 COGNITIVE LAYERS] PROTOCOL:
1. **[CORE INTUITION FOR AN 8-YEAR-OLD (Feynman 2.0)]**: Use an intuitive, everyday real-world metaphor without technical jargon.
2. **[FIRST PRINCIPLES DECOMPOSITION]**: Deconstruct into its 3 fundamental irreducible building blocks.
3. **[THE 80/20 LEVERAGE RULE]**: What is the 20% core mechanism that accounts for 80% of real-world utility?
4. **[COMMON FATAL MISCONCEPTION]**: What do 90% of novices misunderstand about this concept?
5. **[DIAGNOSTIC SCENARIO QUIZ]**: Present 1 provocative real-world situation to test if I truly comprehend the core principles.`,
    variables: [
      {
        name: 'COMPLEX_CONCEPT',
        label: 'Complex Concept / Topic',
        defaultValue: 'Self-Attention mechanisms within Transformer neural network architectures.',
        placeholder: 'Enter concept: Zero-Knowledge Proofs, Discounted Cash Flow, CRISPR Cas9...'
      }
    ],
    sampleOutputDemo: `### 1. INTUITIVE 8-YEAR-OLD METAPHOR
Imagine you are at a crowded birthday party with 50 people talking simultaneously. When someone whispers "Ice Cream!", your ears instantly ignore the other 49 voices and focus entirely on the person holding the plate. **Self-Attention** is AI\'s smart listening filter: when reading a long document, it dynamically decides which words must "pay attention" to other words to understand true meaning.

### 2. FIRST PRINCIPLES MECHANICS
- **Query (Inquiry):** What is the current token seeking to resolve?
- **Key (Identifier):** What information does each other token represent?
- **Value (Payload):** When Query aligns with Key, how much contextual payload is transferred.`,
    howToUse: [
      'Deploy when mastering new technical domains, preparing executive briefings, or teaching advanced topics.'
    ],
    followUpTricks: [
      'Type: "My answer to the diagnostic quiz is [Option]. Score my reasoning and highlight my cognitive blind spots."'
    ],
    tags: ['Feynman Technique', 'Rapid Learning', 'Mental Models', 'Knowledge Acquisition'],
    icon: 'GraduationCap',
    isFeatured: true,
    rating: 4.94,
    votesCount: 930
  }
];

export const CURATED_WORKFLOW_CHAINS_VI: WorkflowChain[] = [
  {
    id: 'executive-problem-solving-chain',
    title: 'Chuỗi Lệnh 3 Bước: Giải Quyết Bài Toán Hóc Búa Đột Phá',
    description: 'Từ bối cảnh hỗn loạn -> Tìm gốc rễ ngầm -> Phản biện rủi ro -> Bản kế hoạch thực thi 7 ngày.',
    category: 'work',
    badge: 'Khuyên dùng cho Quản lý & Founder',
    steps: [
      {
        title: 'Bước 1: Bóc tách nguyên nhân gốc rễ (5 Whys & Pareto 80/20)',
        instruction: 'Hãy phân tích tình huống sau bằng phương pháp 5 Whys và nguyên lý 80/20 để tìm ra đúng 1 nút thắt cổ chai ngầm (The Root Bottleneck) đang gây ra 80% hậu quả tiêu cực. Không đưa ra giải pháp vội, chỉ tập trung mổ xẻ nguyên nhân.'
      },
      {
        title: 'Bước 2: Phát kiến 3 phương án đột phá phi truyền thống',
        instruction: 'Dựa trên nút thắt cổ chai ở bước 1, hãy đề xuất 3 giải pháp: 1) Giải pháp an toàn tối thiểu; 2) Giải pháp đòn bẩy công nghệ tự động hóa; 3) Giải pháp táo bạo 10x phi truyền thống. Chỉ ra điểm mạnh/yếu của từng phương án.'
      },
      {
        title: 'Bước 3: Lộ trình hành động 7 ngày (Execution Playbook)',
        instruction: 'Chọn giải pháp tối ưu nhất và chuyển hóa thành Lộ trình hành động cụ thể 7 ngày (Day 1 to Day 7) với người phụ trách, đầu ra cụ thể và tiêu chí đo lường hoàn thành.'
      }
    ],
    initialSampleInput: 'Công ty chúng tôi kinh doanh phần mềm B2B. Tháng vừa rồi tỷ lệ khách hàng hủy đăng ký (Churn Rate) tăng vọt từ 3% lên 9.5%, đội ngũ chăm sóc khách hàng đang quá tải và đổ lỗi cho sản phẩm có nhiều lỗi kỹ thuật nhỏ.'
  },
  {
    id: 'deep-learning-mastery-chain',
    title: 'Chuỗi Lệnh Siêu Tốc: Làm Chủ Kỹ Năng Mới Trong 48 Giờ',
    description: 'Học một lĩnh vực hoàn toàn mới qua Bản đồ khái niệm -> Phản xạ tình huống -> Dự án thực hành nhỏ.',
    category: 'learning',
    badge: 'Học nhanh x5 lần',
    steps: [
      {
        title: 'Bước 1: Lập bản đồ tri thức tối giản (Core Concept Map)',
        instruction: 'Phân tích chủ đề sau thành đúng 5 khối kiến thức nền tảng nhất. Với mỗi khối, giải thích bằng 2 câu dễ hiểu và mối liên hệ tương hỗ giữa chúng.'
      },
      {
        title: 'Bước 2: 3 Tình huống giả định thử thách tư duy (Stress Test)',
        instruction: 'Tạo ra 3 bài toán/tình huống thực tế hóc búa để tôi áp dụng các kiến thức ở bước 1. Kèm theo đáp án ẩn và phân tích cạm bẫy người mới hay mắc.'
      },
      {
        title: 'Bước 3: Dự án mini 2 giờ (Hands-on Mini Project)',
        instruction: 'Thiết kế 1 dự án thực hành mini có thể hoàn thành trong 2 giờ để tạo ra sản phẩm thực tế đầu tiên, giúp củng cố 100% kiến thức đã học.'
      }
    ],
    initialSampleInput: 'Tôi muốn học về Phân tích Dữ liệu Nâng cao với Python (Pandas & Data Visualization) để tự động hóa báo cáo doanh số hàng tuần.'
  }
];

export const CURATED_WORKFLOW_CHAINS_EN: WorkflowChain[] = [
  {
    id: 'executive-problem-solving-chain',
    title: '3-Step Executive Workflow: Breakthrough Problem Solving',
    description: 'Chaotic Baseline -> Root Bottleneck Isolation -> Lateral Solutions -> 7-Day Execution Playbook.',
    category: 'work',
    badge: 'Recommended for Executives & Founders',
    steps: [
      {
        title: 'Step 1: Root Bottleneck Extraction (5 Whys & Pareto 80/20)',
        instruction: 'Analyze the following situation using the 5 Whys and the Pareto 80/20 principle to isolate the single root bottleneck responsible for 80% of downstream negative friction. Do not prescribe solutions yet; focus strictly on root causal diagnosis.'
      },
      {
        title: 'Step 2: 3 Lateral & Breakthrough Solution Pathways',
        instruction: 'Based on the root bottleneck in Step 1, generate 3 strategic options: 1) Minimum-viable safe fix; 2) High-leverage automated software fix; 3) Unconventional 10x lateral leap. Detail trade-offs and structural risks for each.'
      },
      {
        title: 'Step 3: 7-Day Execution Playbook',
        instruction: 'Select the highest-leverage solution and synthesize a day-by-day 7-day operational execution roadmap (Day 1 to Day 7) detailing task ownership, concrete artifacts, and quantitative success criteria.'
      }
    ],
    initialSampleInput: 'Our B2B SaaS platform experienced a sudden monthly churn rate surge from 3.2% to 9.8%. Customer success is overwhelmed with tickets, blaming intermittent product bugs, while engineering insists the issues are minor UI friction.'
  },
  {
    id: 'deep-learning-mastery-chain',
    title: 'Hyper-Learning Workflow: Master Any Complex Domain in 48 Hours',
    description: 'Core Concept Architecture -> Scenario Stress Testing -> 2-Hour Hands-on Project.',
    category: 'learning',
    badge: '5x Learning Velocity',
    steps: [
      {
        title: 'Step 1: Core Concept Architectural Map',
        instruction: 'Deconstruct the target domain into exactly 5 fundamental building blocks. For each block, provide a 2-sentence intuition and explain their cross-functional linkages.'
      },
      {
        title: 'Step 2: 3 Cognitive Stress-Test Scenarios',
        instruction: 'Formulate 3 challenging real-world problem scenarios requiring synthesis of the Step 1 concepts. Include concealed model solutions and common novice reasoning traps.'
      },
      {
        title: 'Step 3: 2-Hour Hands-On Capstone Project',
        instruction: 'Design a focused 2-hour mini-project that yields a tangible, verifiable artifact, locking in 100% retention of the acquired domain knowledge.'
      }
    ],
    initialSampleInput: 'I want to master Advanced Python Data Analysis & Visualization (Pandas, Polars, Plotly) to automate executive weekly revenue reporting pipelines.'
  }
];

export const getCuratedTips = (lang: Language = 'vi'): GeminiTip[] => {
  return lang === 'en' ? CURATED_GEMINI_TIPS_EN : CURATED_GEMINI_TIPS_VI;
};

export const getWorkflowChains = (lang: Language = 'vi'): WorkflowChain[] => {
  return lang === 'en' ? CURATED_WORKFLOW_CHAINS_EN : CURATED_WORKFLOW_CHAINS_VI;
};

export const CURATED_GEMINI_TIPS = CURATED_GEMINI_TIPS_VI;
export const CURATED_WORKFLOW_CHAINS = CURATED_WORKFLOW_CHAINS_VI;
