/**
 * Client-Side PII (Personally Identifiable Information) Redaction & Privacy Shield
 * Masks sensitive personal, financial, and credential data before AI transmission
 */

export interface PiiMaskResult {
  maskedText: string;
  totalRedacted: number;
  details: {
    emails: number;
    phones: number;
    citizenIds: number;
    bankCards: number;
    taxIds: number;
    credentials: number;
  };
}

export function maskPiiData(text: string): PiiMaskResult {
  let masked = text;
  let emails = 0;
  let phones = 0;
  let citizenIds = 0;
  let bankCards = 0;
  let taxIds = 0;
  let credentials = 0;

  // 1. Mask Email addresses: name@domain.com -> [EMAIL_REDACTED_1]
  const emailMap = new Map<string, string>();
  masked = masked.replace(/([a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,})/g, (match) => {
    if (!emailMap.has(match)) {
      emails++;
      emailMap.set(match, `[EMAIL_REDACTED_${emails}]`);
    }
    return emailMap.get(match)!;
  });

  // 2. Mask Phone Numbers (VN: 09x, 03x, 07x, 08x, +84..., Int'l format)
  const phoneMap = new Map<string, string>();
  masked = masked.replace(/(?:\+84|84|0)(?:3[2-9]|5[6|8|9]|7[0|6-9]|8[1-5]|9[0-9])[0-9]{7}\b/g, (match) => {
    if (!phoneMap.has(match)) {
      phones++;
      phoneMap.set(match, `[PHONE_REDACTED_${phones}]`);
    }
    return phoneMap.get(match)!;
  });

  // 3. Mask Citizen IDs / CCCD / CMND (9 or 12 digits)
  masked = masked.replace(/\b(?:CCCD|CMND|Căn cước|ID|Passport)[\s:]*([0-9]{9,12})\b/gi, (_, idNum) => {
    citizenIds++;
    return `CCCD/CMND: [ID_REDACTED_${citizenIds}]`;
  });

  // 4. Mask Bank Account & Card numbers (10 to 19 contiguous digits)
  masked = masked.replace(/\b(?:STK|Tài khoản|Số TK|Account|Card)[\s:]*([0-9]{9,19})\b/gi, (_, accNum) => {
    bankCards++;
    return `Tài khoản: [BANK_ACCOUNT_REDACTED_${bankCards}]`;
  });

  // 5. Mask Tax IDs (Mã số thuế: 10 or 13 digits with dash)
  masked = masked.replace(/\b(?:MST|Mã số thuế|Tax ID)[\s:]*([0-9]{10}(?:-[0-9]{3})?)\b/gi, (_, taxNum) => {
    taxIds++;
    return `Mã số thuế: [TAX_ID_REDACTED_${taxIds}]`;
  });

  // 6. Mask API Keys / Secret tokens / Password constants
  masked = masked.replace(/(?:password|secret|api_key|token)[\s=:"']+([a-zA-Z0-9_\-]{16,})/gi, (match, secretVal) => {
    credentials++;
    return match.replace(secretVal, `[SECRET_KEY_REDACTED_${credentials}]`);
  });

  const totalRedacted = emails + phones + citizenIds + bankCards + taxIds + credentials;

  return {
    maskedText: masked,
    totalRedacted,
    details: {
      emails,
      phones,
      citizenIds,
      bankCards,
      taxIds,
      credentials
    }
  };
}
