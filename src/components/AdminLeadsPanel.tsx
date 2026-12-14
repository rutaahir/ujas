import React, { useCallback, useEffect, useState } from 'react';
import {
  CheckCircle2,
  Download,
  ExternalLink,
  Eye,
  EyeOff,
  FileAudio,
  FileText,
  KeyRound,
  Loader2,
  MapPin,
  RefreshCw,
  Save,
  Search,
  ShieldAlert,
  Trash2,
  X,
} from 'lucide-react';
import { leadApi } from '../services/api';

const STATUS_OPTIONS = [
  'ALL',
  'NEEDS_REVIEW',
  'EXTRACTED_VERIFIED',
  'CONFIRMED',
  'CONTACTED',
  'QUOTED',
  'WON',
  'LOST',
];

const FIELD_META: Array<[string, string]> = [
  ['company_name', 'Company / Organization'],
  ['contact_person_name', 'Contact Person Name'],
  ['designation', 'Designation'],
  ['department', 'Department'],
  ['primary_phone', 'Primary Phone'],
  ['primary_email', 'Corporate Email'],
  ['website', 'Website'],
  ['gst_number', 'GSTIN'],
  ['pan', 'PAN'],
  ['cin', 'CIN'],
  ['iec_code', 'IEC Code'],
  ['drug_license_no', 'Drug License No.'],
  ['quantity', 'Quantity'],
  ['grade_spec', 'Grade / Specification'],
  ['incoterm', 'Incoterm'],
  ['destination', 'Destination'],
  ['urgency', 'Urgency / Timeline'],
];

export const AdminLeadsPanel: React.FC<{ onToast: (msg: string) => void }> = ({ onToast }) => {
  const [leads, setLeads] = useState<any[]>([]);
  const [analytics, setAnalytics] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [query, setQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState('ALL');
  const [selectedLead, setSelectedLead] = useState<any>(null);
  const [drawerEdits, setDrawerEdits] = useState<Record<string, string>>({});
  const [savingDrawer, setSavingDrawer] = useState(false);

  // Passcode manager state
  const [passcodeMeta, setPasscodeMeta] = useState<any>(null);
  const [newPasscode, setNewPasscode] = useState('');
  const [passcodeHint, setPasscodeHint] = useState('');
  const [portalLabel, setPortalLabel] = useState('Commercial Lead Portal');
  const [requirePasscode, setRequirePasscode] = useState(true);
  const [showPass, setShowPass] = useState(false);
  const [savingPass, setSavingPass] = useState(false);

  const loadData = useCallback(async () => {
    setLoading(true);
    try {
      const [listRes, statsRes, passRes] = await Promise.all([
        leadApi.adminListLeads(query, statusFilter),
        leadApi.adminAnalytics(),
        leadApi.adminGetPasscode(),
      ]);
      setLeads(listRes?.data || []);
      setAnalytics(statsRes?.data || null);
      if (passRes?.data) {
        setPasscodeMeta(passRes.data);
        setPasscodeHint(passRes.data.passcode_hint || '');
        setPortalLabel(passRes.data.portal_label || 'Commercial Lead Portal');
        setRequirePasscode(Boolean(passRes.data.require_passcode));
      }
    } catch (err: any) {
      onToast(err?.message || 'Failed to load commercial leads.');
    } finally {
      setLoading(false);
    }
  }, [query, statusFilter, onToast]);

  useEffect(() => {
    loadData();
  }, [loadData]);

  const openLeadSidebar = (lead: any) => {
    setSelectedLead(lead);
    const next: Record<string, string> = {};
    for (const [k] of FIELD_META) {
      next[k] = lead[k] || '';
    }
    next.internal_notes = lead.internal_notes || '';
    next.assigned_to = lead.assigned_to || '';
    setDrawerEdits(next);
  };

  const handleSavePasscode = async (e: React.FormEvent) => {
    e.preventDefault();
    setSavingPass(true);
    try {
      const res = await leadApi.adminSetPasscode({
        ...(newPasscode.trim() ? { passcode: newPasscode.trim() } : {}),
        passcode_hint: passcodeHint.trim(),
        portal_label: portalLabel.trim(),
        require_passcode: requirePasscode,
      });
      setPasscodeMeta(res?.data || passcodeMeta);
      setNewPasscode('');
      onToast('Lead portal passcode settings updated.');
    } catch (err: any) {
      onToast(err?.message || 'Failed to update passcode.');
    } finally {
      setSavingPass(false);
    }
  };

  const handleStatusChange = async (id: string, status: string) => {
    try {
      const res = await leadApi.adminUpdateLead(id, { status });
      setLeads((prev) => prev.map((l) => (l.id === id ? res.data : l)));
      if (selectedLead?.id === id) setSelectedLead(res.data);
      onToast(`Lead status updated to ${status}.`);
    } catch (err: any) {
      onToast(err?.message || 'Status update failed.');
    }
  };

  const handleSaveDrawerChanges = async () => {
    if (!selectedLead) return;
    setSavingDrawer(true);
    try {
      const res = await leadApi.adminUpdateLead(selectedLead.id, drawerEdits);
      setLeads((prev) => prev.map((l) => (l.id === selectedLead.id ? res.data : l)));
      setSelectedLead(res.data);
      onToast('Lead details saved to database.');
    } catch (err: any) {
      onToast(err?.message || 'Failed to save changes.');
    } finally {
      setSavingDrawer(false);
    }
  };

  const handleDelete = async (id: string, refId: string) => {
    if (!window.confirm(`Archive lead ${refId}?`)) return;
    try {
      await leadApi.adminDeleteLead(id);
      setLeads((prev) => prev.filter((l) => l.id !== id));
      if (selectedLead?.id === id) setSelectedLead(null);
      onToast(`Lead ${refId} archived.`);
    } catch (err: any) {
      onToast(err?.message || 'Delete failed.');
    }
  };

  const populatedDrawerFields = selectedLead
    ? FIELD_META.filter(([k]) => Boolean((selectedLead[k] || drawerEdits[k] || '').toString().trim()))
    : [];

  return (
    <div className="space-y-6">
      {/* SuperAdmin /lead Passcode Configuration Card */}
      <form
        onSubmit={handleSavePasscode}
        className="rounded-2xl bg-white border border-[#EAE0CC] p-4 sm:p-5 shadow-xs space-y-4"
      >
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-xl bg-[#4A0E1A] text-[#EBCB8B] flex items-center justify-center shrink-0">
              <KeyRound className="w-4 h-4" />
            </div>
            <div>
              <h3 className="text-sm font-bold text-[#4A0E1A]">/lead Portal Passcode Control</h3>
              <p className="text-[11px] text-[#6B5449]">
                Passcode required to access{' '}
                <a href="#/lead" target="_blank" rel="noreferrer" className="underline text-[#8B1E2D] font-semibold">
                  /lead
                </a>
                {passcodeMeta?.updated_by ? ` · Last updated by ${passcodeMeta.updated_by}` : ''}
              </p>
            </div>
          </div>
          <label className="inline-flex items-center gap-2 text-xs font-semibold text-[#4A0E1A] cursor-pointer">
            <input
              type="checkbox"
              checked={requirePasscode}
              onChange={(e) => setRequirePasscode(e.target.checked)}
              className="accent-[#4A0E1A]"
            />
            Require Passcode
          </label>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 items-end">
          <div>
            <label className="block text-[11px] font-semibold text-[#4A0E1A] mb-1">Portal Label</label>
            <input
              type="text"
              value={portalLabel}
              onChange={(e) => setPortalLabel(e.target.value)}
              className="w-full rounded-xl border border-[#D8C3A5] px-3 py-2 text-xs"
            />
          </div>
          <div>
            <label className="block text-[11px] font-semibold text-[#4A0E1A] mb-1">New Passcode (min 4 chars)</label>
            <div className="relative">
              <input
                type={showPass ? 'text' : 'password'}
                value={newPasscode}
                onChange={(e) => setNewPasscode(e.target.value)}
                placeholder={passcodeMeta?.passcode_configured ? 'Leave blank to keep current' : 'Set passcode'}
                className="w-full rounded-xl border border-[#D8C3A5] pl-3 pr-9 py-2 text-xs"
              />
              <button
                type="button"
                onClick={() => setShowPass((p) => !p)}
                className="absolute right-2.5 top-1/2 -translate-y-1/2 text-[#6B5449] cursor-pointer"
              >
                {showPass ? <EyeOff className="w-3.5 h-3.5" /> : <Eye className="w-3.5 h-3.5" />}
              </button>
            </div>
          </div>
          <div>
            <label className="block text-[11px] font-semibold text-[#4A0E1A] mb-1">Optional Hint</label>
            <input
              type="text"
              value={passcodeHint}
              onChange={(e) => setPasscodeHint(e.target.value)}
              placeholder="e.g. Contact manager"
              className="w-full rounded-xl border border-[#D8C3A5] px-3 py-2 text-xs"
            />
          </div>
          <button
            type="submit"
            disabled={savingPass}
            className="rounded-xl bg-[#4A0E1A] text-[#EBCB8B] font-bold text-xs px-4 py-2.5 hover:bg-[#6B1426] inline-flex items-center justify-center gap-1.5 cursor-pointer"
          >
            {savingPass ? <Loader2 className="w-3.5 h-3.5 animate-spin" /> : <CheckCircle2 className="w-3.5 h-3.5" />}
            Save Passcode
          </button>
        </div>
      </form>

      {/* KPI Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
        {[
          { label: 'Total Leads', val: analytics?.total ?? leads.length },
          { label: 'Needs Review', val: analytics?.needs_review ?? 0 },
          { label: 'Confirmed', val: analytics?.confirmed ?? 0 },
          { label: 'Avg Confidence', val: `${Math.round((analytics?.avg_confidence ?? 0) * 100)}%` },
        ].map((k) => (
          <div key={k.label} className="rounded-2xl bg-white border border-[#EAE0CC] p-4 shadow-xs">
            <div className="text-[11px] font-semibold uppercase tracking-wider text-[#6B5449]">{k.label}</div>
            <div className="text-2xl font-serif-royal font-bold text-[#4A0E1A] mt-1">{k.val}</div>
          </div>
        ))}
      </div>

      {/* Toolbar */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-2 flex-1 min-w-[200px]">
          <div className="relative flex-1 min-w-[180px] max-w-sm">
            <Search className="w-4 h-4 text-[#8B735B] absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search ref ID, company, phone, email, GST..."
              className="w-full rounded-xl border border-[#D8C3A5] bg-white pl-9 pr-3 py-2 text-xs"
            />
          </div>
          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            className="rounded-xl border border-[#D8C3A5] bg-white px-3 py-2 text-xs font-medium"
          >
            {STATUS_OPTIONS.map((st) => (
              <option key={st} value={st}>{st}</option>
            ))}
          </select>
        </div>
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={loadData}
            className="inline-flex items-center gap-1.5 rounded-xl border border-[#D8C3A5] bg-white px-3 py-2 text-xs font-semibold text-[#4A0E1A] cursor-pointer"
          >
            <RefreshCw className={`w-3.5 h-3.5 ${loading ? 'animate-spin' : ''}`} />
            Refresh
          </button>
          <a
            href="/api/v1/admin/leads/export/"
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1.5 rounded-xl bg-[#4A0E1A] px-3.5 py-2 text-xs font-semibold text-[#EBCB8B]"
          >
            <Download className="w-3.5 h-3.5" />
            Export CSV
          </a>
        </div>
      </div>

      {/* Leads Table */}
      <div className="overflow-x-auto rounded-2xl bg-white border border-[#EAE0CC] shadow-xs">
        <table className="w-full text-left border-collapse min-w-[780px]">
          <thead className="bg-[#FAF6EE] border-b border-[#EAE0CC] text-[10.5px] font-bold uppercase tracking-wider text-[#6B5449]">
            <tr>
              <th className="py-3 px-4">Ref ID</th>
              <th className="py-3 px-4">Company / Contact</th>
              <th className="py-3 px-4">Phone / Email</th>
              <th className="py-3 px-4">Confidence</th>
              <th className="py-3 px-4">Status</th>
              <th className="py-3 px-4">Rep</th>
              <th className="py-3 px-4 text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[#F0E8D8] text-xs">
            {leads.length === 0 ? (
              <tr>
                <td colSpan={7} className="py-10 text-center text-[#6B5449]">
                  {loading ? 'Loading leads…' : 'No commercial leads found yet.'}
                </td>
              </tr>
            ) : (
              leads.map((l) => (
                <tr
                  key={l.id}
                  onClick={() => openLeadSidebar(l)}
                  className="hover:bg-[#FAF6EE]/80 cursor-pointer transition-colors"
                >
                  <td className="py-3 px-4 font-mono font-bold text-[#4A0E1A] whitespace-nowrap">{l.ref_id}</td>
                  <td className="py-3 px-4 max-w-[260px]">
                    <div className="font-semibold text-[#2E0710] truncate">{l.company_name || '—'}</div>
                    <div className="text-[11px] text-[#6B5449] truncate">{l.contact_person_name || 'No contact name'}</div>
                  </td>
                  <td className="py-3 px-4">
                    <div>{l.primary_phone || '—'}</div>
                    <div className="text-[11px] text-[#6B5449] truncate max-w-[200px]">{l.primary_email || '—'}</div>
                  </td>
                  <td className="py-3 px-4 font-semibold">
                    <span
                      className={`rounded-full px-2.5 py-0.5 text-[10px] font-bold ${
                        l.overall_confidence >= 0.95
                          ? 'bg-emerald-50 text-emerald-800'
                          : l.overall_confidence >= 0.6
                          ? 'bg-amber-50 text-amber-800'
                          : 'bg-red-50 text-red-800'
                      }`}
                    >
                      {Math.round((l.overall_confidence || 0) * 100)}%
                    </span>
                  </td>
                  <td className="py-3 px-4" onClick={(e) => e.stopPropagation()}>
                    <select
                      value={l.status}
                      onChange={(e) => handleStatusChange(l.id, e.target.value)}
                      className="rounded-lg border border-[#D8C3A5] bg-[#FAF6EE] px-2 py-1 text-[11px] font-semibold text-[#4A0E1A]"
                    >
                      {STATUS_OPTIONS.filter((s) => s !== 'ALL').map((st) => (
                        <option key={st} value={st}>{st}</option>
                      ))}
                    </select>
                  </td>
                  <td className="py-3 px-4 text-[#6B5449]">{l.rep_name || '—'}</td>
                  <td className="py-3 px-4 text-right whitespace-nowrap" onClick={(e) => e.stopPropagation()}>
                    <button
                      type="button"
                      onClick={() => openLeadSidebar(l)}
                      className="rounded-lg border border-[#D8C3A5] px-2.5 py-1 text-[11px] font-semibold text-[#4A0E1A] hover:bg-[#F7EDD9] mr-1.5 cursor-pointer"
                    >
                      View
                    </button>
                    <button
                      type="button"
                      onClick={() => handleDelete(l.id, l.ref_id)}
                      className="rounded-lg p-1.5 text-red-700 hover:bg-red-50 cursor-pointer align-middle"
                      aria-label={`Archive ${l.ref_id}`}
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      {/* Right-Side Slide-Over Lead Detail Sidebar */}
      {selectedLead && (
        <div
          role="dialog"
          aria-modal="true"
          onClick={() => setSelectedLead(null)}
          className="fixed inset-0 z-[95] bg-black/55 backdrop-blur-xs flex justify-end"
        >
          <aside
            onClick={(e) => e.stopPropagation()}
            className="w-full sm:w-[90vw] max-w-2xl h-full bg-[#FFFDF8] border-l-2 border-[#C9A24B] shadow-2xl flex flex-col overflow-hidden"
          >
            {/* Sidebar Header */}
            <div className="bg-gradient-to-r from-[#4A0E1A] via-[#6B1426] to-[#4A0E1A] px-5 sm:px-6 py-4 text-[#FBF5E8] flex items-start justify-between gap-3 shrink-0">
              <div className="min-w-0">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="font-mono text-xs font-bold text-[#EBCB8B]">{selectedLead.ref_id}</span>
                  <span className="rounded-full bg-white/15 px-2 py-0.5 text-[10px] font-bold">
                    {Math.round((selectedLead.overall_confidence || 0) * 100)}% confidence
                  </span>
                </div>
                <h3 className="font-serif-royal text-2xl font-semibold text-[#F7E3B5] truncate mt-0.5">
                  {selectedLead.company_name || selectedLead.contact_person_name || 'Unverified Lead'}
                </h3>
                <p className="text-[11px] text-[#F7EDD9]/75 mt-0.5">
                  Submitted by {selectedLead.rep_name || 'Portal Rep'} ·{' '}
                  {new Date(selectedLead.created_at).toLocaleString()}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setSelectedLead(null)}
                aria-label="Close lead details"
                className="w-9 h-9 rounded-full border border-[#EBCB8B]/45 text-[#EBCB8B] hover:bg-white/10 flex items-center justify-center shrink-0 cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Sidebar Scrollable Body */}
            <div className="flex-1 overflow-y-auto p-5 sm:p-6 space-y-6">
              {/* Pipeline Controls */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 rounded-2xl bg-[#FAF6EE] border border-[#EAE0CC] p-4">
                <div>
                  <label className="block text-[10px] font-bold uppercase tracking-wider text-[#9E6B1E] mb-1">
                    Pipeline Status
                  </label>
                  <select
                    value={selectedLead.status}
                    onChange={(e) => handleStatusChange(selectedLead.id, e.target.value)}
                    className="w-full rounded-xl border border-[#D8C3A5] bg-white px-3 py-2 text-xs font-semibold text-[#4A0E1A]"
                  >
                    {STATUS_OPTIONS.filter((s) => s !== 'ALL').map((st) => (
                      <option key={st} value={st}>{st}</option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-[10px] font-bold uppercase tracking-wider text-[#9E6B1E] mb-1">
                    Assigned Owner
                  </label>
                  <input
                    type="text"
                    value={drawerEdits.assigned_to || ''}
                    onChange={(e) => setDrawerEdits((p) => ({ ...p, assigned_to: e.target.value }))}
                    placeholder="Assign sales rep..."
                    className="w-full rounded-xl border border-[#D8C3A5] bg-white px-3 py-2 text-xs"
                  />
                </div>
              </div>

              {/* Only Extracted / Populated Lead Fields (Editable) */}
              <div className="space-y-3">
                <h4 className="text-xs font-bold uppercase tracking-wider text-[#4A0E1A]">
                  Extracted &amp; Confirmed Details ({populatedDrawerFields.length})
                </h4>
                {populatedDrawerFields.length === 0 ? (
                  <p className="text-xs text-[#6B5449] bg-[#FAF6EE] rounded-xl p-4 border border-[#EAE0CC]">
                    No structured fields extracted yet for this lead.
                  </p>
                ) : (
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {populatedDrawerFields.map(([key, label]) => (
                      <div key={key} className="rounded-xl bg-[#FAF6EE] border border-[#EAE0CC] p-3">
                        <label className="block text-[10px] font-bold uppercase text-[#9E6B1E] mb-1">
                          {label}
                        </label>
                        <input
                          type="text"
                          value={drawerEdits[key] || ''}
                          onChange={(e) => setDrawerEdits((p) => ({ ...p, [key]: e.target.value }))}
                          className="w-full rounded-lg border border-[#D8C3A5] bg-white px-2.5 py-1.5 text-xs font-medium text-[#2E0710]"
                        />
                      </div>
                    ))}
                  </div>
                )}
              </div>

              {/* Addresses */}
              {(selectedLead.addresses || []).length > 0 && (
                <div className="space-y-2.5">
                  <h4 className="text-xs font-bold uppercase tracking-wider text-[#4A0E1A] flex items-center gap-1.5">
                    <MapPin className="w-3.5 h-3.5 text-[#8B1E2D]" />
                    Addresses ({selectedLead.addresses.length})
                  </h4>
                  <div className="space-y-2">
                    {selectedLead.addresses.map((addr: any, idx: number) => (
                      <div key={idx} className="rounded-xl bg-[#FAF6EE] border border-[#EAE0CC] p-3 text-xs text-[#3A1A12]">
                        <div className="text-[10px] font-bold uppercase text-[#8B1E2D] mb-0.5">
                          {addr.label || (addr.is_primary ? 'Primary Address' : `Address #${idx + 1}`)}
                        </div>
                        <p className="leading-relaxed">{addr.full}</p>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Uploaded Documents & Photos */}
              {(selectedLead.files || []).length > 0 && (
                <div className="space-y-2.5">
                  <h4 className="text-xs font-bold uppercase tracking-wider text-[#4A0E1A] flex items-center gap-1.5">
                    <FileText className="w-3.5 h-3.5 text-[#8B1E2D]" />
                    Uploaded Documents &amp; Photos ({selectedLead.files.length})
                  </h4>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {selectedLead.files.map((f: any) => {
                      const isImg = (f.mime || '').startsWith('image/') || /\.(jpg|jpeg|png|webp)$/i.test(f.original_name || '');
                      return (
                        <div key={f.id} className="rounded-xl border border-[#EAE0CC] bg-[#FAF6EE] overflow-hidden">
                          {isImg && f.url ? (
                            <a href={f.url} target="_blank" rel="noreferrer" className="block bg-white">
                              <img src={f.url} alt={f.original_name} className="w-full h-36 object-contain" />
                            </a>
                          ) : (
                            <div className="h-24 bg-[#4A0E1A]/5 flex items-center justify-center">
                              <FileText className="w-8 h-8 text-[#8B1E2D]" />
                            </div>
                          )}
                          <div className="p-2.5 flex items-center justify-between gap-2">
                            <div className="min-w-0">
                              <div className="text-[11px] font-semibold text-[#4A0E1A] truncate">{f.original_name}</div>
                              <div className="text-[10px] text-[#6B5449] uppercase">
                                {f.doc_type} · {((f.size || 0) / 1024).toFixed(0)} KB
                              </div>
                            </div>
                            {f.url && (
                              <a
                                href={f.url}
                                target="_blank"
                                rel="noreferrer"
                                className="inline-flex items-center gap-1 rounded-lg bg-[#4A0E1A] text-[#EBCB8B] px-2.5 py-1 text-[10px] font-bold shrink-0"
                              >
                                <ExternalLink className="w-3 h-3" />
                                Open
                              </a>
                            )}
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              )}

              {/* Voice Recordings */}
              {(selectedLead.audio_notes || []).length > 0 && (
                <div className="space-y-2.5">
                  <h4 className="text-xs font-bold uppercase tracking-wider text-[#4A0E1A] flex items-center gap-1.5">
                    <FileAudio className="w-3.5 h-3.5 text-[#8B1E2D]" />
                    Voice Recordings ({selectedLead.audio_notes.length})
                  </h4>
                  <div className="space-y-2.5">
                    {selectedLead.audio_notes.map((a: any, i: number) => (
                      <div key={a.id} className="rounded-xl bg-[#FAF6EE] border border-[#EAE0CC] p-3 space-y-2">
                        <div className="flex items-center justify-between text-xs font-semibold text-[#4A0E1A]">
                          <span>Voice Note #{i + 1} ({Number(a.duration_sec).toFixed(1)}s)</span>
                          <span className="font-mono text-[10px] uppercase text-[#9E6B1E]">{a.status}</span>
                        </div>
                        {a.url && <audio src={a.url} controls className="w-full h-9" />}
                        {a.transcript && (
                          <p className="text-[11px] text-[#4A2E22] bg-white rounded-lg p-2.5 border border-[#EAE0CC]">
                            {a.transcript}
                          </p>
                        )}
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Written Notes */}
              {selectedLead.written_notes && (
                <div className="rounded-xl bg-[#FAF6EE] border border-[#EAE0CC] p-3.5 text-xs">
                  <div className="text-[10px] font-bold uppercase text-[#9E6B1E] mb-1">Written Notes</div>
                  <p className="leading-relaxed whitespace-pre-wrap">{selectedLead.written_notes}</p>
                </div>
              )}

              {/* Separated Third-Party / Issuer Entities */}
              {(selectedLead.related_entities || []).length > 0 && (
                <div className="rounded-xl bg-blue-50 border border-blue-200 p-3.5 text-xs space-y-1">
                  <div className="font-bold text-blue-900 flex items-center gap-1.5 text-[11px]">
                    <ShieldAlert className="w-3.5 h-3.5" />
                    Separated Issuer / Third-Party Entities
                  </div>
                  {selectedLead.related_entities.map((reItem: any, idx: number) => (
                    <div key={idx} className="text-blue-800">
                      <strong className="uppercase">{reItem.type}:</strong> {reItem.value}
                    </div>
                  ))}
                </div>
              )}

              {/* Internal Notes */}
              <div>
                <label className="block text-[10px] font-bold uppercase tracking-wider text-[#9E6B1E] mb-1">
                  Internal Admin Notes
                </label>
                <textarea
                  rows={3}
                  value={drawerEdits.internal_notes || ''}
                  onChange={(e) => setDrawerEdits((p) => ({ ...p, internal_notes: e.target.value }))}
                  placeholder="Add follow-up notes or comments..."
                  className="w-full rounded-xl border border-[#D8C3A5] bg-white p-3 text-xs"
                />
              </div>

              {/* Activity Timeline */}
              {(selectedLead.activities || []).length > 0 && (
                <div className="space-y-2">
                  <h4 className="text-xs font-bold uppercase tracking-wider text-[#4A0E1A]">
                    Activity &amp; Audit History
                  </h4>
                  <div className="space-y-1.5 border-l-2 border-[#C9A24B]/50 pl-3.5">
                    {selectedLead.activities.map((act: any) => (
                      <div key={act.id} className="text-[11px]">
                        <span className="font-bold text-[#4A0E1A]">{act.action}</span>{' '}
                        <span className="text-[#6B5449]">by {act.actor}</span>{' '}
                        <span className="text-[#9E6B1E] font-mono text-[10px]">
                          {new Date(act.created_at).toLocaleString()}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* Sidebar Sticky Footer */}
            <div className="px-5 sm:px-6 py-3.5 bg-[#FAF6EE] border-t border-[#EAE0CC] flex flex-wrap items-center justify-between gap-3 shrink-0">
              <button
                type="button"
                onClick={() => handleDelete(selectedLead.id, selectedLead.ref_id)}
                className="inline-flex items-center gap-1.5 rounded-xl border border-red-200 text-red-700 hover:bg-red-50 px-3.5 py-2 text-xs font-semibold cursor-pointer"
              >
                <Trash2 className="w-3.5 h-3.5" />
                Archive Lead
              </button>
              <button
                type="button"
                onClick={handleSaveDrawerChanges}
                disabled={savingDrawer}
                className="inline-flex items-center gap-1.5 rounded-xl bg-[#4A0E1A] text-[#EBCB8B] hover:bg-[#6B1426] px-5 py-2 text-xs font-bold cursor-pointer"
              >
                {savingDrawer ? <Loader2 className="w-3.5 h-3.5 animate-spin" /> : <Save className="w-3.5 h-3.5" />}
                Save Changes
              </button>
            </div>
          </aside>
        </div>
      )}
    </div>
  );
};
