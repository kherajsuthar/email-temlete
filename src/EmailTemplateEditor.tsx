import React, { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { validateEmailHtml } from "./linter";
import { highlightHtmlCode } from "./syntaxHighlight";
import {
  BUILTIN_EMAIL_TEMPLATES,
  DEFAULT_EMAIL_VARIABLES,
  DEFAULT_NEW_TEMPLATE_HTML,
  renderTemplateWithVariables,
} from "./templates";
import type { EmailTemplateEditorProps, EmailTemplateValue } from "./types";

export function EmailTemplateEditor({
  name: controlledName,
  subject: controlledSubject,
  body: controlledBody,
  isHtml: controlledIsHtml,
  brandLogoUrl = "https://zobclinic.com/assets/logo.png",
  brandName = "ZobClinic",
  presets,
  variables = DEFAULT_EMAIL_VARIABLES,
  sampleValues,
  editorTheme: initialEditorTheme = "dark",
  defaultShowPreview = true,
  showMetadataFields = false,
  promptMetadataOnSave = true,
  borderless = true,
  height = "100%",
  className = "",
  onChange,
  onSave,
  onUseTemplate,
  onBack,
  saveLabel = "Save Template",
  useLabel = "Use in Email",
  saving = false,
}: EmailTemplateEditorProps) {
  const [name, setName] = useState(controlledName ?? "");
  const [subject, setSubject] = useState(controlledSubject ?? "");
  const [body, setBody] = useState(
    controlledBody !== undefined ? controlledBody : DEFAULT_NEW_TEMPLATE_HTML
  );
  const [isHtml, setIsHtml] = useState(controlledIsHtml ?? true);

  const [showPreview, setShowPreview] = useState(defaultShowPreview);
  const [previewViewport, setPreviewViewport] = useState<"desktop" | "mobile">("desktop");
  const [applySampleVars, setApplySampleVars] = useState(true);
  const [editorTheme, setEditorTheme] = useState<"dark" | "light">(initialEditorTheme);
  const [wordWrap, setWordWrap] = useState(true);
  const [showDiagnostics, setShowDiagnostics] = useState(false);
  const [saveModalOpen, setSaveModalOpen] = useState(false);
  const [saveDraftName, setSaveDraftName] = useState(controlledName ?? "");
  const [saveDraftSubject, setSaveDraftSubject] = useState(controlledSubject ?? "");
  const [saveDraftIsHtml, setSaveDraftIsHtml] = useState(controlledIsHtml ?? true);
  const [saveError, setSaveError] = useState("");

  const textareaRef = useRef<HTMLTextAreaElement | null>(null);
  const preRef = useRef<HTMLPreElement | null>(null);
  const gutterRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (controlledName !== undefined) setName(controlledName);
  }, [controlledName]);

  useEffect(() => {
    if (controlledSubject !== undefined) setSubject(controlledSubject);
  }, [controlledSubject]);

  useEffect(() => {
    if (controlledBody !== undefined) setBody(controlledBody);
  }, [controlledBody]);

  useEffect(() => {
    if (controlledIsHtml !== undefined) setIsHtml(controlledIsHtml);
  }, [controlledIsHtml]);

  const emitChange = useCallback(
    (next: Partial<EmailTemplateValue>) => {
      const merged: EmailTemplateValue = {
        name: next.name !== undefined ? next.name : name,
        subject: next.subject !== undefined ? next.subject : subject,
        body: next.body !== undefined ? next.body : body,
        isHtml: next.isHtml !== undefined ? next.isHtml : isHtml,
      };
      onChange?.(merged);
    },
    [name, subject, body, isHtml, onChange]
  );

  const allPresets = useMemo(
    () => (presets && presets.length > 0 ? [...presets, ...BUILTIN_EMAIL_TEMPLATES] : BUILTIN_EMAIL_TEMPLATES),
    [presets]
  );

  const mergedSampleValues = useMemo(() => {
    const base: Record<string, string> = {};
    for (const v of variables) {
      if (v.sample !== undefined) base[v.key] = v.sample;
    }
    base.BRAND_NAME = brandName;
    base.LOGO_URL = brandLogoUrl;
    base.YEAR = String(new Date().getFullYear());
    return { ...base, ...(sampleValues || {}) };
  }, [variables, brandName, brandLogoUrl, sampleValues]);

  const lineCount = useMemo(() => Math.max(1, body.split("\n").length), [body]);
  const highlightedHtml = useMemo(
    () => (isHtml ? highlightHtmlCode(body) : body.replace(/&/g, "&amp;").replace(/</g, "&lt;")),
    [body, isHtml]
  );

  const lintIssues = useMemo(
    () => (isHtml ? validateEmailHtml(body) : []),
    [body, isHtml]
  );
  const errorCount = useMemo(
    () => lintIssues.filter((i) => i.severity === "error").length,
    [lintIssues]
  );
  const warningCount = useMemo(
    () => lintIssues.filter((i) => i.severity === "warning").length,
    [lintIssues]
  );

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
    if (!ta) return;
    if (preRef.current) {
      preRef.current.scrollTop = ta.scrollTop;
      preRef.current.scrollLeft = ta.scrollLeft;
    }
    if (gutterRef.current) {
      gutterRef.current.scrollTop = ta.scrollTop;
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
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

  const insertVariable = (varKey: string) => {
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

  const applyPreset = (presetId: string) => {
    if (!presetId) return;
    if (presetId === "__default_starter__") {
      setBody(DEFAULT_NEW_TEMPLATE_HTML);
      setIsHtml(true);
      emitChange({ body: DEFAULT_NEW_TEMPLATE_HTML, isHtml: true });
      return;
    }
    const found = allPresets.find((p) => p.id === presetId);
    if (!found) return;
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

  const currentValue: EmailTemplateValue = { name, subject, body, isHtml };

  const openSaveModal = () => {
    setSaveDraftName(name);
    setSaveDraftSubject(subject);
    setSaveDraftIsHtml(isHtml);
    setSaveError("");
    setSaveModalOpen(true);
  };

  const handleSaveClick = () => {
    if (!onSave) return;
    if (promptMetadataOnSave) {
      openSaveModal();
      return;
    }
    void onSave(currentValue);
  };

  const handleConfirmSaveModal = async (e: React.FormEvent) => {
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
    const nextValue: EmailTemplateValue = {
      name: trimmedName,
      subject: trimmedSubject,
      body,
      isHtml: saveDraftIsHtml,
    };
    emitChange(nextValue);
    setSaveModalOpen(false);
    await onSave?.(nextValue);
  };

  return (
    <div
      className={`zet-root zet-theme-${editorTheme} ${borderless ? "zet-borderless" : ""} ${className}`}
      style={{ height: typeof height === "number" ? `${height}px` : height }}
    >
      {/* Compact Top Toolbar */}
      <div className="zet-toolbar">
        <div className="zet-toolbar-left">
          {onBack && (
            <button type="button" className="zet-btn zet-btn-ghost" onClick={onBack}>
              ← Back
            </button>
          )}
          <button
            type="button"
            className="zet-title-pill"
            onClick={openSaveModal}
            title="Click to rename template or edit subject"
          >
            {name.trim() || "Untitled Template"}
          </button>
          <select
            className="zet-select"
            value=""
            onChange={(e) => applyPreset(e.target.value)}
            aria-label="Load starter or modern template"
          >
            <option value="">Presets...</option>
            <option value="__default_starter__">Default Starter Layout</option>
            {allPresets.map((p) => (
              <option key={p.id} value={p.id}>
                {p.category ? `[${p.category}] ${p.name}` : p.name}
              </option>
            ))}
          </select>

          <select
            className="zet-select"
            value=""
            onChange={(e) => {
              if (e.target.value) insertVariable(e.target.value);
            }}
            aria-label="Insert template variable"
          >
            <option value="">{`{{Var}}...`}</option>
            {variables.map((v) => (
              <option key={v.key} value={v.key}>
                {`{{${v.key}}}`} — {v.label}
              </option>
            ))}
          </select>

          <button
            type="button"
            className="zet-btn zet-btn-ghost"
            onClick={() => setEditorTheme((t) => (t === "dark" ? "light" : "dark"))}
            title="Toggle VS Code Dark/Light theme"
          >
            {editorTheme === "dark" ? "☀ Light" : "🌙 Dark"}
          </button>

          <button
            type="button"
            className={`zet-btn ${wordWrap ? "zet-btn-active" : "zet-btn-ghost"}`}
            onClick={() => setWordWrap((w) => !w)}
            title="Toggle word wrap"
          >
            Wrap
          </button>

          <button
            type="button"
            className={`zet-btn ${showPreview ? "zet-btn-active" : "zet-btn-ghost"}`}
            onClick={() => setShowPreview((v) => !v)}
          >
            {showPreview ? "Hide Preview" : "Show Preview"}
          </button>
        </div>

        <div className="zet-toolbar-right">
          {onUseTemplate && (
            <button
              type="button"
              className="zet-btn zet-btn-outline"
              onClick={() => onUseTemplate(currentValue)}
            >
              {useLabel}
            </button>
          )}
          {onSave && (
            <button
              type="button"
              className="zet-btn zet-btn-primary"
              disabled={saving}
              onClick={handleSaveClick}
            >
              {saving ? "Saving..." : saveLabel}
            </button>
          )}
        </div>
      </div>

      {/* Metadata Bar (Template Name + Subject + Variables) */}
      {showMetadataFields && (
        <div className="zet-meta-bar">
          <div className="zet-meta-inputs">
            <input
              type="text"
              className="zet-input"
              placeholder="Template Name (e.g. OTP Verification)"
              value={name}
              onChange={(e) => {
                setName(e.target.value);
                emitChange({ name: e.target.value });
              }}
            />
            <input
              type="text"
              className="zet-input zet-input-wide"
              placeholder="Email Subject (e.g. Your {{BRAND_NAME}} Verification Code)"
              value={subject}
              onChange={(e) => {
                setSubject(e.target.value);
                emitChange({ subject: e.target.value });
              }}
            />
            <label className="zet-checkbox-label">
              <input
                type="checkbox"
                checked={isHtml}
                onChange={(e) => {
                  setIsHtml(e.target.checked);
                  emitChange({ isHtml: e.target.checked });
                }}
              />
              HTML
            </label>
          </div>
          <div className="zet-vars-bar">
            <span className="zet-vars-label">Insert:</span>
            {variables.map((v) => (
              <button
                key={v.key}
                type="button"
                className="zet-var-chip"
                onClick={() => insertVariable(v.key)}
                title={v.label}
              >
                {`{{${v.key}}}`}
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Split Workspace: Left Code Editor + Right Live Preview */}
      <div className={`zet-workspace ${showPreview ? "zet-split" : "zet-single"}`}>
        {/* Left: VS Code-style HTML Editor */}
        <div className="zet-editor-pane">
          <div className="zet-pane-header">
            <span>{isHtml ? "template.html" : "template.txt"}</span>
            <span className="zet-pane-meta">{lineCount} lines • {body.length} chars</span>
          </div>
          <div className={`zet-code-wrap ${wordWrap ? "zet-wrap-on" : ""}`}>
            {!wordWrap && (
              <div ref={gutterRef} className="zet-gutter" aria-hidden="true">
                {Array.from({ length: lineCount }, (_, idx) => (
                  <div key={idx} className="zet-line-num">
                    {idx + 1}
                  </div>
                ))}
              </div>
            )}
            <div className="zet-code-surface">
              <pre
                ref={preRef}
                className="zet-code-highlight"
                aria-hidden="true"
                dangerouslySetInnerHTML={{ __html: highlightedHtml }}
              />
              <textarea
                ref={textareaRef}
                className="zet-code-input"
                value={body}
                spellCheck={false}
                autoCapitalize="off"
                autoComplete="off"
                autoCorrect="off"
                onScroll={syncScroll}
                onKeyDown={handleKeyDown}
                onChange={(e) => {
                  setBody(e.target.value);
                  emitChange({ body: e.target.value });
                }}
              />
            </div>
          </div>
        </div>

        {/* Right: Live Email Preview */}
        {showPreview && (
          <div className="zet-preview-pane">
            <div className="zet-pane-header">
              <span>Live Email Preview</span>
              <div className="zet-preview-controls">
                <button
                  type="button"
                  className={`zet-mini-btn ${applySampleVars ? "is-active" : ""}`}
                  onClick={() => setApplySampleVars((v) => !v)}
                  title="Toggle sample variable substitution"
                >
                  {applySampleVars ? "Sample Data" : "Raw {{Vars}}"}
                </button>
                <button
                  type="button"
                  className={`zet-mini-btn ${previewViewport === "desktop" ? "is-active" : ""}`}
                  onClick={() => setPreviewViewport("desktop")}
                >
                  Desktop
                </button>
                <button
                  type="button"
                  className={`zet-mini-btn ${previewViewport === "mobile" ? "is-active" : ""}`}
                  onClick={() => setPreviewViewport("mobile")}
                >
                  Mobile
                </button>
              </div>
            </div>
            <div className="zet-preview-stage">
              <div
                className={`zet-preview-frame-wrap ${
                  previewViewport === "mobile" ? "is-mobile" : "is-desktop"
                }`}
              >
                <iframe
                  title="Email Template Live Preview"
                  sandbox="allow-same-origin"
                  srcDoc={previewDoc}
                  className="zet-preview-iframe"
                />
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Bottom Email-Friendly Diagnostics Bar */}
      <div className="zet-statusbar">
        <button
          type="button"
          className={`zet-lint-summary ${
            errorCount > 0 ? "is-error" : warningCount > 0 ? "is-warning" : "is-ok"
          }`}
          onClick={() => lintIssues.length > 0 && setShowDiagnostics((v) => !v)}
        >
          {errorCount === 0 && warningCount === 0
            ? "✓ Email-Friendly HTML (0 issues)"
            : `${errorCount} error(s), ${warningCount} warning(s) — click to ${
                showDiagnostics ? "hide" : "inspect"
              }`}
        </button>
        <span className="zet-status-right">
          UTF-8 • {isHtml ? "HTML Email" : "Plain Text"}
        </span>
      </div>

      {showDiagnostics && lintIssues.length > 0 && (
        <div className="zet-diagnostics">
          {lintIssues.map((issue, idx) => (
            <div key={`${issue.code}-${idx}`} className={`zet-diag-item is-${issue.severity}`}>
              <span className="zet-diag-badge">{issue.severity.toUpperCase()}</span>
              {issue.line && <span className="zet-diag-line">Ln {issue.line}</span>}
              <span className="zet-diag-msg">{issue.message}</span>
            </div>
          ))}
        </div>
      )}

      {/* Save / Rename Template Modal */}
      {saveModalOpen && (
        <div className="zet-modal-backdrop" onClick={() => setSaveModalOpen(false)}>
          <form
            className="zet-modal"
            onClick={(e) => e.stopPropagation()}
            onSubmit={handleConfirmSaveModal}
          >
            <div className="zet-modal-header">
              <div>
                <h3 className="zet-modal-title">
                  {name.trim() ? "Save / Rename Email Template" : "Save New Email Template"}
                </h3>
                <p className="zet-modal-subtitle">
                  Set or update the template name and email subject.
                </p>
              </div>
              <button
                type="button"
                className="zet-modal-close"
                onClick={() => setSaveModalOpen(false)}
                aria-label="Close modal"
              >
                ×
              </button>
            </div>

            <div className="zet-modal-body">
              {saveError && <div className="zet-modal-error">{saveError}</div>}

              <label className="zet-modal-field">
                <span>Template Name</span>
                <input
                  type="text"
                  autoFocus
                  className="zet-input zet-input-full"
                  placeholder="e.g. OTP Verification Code"
                  value={saveDraftName}
                  onChange={(e) => setSaveDraftName(e.target.value)}
                />
              </label>

              <label className="zet-modal-field">
                <span>Email Subject</span>
                <input
                  type="text"
                  className="zet-input zet-input-full"
                  placeholder="e.g. Your {{BRAND_NAME}} Verification Code"
                  value={saveDraftSubject}
                  onChange={(e) => setSaveDraftSubject(e.target.value)}
                />
              </label>

              <label className="zet-checkbox-label">
                <input
                  type="checkbox"
                  checked={saveDraftIsHtml}
                  onChange={(e) => setSaveDraftIsHtml(e.target.checked)}
                />
                HTML Email Template
              </label>
            </div>

            <div className="zet-modal-footer">
              <button
                type="button"
                className="zet-btn zet-btn-ghost"
                onClick={() => setSaveModalOpen(false)}
              >
                Cancel
              </button>
              <button type="submit" className="zet-btn zet-btn-primary" disabled={saving}>
                {saving ? "Saving..." : saveLabel}
              </button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
}
