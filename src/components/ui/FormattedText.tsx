import React, { useMemo } from 'react';
import ReactMarkdown, { Components } from 'react-markdown';
import remarkGfm from 'remark-gfm';
import rehypeRaw from 'rehype-raw';
import rehypeSanitize, { defaultSchema } from 'rehype-sanitize';

export interface FormattedTextProps {
  content?: string | null;
  className?: string;
  inline?: boolean;
}

const SAFE_HTML_SCHEMA = {
  ...defaultSchema,
  tagNames: Array.from(
    new Set([
      ...(defaultSchema.tagNames || []),
      'br',
      'b',
      'i',
      'strong',
      'em',
      'u',
      's',
      'del',
      'sub',
      'sup',
      'mark',
      'small',
      'p',
      'div',
      'span',
      'hr',
      'h1',
      'h2',
      'h3',
      'h4',
      'h5',
      'h6',
      'ul',
      'ol',
      'li',
      'blockquote',
      'code',
      'pre',
      'a',
      'table',
      'thead',
      'tbody',
      'tfoot',
      'tr',
      'th',
      'td',
    ])
  ),
  attributes: {
    ...defaultSchema.attributes,
    a: ['href', 'title'],
    th: ['align', 'colSpan', 'rowSpan'],
    td: ['align', 'colSpan', 'rowSpan'],
    code: ['className'],
  },
  protocols: {
    ...defaultSchema.protocols,
    href: ['http', 'https', 'mailto'],
  },
};

const BLOCK_LINE_RE =
  /^\s*(?:#{1,6}\s|[-*+]\s|\d+[.)]\s|>\s?|\||```|~~~|---+\s*$|\*\*\*+\s*$|___+\s*$|<\/?(?:table|thead|tbody|tfoot|tr|th|td|ul|ol|li|div|p|h[1-6]|blockquote|pre|hr)\b)/i;

export function normalizeFormattedText(raw: string): string {
  let text = raw
    .replace(/\\r\\n/g, '\n')
    .replace(/\\n/g, '\n')
    .replace(/\\t/g, '\t')
    .replace(/\r\n/g, '\n')
    .replace(/\r/g, '\n');

  // Decode escaped HTML break tags so rehype-raw renders them as actual line breaks
  text = text.replace(/&lt;br\s*\/?&gt;/gi, '<br />');
  text = text.replace(/<br\s*\/?>/gi, '<br />');

  const lines = text.split('\n');
  let inCodeFence = false;
  const processed: string[] = [];

  for (let i = 0; i < lines.length; i++) {
    const line = lines[i];
    const trimmed = line.trim();

    if (/^```|^~~~/.test(trimmed)) {
      inCodeFence = !inCodeFence;
      processed.push(line);
      continue;
    }

    if (inCodeFence) {
      processed.push(line);
      continue;
    }

    // Preserve markdown hard line breaks for consecutive prose lines without breaking
    // GFM tables, lists, headings, blockquotes, or fenced code blocks.
    const nextLine = lines[i + 1];
    if (
      nextLine !== undefined &&
      trimmed.length > 0 &&
      nextLine.trim().length > 0 &&
      !BLOCK_LINE_RE.test(line) &&
      !BLOCK_LINE_RE.test(nextLine) &&
      !line.includes('|') &&
      !nextLine.includes('|') &&
      !/<br\s*\/?>$/i.test(trimmed) &&
      !/ {2}$/.test(line)
    ) {
      processed.push(`${line}  `);
    } else {
      processed.push(line);
    }
  }

  return processed.join('\n').trim();
}

function buildComponents(inline: boolean): Components {
  return {
    p: ({ children }) =>
      inline ? (
        <span className="break-words whitespace-normal">{children}</span>
      ) : (
        <p className="mb-2 last:mb-0 leading-relaxed break-words whitespace-normal">
          {children}
        </p>
      ),
    strong: ({ children }) => <strong className="font-semibold">{children}</strong>,
    b: ({ children }) => <strong className="font-semibold">{children}</strong>,
    em: ({ children }) => <em className="italic">{children}</em>,
    i: ({ children }) => <em className="italic">{children}</em>,
    u: ({ children }) => <span className="underline underline-offset-2">{children}</span>,
    del: ({ children }) => <del className="line-through opacity-75">{children}</del>,
    mark: ({ children }) => (
      <mark className="bg-[#FEF3C7] text-[#6D1A2B] px-1 rounded">{children}</mark>
    ),
    br: () => <br />,
    h1: ({ children }) => (
      <h1 className="font-bold text-lg sm:text-xl mt-3 mb-1.5 leading-snug break-words whitespace-normal">
        {children}
      </h1>
    ),
    h2: ({ children }) => (
      <h2 className="font-bold text-base sm:text-lg mt-3 mb-1 leading-snug break-words whitespace-normal">
        {children}
      </h2>
    ),
    h3: ({ children }) => (
      <h3 className="font-bold text-base sm:text-lg mt-3 mb-1 leading-snug break-words whitespace-normal">
        {children}
      </h3>
    ),
    h4: ({ children }) => (
      <h4 className="font-bold text-sm sm:text-base mt-2.5 mb-1 leading-snug break-words whitespace-normal">
        {children}
      </h4>
    ),
    h5: ({ children }) => (
      <h5 className="font-bold text-sm mt-2 mb-1 leading-snug break-words whitespace-normal">
        {children}
      </h5>
    ),
    h6: ({ children }) => (
      <h6 className="font-bold text-xs sm:text-sm mt-2 mb-1 leading-snug break-words whitespace-normal">
        {children}
      </h6>
    ),
    ul: ({ children }) => (
      <ul className="list-disc pl-5 my-2 space-y-1 break-words whitespace-normal">
        {children}
      </ul>
    ),
    ol: ({ children }) => (
      <ol className="list-decimal pl-5 my-2 space-y-1 break-words whitespace-normal">
        {children}
      </ol>
    ),
    li: ({ children }) => (
      <li className="leading-relaxed break-words whitespace-normal">{children}</li>
    ),
    blockquote: ({ children }) => (
      <blockquote className="border-l-2 border-[#C59B27] pl-3 my-2 italic opacity-90 break-words whitespace-normal">
        {children}
      </blockquote>
    ),
    hr: () => <hr className="my-3 border-[#D4AF37]/40" />,
    code: ({ className, children }) => {
      const isBlock = Boolean(className && /language-/.test(className));
      if (isBlock) {
        return <code className={className}>{children}</code>;
      }
      return (
        <code className="px-1.5 py-0.5 rounded bg-black/10 font-mono text-[0.9em] break-words whitespace-normal">
          {children}
        </code>
      );
    },
    pre: ({ children }) => (
      <pre className="w-full overflow-x-auto my-2 p-3 rounded-xl bg-[#2C1810] text-[#FAF3E8] text-xs leading-relaxed">
        {children}
      </pre>
    ),
    table: ({ children }) => (
      <div className="w-full overflow-x-auto my-2 rounded-xl border border-[#D4AF37]/40 bg-[#FAF3E8]">
        <table className="w-full min-w-[360px] text-left border-collapse text-xs sm:text-sm text-[#2C1810]">
          {children}
        </table>
      </div>
    ),
    thead: ({ children }) => (
      <thead className="bg-[#EFE0C9] border-b border-[#D4AF37]/40 text-[#6D1A2B]">
        {children}
      </thead>
    ),
    tbody: ({ children }) => <tbody className="divide-y divide-[#D4AF37]/25">{children}</tbody>,
    tr: ({ children }) => <tr className="hover:bg-[#EFE0C9]/35 transition-colors">{children}</tr>,
    th: ({ children }) => (
      <th className="py-2 px-3 font-semibold border-r border-[#D4AF37]/20 last:border-r-0 break-words whitespace-normal align-top">
        {children}
      </th>
    ),
    td: ({ children }) => (
      <td className="py-2 px-3 border-r border-[#D4AF37]/20 last:border-r-0 break-words whitespace-normal align-top leading-relaxed">
        {children}
      </td>
    ),
    a: ({ href, children }) => (
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        className="underline underline-offset-2 font-medium break-words hover:opacity-80"
      >
        {children}
      </a>
    ),
  };
}

const BLOCK_COMPONENTS = buildComponents(false);
const INLINE_COMPONENTS = buildComponents(true);

export const FormattedText: React.FC<FormattedTextProps> = ({
  content,
  className = '',
  inline = false,
}) => {
  const normalized = useMemo(() => {
    if (content === null || content === undefined) return '';
    return normalizeFormattedText(String(content));
  }, [content]);

  if (!normalized) return null;

  const Wrapper = inline ? 'span' : 'div';
  const baseClasses = inline
    ? 'break-words whitespace-normal'
    : 'w-full min-w-0 break-words whitespace-normal';

  return (
    <Wrapper className={`${baseClasses} ${className}`.trim()}>
      <ReactMarkdown
        remarkPlugins={[remarkGfm]}
        rehypePlugins={[rehypeRaw, [rehypeSanitize, SAFE_HTML_SCHEMA]]}
        components={inline ? INLINE_COMPONENTS : BLOCK_COMPONENTS}
      >
        {normalized}
      </ReactMarkdown>
    </Wrapper>
  );
};
