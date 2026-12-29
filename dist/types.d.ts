export interface EmailTemplatePreset {
    id: string;
    name: string;
    category?: string;
    subject: string;
    body: string;
    isHtml?: boolean;
}
export interface EmailEditorVariable {
    key: string;
    label: string;
    sample?: string;
}
export type EmailLintSeverity = "error" | "warning";
export interface EmailLintIssue {
    severity: EmailLintSeverity;
    code: string;
    message: string;
    line?: number;
}
export interface EmailTemplateValue {
    name: string;
    subject: string;
    body: string;
    isHtml: boolean;
}
export interface EmailTemplateEditorProps {
    /** Initial or controlled template name */
    name?: string;
    /** Initial or controlled email subject */
    subject?: string;
    /** Initial or controlled HTML/text body */
    body?: string;
    /** Whether the template is HTML (default true) */
    isHtml?: boolean;
    /** Brand logo URL used in built-in presets and default starter layout */
    brandLogoUrl?: string;
    /** Brand name used in built-in presets and default starter layout */
    brandName?: string;
    /** Additional or override presets shown in the template selector */
    presets?: EmailTemplatePreset[];
    /** Quick-insert variables shown in the toolbar */
    variables?: EmailEditorVariable[];
    /** Sample values for previewing {{VARIABLE}} placeholders */
    sampleValues?: Record<string, string>;
    /** Initial editor color theme (default 'dark' like VS Code) */
    editorTheme?: "dark" | "light";
    /** Initial preview visibility (default true) */
    defaultShowPreview?: boolean;
    /** Show name & subject inputs in the top bar (default false; prompted on Save instead) */
    showMetadataFields?: boolean;
    /** Prompt for template name & email subject in a modal when clicking Save (default true) */
    promptMetadataOnSave?: boolean;
    /** Remove outer border/radius so editor fits edge-to-edge in its container (default true) */
    borderless?: boolean;
    /** Optional custom height (default 'calc(100vh - 96px)') */
    height?: string | number;
    /** Optional className on root container */
    className?: string;
    /** Called whenever name, subject, body, or isHtml changes */
    onChange?: (value: EmailTemplateValue) => void;
    /** Optional save button handler */
    onSave?: (value: EmailTemplateValue) => void | Promise<void>;
    /** Optional secondary action button (e.g. "Use in Email") */
    onUseTemplate?: (value: EmailTemplateValue) => void;
    /** Optional back button handler */
    onBack?: () => void;
    /** Label for the save button (default "Save Template") */
    saveLabel?: string;
    /** Label for the secondary action button (default "Use Template") */
    useLabel?: string;
    /** Loading state for save button */
    saving?: boolean;
}
//# sourceMappingURL=types.d.ts.map