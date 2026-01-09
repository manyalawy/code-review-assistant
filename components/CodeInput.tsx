"use client";

interface CodeInputProps {
  code: string;
  setCode: (code: string) => void;
  onSubmit: () => void;
  isLoading: boolean;
}

export default function CodeInput({
  code,
  setCode,
  onSubmit,
  isLoading,
}: CodeInputProps) {
  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" && (e.metaKey || e.ctrlKey)) {
      e.preventDefault();
      onSubmit();
    }
  };

  return (
    <div className="space-y-4">
      <label htmlFor="code-input" className="block text-sm font-medium text-gray-700">
        Paste your code snippet
      </label>
      <textarea
        id="code-input"
        value={code}
        onChange={(e) => setCode(e.target.value)}
        onKeyDown={handleKeyDown}
        placeholder="Paste your code here..."
        className="w-full h-64 p-4 font-mono text-sm border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent resize-none bg-white"
        style={{ color: "#000000" }}
        disabled={isLoading}
      />
      <div className="flex items-center justify-between">
        <span className="text-xs text-gray-500">
          Press Cmd/Ctrl + Enter to submit
        </span>
        <button
          onClick={onSubmit}
          disabled={isLoading || !code.trim()}
          className="px-6 py-2 text-white bg-blue-600 rounded-lg hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
        >
          {isLoading ? "Reviewing..." : "Review Code"}
        </button>
      </div>
    </div>
  );
}
