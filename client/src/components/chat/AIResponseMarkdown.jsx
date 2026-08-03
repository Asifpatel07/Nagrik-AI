import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";

import { Prism as SyntaxHighlighter } from "react-syntax-highlighter";
import { oneLight } from "react-syntax-highlighter/dist/esm/styles/prism";

const AIResponseMarkdown = ({ children }) => {
  return (
    <ReactMarkdown
      remarkPlugins={[remarkGfm]}
      components={{
        h1: ({ children }) => (
          <h1 className="text-3xl font-bold mt-8 mb-4">
            {children}
          </h1>
        ),

        h2: ({ children }) => (
          <h2 className="text-2xl font-semibold mt-7 mb-3">
            {children}
          </h2>
        ),

        h3: ({ children }) => (
          <h3 className="text-xl font-semibold mt-6 mb-3">
            {children}
          </h3>
        ),

        p: ({ children }) => (
          <p className="leading-8 mb-4 text-slate-700">
            {children}
          </p>
        ),

        strong: ({ children }) => (
          <strong className="font-semibold text-slate-900">
            {children}
          </strong>
        ),

        em: ({ children }) => (
          <em className="italic">
            {children}
          </em>
        ),

        ul: ({ children }) => (
          <ul className="list-disc pl-6 mb-5 space-y-2">
            {children}
          </ul>
        ),

        ol: ({ children }) => (
          <ol className="list-decimal pl-6 mb-5 space-y-2">
            {children}
          </ol>
        ),

        li: ({ children }) => (
          <li className="leading-7">
            {children}
          </li>
        ),

        blockquote: ({ children }) => (
          <blockquote className="border-l-4 border-blue-500 bg-blue-50 px-4 py-3 rounded-r-xl italic my-5">
            {children}
          </blockquote>
        ),

        table: ({ children }) => (
          <div className="overflow-x-auto my-5">
            <table className="min-w-full border border-slate-200 rounded-xl">
              {children}
            </table>
          </div>
        ),

        th: ({ children }) => (
          <th className="bg-slate-100 border px-4 py-3 text-left font-semibold">
            {children}
          </th>
        ),

        td: ({ children }) => (
          <td className="border px-4 py-3">
            {children}
          </td>
        ),

        a: ({ href, children }) => (
          <a
            href={href}
            target="_blank"
            rel="noopener noreferrer"
            className="text-blue-700 underline hover:text-blue-900"
          >
            {children}
          </a>
        ),

        code({ inline, className, children, ...props }) {
          const match = /language-(\w+)/.exec(className || "");

          if (!inline && match) {
            return (
              <SyntaxHighlighter
                style={oneLight}
                language={match[1]}
                PreTag="div"
              >
                {String(children).replace(/\n$/, "")}
              </SyntaxHighlighter>
            );
          }

          return (
            <code
              className="bg-slate-100 px-1.5 py-0.5 rounded text-red-600 font-mono text-sm"
            >
              {children}
            </code>
          );
        },
      }}
    >
      {children}
    </ReactMarkdown>
  );
};

export default AIResponseMarkdown;