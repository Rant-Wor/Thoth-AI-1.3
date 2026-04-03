"use client";

import { useState } from "react";
import { X, Key, Bot, User, Moon, Sun, Check } from "lucide-react";
import { AppSettings } from "@/lib/store";

interface SettingsModalProps {
  settings: AppSettings;
  onSave: (settings: AppSettings) => void;
  onClose: () => void;
}

export default function SettingsModal({ settings, onSave, onClose }: SettingsModalProps) {
  const [local, setLocal] = useState<AppSettings>({ ...settings });
  const [saved, setSaved] = useState(false);

  const handleSave = () => {
    onSave(local);
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  };

  return (
    <div className="modal-overlay" onClick={(e) => e.target === e.currentTarget && onClose()}>
      <div className="modal fade-in">
        {/* Header */}
        <div className="modal-header">
          <h2 className="modal-title">⚙️ การตั้งค่า</h2>
          <button className="icon-btn" onClick={onClose}><X size={20} /></button>
        </div>

        <div className="modal-body">

          {/* ===== AI MODEL ===== */}
          <div className="settings-section">
            <div className="settings-section-title">🤖 การตั้งค่า AI</div>

            <div>
              <div className="settings-label" style={{ marginBottom: 6 }}>
                <span style={{ display: "flex", alignItems: "center", gap: 6 }}>
                  <Key size={14} style={{ color: "var(--text-muted)" }} />
                  OpenAI API Key
                </span>
              </div>
              <input
                type="password"
                className="text-input"
                placeholder="sk-..."
                value={local.openaiKey}
                onChange={(e) => setLocal((p) => ({ ...p, openaiKey: e.target.value }))}
              />
              <div className="settings-desc" style={{ marginTop: 4 }}>
                {local.openaiKey
                  ? <span className="api-badge connected">✓ กำหนดค่าแล้ว</span>
                  : <span className="api-badge disconnected">ยังไม่ได้ใส่ API Key</span>
                }
              </div>
            </div>

            <div>
              <div className="settings-label" style={{ marginBottom: 6 }}>
                <span style={{ display: "flex", alignItems: "center", gap: 6 }}>
                  <Bot size={14} style={{ color: "var(--text-muted)" }} />
                  โมเดล AI
                </span>
              </div>
              <select
                className="select-input"
                value={local.model}
                onChange={(e) => setLocal((p) => ({ ...p, model: e.target.value }))}
                style={{ background: "var(--bg-input)", color: "var(--text-primary)" }}
              >
                <option value="gpt-4.1">GPT-4.1 (ใหม่ล่าสุด)</option>
                <option value="gpt-4.1-mini">GPT-4.1 Mini (เร็ว + ประหยัด) ⭐</option>
                <option value="gpt-4o">GPT-4o (แนะนำ)</option>
                <option value="gpt-4o-mini">GPT-4o Mini</option>
                <option value="gpt-4-turbo">GPT-4 Turbo</option>
                <option value="gpt-3.5-turbo">GPT-3.5 Turbo</option>
              </select>
            </div>

            <div>
              <div className="settings-label" style={{ marginBottom: 6 }}>System Prompt</div>
              <textarea
                className="text-input"
                rows={3}
                value={local.systemPrompt}
                onChange={(e) => setLocal((p) => ({ ...p, systemPrompt: e.target.value }))}
                style={{ resize: "vertical" }}
                placeholder="ระบุบทบาทและพฤติกรรมของ AI..."
              />
            </div>
          </div>

          {/* ===== APPEARANCE ===== */}
          <div className="settings-section">
            <div className="settings-section-title">🎨 รูปแบบการแสดงผล</div>
            <div style={{ display: "flex", gap: 8 }}>
              <button
                onClick={() => setLocal((p) => ({ ...p, darkMode: false }))}
                style={{
                  flex: 1, padding: "10px", borderRadius: 10, cursor: "pointer",
                  border: `2px solid ${!local.darkMode ? "var(--accent-terracotta)" : "var(--border-light)"}`,
                  background: !local.darkMode ? "var(--bg-hover)" : "transparent",
                  fontFamily: "var(--font-thai)", fontSize: 13, color: "var(--text-primary)",
                  display: "flex", alignItems: "center", justifyContent: "center", gap: 6,
                }}
              >
                <Sun size={14} /> Light
              </button>
              <button
                onClick={() => setLocal((p) => ({ ...p, darkMode: true }))}
                style={{
                  flex: 1, padding: "10px", borderRadius: 10, cursor: "pointer",
                  border: `2px solid ${local.darkMode ? "var(--accent-terracotta)" : "var(--border-light)"}`,
                  background: local.darkMode ? "var(--bg-hover)" : "transparent",
                  fontFamily: "var(--font-thai)", fontSize: 13, color: "var(--text-primary)",
                  display: "flex", alignItems: "center", justifyContent: "center", gap: 6,
                }}
              >
                <Moon size={14} /> Dark
              </button>
            </div>
          </div>

          {/* ===== PROFILE ===== */}
          <div className="settings-section">
            <div className="settings-section-title">👤 โปรไฟล์</div>
            <div>
              <div className="settings-label" style={{ marginBottom: 6 }}>
                <span style={{ display: "flex", alignItems: "center", gap: 6 }}>
                  <User size={14} style={{ color: "var(--text-muted)" }} />
                  ชื่อผู้ใช้
                </span>
              </div>
              <input
                type="text"
                className="text-input"
                placeholder="ชื่อของคุณ"
                value={local.userName}
                onChange={(e) => setLocal((p) => ({ ...p, userName: e.target.value }))}
              />
            </div>
          </div>

          {/* Save Button */}
          <div style={{ display: "flex", gap: 8 }}>
            <button className="btn-secondary" onClick={onClose}>ยกเลิก</button>
            <button className="btn-save" style={{ flex: 2 }} onClick={handleSave}>
              {saved
                ? <><Check size={14} style={{ display: "inline", marginRight: 4 }} />บันทึกแล้ว!</>
                : "บันทึกการตั้งค่า"
              }
            </button>
          </div>

        </div>
      </div>
    </div>
  );
}
