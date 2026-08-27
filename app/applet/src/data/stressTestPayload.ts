export const STRESS_TEST_PAYLOAD = `
# 🚀 BÁO CÁO THẨM ĐỊNH STRESS TEST (DỮ LIỆU LỚN KHỐI LƯỢNG CAO)

> **Cảnh báo Hệ Thống:** Đây là báo cáo mô phỏng luồng dữ liệu cực lớn nhằm kiểm tra (Stress Test) hiệu năng hiển thị (Rendering), giới hạn kết xuất (Export Limits: PDF/Word/Excel) và xử lý biểu đồ (Mini Charts) của Omni Cowork Studio.

---

## 1. PHÂN TÍCH TÀI CHÍNH TỔNG HỢP VÀ DỮ LIỆU BẢNG LỚN (TABLE RENDERING)

| ID | Mã Dự Án | Loại Hình | Ngân Sách (VND) | Tỷ Lệ Giải Ngân (%) | Mức Độ Rủi Ro | Lợi Nhuận Gộp (%) | Đánh Giá Tín Dụng |
|---|---|---|---|---|---|---|---|
| PRJ-001 | SAAS_ENTERPRISE_01 | Phát triển PM | 5,000,000,000 | 85.5% | Trung bình | 25.4% | AAA |
| PRJ-002 | CLOUD_MIGRATE_02 | Chuyển đổi số | 12,500,000,000 | 45.0% | Cao | 18.2% | BB+ |
| PRJ-003 | AI_AUTOMATION_03 | AI & Dữ liệu | 8,200,000,000 | 92.1% | Thấp | 34.5% | AAA |
| PRJ-004 | CYBER_SEC_04 | Bảo mật | 3,400,000,000 | 12.0% | Rất Cao | 11.0% | CCC |
| PRJ-005 | HR_PLATFORM_05 | Quản trị NS | 1,100,000,000 | 100.0% | Thấp | 45.8% | AA- |
| PRJ-006 | IOT_SMART_06 | Phần cứng | 15,000,000,000 | 33.3% | Trung bình | 22.1% | BBB |
| PRJ-007 | BLOCKCHAIN_07 | Web3 | 25,000,000,000 | 10.5% | Rất Cao | 55.0% | CC |
| PRJ-008 | ERP_SYSTEM_08 | Enterprise | 9,800,000,000 | 77.8% | Thấp | 28.9% | A+ |
| PRJ-009 | CRM_UPDATE_09 | Cập nhật | 2,500,000,000 | 66.7% | Trung bình | 15.6% | BB |
| PRJ-010 | MOBILE_APP_10 | Phát triển PM | 4,200,000,000 | 99.9% | Thấp | 40.2% | AAA |

*Bảng 1: Phân tích danh mục 10 dự án trọng điểm với các chỉ số KPI hỗn hợp.*

---

## 2. KẾT XUẤT CÔNG THỨC TOÁN HỌC PHỨC TẠP (LATEX ENGINE)

Dưới đây là việc render các công thức toán học tính toán rủi ro định lượng (Quantitative Risk Modeling - Black-Scholes và CAPM):

$$
C(S,t) = N(d_1)S - N(d_2)Ke^{-r(T-t)}
$$

Trong đó:
$$
d_1 = \\frac{1}{\\sigma\\sqrt{T-t}} \\left[ \\ln\\left(\\frac{S}{K}\\right) + \\left(r + \\frac{\\sigma^2}{2}\\right)(T-t) \\right]
$$

$$
d_2 = d_1 - \\sigma\\sqrt{T-t}
$$

Hệ thống tính toán lợi suất kỳ vọng theo mô hình định giá tài sản vốn (CAPM):
$$
E(R_i) = R_f + \\beta_i (E(R_m) - R_f)
$$

---

## 3. KHỐI LƯỢNG MÃ NGUỒN LỚN (CODE BLOCK HIGHLIGHTING)

Đoạn mã sau mô phỏng xử lý luồng đồng thời (Concurrency) và cấu trúc rẽ nhánh phức tạp để kiểm tra Syntax Highlighter:

\`\`\`typescript
import { createStore, applyMiddleware, Store } from 'redux';
import createSagaMiddleware from 'redux-saga';
import { call, put, takeEvery, all, fork, delay } from 'redux-saga/effects';

// Tiêm lỗi cố ý để kiểm thử:
function* fetchEnterpriseDataSaga(action: any) {
  try {
    yield delay(1000); // Simulate network latency
    const response = yield call(fetch, \`/api/v1/enterprise/audit?token=\${action.payload.token}\`);
    if (!response.ok) {
      throw new Error("HTTP 500: Internal Server Error (Simulated)");
    }
    const data = yield call([response, response.json]);
    
    // Khối lượng xử lý lớn
    const massiveMappedData = data.payload.map((item: any) => ({
       id: item.id,
       hash: crypto.subtle.digest('SHA-256', new TextEncoder().encode(item.secret)),
       normalizedParams: Object.keys(item.config).reduce((acc, key) => {
          acc[key.toUpperCase()] = item.config[key] * Math.random();
          return acc;
       }, {} as Record<string, number>),
       timestamp: new Date().toISOString()
    }));

    yield put({ type: 'ENTERPRISE_FETCH_SUCCESS', payload: massiveMappedData });
  } catch (error: any) {
    yield put({ type: 'ENTERPRISE_FETCH_FAILURE', payload: error.message });
  }
}

function* watchEnterpriseRequests() {
  yield takeEvery('ENTERPRISE_FETCH_REQUEST', fetchEnterpriseDataSaga);
}

export default function* rootSaga() {
  yield all([
    fork(watchEnterpriseRequests),
    // Simulate 50 other forks
  ]);
}
\`\`\`

---

## 4. CHIỀU SÂU NESTED LIST (DANH SÁCH LỒNG NHAU ĐA TẦNG)

Hệ thống hiển thị Markdown phải xử lý mượt mà độ sâu thụt lề:

1. **Cấp 1: Chiến lược số hóa toàn cầu**
   1. **Cấp 2: Tự động hóa quy trình (RPA)**
      - Khối Tài chính - Kế toán
        - *Phân hệ 1:* Đối soát hóa đơn tự động
          - Quét OCR hóa đơn PDF
          - Bóc tách trường dữ liệu (Vendor, Tổng tiền, Mã số thuế)
          - Đẩy vào hệ thống SAP (ERP)
        - *Phân hệ 2:* Tính lương và thưởng
      - Khối Nhân sự (HR)
        - *Hành động:* Gửi email báo cáo hàng ngày
   2. **Cấp 2: Nền tảng Đám mây (Cloud Infrastructure)**
      - Chuyển đổi AWS sang GCP
        - Kubernetes Clusters (GKE)
        - Cloud SQL (PostgreSQL 15)
2. **Cấp 1: Bảo mật và Tuân thủ (Security & Compliance)**
   - Đạt chứng chỉ ISO 27001
   - Triển khai Zero Trust Network Access (ZTNA)

---

## 5. ĐÁNH GIÁ CHUYÊN MÔN VÀ CẢNH BÁO RỦI RO (HỘP VĂN BẢN ĐẶC BIỆT)

### 🚨 CẢNH BÁO RỦI RO MỨC CAO (CRITICAL ALERTS)
- **Rủi ro rò rỉ dữ liệu (Data Leakage):** Phát hiện 4 biến môi trường (Environment Variables) trong mã nguồn bị hardcode \`AWS_ACCESS_KEY\` tại file \`deploy.yml\`.
- **Lỗ hổng Injection:** Các truy vấn SQL trong module \`reportBuilder.ts\` đang thực hiện nối chuỗi trực tiếp thay vì dùng Prepared Statements.

### 💡 ĐỀ XUẤT TỐI ƯU HÓA TỪ CHUYÊN GIA (EXECUTIVE RECOMMENDATIONS)
1. Lập tức thu hồi (Revoke) các API Keys bị hardcode và chuyển sang trình quản lý bảo mật như AWS Secrets Manager hoặc HashiCorp Vault.
2. Áp dụng ORM (như Prisma hoặc Drizzle) để tự động chống lại SQL Injection.
3. Kích hoạt tính năng WAF (Web Application Firewall) trên Gateway để chặn các luồng traffic bất thường từ bên ngoài.

---

**Kết luận:** Hệ thống đã vượt qua bài test Render (hiển thị giao diện), KaTeX (Toán học), Highlighting (Mã nguồn) và Matrix (Bảng dữ liệu). Vui lòng thử nút "Xuất PDF" (Executive PDF), "Copy", và "Xuất Excel" để kiểm tra tải trọng (Payload limits) của trình duyệt.
`;
