import React, { useState, useRef, useEffect } from "react";

const LexicalAnalyzer = () => {
    const [code, setCode] = useState("");
    const [tokens, setTokens] = useState([]);
    const [lineCount, setLineCount] = useState(1);

    const textAreaRef = useRef(null);
    const lineNumberRef = useRef(null);

    // 🔢 Update line numbers dynamically
    useEffect(() => {
        const lines = code.split("\n").length;
        setLineCount(lines);
    }, [code]);

    // 🔄 Sync scroll between line numbers and textarea
    const syncScroll = () => {
        if (lineNumberRef.current && textAreaRef.current) {
            lineNumberRef.current.scrollTop = textAreaRef.current.scrollTop;
        }
    };

    const analyzeCode = async () => {
        if (!code.trim()) {
            alert("Please enter some code before analyzing!");
            return;
        }

        const formData = new FormData();
        formData.append("code", code);

        const response = await fetch("http://127.0.0.1:5000/analyze", {
            method: "POST",
            body: formData,
        });

        const data = await response.json();
        setTokens(data);
    };

    return (
        <div className="h-screen w-screen flex flex-col bg-[#0f172a] text-gray-100 overflow-hidden">
            {/* 🌟 Navbar */}
            <nav className="bg-[#1e293b] border-b border-gray-700 py-4 px-8 flex justify-between items-center shadow-md">
                <h1 className="text-2xl font-bold text-blue-400">Lexical Analyzer</h1>
                <button
                    onClick={analyzeCode}
                    className="bg-blue-600 hover:bg-blue-700 transition-all text-white px-5 py-2 rounded-md font-medium shadow-sm"
                >
                    Analyze Code →
                </button>
            </nav>

            {/* 💻 Main Content */}
            <div className="flex flex-1 p-6 gap-6 overflow-hidden">
                {/* LEFT: Code Editor with Line Numbers */}
                <div className="flex-1 flex flex-col bg-[#1e293b] rounded shadow border border-gray-700 p-4 overflow-hidden">
                    <h2 className="text font-semibold text-gray-300 mb-3">
                        Source Code
                    </h2>

                    <div className="flex flex-1 overflow-hidden rounded border border-gray-700 bg-[#0f172a]">
                        {/* 📜 Line Numbers */}
                        <div
                            ref={lineNumberRef}
                            className="w-12 text-right p-3 pr-4 text-gray-500 text-sm font-mono border-r border-gray-700 overflow-hidden select-none"
                        >
                            {Array.from({ length: lineCount }, (_, i) => (
                                <div key={i}>{i + 1}</div>
                            ))}
                        </div>

                        {/* ✍️ Textarea */}
                        <textarea
                            ref={textAreaRef}
                            className="flex-1 p-3 text-gray-100 font-mono text-sm bg-transparent focus:outline-none resize-none overflow-y-auto"
                            placeholder="// Type or paste your source code here..."
                            value={code}
                            onChange={(e) => setCode(e.target.value)}
                            onScroll={syncScroll}
                        />
                    </div>
                </div>

                {/* RIGHT: Token Output */}
                <div className="flex-1 flex flex-col bg-[#1e293b] rounded shadow border border-gray-700 p-4 overflow-hidden">
                    <h2 className="text font-semibold text-gray-300 mb-3">
                        Token Output
                    </h2>

                    <div className="flex-1 overflow-y-auto rounded border border-gray-700">
                        {tokens.length === 0 ? (
                            <div className="flex justify-center items-center h-full text-gray-500 italic">
                                🧩 Tokens will appear here after analysis.
                            </div>
                        ) : (
                            <table className="w-full text-left border-collapse">
                                <thead>
                                    <tr className="bg-blue-900/40 text-blue-300 uppercase text-xs tracking-wider">
                                        <th className="px-4 py-2 border-b border-gray-700">
                                            Token Type
                                        </th>
                                        <th className="px-4 py-2 border-b border-gray-700">Value</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {tokens.map((token, index) => (
                                        <tr
                                            key={index}
                                            className="hover:bg-blue-900/20 transition-colors duration-150"
                                        >
                                            <td className="px-4 py-2 border-b border-gray-800 text-gray-200">
                                                {token.type}
                                            </td>
                                            <td className="px-4 py-2 border-b border-gray-800 text-blue-100 font-mono">
                                                {token.value}
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default LexicalAnalyzer;
