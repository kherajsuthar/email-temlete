function escapeHtml(str) {
    return str
        .replace(/&/g, "&amp;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;")
        .replace(/"/g, "&quot;");
}
function highlightWithVariables(text, baseClass) {
    const escaped = escapeHtml(text);
    const withVars = escaped.replace(/(\{\{[A-Za-z0-9_.]+\}\}|\{[A-Za-z0-9_.]+\})/g, '<span class="zet-tok-var">$1</span>');
    return baseClass ? `<span class="${baseClass}">${withVars}</span>` : withVars;
}
function highlightAttributes(attrText) {
    if (!attrText)
        return "";
    let out = "";
    const attrRegex = /([a-zA-Z0-9:-]+)(\s*=\s*)("[^"]*"|'[^']*'|[^\s"'>]+)|(\s+)/g;
    let lastIndex = 0;
    let match;
    while ((match = attrRegex.exec(attrText)) !== null) {
        if (match.index > lastIndex) {
            out += escapeHtml(attrText.slice(lastIndex, match.index));
        }
        if (match[4]) {
            out += match[4];
        }
        else {
            const name = match[1];
            const eq = match[2];
            const val = match[3];
            out += `<span class="zet-tok-attr">${escapeHtml(name)}</span>`;
            out += `<span class="zet-tok-punct">${escapeHtml(eq)}</span>`;
            out += highlightWithVariables(val, "zet-tok-str");
        }
        lastIndex = attrRegex.lastIndex;
    }
    if (lastIndex < attrText.length) {
        out += escapeHtml(attrText.slice(lastIndex));
    }
    return out;
}
/**
 * Lightweight VS Code-style syntax highlighter for HTML email templates
 * with support for tags, attributes, strings, comments, doctype, and {{variables}}.
 */
export function highlightHtmlCode(code) {
    const source = String(code || "");
    if (!source)
        return "\n";
    const tokenRegex = /(<!--[\s\S]*?-->)|(<!DOCTYPE[^>]*>)|(<\/?)([a-zA-Z][a-zA-Z0-9:-]*)([^>]*?)(\/?>)/gi;
    let out = "";
    let lastIndex = 0;
    let match;
    while ((match = tokenRegex.exec(source)) !== null) {
        if (match.index > lastIndex) {
            out += highlightWithVariables(source.slice(lastIndex, match.index));
        }
        if (match[1]) {
            // HTML comment
            out += `<span class="zet-tok-comment">${escapeHtml(match[1])}</span>`;
        }
        else if (match[2]) {
            // DOCTYPE
            out += `<span class="zet-tok-doctype">${escapeHtml(match[2])}</span>`;
        }
        else {
            const openBracket = match[3];
            const tagName = match[4];
            const attrs = match[5] || "";
            const closeBracket = match[6];
            out += `<span class="zet-tok-punct">${escapeHtml(openBracket)}</span>`;
            out += `<span class="zet-tok-tag">${escapeHtml(tagName)}</span>`;
            out += highlightAttributes(attrs);
            out += `<span class="zet-tok-punct">${escapeHtml(closeBracket)}</span>`;
        }
        lastIndex = tokenRegex.lastIndex;
    }
    if (lastIndex < source.length) {
        out += highlightWithVariables(source.slice(lastIndex));
    }
    // Ensure trailing newline keeps textarea/pre line heights aligned
    if (source.endsWith("\n")) {
        out += " ";
    }
    return out;
}
//# sourceMappingURL=syntaxHighlight.js.map