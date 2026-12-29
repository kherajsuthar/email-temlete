import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { validateEmailHtml } from "./linter";
import { highlightHtmlCode } from "./syntaxHighlight";
import { BUILTIN_EMAIL_TEMPLATES, DEFAULT_EMAIL_VARIABLES, DEFAULT_NEW_TEMPLATE_HTML, renderTemplateWithVariables, } from "./templates";
export function EmailTemplateEditor({ name: controlledName, subject: controlledSubject, body: controlledBody, isHtml: controlledIsHtml, brandLogoUrl = "https://zobclinic.com/assets/logo.png", brandName = "ZobClinic", presets, variables = DEFAULT_EMAIL_VARIABLES, sampleValues, editorTheme: initialEditorTheme = "dark", defaultShowPreview = true, showMetadataFields = false, promptMetadataOnSave = true, borderless = true, height = "100%", className = "", onChange, onSave, onUseTemplate, onBack, saveLabel = "Save Template", useLabel = "Use in Email", saving = false, }) {
    const [name, setName] = useState(controlledName ?? "");
    const [subject, setSubject] = useState(controlledSubject ?? "");
    const [body, setBody] = useState(controlledBody !== undefined ? controlledBody : DEFAULT_NEW_TEMPLATE_HTML);
    const [isHtml, setIsHtml] = useState(controlledIsHtml ?? true);
    const [showPreview, setShowPreview] = useState(defaultShowPreview);
    const [previewViewport, setPreviewViewport] = useState("desktop");
    const [applySampleVars, setApplySampleVars] = useState(true);
    const [editorTheme, setEditorTheme] = useState(initialEditorTheme);
    const [wordWrap, setWordWrap] = useState(true);
    const [showDiagnostics, setShowDiagnostics] = useState(false);
    const [saveModalOpen, setSaveModalOpen] = useState(false);
    const [saveDraftName, setSaveDraftName] = useState(controlledName ?? "");
    const [saveDraftSubject, setSaveDraftSubject] = useState(controlledSubject ?? "");
    const [saveDraftIsHtml, setSaveDraftIsHtml] = useState(controlledIsHtml ?? true);
    const [saveError, setSaveError] = useState("");
    const textareaRef = useRef(null);
    const preRef = useRef(null);
    const gutterRef = useRef(null);
    useEffect(() => {
        if (controlledName !== undefined)
            setName(controlledName);
    }, [controlledName]);
    useEffect(() => {
        if (controlledSubject !== undefined)
            setSubject(controlledSubject);
    }, [controlledSubject]);
    useEffect(() => {
        if (controlledBody !== undefined)
            setBody(controlledBody);
    }, [controlledBody]);
    useEffect(() => {
        if (controlledIsHtml !== undefined)
            setIsHtml(controlledIsHtml);
    }, [controlledIsHtml]);
    const emitChange = useCallback((next) => {
        const merged = {
            name: next.name !== undefined ? next.name : name,
            subject: next.subject !== undefined ? next.subject : subject,
            body: next.body !== undefined ? next.body : body,
            isHtml: next.isHtml !== undefined ? next.isHtml : isHtml,
        };
        onChange?.(merged);
    }, [name, subject, body, isHtml, onChange]);
    const allPresets = useMemo(() => (presets && presets.length > 0 ? [...presets, ...BUILTIN_EMAIL_TEMPLATES] : BUILTIN_EMAIL_TEMPLATES), [presets]);
    const mergedSampleValues = useMemo(() => {
        const base = {};
        for (const v of variables) {
            if (v.sample !== undefined)
                base[v.key] = v.sample;
        }
        base.BRAND_NAME = brandName;
        base.LOGO_URL = brandLogoUrl;
        base.YEAR = String(new Date().getFullYear());
        return { ...base, ...(sampleValues || {}) };
    }, [variables, brandName, brandLogoUrl, sampleValues]);
    const lineCount = useMemo(() => Math.max(1, body.split("\n").length), [body]);
    const highlightedHtml = useMemo(() => (isHtml ? highlightHtmlCode(body) : body.replace(/&/g, "&amp;").replace(/</g, "&lt;")), [body, isHtml]);
    const lintIssues = useMemo(() => (isHtml ? validateEmailHtml(body) : []), [body, isHtml]);
    const errorCount = useMemo(() => lintIssues.filter((i) => i.severity === "error").length, [lintIssues]);
    const warningCount = useMemo(() => lintIssues.filter((i) => i.severity === "warning").length, [lintIssues]);
    const previewDoc = useMemo(() => {
        const raw = applySampleVars ? renderTemplateWithVariables(body, mergedSampleValues) : body;
        if (!isHtml) {
            const escaped = raw
                .replace(/&/g, "&amp;")
                .replace(/</g, "&lt;")
                .replace(/>/g, "&gt;")
                .replace(/\n/g, "<br/>");
            return `<!DOCTYPE html><html><body style="margin:0;padding:24px;font-family:Arial,sans-serif;font-size:14px;line-height:1.6;color:#1e293b;background:#ffffff;">${escaped}</body></html>`;
        }
        return raw;
    }, [body, isHtml, applySampleVars, mergedSampleValues]);
    const syncScroll = () => {
        const ta = textareaRef.current;
        if (!ta)
            return;
        if (preRef.current) {
            preRef.current.scrollTop = ta.scrollTop;
            preRef.current.scrollLeft = ta.scrollLeft;
        }
        if (gutterRef.current) {
            gutterRef.current.scrollTop = ta.scrollTop;
        }
    };
    const handleKeyDown = (e) => {
        if (e.key === "Tab") {
            e.preventDefault();
            const ta = e.currentTarget;
            const start = ta.selectionStart;
            const end = ta.selectionEnd;
            const nextBody = body.slice(0, start) + "  " + body.slice(end);
            setBody(nextBody);
            emitChange({ body: nextBody });
            requestAnimationFrame(() => {
                if (textareaRef.current) {
                    textareaRef.current.selectionStart = start + 2;
                    textareaRef.current.selectionEnd = start + 2;
                }
            });
        }
    };
    const insertVariable = (varKey) => {
        const token = `{{${varKey}}}`;
        const ta = textareaRef.current;
        if (!ta) {
            const nextBody = body + token;
            setBody(nextBody);
            emitChange({ body: nextBody });
            return;
        }
        const start = ta.selectionStart ?? body.length;
        const end = ta.selectionEnd ?? body.length;
        const nextBody = body.slice(0, start) + token + body.slice(end);
        setBody(nextBody);
        emitChange({ body: nextBody });
        requestAnimationFrame(() => {
            if (textareaRef.current) {
                textareaRef.current.focus();
                textareaRef.current.selectionStart = start + token.length;
                textareaRef.current.selectionEnd = start + token.length;
            }
        });
    };
    const applyPreset = (presetId) => {
        if (!presetId)
            return;
        if (presetId === "__default_starter__") {
            setBody(DEFAULT_NEW_TEMPLATE_HTML);
            setIsHtml(true);
            emitChange({ body: DEFAULT_NEW_TEMPLATE_HTML, isHtml: true });
            return;
        }
        const found = allPresets.find((p) => p.id === presetId);
        if (!found)
            return;
        const nextName = name.trim() ? name : found.name;
        const nextSubject = found.subject;
        const nextBody = found.body;
        const nextIsHtml = found.isHtml ?? true;
        setName(nextName);
        setSubject(nextSubject);
        setBody(nextBody);
        setIsHtml(nextIsHtml);
        emitChange({ name: nextName, subject: nextSubject, body: nextBody, isHtml: nextIsHtml });
    };
    const currentValue = { name, subject, body, isHtml };
    const openSaveModal = () => {
        setSaveDraftName(name);
        setSaveDraftSubject(subject);
        setSaveDraftIsHtml(isHtml);
        setSaveError("");
        setSaveModalOpen(true);
    };
    const handleSaveClick = () => {
        if (!onSave)
            return;
        if (promptMetadataOnSave) {
            openSaveModal();
            return;
        }
        void onSave(currentValue);
    };
    const handleConfirmSaveModal = async (e) => {
        e.preventDefault();
        const trimmedName = saveDraftName.trim();
        const trimmedSubject = saveDraftSubject.trim();
        if (!trimmedName) {
            setSaveError("Template name is required.");
            return;
        }
        if (!trimmedSubject) {
            setSaveError("Email subject is required.");
            return;
        }
        setSaveError("");
        setName(trimmedName);
        setSubject(trimmedSubject);
        setIsHtml(saveDraftIsHtml);
        const nextValue = {
            name: trimmedName,
            subject: trimmedSubject,
            body,
            isHtml: saveDraftIsHtml,
        };
        emitChange(nextValue);
        setSaveModalOpen(false);
        await onSave?.(nextValue);
    };
    return (_jsxs("div", { className: `zet-root zet-theme-${editorTheme} ${borderless ? "zet-borderless" : ""} ${className}`, style: { height: typeof height === "number" ? `${height}px` : height }, children: [_jsxs("div", { className: "zet-toolbar", children: [_jsxs("div", { className: "zet-toolbar-left", children: [onBack && (_jsx("button", { type: "button", className: "zet-btn zet-btn-ghost", onClick: onBack, children: "\u2190 Back" })), _jsx("button", { type: "button", className: "zet-title-pill", onClick: openSaveModal, title: "Click to rename template or edit subject", children: name.trim() || "Untitled Template" }), _jsxs("select", { className: "zet-select", value: "", onChange: (e) => applyPreset(e.target.value), "aria-label": "Load starter or modern template", children: [_jsx("option", { value: "", children: "Presets..." }), _jsx("option", { value: "__default_starter__", children: "Default Starter Layout" }), allPresets.map((p) => (_jsx("option", { value: p.id, children: p.category ? `[${p.category}] ${p.name}` : p.name }, p.id)))] }), _jsxs("select", { className: "zet-select", value: "", onChange: (e) => {
                                    if (e.target.value)
                                        insertVariable(e.target.value);
                                }, "aria-label": "Insert template variable", children: [_jsx("option", { value: "", children: `{{Var}}...` }), variables.map((v) => (_jsxs("option", { value: v.key, children: [`{{${v.key}}}`, " \u2014 ", v.label] }, v.key)))] }), _jsx("button", { type: "button", className: "zet-btn zet-btn-ghost", onClick: () => setEditorTheme((t) => (t === "dark" ? "light" : "dark")), title: "Toggle VS Code Dark/Light theme", children: editorTheme === "dark" ? "☀ Light" : "🌙 Dark" }), _jsx("button", { type: "button", className: `zet-btn ${wordWrap ? "zet-btn-active" : "zet-btn-ghost"}`, onClick: () => setWordWrap((w) => !w), title: "Toggle word wrap", children: "Wrap" }), _jsx("button", { type: "button", className: `zet-btn ${showPreview ? "zet-btn-active" : "zet-btn-ghost"}`, onClick: () => setShowPreview((v) => !v), children: showPreview ? "Hide Preview" : "Show Preview" })] }), _jsxs("div", { className: "zet-toolbar-right", children: [onUseTemplate && (_jsx("button", { type: "button", className: "zet-btn zet-btn-outline", onClick: () => onUseTemplate(currentValue), children: useLabel })), onSave && (_jsx("button", { type: "button", className: "zet-btn zet-btn-primary", disabled: saving, onClick: handleSaveClick, children: saving ? "Saving..." : saveLabel }))] })] }), showMetadataFields && (_jsxs("div", { className: "zet-meta-bar", children: [_jsxs("div", { className: "zet-meta-inputs", children: [_jsx("input", { type: "text", className: "zet-input", placeholder: "Template Name (e.g. OTP Verification)", value: name, onChange: (e) => {
                                    setName(e.target.value);
                                    emitChange({ name: e.target.value });
                                } }), _jsx("input", { type: "text", className: "zet-input zet-input-wide", placeholder: "Email Subject (e.g. Your {{BRAND_NAME}} Verification Code)", value: subject, onChange: (e) => {
                                    setSubject(e.target.value);
                                    emitChange({ subject: e.target.value });
                                } }), _jsxs("label", { className: "zet-checkbox-label", children: [_jsx("input", { type: "checkbox", checked: isHtml, onChange: (e) => {
                                            setIsHtml(e.target.checked);
                                            emitChange({ isHtml: e.target.checked });
                                        } }), "HTML"] })] }), _jsxs("div", { className: "zet-vars-bar", children: [_jsx("span", { className: "zet-vars-label", children: "Insert:" }), variables.map((v) => (_jsx("button", { type: "button", className: "zet-var-chip", onClick: () => insertVariable(v.key), title: v.label, children: `{{${v.key}}}` }, v.key)))] })] })), _jsxs("div", { className: `zet-workspace ${showPreview ? "zet-split" : "zet-single"}`, children: [_jsxs("div", { className: "zet-editor-pane", children: [_jsxs("div", { className: "zet-pane-header", children: [_jsx("span", { children: isHtml ? "template.html" : "template.txt" }), _jsxs("span", { className: "zet-pane-meta", children: [lineCount, " lines \u2022 ", body.length, " chars"] })] }), _jsxs("div", { className: `zet-code-wrap ${wordWrap ? "zet-wrap-on" : ""}`, children: [!wordWrap && (_jsx("div", { ref: gutterRef, className: "zet-gutter", "aria-hidden": "true", children: Array.from({ length: lineCount }, (_, idx) => (_jsx("div", { className: "zet-line-num", children: idx + 1 }, idx))) })), _jsxs("div", { className: "zet-code-surface", children: [_jsx("pre", { ref: preRef, className: "zet-code-highlight", "aria-hidden": "true", dangerouslySetInnerHTML: { __html: highlightedHtml } }), _jsx("textarea", { ref: textareaRef, className: "zet-code-input", value: body, spellCheck: false, autoCapitalize: "off", autoComplete: "off", autoCorrect: "off", onScroll: syncScroll, onKeyDown: handleKeyDown, onChange: (e) => {
                                                    setBody(e.target.value);
                                                    emitChange({ body: e.target.value });
                                                } })] })] })] }), showPreview && (_jsxs("div", { className: "zet-preview-pane", children: [_jsxs("div", { className: "zet-pane-header", children: [_jsx("span", { children: "Live Email Preview" }), _jsxs("div", { className: "zet-preview-controls", children: [_jsx("button", { type: "button", className: `zet-mini-btn ${applySampleVars ? "is-active" : ""}`, onClick: () => setApplySampleVars((v) => !v), title: "Toggle sample variable substitution", children: applySampleVars ? "Sample Data" : "Raw {{Vars}}" }), _jsx("button", { type: "button", className: `zet-mini-btn ${previewViewport === "desktop" ? "is-active" : ""}`, onClick: () => setPreviewViewport("desktop"), children: "Desktop" }), _jsx("button", { type: "button", className: `zet-mini-btn ${previewViewport === "mobile" ? "is-active" : ""}`, onClick: () => setPreviewViewport("mobile"), children: "Mobile" })] })] }), _jsx("div", { className: "zet-preview-stage", children: _jsx("div", { className: `zet-preview-frame-wrap ${previewViewport === "mobile" ? "is-mobile" : "is-desktop"}`, children: _jsx("iframe", { title: "Email Template Live Preview", sandbox: "allow-same-origin", srcDoc: previewDoc, className: "zet-preview-iframe" }) }) })] }))] }), _jsxs("div", { className: "zet-statusbar", children: [_jsx("button", { type: "button", className: `zet-lint-summary ${errorCount > 0 ? "is-error" : warningCount > 0 ? "is-warning" : "is-ok"}`, onClick: () => lintIssues.length > 0 && setShowDiagnostics((v) => !v), children: errorCount === 0 && warningCount === 0
                            ? "✓ Email-Friendly HTML (0 issues)"
                            : `${errorCount} error(s), ${warningCount} warning(s) — click to ${showDiagnostics ? "hide" : "inspect"}` }), _jsxs("span", { className: "zet-status-right", children: ["UTF-8 \u2022 ", isHtml ? "HTML Email" : "Plain Text"] })] }), showDiagnostics && lintIssues.length > 0 && (_jsx("div", { className: "zet-diagnostics", children: lintIssues.map((issue, idx) => (_jsxs("div", { className: `zet-diag-item is-${issue.severity}`, children: [_jsx("span", { className: "zet-diag-badge", children: issue.severity.toUpperCase() }), issue.line && _jsxs("span", { className: "zet-diag-line", children: ["Ln ", issue.line] }), _jsx("span", { className: "zet-diag-msg", children: issue.message })] }, `${issue.code}-${idx}`))) })), saveModalOpen && (_jsx("div", { className: "zet-modal-backdrop", onClick: () => setSaveModalOpen(false), children: _jsxs("form", { className: "zet-modal", onClick: (e) => e.stopPropagation(), onSubmit: handleConfirmSaveModal, children: [_jsxs("div", { className: "zet-modal-header", children: [_jsxs("div", { children: [_jsx("h3", { className: "zet-modal-title", children: name.trim() ? "Save / Rename Email Template" : "Save New Email Template" }), _jsx("p", { className: "zet-modal-subtitle", children: "Set or update the template name and email subject." })] }), _jsx("button", { type: "button", className: "zet-modal-close", onClick: () => setSaveModalOpen(false), "aria-label": "Close modal", children: "\u00D7" })] }), _jsxs("div", { className: "zet-modal-body", children: [saveError && _jsx("div", { className: "zet-modal-error", children: saveError }), _jsxs("label", { className: "zet-modal-field", children: [_jsx("span", { children: "Template Name" }), _jsx("input", { type: "text", autoFocus: true, className: "zet-input zet-input-full", placeholder: "e.g. OTP Verification Code", value: saveDraftName, onChange: (e) => setSaveDraftName(e.target.value) })] }), _jsxs("label", { className: "zet-modal-field", children: [_jsx("span", { children: "Email Subject" }), _jsx("input", { type: "text", className: "zet-input zet-input-full", placeholder: "e.g. Your {{BRAND_NAME}} Verification Code", value: saveDraftSubject, onChange: (e) => setSaveDraftSubject(e.target.value) })] }), _jsxs("label", { className: "zet-checkbox-label", children: [_jsx("input", { type: "checkbox", checked: saveDraftIsHtml, onChange: (e) => setSaveDraftIsHtml(e.target.checked) }), "HTML Email Template"] })] }), _jsxs("div", { className: "zet-modal-footer", children: [_jsx("button", { type: "button", className: "zet-btn zet-btn-ghost", onClick: () => setSaveModalOpen(false), children: "Cancel" }), _jsx("button", { type: "submit", className: "zet-btn zet-btn-primary", disabled: saving, children: saving ? "Saving..." : saveLabel })] })] }) }))] }));
}
//# sourceMappingURL=EmailTemplateEditor.js.map