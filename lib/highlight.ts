// Tiny monochrome highlighter: comments dim, strings soft, keywords bright.
export type Token = { t: string; c?: "com" | "str" | "kw" | "ann" | "key" };

const KW: Record<string, string[]> = {
  java: ["return", "if", "for", "new", "null", "false", "true", "byte", "Object", "String", "Long", "Optional"],
  yaml: [],
  docker: ["FROM", "AS", "RUN", "WORKDIR", "COPY", "USER", "EXPOSE", "HEALTHCHECK", "CMD"],
};

export function highlight(code: string, lang: "java" | "yaml" | "docker"): Token[] {
  const comment = lang === "java" ? String.raw`\/\/[^\n]*` : String.raw`(?:^|(?<=\s))#[^\n]*`;
  const kw = KW[lang].length ? String.raw`\b(?:${KW[lang].join("|")})\b` : "(?!)";
  const yamlKey = lang === "yaml" ? String.raw`^\s*-?\s*[\w-]+(?=:)` : "(?!)";
  const re = new RegExp(
    `(${comment})|("(?:[^"\\\\]|\\\\.)*")|(@\\w+)|(${kw})|(${yamlKey})`,
    "gm",
  );
  const out: Token[] = [];
  let last = 0;
  for (const m of code.matchAll(re)) {
    const i = m.index ?? 0;
    if (i > last) out.push({ t: code.slice(last, i) });
    const c = m[1] ? "com" : m[2] ? "str" : m[3] ? "ann" : m[4] ? "kw" : "key";
    out.push({ t: m[0], c });
    last = i + m[0].length;
  }
  if (last < code.length) out.push({ t: code.slice(last) });
  return out;
}
