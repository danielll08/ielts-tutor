'use client';

import React, { useState, useEffect } from 'react';
import { Key, Eye, EyeOff, Save, CheckCircle, AlertTriangle, ExternalLink, X } from 'lucide-react';
import { useDialogA11y } from '@/hooks/useDialogA11y';

interface SettingsModalProps {
  isOpen: boolean;
  onClose: () => void;
  apiKey: string;
  onSaveApiKey: (key: string) => void;
}

export const SettingsModal: React.FC<SettingsModalProps> = ({
  isOpen,
  onClose,
  apiKey,
  onSaveApiKey,
}) => {
  const [currentKey, setCurrentKey] = useState(apiKey);
  const [showKey, setShowKey] = useState(false);
  const [saved, setSaved] = useState(false);
  const { dialogRef, onOverlayMouseDown } = useDialogA11y(isOpen, onClose);

  useEffect(() => {
    setCurrentKey(apiKey);
  }, [apiKey]);

  if (!isOpen) return null;

  const handleSave = () => {
    onSaveApiKey(currentKey.trim());
    setSaved(true);
    setTimeout(() => {
      setSaved(false);
      onClose();
    }, 800);
  };

  return (
    <div className="ui-dialog-overlay fixed inset-0 z-50 flex items-center justify-center p-4 animate-in fade-in duration-200" onMouseDown={onOverlayMouseDown}>
      <div ref={dialogRef} role="dialog" aria-modal="true" aria-labelledby="api-settings-title" className="ui-dialog harmonize max-w-lg w-full">
        <div className="flex items-center justify-between px-6 py-4 border-b border-stone-100 bg-stone-50">
          <div className="flex items-center gap-2">
            <Key className="w-5 h-5 text-[var(--ui-accent)]" />
            <h2 id="api-settings-title" className="ui-dialog-title">Claude API Credentials</h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close dialog"
            className="ui-dialog-close"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-6 space-y-5">
          <div>
            <label htmlFor="anthropic-api-key" className="block text-sm font-semibold text-stone-700 mb-2">
              Anthropic API Key
            </label>
            <div className="relative">
              <input
                id="anthropic-api-key"
                data-dialog-autofocus
                type={showKey ? 'text' : 'password'}
                value={currentKey}
                onChange={(e) => setCurrentKey(e.target.value)}
                placeholder="sk-ant-..."
                className="w-full px-4 py-2.5 pr-11 rounded-xl border border-stone-300 focus:border-[var(--ui-accent)] focus:ring-2 focus:ring-[var(--ui-tint)] text-sm font-mono transition-all"
              />
              <button
                type="button"
                onClick={() => setShowKey(!showKey)}
                aria-label={showKey ? "Hide API key" : "Show API key"}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-stone-400 hover:text-stone-600"
              >
                {showKey ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
              </button>
            </div>
            <p className="mt-2 text-xs text-stone-500 flex items-center gap-1.5">
              <span>Need an API Key?</span>
              <a
                href="https://console.anthropic.com/settings/keys"
                target="_blank"
                rel="noreferrer"
                className="text-[var(--ui-accent)] hover:underline font-medium inline-flex items-center gap-0.5"
              >
                Obtain key on Anthropic Console <ExternalLink className="w-3 h-3" />
              </a>
            </p>
          </div>

          <div className="bg-[var(--ui-tint)] rounded-xl p-3.5 flex items-start gap-3 text-xs text-[var(--ui-heading)]">
            <AlertTriangle className="w-4 h-4 text-[var(--ui-accent)] mt-0.5 flex-shrink-0" />
            <div>
              <p className="font-semibold mb-0.5">Secure Local Storage</p>
              <p>
                Your API Key is kept in your browser's local storage and used exclusively to communicate with Claude Sonnet 5.5 for IELTS evaluation. You can also define <code className="bg-[var(--ui-surface)] px-1 py-0.5 rounded font-mono">ANTHROPIC_API_KEY</code> directly in <code className="bg-[var(--ui-surface)] px-1 py-0.5 rounded font-mono">.env.local</code>.
              </p>
            </div>
          </div>
        </div>

        <div className="flex items-center justify-end gap-3 px-6 py-4 bg-stone-50 border-t border-stone-100">
          <button
            onClick={onClose}
            className="min-h-11 px-4 py-2 text-sm font-medium text-stone-600 hover:bg-stone-200/60 rounded-xl transition-colors"
          >
            Cancel
          </button>
          <button
            onClick={handleSave}
            disabled={saved}
            className={`flex items-center gap-2 min-h-11 px-4 sm:px-5 py-2 text-sm font-bold rounded-xl shadow-sm transition-all ${
              saved
                ? 'bg-emerald-700 text-white'
                : 'bg-[var(--ui-accent)] text-[var(--ui-on-accent)] hover:bg-[var(--ui-accent-hover)] active:scale-[0.98]'
            }`}
          >
            {saved ? (
              <>
                <CheckCircle className="w-4 h-4" />
                Saved Successfully!
              </>
            ) : (
              <>
                <Save className="w-4 h-4" />
                Save Credentials
              </>
            )}
          </button>
        </div>
      </div>
    </div>
  );
};
