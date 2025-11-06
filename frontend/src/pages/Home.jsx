import React from "react";
import { Link } from "react-router-dom";

const Home = () => {
    return (
        <div className="flex flex-col items-center justify-center min-h-screen text-center p-8 bg-gradient-to-br from-blue-50 to-cyan-100">
            <h1 className="text-5xl font-extrabold text-blue-700 mb-6">
                Welcome to LexiScan
            </h1>
            <p className="text-lg text-gray-700 mb-8 max-w-xl">
                A simple DFA-based Lexical Analyzer web app that helps you tokenize and
                analyze small programming language inputs.
            </p>
            <Link
                to="/analyzer"
                className="bg-blue-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-blue-700 transition"
            >
                Try the Analyzer
            </Link>
        </div>
    );
};

export default Home;
