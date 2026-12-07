"use client";

import { ExtensionItem, getExtensionPackageName } from "@/data/extensions";
import { X, Copy, Check, Download, PackagePlus, ArrowRight, ExternalLink } from "lucide-react";
import { useState, useEffect } from "react";
import Link from "next/link";
import { useI18n } from "@/i18n/LanguageContext";
import ExtensionIcon from "@/components/ExtensionIcon";

interface Props {
  extension: ExtensionItem | null;
  autoTriggerInstall?: boolean;
  onClose: () => void;
}

export default function ExtensionModal({ extension, autoTriggerInstall, onClose }: Props) {
  const [copied, setCopied] = useState(false);
  const [schemeInvoked, setSchemeInvoked] = useState(false);
  const { lang, t } = useI18n();

  useEffect(() => {
    if (extension && autoTriggerInstall) {
      setSchemeInvoked(true);
    } else {
      setSchemeInvoked(false);
    }
  }, [extension, autoTriggerInstall]);

  if (!extension) return null;

  const pkgName = getExtensionPackageName(extension.id);
  const packageUrl = `https://flyclip-app.github.io/downloads/extensions/${pkgName}.flyclipextz`;
  const schemeInstallUrl = `flyclip://install-extension?url=${encodeURIComponent(packageUrl)}&id=${encodeURIComponent(extension.id)}&name=${encodeURIComponent(extension.name)}`;
  const snippetContent = `# flyclip\n${extension.configYaml}`;
  const schemeDataUrl = `flyclip://install-extension?name=${encodeURIComponent(extension.name)}&data=${encodeURIComponent(snippetContent)}`;
  const downloadUrl = `/downloads/extensions/${pkgName}.flyclipextz`;

  const handleCopy = () => {
    navigator.clipboard.writeText(snippetContent);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const triggerScheme = () => {
    setSchemeInvoked(true);
    try {
      window.open(schemeInstallUrl, "_blank");
    } catch (_) {}
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-sm animate-in fade-in duration-200">
      <div className="w-full max-w-2xl bg-[var(--card)] border border-[var(--border)] rounded-2xl shadow-2xl overflow-hidden flex flex-col max-h-[90vh]">
        {/* Header */}
        <div className="p-5 border-b border-[var(--border)] flex items-center justify-between bg-[var(--well)]">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-lg bg-[var(--card)] border border-[var(--border)] flex items-center justify-center font-bold text-[var(--accent)] flex-shrink-0">
              <ExtensionIcon icon={extension.icon} name={extension.name} className="w-5 h-5" size={20} />
            </div>
            <div>
              <h3 className="font-bold text-[var(--foreground)] text-lg">
                {lang === "en" ? (extension.nameEn || extension.name) : (extension.nameZh || extension.name)}
              </h3>
              <p className="text-xs text-[var(--secondary)] font-mono">{extension.id}</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="w-8 h-8 rounded-lg flex items-center justify-center text-[var(--secondary)] hover:text-[var(--foreground)] hover:bg-white/10 transition-colors"
          >
            <X size={18} />
          </button>
        </div>

        {/* Body */}
        <div className="p-6 overflow-y-auto space-y-6 text-sm text-[var(--secondary)]">
          {/* Active Invocation Banner if triggered */}
          {schemeInvoked && (
            <div className="p-4 rounded-xl bg-[var(--card-hover)] border border-[var(--border)] text-xs sm:text-sm text-[var(--accent)] space-y-2 animate-in fade-in duration-300">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2 font-bold text-[var(--foreground)]">
                  <PackagePlus size={15} strokeWidth={1.75} aria-hidden="true" />
                  <span>{lang === "zh" ? "正在尝试呼起 FlyClip 客户端安装..." : "Attempting to launch FlyClip client..."}</span>
                </div>
                <button
                  onClick={triggerScheme}
                  className="px-2.5 py-1 rounded bg-[var(--action)] hover:bg-[var(--action-hover)] text-[var(--action-text)] font-semibold text-xs transition-colors flex items-center gap-1"
                >
                  <ExternalLink size={12} />
                  <span>{lang === "zh" ? "重新呼起" : "Re-trigger"}</span>
                </button>
              </div>
              <p className="text-xs text-[var(--secondary)] leading-relaxed">
                {lang === "zh" ? (
                  <>
                    若您的浏览器弹出授权提示，请点击「打开 FlyClip」。若您的电脑尚未安装 FlyClip，可{" "}
                    <Link href="/download" className="text-[var(--accent)] underline hover:text-[var(--accent)]">下载客户端</Link>
                    {" "}或直接选择下方【方式二：下载离线扩展包】。
                  </>
                ) : (
                  <>
                    If prompted by your browser, click &quot;Open FlyClip&quot;. If FlyClip is not yet installed on your PC, you can{" "}
                    <Link href="/download" className="text-[var(--accent)] underline hover:text-[var(--accent)]">Download Client</Link>
                    {" "}or choose Method 2 below to download offline package.
                  </>
                )}
              </p>
            </div>
          )}

          <div>
            <span className="text-xs font-semibold text-[var(--secondary)] uppercase tracking-wider block mb-1">
              {lang === "zh" ? "功能描述" : "Description"}
            </span>
            <p className="text-[var(--secondary)]">
              {lang === "en" ? (extension.description || extension.descriptionZh) : (extension.descriptionZh || extension.description)}
            </p>
          </div>

          {/* Installation Methods */}
          <div className="space-y-3">
            <span className="text-xs font-semibold text-[var(--secondary)] uppercase tracking-wider block">
              {lang === "zh" ? "安装与更新方式" : "Installation Methods"}
            </span>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {/* Method 1 */}
              <div className="p-4 rounded-xl bg-[var(--well)] border border-[var(--border)] space-y-2 flex flex-col justify-between">
                <div className="space-y-1">
                  <div className="flex items-center gap-1.5 font-bold text-[var(--foreground)] text-xs">
                    <PackagePlus size={15} strokeWidth={1.75} aria-hidden="true" />
                    <span>{lang === "zh" ? "方式一：一键唤起安装 (绑定更新源)" : "Method 1: One-Click Install (Auto Updates)"}</span>
                  </div>
                  <p className="text-[11px] text-[var(--secondary)] leading-relaxed">
                    {lang === "zh"
                      ? "呼出 flyclip:// 协议，自动绑定官方更新源，支持后续无感自动更新。"
                      : "Triggers flyclip:// protocol, automatically connects to official update source for updates."}
                  </p>
                </div>
                <a
                  href={schemeInstallUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => setSchemeInvoked(true)}
                  className="w-full py-2 px-3 rounded-lg bg-[var(--action)] hover:bg-[var(--action-hover)] text-[var(--action-text)] font-semibold text-xs flex items-center justify-center gap-1.5 transition-colors shadow-md "
                >
                  <PackagePlus size={15} strokeWidth={1.75} aria-hidden="true" />
                  <span>{lang === "zh" ? "一键安装到 FlyClip" : "Install to FlyClip"}</span>
                  <ExternalLink size={12} />
                </a>
              </div>

              {/* Method 2 */}
              <div className="p-4 rounded-xl bg-[var(--well)] border border-[var(--border)] space-y-2 flex flex-col justify-between">
                <div className="space-y-1">
                  <div className="flex items-center gap-1.5 font-bold text-[var(--foreground)] text-xs">
                    <Download size={14} className="text-[var(--accent)]" />
                    <span>{lang === "zh" ? "方式二：下载离线包 (.flyclipextz)" : "Method 2: Offline Package (.flyclipextz)"}</span>
                  </div>
                  <p className="text-[11px] text-[var(--secondary)] leading-relaxed">
                    {lang === "zh"
                      ? `下载 ${pkgName}.flyclipextz 文件，双击或拖入 FlyClip 窗口即可完成安装。`
                      : `Download ${pkgName}.flyclipextz and double-click or drag into FlyClip to install.`}
                  </p>
                </div>
                <a
                  href={downloadUrl}
                  download={`${pkgName}.flyclipextz`}
                  className="w-full py-2 px-3 rounded-lg bg-[var(--card)] border border-[var(--border)] hover:border-slate-400 text-[var(--foreground)] font-semibold text-xs flex items-center justify-center gap-1.5 transition-colors"
                >
                  <Download size={13} />
                  <span>{lang === "zh" ? "下载离线文件" : "Download File"}</span>
                </a>
              </div>
            </div>
          </div>

          {/* Snippet Viewer */}
          <div>
            <div className="flex items-center justify-between mb-1.5">
              <span className="text-xs font-semibold text-[var(--secondary)] uppercase tracking-wider">
                {lang === "zh" ? "方式三：划选即装 Snippet (直接用鼠标划选下方文本)" : "Method 3: Text Snippet (Select text below to install)"}
              </span>
              <div className="flex items-center gap-3">
                <a
                  href={schemeDataUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-xs text-amber-400 hover:text-amber-300 flex items-center gap-1 font-medium"
                >
                  <PackagePlus size={15} strokeWidth={1.75} aria-hidden="true" />
                  <span>{lang === "zh" ? "载入 Snippet" : "Load Snippet"}</span>
                  <ExternalLink size={11} />
                </a>
                <button
                  onClick={handleCopy}
                  className="text-xs text-[var(--accent)] hover:text-[var(--accent)] flex items-center gap-1 font-medium"
                >
                  {copied ? <Check size={12} className="text-green-400" /> : <Copy size={12} />}
                  <span>{copied ? (lang === "zh" ? "已复制" : "Copied") : (lang === "zh" ? "复制代码" : "Copy Code")}</span>
                </button>
              </div>
            </div>
            <div className="p-4 rounded-xl bg-[var(--well)] border border-[var(--border)] overflow-x-auto font-mono text-xs text-[var(--foreground)] leading-relaxed select-all">
              <pre>{snippetContent}</pre>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="p-4 border-t border-[var(--border)] bg-[var(--well)] flex items-center justify-between gap-3">
          <Link
            href="/download"
            className="text-xs text-[var(--accent)] hover:text-[var(--accent)] flex items-center gap-1 font-medium"
          >
            <span>{lang === "zh" ? "还没有 FlyClip 客户端？立即下载" : "Need FlyClip client? Download now"}</span>
            <ArrowRight size={13} />
          </Link>
          <div className="flex items-center gap-2">
            <a
              href={schemeInstallUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="px-4 py-2 rounded-lg bg-[var(--action)] hover:bg-[var(--action-hover)] text-[var(--action-text)] font-medium text-xs sm:text-sm transition-colors flex items-center gap-1.5 shadow-md "
            >
              <PackagePlus size={15} strokeWidth={1.75} aria-hidden="true" />
              <span>{lang === "zh" ? "一键安装" : "Install"}</span>
              <ExternalLink size={12} />
            </a>
            <button
              onClick={onClose}
              className="px-4 py-2 rounded-lg bg-[var(--card)] border border-[var(--border)] hover:bg-[var(--card-hover)] text-[var(--secondary)] font-medium text-xs sm:text-sm transition-colors"
            >
              {lang === "zh" ? "关闭" : "Close"}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
