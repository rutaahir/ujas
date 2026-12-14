import React, { useEffect, useState } from 'react';
import { CheckCircle2, Eye, EyeOff, Loader2, Mail, Send } from 'lucide-react';
import { ujasApi } from '../services/api';

export const AdminEmailSettingsCard: React.FC<{ onToast: (msg: string) => void }> = ({ onToast }) => {
  const [form, setForm] = useState({
    smtp_email: '',
    smtp_app_password: '',
    smtp_host: 'smtp.gmail.com',
    smtp_port: '587',
    primary_email: '',
  });
  const [passwordConfigured, setPasswordConfigured] = useState(false);
  const [showPass, setShowPass] = useState(false);
  const [saving, setSaving] = useState(false);
  const [testing, setTesting] = useState(false);
  const [testRecipient, setTestRecipient] = useState('');

  useEffect(() => {
    (async () => {
      try {
        const res = await ujasApi.getEmailSettings();
        const d = res?.data;
        if (d) {
          setForm({
            smtp_email: d.smtp_email || '',
            smtp_app_password: '',
            smtp_host: d.smtp_host || 'smtp.gmail.com',
            smtp_port: String(d.smtp_port || '587'),
            primary_email: d.primary_email || '',
          });
          setPasswordConfigured(Boolean(d.password_configured));
          setTestRecipient(d.primary_email || d.smtp_email || '');
        }
      } catch {
        // leave empty
      }
    })();
  }, []);

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    try {
      const res = await ujasApi.saveEmailSettings({
        smtp_email: form.smtp_email.trim(),
        ...(form.smtp_app_password.trim() ? { smtp_app_password: form.smtp_app_password.trim() } : {}),
        smtp_host: form.smtp_host.trim() || 'smtp.gmail.com',
        smtp_port: form.smtp_port.trim() || '587',
        primary_email: form.primary_email.trim(),
      });
      if (res?.data) {
        setPasswordConfigured(Boolean(res.data.password_configured));
        setForm((prev) => ({ ...prev, smtp_app_password: '' }));
      }
      onToast('Email notification credentials saved to database.');
    } catch (err: any) {
      onToast(err?.message || 'Failed to save email settings.');
    } finally {
      setSaving(false);
    }
  };

  const handleTest = async () => {
    setTesting(true);
    try {
      const res = await ujasApi.sendTestEmail(testRecipient.trim());
      onToast(res?.message || 'Test email sent!');
    } catch (err: any) {
      onToast(err?.message || 'Test email failed. Verify email & app password.');
    } finally {
      setTesting(false);
    }
  };

  return (
    <form
      onSubmit={handleSave}
      className="rounded-2xl bg-white border border-[#EAE0CC] p-5 sm:p-6 shadow-xs space-y-4"
    >
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-[#4A0E1A] text-[#EBCB8B] flex items-center justify-center shrink-0">
            <Mail className="w-5 h-5" />
          </div>
          <div>
            <h3 className="text-sm font-bold text-[#4A0E1A]">
              Email &amp; SMTP Notification Settings
            </h3>
            <p className="text-[11px] text-[#6B5449]">
              Used for Lead thank-you emails &amp; SuperAdmin alerts on all Inquiries, Distributors,
              and Careers. Editable anytime.
            </p>
          </div>
        </div>
        {passwordConfigured && (
          <span className="inline-flex items-center gap-1 rounded-full bg-emerald-50 border border-emerald-200 px-3 py-1 text-[10px] font-bold text-emerald-800">
            <CheckCircle2 className="w-3 h-3" />
            App Password Configured
          </span>
        )}
      </div>

      <div className="space-y-3.5">
        <div>
          <label className="block text-[11px] font-semibold text-[#4A0E1A] mb-1">
            Sender SMTP Email
          </label>
          <input
            type="email"
            required
            value={form.smtp_email}
            onChange={(e) => setForm({ ...form, smtp_email: e.target.value })}
            placeholder="sender@gmail.com"
            className="w-full rounded-xl border border-[#D8C3A5] px-3 py-2.5 text-xs"
          />
        </div>
        <div>
          <label className="block text-[11px] font-semibold text-[#4A0E1A] mb-1">
            Gmail App Password
          </label>
          <div className="relative">
            <input
              type={showPass ? 'text' : 'password'}
              value={form.smtp_app_password}
              onChange={(e) => setForm({ ...form, smtp_app_password: e.target.value })}
              placeholder={passwordConfigured ? 'Leave blank to keep current' : 'xxxx xxxx xxxx xxxx'}
              className="w-full rounded-xl border border-[#D8C3A5] pl-3 pr-9 py-2.5 text-xs"
            />
            <button
              type="button"
              onClick={() => setShowPass((p) => !p)}
              aria-label={showPass ? 'Hide password' : 'Show password'}
              className="absolute right-2.5 top-1/2 -translate-y-1/2 text-[#6B5449] cursor-pointer"
            >
              {showPass ? <EyeOff className="w-3.5 h-3.5" /> : <Eye className="w-3.5 h-3.5" />}
            </button>
          </div>
        </div>
        <div>
          <label className="block text-[11px] font-semibold text-[#4A0E1A] mb-1">
            SuperAdmin Alert Email (Primary Email)
          </label>
          <input
            type="email"
            required
            value={form.primary_email}
            onChange={(e) => setForm({ ...form, primary_email: e.target.value })}
            placeholder="admin@company.com"
            className="w-full rounded-xl border border-[#D8C3A5] px-3 py-2.5 text-xs"
          />
        </div>
        <button
          type="submit"
          disabled={saving}
          className="w-full rounded-xl bg-[#4A0E1A] text-[#EBCB8B] font-bold text-xs px-4 py-2.5 hover:bg-[#6B1426] inline-flex items-center justify-center gap-1.5 cursor-pointer"
        >
          {saving ? <Loader2 className="w-3.5 h-3.5 animate-spin" /> : <CheckCircle2 className="w-3.5 h-3.5" />}
          Save Email Settings
        </button>
      </div>

      <div className="pt-3 border-t border-[#F0E8D8] space-y-2.5">
        <input
          type="email"
          value={testRecipient}
          onChange={(e) => setTestRecipient(e.target.value)}
          placeholder="Recipient email for test"
          className="w-full rounded-xl border border-[#D8C3A5] px-3 py-2 text-xs"
        />
        <button
          type="button"
          onClick={handleTest}
          disabled={testing}
          className="w-full inline-flex items-center justify-center gap-1.5 rounded-xl border border-[#C9A24B] bg-[#FAF6EE] px-4 py-2 text-xs font-semibold text-[#4A0E1A] hover:bg-[#F7EDD9] cursor-pointer"
        >
          {testing ? <Loader2 className="w-3.5 h-3.5 animate-spin" /> : <Send className="w-3.5 h-3.5 text-[#8B1E2D]" />}
          Send Test Email
        </button>
      </div>
    </form>
  );
};
