import React, { useCallback, useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import {
  AlertTriangle,
  ArrowRight,
  Camera,
  Check,
  CheckCircle2,
  ClipboardPaste,
  Copy,
  Download,
  Eye,
  EyeOff,
  FileAudio,
  FileText,
  KeyRound,
  Loader2,
  Lock,
  Mail,
  MessageCircle,
  Mic,
  RefreshCw,
  ShieldAlert,
  ShieldCheck,
  Sparkles,
  Square,
  Trash2,
  Upload,
} from 'lucide-react';
import {
  clearLeadPortalToken,
  getLeadPortalToken,
  leadApi,
  setLeadPortalToken,
} from '../services/api';
import { useSiteData } from '../context/SiteDataContext';
import { WheatDivider } from '../components/Ornaments';

type FlowStep = 'intake' | 'processing' | 'verify' | 'confirmed';

interface LocalAudioItem {
  id: string;
  file: File;
  url: string;
  durationSec: number;
}

const MAX_FILES = 10;
const MAX_AUDIOS = 10;
const MAX_FILE_BYTES = 15 * 1024 * 1024;
const ALLOWED_EXT = /\.(jpg|jpeg|png|webp|heic|tiff|tif|pdf)$/i;

const FIELD_LABELS: Record<string, string> = {
  company_name: 'Company / Organization',
  contact_person_name: 'Contact Person Name',
  designation: 'Designation',
  department: 'Department',
  primary_phone: 'Primary Phone',
  primary_email: 'Corporate Email',
  website: 'Website',
  gst_number: 'GSTIN',
  pan: 'PAN',
  quantity: 'Quantity',
  grade_spec: 'Grade / Specification',
  incoterm: 'Incoterm',
  destination: 'Destination Port / City',
};

function confidenceBadge(conf: number, vstatus?: string) {
  if (vstatus === 'fail' || conf < 0.6) {
    return {
      cls: 'bg-red-50 text-red-800 border-red-200',
      label: `${Math.round(conf * 100)}% · Needs Edit`,
    };
  }
  if (conf >= 0.95) {
    return {
      cls: 'bg-emerald-50 text-emerald-800 border-emerald-200',
      label: `${Math.round(conf * 100)}% · Verified`,
    };
  }
  return {
    cls: 'bg-amber-50 text-amber-800 border-amber-200',
    label: `${Math.round(conf * 100)}% · Review`,
  };
}

function chooseAudioMime(): string {
  const candidates = ['audio/webm;codecs=opus', 'audio/webm', 'audio/mp4', 'audio/ogg;codecs=opus', 'audio/ogg'];
  if (typeof MediaRecorder === 'undefined') return 'audio/webm';
  for (const m of candidates) {
    if (MediaRecorder.isTypeSupported(m)) return m;
  }
  return '';
}

export const LeadIntakePage: React.FC<{ onToast: (msg: string) => void }> = ({ onToast }) => {
  const { brochurePages } = useSiteData();
  const brochureUrl = (
    brochurePages.find((b) => b.pdfUrl)?.pdfUrl || '/api/v1/cms/brochure/download/'
  ).replace(/^https?:\/\/(127\.0\.0\.1|localhost)(:\d+)?/i, '');

  // Passcode session state
  const [authChecking, setAuthChecking] = useState(true);
  const [unlocked, setUnlocked] = useState(false);
  const [portalLabel, setPortalLabel] = useState('Commercial Lead Portal');
  const [passcodeHint, setPasscodeHint] = useState('');
  const [passcodeInput, setPasscodeInput] = useState('');
  const [showPasscode, setShowPasscode] = useState(false);
  const [authError, setAuthError] = useState('');
  const [unlocking, setUnlocking] = useState(false);

  // Flow state
  const [flowStep, setFlowStep] = useState<FlowStep>('intake');
  const [files, setFiles] = useState<File[]>([]);
  const [audios, setAudios] = useState<LocalAudioItem[]>([]);
  const [repName, setRepName] = useState('');
  const [writtenNotes, setWrittenNotes] = useState('');
  const [dragActive, setDragActive] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  // Voice recording state (fixes 0.0s / SKIPPED bug)
  const [recording, setRecording] = useState(false);
  const [recSeconds, setRecSeconds] = useState(0);
  const recorderRef = useRef<MediaRecorder | null>(null);
  const streamRef = useRef<MediaStream | null>(null);
  const chunksRef = useRef<Blob[]>([]);
  const timerRef = useRef<number | null>(null);
  const recStartRef = useRef<number>(0);

  // Pipeline & verification state
  const [leadId, setLeadId] = useState<string | null>(null);
  const [statusData, setStatusData] = useState<{
    status: string;
    current_stage: string;
    progress_pct: number;
    overall_confidence: number;
    ref_id?: string;
    error_message?: string;
  }>({ status: 'PROCESSING', current_stage: 'Uploading', progress_pct: 8, overall_confidence: 0 });
  const [leadData, setLeadData] = useState<any>(null);
  const [editValues, setEditValues] = useState<Record<string, string>>({});
  const [addedFields, setAddedFields] = useState<string[]>([]);
  const [reviewAck, setReviewAck] = useState(false);
  const [savingEdits, setSavingEdits] = useState(false);
  const [confirming, setConfirming] = useState(false);
  const [copiedRef, setCopiedRef] = useState(false);

  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const cameraInputRef = useRef<HTMLInputElement | null>(null);
  const audioInputRef = useRef<HTMLInputElement | null>(null);

  // Check portal auth status
  useEffect(() => {
    let active = true;
    (async () => {
      try {
        const res = await leadApi.authStatus();
        if (!active) return;
        const d = res?.data;
        if (d) {
          setPortalLabel(d.portal_label || 'Commercial Lead Portal');
          setPasscodeHint(d.hint || '');
          setUnlocked(Boolean(d.authenticated || !d.require_passcode));
        }
      } catch {
        if (active && getLeadPortalToken()) {
          clearLeadPortalToken();
        }
      } finally {
        if (active) setAuthChecking(false);
      }
    })();
    return () => {
      active = false;
    };
  }, []);

  // Cleanup recorder stream on unmount
  useEffect(() => {
    return () => {
      if (timerRef.current) window.clearInterval(timerRef.current);
      streamRef.current?.getTracks().forEach((t) => t.stop());
    };
  }, []);

  const handleAddFiles = useCallback(
    (incoming: FileList | File[]) => {
      const list = Array.from(incoming);
      const valid: File[] = [];
      for (const f of list) {
        if (!ALLOWED_EXT.test(f.name) && !f.type.startsWith('image/') && f.type !== 'application/pdf') {
          onToast(`Unsupported file: ${f.name}`);
          continue;
        }
        if (f.size > MAX_FILE_BYTES) {
          onToast(`${f.name} exceeds 15MB limit.`);
          continue;
        }
        valid.push(f);
      }
      setFiles((prev) => {
        const merged = [...prev, ...valid];
        if (merged.length > MAX_FILES) {
          onToast(`Maximum ${MAX_FILES} files allowed.`);
          return merged.slice(0, MAX_FILES);
        }
        return merged;
      });
    },
    [onToast],
  );

  // Global clipboard paste support (Ctrl+V)
  useEffect(() => {
    if (!unlocked || flowStep !== 'intake') return;
    const onPaste = (e: ClipboardEvent) => {
      const items = e.clipboardData?.items;
      if (!items) return;
      const pasted: File[] = [];
      for (const item of Array.from(items)) {
        if (item.kind === 'file') {
          const file = item.getAsFile();
          if (file) pasted.push(file);
        }
      }
      if (pasted.length > 0) {
        handleAddFiles(pasted);
        onToast(`Pasted ${pasted.length} file(s) from clipboard.`);
      }
    };
    window.addEventListener('paste', onPaste);
    return () => window.removeEventListener('paste', onPaste);
  }, [unlocked, flowStep, handleAddFiles, onToast]);

  // Poll extraction pipeline status
  useEffect(() => {
    if (flowStep !== 'processing' || !leadId) return;
    const interval = window.setInterval(async () => {
      try {
        const res = await leadApi.getLeadStatus(leadId);
        const s = res?.data;
        if (!s) return;
        setStatusData(s);
        if (s.status === 'EXTRACTED_VERIFIED' || s.status === 'NEEDS_REVIEW' || s.status === 'CONFIRMED') {
          window.clearInterval(interval);
          const detail = await leadApi.getLead(leadId);
          if (detail?.data) {
            setLeadData(detail.data);
            hydrateEdits(detail.data);
            setFlowStep('verify');
          }
        } else if (s.status === 'FAILED') {
          window.clearInterval(interval);
          onToast(s.error_message || 'Extraction failed. Please retry.');
        }
      } catch {
        // keep polling quietly
      }
    }, 900);
    return () => window.clearInterval(interval);
  }, [flowStep, leadId, onToast]);

  const hydrateEdits = (d: any) => {
    setEditValues({
      company_name: d.company_name || '',
      contact_person_name: d.contact_person_name || '',
      designation: d.designation || '',
      primary_phone: d.primary_phone || '',
      primary_email: d.primary_email || '',
      website: d.website || '',
      gst_number: d.gst_number || '',
      pan: d.pan || '',
      quantity: d.quantity || '',
      grade_spec: d.grade_spec || '',
      incoterm: d.incoterm || '',
      destination: d.destination || '',
    });
  };

  const handleUnlock = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!passcodeInput.trim()) return;
    setUnlocking(true);
    setAuthError('');
    try {
      const res = await leadApi.verifyPasscode(passcodeInput.trim());
      if (res?.data?.token) {
        setLeadPortalToken(res.data.token);
        setUnlocked(true);
        setPasscodeInput('');
        onToast('Portal unlocked.');
      }
    } catch (err: any) {
      setAuthError(err?.message || 'Incorrect passcode.');
    } finally {
      setUnlocking(false);
    }
  };

  const handleLock = () => {
    clearLeadPortalToken();
    setUnlocked(false);
    setFlowStep('intake');
    setLeadData(null);
    setLeadId(null);
  };

  const startRecording = async () => {
    if (audios.length >= MAX_AUDIOS) {
      onToast(`Maximum ${MAX_AUDIOS} voice notes allowed.`);
      return;
    }
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      streamRef.current = stream;
      const mimeType = chooseAudioMime();
      const recorder = mimeType ? new MediaRecorder(stream, { mimeType }) : new MediaRecorder(stream);
      chunksRef.current = [];
      recStartRef.current = Date.now();
      setRecSeconds(0);
      recorder.ondataavailable = (ev) => {
        if (ev.data && ev.data.size > 0) chunksRef.current.push(ev.data);
      };
      recorder.onstop = () => {
        const elapsedSec = Math.max(0.1, (Date.now() - recStartRef.current) / 1000);
        const finalMime = recorder.mimeType || mimeType || 'audio/webm';
        const blob = new Blob(chunksRef.current, { type: finalMime });
        stream.getTracks().forEach((t) => t.stop());
        if (blob.size < 250 || elapsedSec < 0.4) {
          onToast('Recording was too short or silent. Please record again.');
          return;
        }
        const ext = finalMime.includes('mp4') ? 'm4a' : finalMime.includes('ogg') ? 'ogg' : 'webm';
        const file = new File([blob], `voice-note-${Date.now()}.${ext}`, { type: finalMime });
        setAudios((prev) => [
          ...prev,
          { id: `${Date.now()}`, file, url: URL.createObjectURL(blob), durationSec: Number(elapsedSec.toFixed(1)) },
        ]);
      };
      recorderRef.current = recorder;
      recorder.start(250);
      setRecording(true);
      timerRef.current = window.setInterval(() => {
        setRecSeconds((s) => s + 1);
      }, 1000);
    } catch {
      onToast('Microphone access denied or unavailable.');
    }
  };

  const stopRecording = () => {
    if (timerRef.current) {
      window.clearInterval(timerRef.current);
      timerRef.current = null;
    }
    if (recorderRef.current && recorderRef.current.state !== 'inactive') {
      recorderRef.current.stop();
    }
    setRecording(false);
  };

  const handleSubmitLead = async () => {
    if (files.length === 0 && audios.length === 0 && !writtenNotes.trim()) {
      onToast('Upload at least one file, record a voice note, or add written notes.');
      return;
    }
    setSubmitting(true);
    try {
      const fd = new FormData();
      fd.append('rep_name', repName.trim());
      fd.append('written_notes', writtenNotes.trim());
      files.forEach((f) => fd.append('files', f));
      audios.forEach((a) => {
        fd.append('audio', a.file);
        fd.append('audio_durations', String(a.durationSec));
      });
      const res = await leadApi.uploadLead(fd);
      if (res?.data?.lead_id) {
        setLeadId(res.data.lead_id);
        setStatusData({
          status: 'PROCESSING',
          current_stage: res.data.current_stage || 'Uploading',
          progress_pct: res.data.progress_pct || 10,
          overall_confidence: 0,
          ref_id: res.data.ref_id,
        });
        setReviewAck(false);
        setFlowStep('processing');
      }
    } catch (err: any) {
      onToast(err?.message || 'Could not submit lead.');
    } finally {
      setSubmitting(false);
    }
  };

  const handleSaveFieldEdits = async () => {
    if (!leadId) return;
    setSavingEdits(true);
    try {
      const res = await leadApi.patchLeadFields(leadId, editValues);
      if (res?.data) {
        setLeadData(res.data);
        hydrateEdits(res.data);
        onToast('Details updated & human-verified.');
      }
    } catch (err: any) {
      onToast(err?.message || 'Failed to save edits.');
    } finally {
      setSavingEdits(false);
    }
  };

  const handleConfirmLead = async () => {
    if (!leadId) return;
    setConfirming(true);
    try {
      await leadApi.patchLeadFields(leadId, editValues);
      const res = await leadApi.confirmLead(leadId, repName.trim() || 'portal_rep');
      if (res?.data) {
        setLeadData(res.data);
        setFlowStep('confirmed');
        onToast(`Lead ${res.data.ref_id} confirmed and saved!`);
      }
    } catch (err: any) {
      onToast(err?.message || 'Confirmation blocked — please check flagged fields.');
    } finally {
      setConfirming(false);
    }
  };

  const handleReset = () => {
    setFiles([]);
    setAudios([]);
    setWrittenNotes('');
    setLeadData(null);
    setLeadId(null);
    setReviewAck(false);
    setAddedFields([]);
    setFlowStep('intake');
  };

  if (authChecking) {
    return (
      <div className="min-h-[70vh] bg-parchment flex items-center justify-center">
        <Loader2 className="w-8 h-8 animate-spin text-[#4A0E1A]" />
      </div>
    );
  }

  // ==================== PASSCODE GATE ====================
  if (!unlocked) {
    return (
      <div className="min-h-[82vh] bg-gradient-to-br from-[#FFFDF7] via-[#FAF2DF] to-[#F2E3C4] flex items-center justify-center px-4 py-14 relative overflow-hidden">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-24 -left-24 w-80 h-80 rounded-full bg-[#C9A24B]/18 blur-3xl"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-24 -right-24 w-96 h-96 rounded-full bg-[#4A0E1A]/10 blur-3xl"
        />

        <motion.div
          initial={{ opacity: 0, y: 22, scale: 0.97 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
          className="relative z-10 w-full max-w-md rounded-3xl bg-[#FFFDF8] border border-[#C9A24B]/65 shadow-[0_28px_64px_-22px_rgba(74,14,26,0.28)] overflow-hidden"
        >
          <div className="bg-gradient-to-r from-[#4A0E1A] via-[#6B1426] to-[#4A0E1A] px-7 py-6 text-center text-[#FBF5E8]">
            <div className="w-14 h-14 mx-auto rounded-2xl bg-[#EBCB8B]/15 border border-[#EBCB8B]/50 flex items-center justify-center mb-3">
              <KeyRound className="w-7 h-7 text-[#EBCB8B]" />
            </div>
            <p className="text-[10.5px] font-bold uppercase tracking-[0.24em] text-[#EBCB8B]">
              Restricted Access · Staff Only
            </p>
            <h1 className="font-serif-royal text-3xl font-semibold mt-1">{portalLabel}</h1>
          </div>

          <form onSubmit={handleUnlock} className="p-7 space-y-5">
            <p className="text-xs sm:text-sm text-[#4A2E22]/85 text-center leading-relaxed">
              Enter the portal passcode configured by SuperAdmin to access the Commercial Lead Intake
              &amp; Document-AI extraction desk.
            </p>

            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-[#4A0E1A] mb-1.5">
                Portal Passcode
              </label>
              <div className="relative">
                <input
                  type={showPasscode ? 'text' : 'password'}
                  value={passcodeInput}
                  onChange={(e) => setPasscodeInput(e.target.value)}
                  placeholder="Enter passcode"
                  autoFocus
                  className="w-full rounded-xl border border-[#C9A24B]/65 bg-[#FAF6EE] pl-4 pr-11 py-3 text-sm text-[#2E0710] focus:outline-none focus:border-[#4A0E1A] focus:ring-2 focus:ring-[#C9A24B]/30"
                />
                <button
                  type="button"
                  onClick={() => setShowPasscode((p) => !p)}
                  aria-label={showPasscode ? 'Hide passcode' : 'Show passcode'}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-[#6B1426]/70 hover:text-[#4A0E1A] cursor-pointer"
                >
                  {showPasscode ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
              {passcodeHint && (
                <p className="mt-1.5 text-[11px] text-[#8B6A42]">Hint: {passcodeHint}</p>
              )}
              {authError && (
                <p className="mt-2 text-xs font-semibold text-red-700 flex items-center gap-1.5">
                  <AlertTriangle className="w-3.5 h-3.5 shrink-0" />
                  {authError}
                </p>
              )}
            </div>

            <button
              type="submit"
              disabled={unlocking || !passcodeInput.trim()}
              className="btn-gold w-full rounded-full py-3.5 text-sm font-bold inline-flex items-center justify-center gap-2 disabled:opacity-55 cursor-pointer"
            >
              {unlocking ? <Loader2 className="w-4 h-4 animate-spin" /> : <Lock className="w-4 h-4" />}
              <span>{unlocking ? 'Verifying...' : 'Unlock Lead Portal'}</span>
            </button>
          </form>
        </motion.div>
      </div>
    );
  }

  const fieldMetaMap: Record<string, any> = {};
  (leadData?.fields || []).forEach((f: any) => {
    fieldMetaMap[f.field_name] = f;
  });
  const needsReviewFlag =
    leadData?.status === 'NEEDS_REVIEW' ||
    (leadData?.fields || []).some((f: any) => f.confidence < 0.95 || f.validator_status === 'fail');

  return (
    <div className="min-h-screen bg-gradient-to-b from-[#FFFDF7] via-[#FAF2DF] to-[#F4E6C9] py-8 sm:py-12 overflow-x-clip">
      <div className="w-[90%] max-w-4xl mx-auto space-y-7">
        {/* Session Pill Bar */}
        <div className="flex flex-wrap items-center justify-between gap-3 rounded-full bg-[#FFFDF8] border border-[#C9A24B]/55 px-5 py-2 shadow-sm">
          <div className="flex items-center gap-2 text-xs font-semibold text-[#4A0E1A]">
            <span className="w-2 h-2 rounded-full bg-emerald-600 animate-pulse" />
            <span>Session: {repName || portalLabel}</span>
          </div>
          <button
            type="button"
            onClick={handleLock}
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#6B1426] hover:text-[#4A0E1A] cursor-pointer"
          >
            <Lock className="w-3.5 h-3.5" />
            <span>Lock Portal</span>
          </button>
        </div>

        {/* Hero Heading */}
        <div className="text-center space-y-3">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-[#4A0E1A]/8 border border-[#4A0E1A]/20 px-3.5 py-1 text-[10.5px] font-bold uppercase tracking-[0.22em] text-[#4A0E1A]">
            <Sparkles className="w-3.5 h-3.5 text-[#9E6B1E]" />
            Commercial Lead &amp; Inquiry Intake
          </span>
          <h1 className="font-serif-royal font-semibold text-3xl sm:text-5xl text-[#4A0E1A]">
            Share Your Commercial Lead
          </h1>
          <p className="text-xs sm:text-sm text-[#4A2E22]/85 max-w-2xl mx-auto leading-relaxed">
            Upload business cards, brochures, certificates, QR codes, or record multilingual voice
            briefings. Every extracted value is linked to source evidence and requires human
            confirmation before saving.
          </p>
          <WheatDivider className="pt-1" />

          {/* 3-Step Indicator */}
          <div className="pt-3 flex flex-wrap items-center justify-center gap-2.5 sm:gap-4">
            {[
              { n: 'STEP 1', label: 'Upload Cards', active: flowStep === 'intake' },
              { n: 'STEP 2', label: 'Voice Briefing', active: flowStep === 'intake' },
              { n: 'STEP 3', label: 'Verify & Save', active: flowStep === 'verify' || flowStep === 'confirmed' },
            ].map((s) => (
              <div
                key={s.n}
                className={`rounded-xl px-4 py-2 border text-center transition-all ${
                  s.active
                    ? 'bg-[#FFFDF8] border-[#C9A24B] shadow-sm text-[#4A0E1A]'
                    : 'bg-white/55 border-[#C9A24B]/30 text-[#6B4A35]/75'
                }`}
              >
                <div className="text-[9.5px] font-mono font-bold tracking-widest text-[#9E6B1E]">{s.n}</div>
                <div className="text-xs font-semibold mt-0.5">{s.label}</div>
              </div>
            ))}
          </div>
        </div>

        <AnimatePresence mode="wait">
          {/* ==================== INTAKE FORM ==================== */}
          {flowStep === 'intake' && (
            <motion.div
              key="intake"
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.4 }}
              className="space-y-6"
            >
              {/* Card 1: Upload Documents */}
              <div className="rounded-3xl bg-[#FFFDF8] border border-[#C9A24B]/55 shadow-[0_18px_40px_-20px_rgba(74,14,26,0.2)] p-5 sm:p-7 space-y-4">
                <div className="flex items-center gap-3">
                  <span className="w-7 h-7 rounded-lg bg-[#4A0E1A] text-[#EBCB8B] text-xs font-bold flex items-center justify-center">
                    1
                  </span>
                  <h2 className="font-serif-royal text-xl sm:text-2xl font-semibold text-[#4A0E1A]">
                    Upload Documents, Business Cards &amp; QR Codes
                  </h2>
                </div>

                <div
                  onDragOver={(e) => {
                    e.preventDefault();
                    setDragActive(true);
                  }}
                  onDragLeave={() => setDragActive(false)}
                  onDrop={(e) => {
                    e.preventDefault();
                    setDragActive(false);
                    if (e.dataTransfer.files) handleAddFiles(e.dataTransfer.files);
                  }}
                  className={`rounded-2xl border-2 border-dashed p-7 sm:p-9 text-center transition-all ${
                    dragActive
                      ? 'border-[#4A0E1A] bg-[#FAF2DF]'
                      : 'border-[#C9A24B]/65 bg-[#FAF6EE]/65 hover:border-[#6B1426]'
                  }`}
                >
                  <div className="w-12 h-12 mx-auto rounded-2xl bg-[#4A0E1A]/10 text-[#4A0E1A] flex items-center justify-center mb-3">
                    <Upload className="w-6 h-6" />
                  </div>
                  <p className="font-semibold text-sm sm:text-base text-[#4A0E1A]">
                    Drop business cards, brochures, certificates, or flyers here
                  </p>
                  <p className="text-xs text-[#6B4A35] mt-1">
                    or{' '}
                    <button
                      type="button"
                      onClick={() => fileInputRef.current?.click()}
                      className="font-bold text-[#8B1E2D] underline underline-offset-2 cursor-pointer"
                    >
                      browse files
                    </button>{' '}
                    from your device
                  </p>
                  <div className="mt-4 flex flex-wrap items-center justify-center gap-2.5">
                    <button
                      type="button"
                      onClick={() => cameraInputRef.current?.click()}
                      className="inline-flex items-center gap-1.5 rounded-full bg-[#FFFDF8] border border-[#C9A24B]/65 px-4 py-1.5 text-xs font-semibold text-[#4A0E1A] hover:bg-[#F7EDD9] cursor-pointer"
                    >
                      <Camera className="w-3.5 h-3.5 text-[#8B1E2D]" />
                      Take Card Photo
                    </button>
                    <button
                      type="button"
                      onClick={() => onToast('Press Ctrl+V (or Cmd+V) to paste an image from clipboard.')}
                      className="inline-flex items-center gap-1.5 rounded-full bg-[#FFFDF8] border border-[#C9A24B]/65 px-4 py-1.5 text-xs font-semibold text-[#4A0E1A] hover:bg-[#F7EDD9] cursor-pointer"
                    >
                      <ClipboardPaste className="w-3.5 h-3.5 text-[#8B1E2D]" />
                      Paste (Ctrl+V)
                    </button>
                  </div>
                  <p className="mt-3 text-[11px] font-mono text-[#7B6048]">
                    JPG, PNG, WEBP, PDF, HEIC, TIFF · Up to 15 MB per file · Max {MAX_FILES} files
                  </p>
                  <input
                    ref={fileInputRef}
                    type="file"
                    multiple
                    accept=".jpg,.jpeg,.png,.webp,.heic,.tiff,.tif,.pdf"
                    className="hidden"
                    onChange={(e) => e.target.files && handleAddFiles(e.target.files)}
                  />
                  <input
                    ref={cameraInputRef}
                    type="file"
                    accept="image/*"
                    capture="environment"
                    className="hidden"
                    onChange={(e) => e.target.files && handleAddFiles(e.target.files)}
                  />
                </div>

                {files.length > 0 && (
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                    {files.map((f, idx) => (
                      <div
                        key={`${f.name}-${idx}`}
                        className="flex items-center justify-between gap-3 rounded-xl border border-[#C9A24B]/45 bg-[#FAF6EE] px-3.5 py-2.5"
                      >
                        <div className="flex items-center gap-2.5 min-w-0">
                          <FileText className="w-4 h-4 text-[#8B1E2D] shrink-0" />
                          <div className="min-w-0">
                            <p className="text-xs font-semibold text-[#4A0E1A] truncate">{f.name}</p>
                            <p className="text-[10px] text-[#7B6048]">
                              {(f.size / 1024 / 1024).toFixed(2)} MB
                            </p>
                          </div>
                        </div>
                        <button
                          type="button"
                          onClick={() => setFiles((prev) => prev.filter((_, i) => i !== idx))}
                          className="text-red-700 hover:bg-red-50 p-1.5 rounded-lg cursor-pointer"
                          aria-label={`Remove ${f.name}`}
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              {/* Card 2: Voice Briefing */}
              <div className="rounded-3xl bg-[#FFFDF8] border border-[#C9A24B]/55 shadow-[0_18px_40px_-20px_rgba(74,14,26,0.2)] p-5 sm:p-7 space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div className="flex items-center gap-3">
                    <span className="w-7 h-7 rounded-lg bg-[#4A0E1A] text-[#EBCB8B] text-xs font-bold flex items-center justify-center">
                      2
                    </span>
                    <div>
                      <h2 className="font-serif-royal text-xl sm:text-2xl font-semibold text-[#4A0E1A]">
                        Voice Briefing &amp; Audio Notes
                      </h2>
                      <p className="text-[11px] text-[#7B6048]">
                        English, Hindi, Gujarati &amp; mixed speech ({audios.length}/{MAX_AUDIOS})
                      </p>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => audioInputRef.current?.click()}
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#6B1426] hover:text-[#4A0E1A] cursor-pointer"
                  >
                    <Upload className="w-3.5 h-3.5" />
                    Upload Audio
                  </button>
                  <input
                    ref={audioInputRef}
                    type="file"
                    accept="audio/*"
                    multiple
                    className="hidden"
                    onChange={(e) => {
                      const list = Array.from(e.target.files || []);
                      list.forEach((f) => {
                        setAudios((prev) =>
                          prev.length >= MAX_AUDIOS
                            ? prev
                            : [...prev, { id: `${Date.now()}-${f.name}`, file: f, url: URL.createObjectURL(f), durationSec: 1.0 }],
                        );
                      });
                    }}
                  />
                </div>

                <div className="rounded-2xl border border-[#C9A24B]/45 bg-[#FAF6EE] p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <div className="flex items-center gap-3">
                    <div
                      className={`w-10 h-10 rounded-xl flex items-center justify-center ${
                        recording ? 'bg-red-100 text-red-700 animate-pulse' : 'bg-[#4A0E1A]/10 text-[#4A0E1A]'
                      }`}
                    >
                      <Mic className="w-5 h-5" />
                    </div>
                    <div>
                      <p className="text-xs font-bold text-[#4A0E1A]">
                        {recording ? `Recording… ${recSeconds}s` : 'Speak directly into your microphone'}
                      </p>
                      <p className="text-[11px] text-[#6B4A35]">
                        Duration is verified live before upload to prevent empty/skipped audio.
                      </p>
                    </div>
                  </div>
                  {recording ? (
                    <button
                      type="button"
                      onClick={stopRecording}
                      className="inline-flex items-center justify-center gap-2 rounded-full bg-red-700 text-white px-5 py-2.5 text-xs font-bold shadow-md hover:bg-red-800 cursor-pointer shrink-0"
                    >
                      <Square className="w-3.5 h-3.5 fill-current" />
                      Stop ({recSeconds}s)
                    </button>
                  ) : (
                    <button
                      type="button"
                      onClick={startRecording}
                      className="inline-flex items-center justify-center gap-2 rounded-full bg-[#4A0E1A] text-[#EBCB8B] border border-[#C9A24B]/55 px-5 py-2.5 text-xs font-bold shadow-md hover:bg-[#6B1426] cursor-pointer shrink-0"
                    >
                      <Mic className="w-3.5 h-3.5" />
                      Record Voice Note
                    </button>
                  )}
                </div>

                {audios.length > 0 && (
                  <div className="space-y-2.5">
                    {audios.map((a, idx) => (
                      <div
                        key={a.id}
                        className="rounded-xl border border-[#C9A24B]/45 bg-[#FAF6EE] p-3 flex flex-col sm:flex-row sm:items-center gap-3"
                      >
                        <div className="flex items-center gap-2 min-w-[140px]">
                          <FileAudio className="w-4 h-4 text-[#8B1E2D]" />
                          <span className="text-xs font-semibold text-[#4A0E1A]">
                            Voice Note #{idx + 1} ({a.durationSec}s)
                          </span>
                        </div>
                        <audio src={a.url} controls className="h-8 flex-1 w-full" />
                        <button
                          type="button"
                          onClick={() => setAudios((prev) => prev.filter((item) => item.id !== a.id))}
                          className="text-red-700 hover:bg-red-50 p-1.5 rounded-lg cursor-pointer self-end sm:self-center"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              {/* Card 3: Written Briefing */}
              <div className="rounded-3xl bg-[#FFFDF8] border border-[#C9A24B]/55 shadow-[0_18px_40px_-20px_rgba(74,14,26,0.2)] p-5 sm:p-7 space-y-4">
                <div className="flex items-center gap-3">
                  <span className="w-7 h-7 rounded-lg bg-[#4A0E1A] text-[#EBCB8B] text-xs font-bold flex items-center justify-center">
                    3
                  </span>
                  <h2 className="font-serif-royal text-xl sm:text-2xl font-semibold text-[#4A0E1A]">
                    Written Briefing &amp; Commercial Context
                  </h2>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 items-end">
                  <div>
                    <label className="block text-[11px] font-bold uppercase tracking-wider text-[#4A0E1A] mb-1.5">
                      Your Name / Representative (Optional)
                    </label>
                    <input
                      type="text"
                      value={repName}
                      onChange={(e) => setRepName(e.target.value)}
                      placeholder="e.g. Sales Representative Name"
                      className="w-full rounded-xl border border-[#C9A24B]/60 bg-[#FAF6EE] px-3.5 py-2.5 text-sm text-[#2E0710] focus:outline-none focus:border-[#4A0E1A]"
                    />
                  </div>
                  <p className="text-[11px] text-[#6B4A35] leading-relaxed">
                    Include product quantities, target grade/specs, Incoterms (FOB/CIF), or follow-up
                    timeline. Contact data is processed to respond to your inquiry.
                  </p>
                </div>

                <div>
                  <div className="flex items-center justify-between mb-1.5">
                    <label className="text-[11px] font-bold uppercase tracking-wider text-[#4A0E1A]">
                      Commercial Notes &amp; Specifications
                    </label>
                    <span className="text-[11px] font-mono text-[#7B6048]">
                      {writtenNotes.length} / 2000 chars
                    </span>
                  </div>
                  <textarea
                    rows={4}
                    maxLength={2000}
                    value={writtenNotes}
                    onChange={(e) => setWrittenNotes(e.target.value)}
                    placeholder="Enter commercial details (e.g. Met at trade expo, interested in 500 kg monthly supply, CIF quote required...)"
                    className="w-full rounded-xl border border-[#C9A24B]/60 bg-[#FAF6EE] p-3.5 text-sm text-[#2E0710] focus:outline-none focus:border-[#4A0E1A]"
                  />
                </div>
              </div>

              {/* Submit Banner */}
              <div className="rounded-3xl bg-gradient-to-r from-[#4A0E1A] via-[#6B1426] to-[#4A0E1A] border border-[#C9A24B]/55 px-6 py-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-[#FBF5E8] shadow-xl">
                <div>
                  <p className="font-serif-royal text-xl font-semibold text-[#F7E3B5]">
                    Ready to Submit Lead?
                  </p>
                  <p className="text-xs text-[#F7EDD9]/80 mt-0.5">
                    {files.length} card/documents · {audios.length} voice briefings
                  </p>
                </div>
                <button
                  type="button"
                  onClick={handleSubmitLead}
                  disabled={submitting}
                  className="btn-gold rounded-full px-7 py-3 text-sm font-bold inline-flex items-center justify-center gap-2 cursor-pointer disabled:opacity-60"
                >
                  {submitting ? (
                    <Loader2 className="w-4 h-4 animate-spin" />
                  ) : (
                    <ArrowRight className="w-4 h-4" />
                  )}
                  <span>{submitting ? 'Submitting…' : 'Submit Lead for Extraction'}</span>
                </button>
              </div>
            </motion.div>
          )}

          {/* ==================== PROCESSING SCREEN ==================== */}
          {flowStep === 'processing' && (
            <motion.div
              key="processing"
              initial={{ opacity: 0, scale: 0.97 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0 }}
              className="rounded-3xl bg-[#FFFDF8] border border-[#C9A24B]/65 p-8 sm:p-10 text-center space-y-5 shadow-xl"
            >
              <Loader2 className="w-10 h-10 animate-spin text-[#4A0E1A] mx-auto" />
              <div>
                <p className="text-xs font-mono font-bold uppercase tracking-widest text-[#9E6B1E]">
                  {statusData.ref_id || 'Processing Job'}
                </p>
                <h2 className="font-serif-royal text-3xl font-semibold text-[#4A0E1A] mt-1">
                  {statusData.current_stage}…
                </h2>
              </div>
              <div className="max-w-md mx-auto">
                <div className="h-2.5 w-full rounded-full bg-[#EFE5D1] overflow-hidden">
                  <motion.div
                    initial={{ width: '5%' }}
                    animate={{ width: `${Math.min(100, statusData.progress_pct)}%` }}
                    transition={{ duration: 0.4 }}
                    className="h-full rounded-full bg-gradient-to-r from-[#4A0E1A] via-[#8B1E2D] to-[#C9A24B]"
                  />
                </div>
                <p className="mt-2 text-xs font-mono text-[#6B4A35]">
                  {statusData.progress_pct}% · Uploading → Enhancing → Reading text → Reading QR → Transcribing → Validating
                </p>
              </div>
            </motion.div>
          )}

          {/* ==================== HUMAN-IN-THE-LOOP VERIFICATION ==================== */}
          {flowStep === 'verify' && leadData && (
            <motion.div
              key="verify"
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              className="space-y-5"
            >
              <div className="rounded-3xl bg-[#FFFDF8] border border-[#C9A24B]/65 shadow-xl overflow-hidden">
                <div className="bg-gradient-to-r from-[#4A0E1A] via-[#6B1426] to-[#4A0E1A] px-6 py-4 flex flex-wrap items-center justify-between gap-3 text-[#FBF5E8]">
                  <div className="flex items-center gap-2.5">
                    <ShieldCheck className="w-5 h-5 text-[#EBCB8B]" />
                    <div>
                      <div className="font-serif-royal text-xl font-semibold text-[#F7E3B5]">
                        Verify Extracted Lead Details
                      </div>
                      <div className="text-[11px] text-[#F7EDD9]/80">
                        Status: <strong>{leadData.status.replace('_', ' ')}</strong> · Overall Confidence:{' '}
                        <strong>{Math.round((leadData.overall_confidence || 0) * 100)}%</strong>
                      </div>
                    </div>
                  </div>
                  <span className="rounded-full bg-[#EBCB8B]/15 border border-[#EBCB8B]/45 px-3 py-1 font-mono text-xs text-[#EBCB8B]">
                    {leadData.ref_id}
                  </span>
                </div>

                <div className="p-5 sm:p-7 space-y-6">
                  {leadData.possible_duplicate_of && (
                    <div className="rounded-xl border border-amber-300 bg-amber-50 px-4 py-3 text-xs font-medium text-amber-900 flex items-center gap-2">
                      <AlertTriangle className="w-4 h-4 shrink-0" />
                      Possible duplicate detected: matches existing lead <strong>{leadData.possible_duplicate_of}</strong>.
                    </div>
                  )}

                  {/* Uploaded Document & Mobile Photo Previews */}
                  {(leadData.files || []).length > 0 && (
                    <div className="space-y-2">
                      <h3 className="text-xs font-bold uppercase tracking-wider text-[#4A0E1A]">
                        Uploaded Documents &amp; Photos ({leadData.files.length})
                      </h3>
                      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                        {leadData.files.map((f: any) => {
                          const isImg =
                            (f.mime || '').startsWith('image/') ||
                            /\.(jpg|jpeg|png|webp)$/i.test(f.original_name || '');
                          return (
                            <a
                              key={f.id}
                              href={f.url}
                              target="_blank"
                              rel="noreferrer"
                              className="group rounded-xl border border-[#C9A24B]/50 bg-[#FAF6EE] overflow-hidden block"
                            >
                              {isImg && f.url ? (
                                <img
                                  src={f.url}
                                  alt={f.original_name}
                                  className="w-full h-24 object-contain bg-white"
                                />
                              ) : (
                                <div className="h-24 flex items-center justify-center bg-[#4A0E1A]/5">
                                  <FileText className="w-7 h-7 text-[#8B1E2D]" />
                                </div>
                              )}
                              <div className="px-2 py-1.5 text-[10px] font-semibold text-[#4A0E1A] truncate">
                                {f.original_name}
                              </div>
                            </a>
                          );
                        })}
                      </div>
                    </div>
                  )}

                  {/* Editable Grid — Show ONLY Extracted Fields (plus any user-added field) */}
                  {(() => {
                    const visibleEntries = Object.entries(FIELD_LABELS).filter(
                      ([key]) =>
                        Boolean((editValues[key] || '').trim()) ||
                        Boolean((fieldMetaMap[key]?.final_value || '').trim()) ||
                        addedFields.includes(key),
                    );
                    const remainingEntries = Object.entries(FIELD_LABELS).filter(
                      ([key]) => !visibleEntries.some(([vk]) => vk === key),
                    );
                    return (
                      <div className="space-y-3">
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <h3 className="text-xs font-bold uppercase tracking-wider text-[#4A0E1A]">
                            Extracted Fields ({visibleEntries.length})
                          </h3>
                          {remainingEntries.length > 0 && (
                            <select
                              value=""
                              onChange={(e) => {
                                const k = e.target.value;
                                if (k) setAddedFields((prev) => (prev.includes(k) ? prev : [...prev, k]));
                              }}
                              className="rounded-lg border border-[#C9A24B]/60 bg-[#FAF6EE] px-2.5 py-1 text-[11px] font-semibold text-[#4A0E1A] cursor-pointer"
                            >
                              <option value="">+ Add Field Manually</option>
                              {remainingEntries.map(([k, lbl]) => (
                                <option key={k} value={k}>
                                  {lbl}
                                </option>
                              ))}
                            </select>
                          )}
                        </div>

                        {visibleEntries.length === 0 ? (
                          <div className="rounded-xl border border-[#E5D7BF] bg-[#FAF6EE] p-5 text-center text-xs text-[#6B4A35]">
                            No structured fields were extracted. Use <strong>+ Add Field Manually</strong> above to enter details or verify your uploaded image/note.
                          </div>
                        ) : (
                          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            {visibleEntries.map(([key, label]) => {
                              const meta = fieldMetaMap[key];
                              const badge = meta ? confidenceBadge(meta.confidence, meta.validator_status) : null;
                              return (
                                <div
                                  key={key}
                                  className="rounded-xl border border-[#E5D7BF] bg-[#FAF6EE]/65 p-3.5 space-y-1.5"
                                >
                                  <div className="flex items-center justify-between gap-2">
                                    <label className="text-[10.5px] font-bold uppercase tracking-wider text-[#4A0E1A]">
                                      {label}
                                    </label>
                                    {badge && (
                                      <span
                                        className={`rounded-full border px-2 py-0.5 text-[10px] font-semibold ${badge.cls}`}
                                      >
                                        {badge.label}
                                      </span>
                                    )}
                                  </div>
                                  <input
                                    type="text"
                                    value={editValues[key] || ''}
                                    onChange={(e) => setEditValues((prev) => ({ ...prev, [key]: e.target.value }))}
                                    className="w-full rounded-lg border border-[#D8C3A5] bg-white px-3 py-2 text-sm text-[#2E0710] focus:outline-none focus:border-[#4A0E1A]"
                                  />
                                  {meta && (meta.validator_message || meta.evidence_text) && (
                                    <p className="text-[10.5px] text-[#6B4A35] leading-snug">
                                      <span className="font-mono uppercase text-[#9E6B1E]">[{meta.source}]</span>{' '}
                                      {meta.validator_message}
                                    </p>
                                  )}
                                </div>
                              );
                            })}
                          </div>
                        )}
                      </div>
                    );
                  })()}

                  {/* Separated Addresses (Never Merged, Never Duplicated!) */}
                  {(leadData.addresses || []).length > 0 && (
                    <div className="space-y-2">
                      <h3 className="text-xs font-bold uppercase tracking-wider text-[#4A0E1A]">
                        Detected Addresses ({leadData.addresses.length})
                      </h3>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                        {leadData.addresses.map((addr: any, i: number) => (
                          <div
                            key={`${addr.full}-${i}`}
                            className="rounded-xl border border-[#C9A24B]/50 bg-[#FAF6EE] p-3.5 text-xs text-[#3A1A12]"
                          >
                            <div className="font-bold text-[#8B1E2D] uppercase text-[10px] mb-1">
                              {addr.label || (addr.is_primary ? 'Primary Address' : `Address #${i + 1}`)}
                            </div>
                            <p className="leading-relaxed">{addr.full}</p>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* Separated Issuer / Third-Party Entities */}
                  {(leadData.related_entities || []).length > 0 && (
                    <div className="rounded-2xl border border-blue-200 bg-blue-50/70 p-4 space-y-2">
                      <div className="flex items-center gap-2 text-xs font-bold text-blue-900">
                        <ShieldAlert className="w-4 h-4" />
                        Separated Third-Party / Certifying Body Entities (Excluded from Lead)
                      </div>
                      <div className="space-y-1 text-xs text-blue-800">
                        {leadData.related_entities.map((reItem: any, i: number) => (
                          <div key={`${reItem.value}-${i}`}>
                            <strong className="uppercase">{reItem.type}:</strong> {reItem.value} —{' '}
                            <span className="opacity-80">{reItem.note}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* Audio Notes Playback */}
                  {(leadData.audio_notes || []).length > 0 && (
                    <div className="space-y-2">
                      <h3 className="text-xs font-bold uppercase tracking-wider text-[#4A0E1A]">
                        Attached Voice Notes
                      </h3>
                      {leadData.audio_notes.map((a: any, i: number) => (
                        <div key={a.id} className="rounded-xl border border-[#E5D7BF] bg-[#FAF6EE] p-3 space-y-1.5">
                          <div className="flex items-center justify-between text-xs font-semibold text-[#4A0E1A]">
                            <span>Voice Note #{i + 1} ({Number(a.duration_sec).toFixed(1)}s)</span>
                            <span className="font-mono text-[10px] uppercase text-[#9E6B1E]">{a.status}</span>
                          </div>
                          {a.url && <audio src={a.url} controls className="w-full h-8" />}
                          {a.transcript && <p className="text-[11px] text-[#5B4030] italic">{a.transcript}</p>}
                        </div>
                      ))}
                    </div>
                  )}

                  {/* Review Acknowledgment */}
                  {needsReviewFlag && (
                    <label className="flex items-start gap-2.5 rounded-xl border border-amber-300 bg-amber-50 p-3.5 text-xs text-amber-950 cursor-pointer">
                      <input
                        type="checkbox"
                        checked={reviewAck}
                        onChange={(e) => setReviewAck(e.target.checked)}
                        className="mt-0.5 accent-[#4A0E1A]"
                      />
                      <span>
                        I have reviewed the highlighted fields and confirm the information is accurate
                        to save this lead.
                      </span>
                    </label>
                  )}

                  <div className="flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-[#E5D7BF]">
                    <div className="flex flex-wrap gap-2">
                      <button
                        type="button"
                        onClick={handleSaveFieldEdits}
                        disabled={savingEdits}
                        className="inline-flex items-center gap-1.5 rounded-full border border-[#4A0E1A]/35 px-4 py-2 text-xs font-semibold text-[#4A0E1A] hover:bg-[#F7EDD9] cursor-pointer"
                      >
                        <RefreshCw className={`w-3.5 h-3.5 ${savingEdits ? 'animate-spin' : ''}`} />
                        Save Edits
                      </button>
                      <button
                        type="button"
                        onClick={handleReset}
                        className="rounded-full px-4 py-2 text-xs font-semibold text-[#6B4A35] hover:text-[#4A0E1A] cursor-pointer"
                      >
                        Start Over
                      </button>
                    </div>
                    <button
                      type="button"
                      onClick={handleConfirmLead}
                      disabled={confirming || (needsReviewFlag && !reviewAck)}
                      className="btn-gold rounded-full px-7 py-2.5 text-sm font-bold inline-flex items-center gap-2 disabled:opacity-50 cursor-pointer"
                    >
                      {confirming ? <Loader2 className="w-4 h-4 animate-spin" /> : <CheckCircle2 className="w-4 h-4" />}
                      <span>Save Details &amp; Confirm</span>
                    </button>
                  </div>
                </div>
              </div>
            </motion.div>
          )}

          {/* ==================== CONFIRMED SCREEN ==================== */}
          {flowStep === 'confirmed' && leadData && (
            <motion.div
              key="confirmed"
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              className="rounded-3xl bg-[#FFFDF8] border border-[#C9A24B]/65 shadow-xl overflow-hidden text-center"
            >
              <div className="bg-gradient-to-r from-[#4A0E1A] via-[#6B1426] to-[#4A0E1A] px-6 py-8 text-[#FBF5E8]">
                <div className="w-16 h-16 mx-auto rounded-full bg-[#EBCB8B]/15 border-2 border-[#EBCB8B] flex items-center justify-center mb-3">
                  <CheckCircle2 className="w-9 h-9 text-[#EBCB8B]" />
                </div>
                <h2 className="font-serif-royal text-3xl sm:text-4xl font-semibold text-[#F7E3B5]">
                  Commercial Lead Confirmed
                </h2>
                <p className="text-xs sm:text-sm text-[#F7EDD9]/85 mt-1.5">
                  Verified contact details are safely recorded in the SuperAdmin Lead Dashboard.
                </p>

                <div className="mt-5 inline-flex items-center gap-3 rounded-full bg-white/10 border border-[#EBCB8B]/50 px-5 py-2">
                  <span className="text-[11px] uppercase tracking-wider text-[#EBCB8B]">Ref ID:</span>
                  <span className="font-mono text-sm font-bold text-white">{leadData.ref_id}</span>
                  <button
                    type="button"
                    onClick={() => {
                      navigator.clipboard?.writeText(leadData.ref_id);
                      setCopiedRef(true);
                      window.setTimeout(() => setCopiedRef(false), 1800);
                    }}
                    className="inline-flex items-center gap-1 rounded-full bg-[#EBCB8B] text-[#2E0710] px-2.5 py-0.5 text-[11px] font-bold cursor-pointer"
                  >
                    {copiedRef ? <Check className="w-3 h-3" /> : <Copy className="w-3 h-3" />}
                    {copiedRef ? 'Copied' : 'Copy'}
                  </button>
                </div>
              </div>

              <div className="p-6 sm:p-8 space-y-6">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-left max-w-2xl mx-auto">
                  {[
                    ['Company', leadData.company_name || '—'],
                    ['Contact Person', leadData.contact_person_name || '—'],
                    ['Phone', leadData.primary_phone || '—'],
                    ['Email', leadData.primary_email || '—'],
                  ].map(([k, v]) => (
                    <div key={k} className="rounded-xl border border-[#E5D7BF] bg-[#FAF6EE] p-3">
                      <div className="text-[10px] font-bold uppercase tracking-wider text-[#9E6B1E]">{k}</div>
                      <div className="text-sm font-semibold text-[#4A0E1A] mt-0.5 break-all">{v}</div>
                    </div>
                  ))}
                </div>

                {/* Single Primary Address (No Duplicate Card!) */}
                {(leadData.addresses || []).length > 0 && (
                  <div className="max-w-2xl mx-auto rounded-xl border border-[#E5D7BF] bg-[#FAF6EE] p-3.5 text-left">
                    <div className="text-[10px] font-bold uppercase tracking-wider text-[#9E6B1E]">
                      Primary Registered Address
                    </div>
                    <div className="text-xs sm:text-sm text-[#3A1A12] mt-1">
                      {leadData.addresses[0].full}
                    </div>
                  </div>
                )}

                <div className="flex flex-wrap items-center justify-center gap-3">
                  <a
                    href={`https://wa.me/${(leadData.primary_phone || '').replace(/\D/g, '')}?text=${encodeURIComponent(
                      `Hello ${leadData.contact_person_name || ''}, thank you for connecting with us. Ref ID: ${leadData.ref_id}`,
                    )}`}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 rounded-full bg-[#4A0E1A] text-[#EBCB8B] px-6 py-2.5 text-xs font-bold shadow hover:bg-[#6B1426]"
                  >
                    <MessageCircle className="w-4 h-4" />
                    Send via WhatsApp
                  </a>
                  <a
                    href={`mailto:${leadData.primary_email || ''}?subject=${encodeURIComponent(
                      `Thank you for connecting — Ref ${leadData.ref_id}`,
                    )}`}
                    className="inline-flex items-center gap-2 rounded-full border border-[#4A0E1A]/40 text-[#4A0E1A] px-6 py-2.5 text-xs font-bold hover:bg-[#F7EDD9]"
                  >
                    <Mail className="w-4 h-4" />
                    Send via Email
                  </a>
                  <a
                    href={brochureUrl}
                    target="_blank"
                    rel="noreferrer"
                    download
                    className="inline-flex items-center gap-2 rounded-full border border-[#C9A24B] bg-[#FAF6EE] text-[#4A0E1A] px-5 py-2.5 text-xs font-bold hover:bg-[#F7EDD9]"
                  >
                    <Download className="w-4 h-4 text-[#8B1E2D]" />
                    Download Brochure
                  </a>
                </div>

                <button
                  type="button"
                  onClick={handleReset}
                  className="btn-gold rounded-full px-7 py-2.5 text-xs font-bold cursor-pointer"
                >
                  Submit Another Lead
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
};
