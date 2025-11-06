import React from "react";

const Footer = () => {
    return (
        <footer className="bg-gray-800 text-gray-300 text-center py-4 mt-10">
            <p>© {new Date().getFullYear()} LexiScan — Built with ❤️ using React + Flask</p>
        </footer>
    );
};

export default Footer;
