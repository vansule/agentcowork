/**
 * Preprocesses Markdown text to ensure perfect rendering of:
 * - Block math: \[ ... \], $$ ... $$
 * - Inline math: \( ... \), $ ... $
 * - Markdown tables, line breaks, and formatting
 * - Preserves code blocks from unintended replacements
 */
export const cleanMarkdown = (text: string | null | undefined): string => {
  if (!text) return '';

  // 1. Separate code blocks to protect them from math normalization
  const codeBlockRegex = /```[\s\S]*?```|`[^`\n]+`/g;
  const codeBlocks: string[] = [];
  let placeholderIndex = 0;

  let processed = text.replace(codeBlockRegex, (match) => {
    const placeholder = `__CODE_BLOCK_${placeholderIndex}__`;
    codeBlocks.push(match);
    placeholderIndex++;
    return placeholder;
  });

  // 2. Normalize block LaTeX math: \[ ... \] or \\[ ... \\] -> $$ ... $$
  processed = processed.replace(/\\\[([\s\S]*?)\\\]/g, (_, math) => `\n\n$$\n${math.trim()}\n$$\n\n`);
  processed = processed.replace(/\\\\\[([\s\S]*?)\\\\\]/g, (_, math) => `\n\n$$\n${math.trim()}\n$$\n\n`);

  // 3. Normalize inline LaTeX math: \( ... \) or \\( ... \\) -> $ ... $
  processed = processed.replace(/\\\(([\s\S]*?)\\\)/g, (_, math) => `$${math.trim()}$`);
  processed = processed.replace(/\\\\\(([\s\S]*?)\\\\\)/g, (_, math) => `$${math.trim()}$`);

  // 4. Ensure $$ math blocks have proper spacing for remark-math
  processed = processed.replace(/\$\$([\s\S]*?)\$\$/g, (_, math) => {
    const trimmed = math.trim();
    return `\n\n$$\n${trimmed}\n$$\n\n`;
  });

  // 5. Replace <br> tags with markdown line breaks outside code
  processed = processed.replace(/<br\s*\/?>|\(br\)|\[br\]/gi, '  \n');

  // 6. Restore code blocks
  processed = processed.replace(/__CODE_BLOCK_(\d+)__/g, (_, idx) => {
    return codeBlocks[parseInt(idx, 10)] || '';
  });

  return processed;
};

