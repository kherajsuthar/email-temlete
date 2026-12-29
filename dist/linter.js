const VOID_TAGS = new Set([
    "area",
    "base",
    "br",
    "col",
    "embed",
    "hr",
    "img",
    "input",
    "link",
    "meta",
    "param",
    "source",
    "track",
    "wbr",
]);
function getLineNumber(source, index) {
    let line = 1;
    for (let i = 0; i < index && i < source.length; i += 1) {
        if (source.charCodeAt(i) === 10)
            line += 1;
    }
    return line;
}
/**
 * Validates HTML for syntax errors and email-client compatibility issues
 * (Gmail, Outlook, Apple Mail).
 */
export function validateEmailHtml(html) {
    const issues = [];
    const source = String(html || "");
    if (!source.trim()) {
        issues.push({
            severity: "error",
            code: "EMPTY_BODY",
            message: "Email body is empty.",
            line: 1,
        });
        return issues;
    }
    // 1. Disallowed / blocked tags in email clients
    const scriptMatch = /<script\b/i.exec(source);
    if (scriptMatch) {
        issues.push({
            severity: "error",
            code: "DISALLOWED_SCRIPT",
            message: "<script> tags are stripped/blocked by all email clients.",
            line: getLineNumber(source, scriptMatch.index),
        });
    }
    const iframeMatch = /<iframe\b/i.exec(source);
    if (iframeMatch) {
        issues.push({
            severity: "warning",
            code: "UNSUPPORTED_IFRAME",
            message: "<iframe> is not supported in most email clients.",
            line: getLineNumber(source, iframeMatch.index),
        });
    }
    const formMatch = /<form\b/i.exec(source);
    if (formMatch) {
        issues.push({
            severity: "warning",
            code: "UNSUPPORTED_FORM",
            message: "<form> elements are blocked or unreliable in Gmail and Outlook.",
            line: getLineNumber(source, formMatch.index),
        });
    }
    const extCssMatch = /<link\b[^>]*rel=["']?stylesheet["']?/i.exec(source);
    if (extCssMatch) {
        issues.push({
            severity: "warning",
            code: "EXTERNAL_STYLESHEET",
            message: "External <link rel='stylesheet'> is ignored by Gmail; use inline styles.",
            line: getLineNumber(source, extCssMatch.index),
        });
    }
    // 2. Unsupported CSS properties in Gmail / Outlook
    const fixedMatch = /position\s*:\s*(fixed|sticky)/i.exec(source);
    if (fixedMatch) {
        issues.push({
            severity: "warning",
            code: "UNSUPPORTED_POSITION",
            message: `CSS "position: ${fixedMatch[1]}" is not supported in email clients.`,
            line: getLineNumber(source, fixedMatch.index),
        });
    }
    const gridMatch = /display\s*:\s*grid/i.exec(source);
    if (gridMatch) {
        issues.push({
            severity: "warning",
            code: "UNSUPPORTED_GRID",
            message: 'CSS "display: grid" has poor support in Outlook/Gmail; prefer <table> layouts.',
            line: getLineNumber(source, gridMatch.index),
        });
    }
    // 3. Image accessibility & HTTPS checks
    const imgRegex = /<img\b([^>]*)>/gi;
    let imgMatch;
    while ((imgMatch = imgRegex.exec(source)) !== null) {
        const attrs = imgMatch[1] || "";
        const line = getLineNumber(source, imgMatch.index);
        if (!/\balt\s*=/i.test(attrs)) {
            issues.push({
                severity: "warning",
                code: "IMG_MISSING_ALT",
                message: "<img> tag is missing an alt attribute (important when images are blocked).",
                line,
            });
        }
        if (/src\s*=\s*["']http:\/\//i.test(attrs)) {
            issues.push({
                severity: "warning",
                code: "IMG_INSECURE_HTTP",
                message: "<img> uses insecure http:// URL; use https:// for reliable email rendering.",
                line,
            });
        }
    }
    // 4. HTML tag balance check (ignoring comments, doctype, and <style> content)
    const sanitized = source
        .replace(/<!--[\s\S]*?-->/g, (m) => " ".repeat(m.length))
        .replace(/<!DOCTYPE[^>]*>/gi, (m) => " ".repeat(m.length))
        .replace(/<style\b[^>]*>[\s\S]*?<\/style>/gi, (m) => " ".repeat(m.length));
    const tagRegex = /<\/?([a-zA-Z][a-zA-Z0-9:-]*)\b([^>]*)>/g;
    const stack = [];
    let match;
    while ((match = tagRegex.exec(sanitized)) !== null) {
        const full = match[0];
        const tagName = match[1].toLowerCase();
        const isClosing = full.startsWith("</");
        const isSelfClosing = full.endsWith("/>") || VOID_TAGS.has(tagName);
        const line = getLineNumber(sanitized, match.index);
        if (isClosing) {
            if (VOID_TAGS.has(tagName))
                continue;
            if (stack.length === 0) {
                issues.push({
                    severity: "error",
                    code: "UNEXPECTED_CLOSING_TAG",
                    message: `Unexpected closing tag </${tagName}> with no matching opening tag.`,
                    line,
                });
            }
            else if (stack[stack.length - 1].tag !== tagName) {
                const expected = stack[stack.length - 1];
                issues.push({
                    severity: "error",
                    code: "MISMATCHED_TAG",
                    message: `Expected </${expected.tag}> (opened on line ${expected.line}) before </${tagName}>.`,
                    line,
                });
                const idx = stack.map((s) => s.tag).lastIndexOf(tagName);
                if (idx >= 0)
                    stack.splice(idx);
            }
            else {
                stack.pop();
            }
        }
        else if (!isSelfClosing) {
            stack.push({ tag: tagName, line });
        }
    }
    for (const unclosed of stack) {
        issues.push({
            severity: "error",
            code: "UNCLOSED_TAG",
            message: `Unclosed <${unclosed.tag}> tag.`,
            line: unclosed.line,
        });
    }
    return issues;
}
//# sourceMappingURL=linter.js.map