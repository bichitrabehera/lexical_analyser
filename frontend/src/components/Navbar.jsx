import React from "react";

const Navbar = ({ onAnalyze }) => {
    return (
        <nav className="bg-[#1e293b] border-b border-gray-700 py-4 px-8 flex justify-between items-center shadow-md">
            <h1 className="text-2xl font-bold text-blue-400">Lexical Analyzer</h1>
            <button
                onClick={onAnalyze}
                className="bg-blue-600 hover:bg-blue-700 transition-all text-white px-5 py-2 rounded-md font-medium shadow-sm"
            >
                Analyze Code →
            </button>
        </nav>
    );
};

export default Navbar;
