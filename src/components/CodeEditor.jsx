import { useState } from "react";
import { Copy, Check } from "lucide-react";

const CodeEditor = ({ darkMode }) => {
  const [copied, setCopied] = useState(false);

  const code = `const developer = {
  name: "Nazarbek",
  role: "Frontend Developer",
  skills: [
    "React", "JavaScript",
    "Tailwind CSS", "TypeScript"
  ],
  passion: "Building Web Apps",
  available: true
};

export default developer;`;

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(code);
      setCopied(true);

      setTimeout(() => {
        setCopied(false);
      }, 2000);
    } catch (error) {
      console.error("Copy failed:", error);
    }
  };

  return (
    <div
      className="relative w-full max-w-lg rounded-2xl border shadow-2xl"
      style={{
        backgroundColor: darkMode ? "#0b1120" : "#ffffff",
        borderColor: darkMode ? "#374151" : "#e5e7eb",
      }}
    >
      {/* Header */}
      <div
        className="flex items-center justify-between px-4 py-3 border-b rounded-t-2xl"
        style={{
          backgroundColor: darkMode ? "#111827" : "#f3f4f6",
          borderColor: darkMode ? "#374151" : "#e5e7eb",
        }}
      >	
        <div className="flex items-center gap-2">
          <span className="w-3 h-3 rounded-full bg-red-500" />
          <span className="w-3 h-3 rounded-full bg-yellow-500" />
          <span className="w-3 h-3 rounded-full bg-green-500" />
        </div>

        <span className="text-xs sm:text-sm text-gray-400">developer.jsx</span>

        {/* Copy Button */}
        <button
          onClick={handleCopy}
          aria-label="Copy code"
          title="Copy code"
          className="text-gray-400 hover:text-orange-500 transition-colors duration-300 p-1"
        >
          {copied ? (
            <Check size={18} className=" text-green-500" />
          ) : (
            <Copy size={15} />
          )}
        </button>
      </div>

      {/* Editor Area */}
      <div className="p-4 sm:p-6 overflow-x-auto">
        <div className="flex gap-4 font-mono text-xs sm:text-sm leading-8 min-w-max">
          {/* Line Numbers */}
          <div className="flex flex-col text-gray-500 text-right select-none">
            {Array.from(
              { length: Math.max(code.split("\n").length, 13) },
              (_, index) => (
                <span key={index}>{index + 1}</span>
              ),
            )}
          </div>

          {/* Code Content */}
          <div className="transition-transform duration-500 origin-left hover:scale-105 cursor-default">
            <p>
              <span className="text-purple-400">const</span>{" "}
              <span className="text-blue-400">developer</span> = {"{"}
            </p>

            <p className="pl-5">
              <span className="text-orange-400">name</span>:{" "}
              <span className="text-green-400">"Nazarbek"</span>,
            </p>

            <p className="pl-5">
              <span className="text-orange-400">role</span>:{" "}
              <span className="text-green-400">"Frontend Developer"</span>,
            </p>

            <p className="pl-5">
              <span className="text-orange-400">skills</span>: [
            </p>

            <p className="pl-10 text-green-400">"React", "JavaScript",</p>

            <p className="pl-10 text-green-400">"Tailwind CSS", "TypeScript"</p>

            <p className="pl-10 text-green-400">"Next.js"</p>

            <p className="pl-5">],</p>

            <p className="pl-5">
              <span className="text-orange-400">passion</span>:{" "}
              <span className="text-green-400">"Building Web Apps"</span>,
            </p>

            <p className="pl-5">
              <span className="text-orange-400">available</span>:{" "}
              <span className="text-blue-400">true</span>
            </p>

            <p>{"};"}</p>

            <p className="mt-4">
              <span className="text-purple-400">export default</span> developer;
              <span className="inline-block w-2 h-4 bg-orange-500 ml-1 animate-pulse align-middle" />
            </p>
          </div>
        </div>
      </div>

      {/* Footer */}
      <div
        className="flex items-center justify-between px-4 py-3 border-t rounded-b-2xl text-xs"
        style={{
          backgroundColor: darkMode ? "#111827" : "#f3f4f6",
          borderColor: darkMode ? "#374151" : "#e5e7eb",
        }}
      >
        <span className="text-gray-400">JSX</span>

        <span className="text-green-500">● Ready to code</span>
      </div>
    </div>
  );
};

export default CodeEditor;
