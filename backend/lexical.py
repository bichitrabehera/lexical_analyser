from flask import Flask, render_template, request, jsonify
import string

from flask_cors import CORS

app = Flask(__name__)
CORS(app)

# --- Lexical Analyzer (DFA-based) ---

KEYWORDS = {"if", "else", "while", "int", "return"}
OPERATORS = {"+", "-", "*", "/", "=", "==", "<", ">", "<=", ">="}
DELIMITERS = {"(", ")", "{", "}", ";", ","}


class Token:
    def __init__(self, type_, value):
        self.type = type_
        self.value = value

    def to_dict(self):
        return {"type": self.type, "value": self.value}


def is_identifier_start(ch):
    return ch.isalpha() or ch == "_"


def is_identifier_part(ch):
    return ch.isalnum() or ch == "_"


def lexical_analyzer(source_code):
    tokens = []
    i = 0
    n = len(source_code)

    while i < n:
        ch = source_code[i]

        if ch.isspace():
            i += 1
            continue

        if is_identifier_start(ch):
            start = i
            i += 1
            while i < n and is_identifier_part(source_code[i]):
                i += 1
            word = source_code[start:i]
            if word in KEYWORDS:
                tokens.append(Token("KEYWORD", word))
            else:
                tokens.append(Token("IDENTIFIER", word))
            continue

        elif ch.isdigit():
            start = i
            i += 1
            while i < n and source_code[i].isdigit():
                i += 1
            tokens.append(Token("NUMBER", source_code[start:i]))
            continue

        elif ch in "+-*/=<>" :
            start = i
            i += 1
            if i < n and source_code[start:i+1] in OPERATORS:
                i += 1
                tokens.append(Token("OPERATOR", source_code[start:i]))
            else:
                tokens.append(Token("OPERATOR", source_code[start:i]))
            continue

        elif ch in DELIMITERS:
            tokens.append(Token("DELIMITER", ch))
            i += 1
            continue

        else:
            tokens.append(Token("UNKNOWN", ch))
            i += 1

    return tokens


# --- Flask routes ---

@app.route("/")
def index():
    return render_template("index.html")


@app.route("/analyze", methods=["POST"])
def analyze():
    code = request.form["code"]
    tokens = lexical_analyzer(code)
    return jsonify([t.to_dict() for t in tokens])


if __name__ == "__main__":
    app.run(debug=True)
