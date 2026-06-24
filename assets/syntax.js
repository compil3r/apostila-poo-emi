/* Destacador de sintaxe Python leve, alinhado ao design system:
   palavras-chave em lima, strings em rosa, tipos/classes em violeta,
   comentários esmaecidos. Tokeniza linha a linha (sem strings multilinha). */
(function () {
  window.POO = window.POO || {};

  const KEYWORDS = new Set([
    "def", "class", "return", "if", "elif", "else", "for", "while", "in",
    "not", "and", "or", "is", "import", "from", "as", "raise", "try",
    "except", "finally", "with", "pass", "break", "continue", "lambda",
    "global", "nonlocal", "del", "yield", "assert", "async", "await",
  ]);
  const LITERALS = new Set(["None", "True", "False"]);
  const BUILTINS = new Set([
    "print", "len", "sum", "range", "int", "str", "float", "bool", "list",
    "dict", "set", "tuple", "isinstance", "super", "property", "abs", "min",
    "max", "round", "sorted", "enumerate", "zip", "map", "filter", "input",
    "ValueError", "TypeError", "Exception", "KeyError", "IndexError",
    "ZeroDivisionError", "AttributeError", "object",
  ]);

  function esc(s) {
    return s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
  }
  function span(cls, text) {
    return '<span class="' + cls + '">' + esc(text) + "</span>";
  }

  function highlightLine(line) {
    let out = "";
    let i = 0;
    const n = line.length;
    while (i < n) {
      const ch = line[i];

      // comentário
      if (ch === "#") {
        out += span("tok-com", line.slice(i));
        break;
      }

      // string com prefixo opcional (f, r, b, fr...)
      const strMatch = /^(?:[rfbRFB]{0,2})("""|'''|"|')/.exec(line.slice(i));
      if (strMatch) {
        const quote = strMatch[1];
        const start = i;
        let j = i + strMatch[0].length;
        while (j < n) {
          if (line[j] === "\\") { j += 2; continue; }
          if (line.startsWith(quote, j)) { j += quote.length; break; }
          j += 1;
        }
        out += span("tok-str", line.slice(start, j));
        i = j;
        continue;
      }

      // decorador @nome
      if (ch === "@") {
        const dec = /^@[\w.]*/.exec(line.slice(i))[0];
        out += span("tok-dec", dec);
        i += dec.length;
        continue;
      }

      // número
      const num = /^\d+\.?\d*/.exec(line.slice(i));
      if (num && /[\d]/.test(ch)) {
        out += span("tok-num", num[0]);
        i += num[0].length;
        continue;
      }

      // identificador
      const id = /^[A-Za-z_]\w*/.exec(line.slice(i));
      if (id) {
        const word = id[0];
        if (KEYWORDS.has(word)) out += span("tok-kw", word);
        else if (LITERALS.has(word)) out += span("tok-kw", word);
        else if (word === "self" || word === "cls") out += span("tok-type", word);
        else if (BUILTINS.has(word)) out += span("tok-type", word);
        else if (/^[A-Z]/.test(word)) out += span("tok-type", word);
        else out += esc(word);
        i += word.length;
        continue;
      }

      // qualquer outro caractere
      out += esc(ch);
      i += 1;
    }
    return out;
  }

  window.POO.highlightLines = function (code) {
    return code.replace(/\n$/, "").split("\n").map(highlightLine);
  };
})();
