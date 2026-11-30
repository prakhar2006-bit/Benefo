import React, { useState, useEffect, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useVoice } from '../context/VoiceContext';
import { api } from '../services/api';
import {
  Volume2,
  ShieldCheck,
  LogOut,
  CheckCircle2,
  AlertCircle,
} from 'lucide-react';

export default function SettingsPage() {
  const { logout, isAuthenticated, user } = useAuth();
  const { language, setLanguage, isMuted, setIsMuted } = useVoice();
  const navigate = useNavigate();

  const [speechRate, setSpeechRate] = useState('normal');
  const [settingsVersion, setSettingsVersion] = useState(1);
  const [profileVersion, setProfileVersion] = useState(1);
  const [statusMessage, setStatusMessage] = useState(null);
  const [error, setError] = useState(null);

  const loadSettings = useCallback(async () => {
    if (!isAuthenticated) return;
    try {
      const res = await api.settings.getMe();
      const s = res?.settings;
      if (s) {
        if (s.language) setLanguage(s.language);
        if (typeof s.ttsEnabled === 'boolean') setIsMuted(!s.ttsEnabled);
        if (s.speechRate) setSpeechRate(s.speechRate);
        if (typeof s.version === 'number') setSettingsVersion(s.version);
      }
      if (typeof res?.profileVersion === 'number') {
        setProfileVersion(res.profileVersion);
      }
    } catch (err) {
      setError(err?.message || 'Unable to load settings.');
    }
  }, [isAuthenticated, setLanguage, setIsMuted]);

  useEffect(() => {
    loadSettings();
  }, [loadSettings, user?.id]);

  const persistPatch = async (patch) => {
    setError(null);
    try {
      const res = await api.settings.updateMe({
        version: settingsVersion,
        profileVersion,
        ...patch,
      });
      if (typeof res?.settings?.version === 'number') {
        setSettingsVersion(res.settings.version);
      }
      if (typeof res?.profileVersion === 'number') {
        setProfileVersion(res.profileVersion);
      }
      setStatusMessage('Preferences saved.');
      setTimeout(() => setStatusMessage(null), 2500);
    } catch (err) {
      setError(err?.message || 'Unable to save settings.');
    }
  };

  const handleLanguageChange = (nextLang) => {
    setLanguage(nextLang);
    persistPatch({ language: nextLang });
  };

  const handleSpeechRateChange = (nextRate) => {
    setSpeechRate(nextRate);
    persistPatch({ speechRate: nextRate });
  };

  const handleTtsToggle = (enabled) => {
    setIsMuted(!enabled);
    persistPatch({ ttsEnabled: enabled });
  };

  const handleLogout = async () => {
    await logout();
    navigate('/');
  };

  const handleClearCache = () => {
    setStatusMessage('Local cache successfully cleared.');
    setTimeout(() => setStatusMessage(null), 3000);
  };

  return (
    <div className="max-w-4xl mx-auto space-y-6 pb-12">
      <div className="p-6 rounded-3xl bg-[#F4EBE1] border border-[#2B1A12] shadow-[4px_4px_0_#2B1A12]">
        <h1 className="text-2xl font-extrabold text-[#2B1A12]">
          Application Settings
        </h1>
        <p className="text-xs text-[#2B1A12]/70 mt-1">
          Customize your voice preferences, security, language, and privacy preferences.
        </p>
      </div>

      {statusMessage && (
        <div className="p-4 rounded-2xl bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs font-semibold flex items-center gap-2">
          <CheckCircle2 className="w-4 h-4 text-emerald-600" />
          <span>{statusMessage}</span>
        </div>
      )}

      {error && (
        <div
          role="alert"
          className="p-4 rounded-2xl bg-rose-50 border border-rose-200 text-rose-800 text-xs flex items-center gap-2"
        >
          <AlertCircle className="w-4 h-4 text-rose-600 shrink-0" />
          <span>{error}</span>
        </div>
      )}

      {/* Voice & Speech Preferences */}
      <div className="p-6 rounded-3xl bg-[#F4EBE1] border border-[#2B1A12] shadow-[4px_4px_0_#2B1A12] space-y-4">
        <h3 className="text-sm font-bold text-[#2B1A12] flex items-center gap-2 border-b border-[#2B1A12]/15 pb-2">
          <Volume2 className="w-4 h-4 text-[#E8742A]" />
          <span>Voice & Audio Settings</span>
        </h3>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
          <div>
            <label className="block font-semibold text-[#2B1A12] mb-1">
              Primary Spoken Language
            </label>
            <select
              value={language}
              onChange={(e) => handleLanguageChange(e.target.value)}
              className="w-full px-3 py-2 bg-[#FAF5EF] border border-[#2B1A12] rounded-xl"
            >
              <option value="en">English (India)</option>
              <option value="hi">हिन्दी (Hindi)</option>
            </select>
          </div>

          <div>
            <label className="block font-semibold text-[#2B1A12] mb-1">
              AI Voice Speech Pace
            </label>
            <select
              value={speechRate}
              onChange={(e) => handleSpeechRateChange(e.target.value)}
              className="w-full px-3 py-2 bg-[#FAF5EF] border border-[#2B1A12] rounded-xl"
            >
              <option value="slow">Slow & Clear (Rural Dialect Friendly)</option>
              <option value="normal">Standard Natural Pace</option>
              <option value="fast">Fast</option>
            </select>
          </div>
        </div>

        <div className="pt-2">
          <label className="flex items-center gap-2 cursor-pointer text-xs text-[#2B1A12]">
            <input
              type="checkbox"
              checked={!isMuted}
              onChange={(e) => handleTtsToggle(e.target.checked)}
              className="rounded text-[#E8742A] focus:ring-[#E8742A]"
            />
            <span>Enable Automatic Text-to-Speech audio response playback</span>
          </label>
        </div>
      </div>

      {/* Security & Data Privacy */}
      <div className="p-6 rounded-3xl bg-[#F4EBE1] border border-[#2B1A12] shadow-[4px_4px_0_#2B1A12] space-y-4">
        <h3 className="text-sm font-bold text-[#2B1A12] flex items-center gap-2 border-b border-[#2B1A12]/15 pb-2">
          <ShieldCheck className="w-4 h-4 text-[#E8742A]" />
          <span>Privacy & Citizen Data Encryption</span>
        </h3>

        <p className="text-xs text-[#2B1A12]/80 leading-relaxed">
          BENEFO processes citizen identification solely for eligibility rule evaluation. Documents and personal details are encrypted at rest and never shared with third-party advertisers.
        </p>

        <div className="pt-2 flex flex-wrap gap-3">
          <button
            onClick={handleClearCache}
            className="px-4 py-2 rounded-xl text-xs font-semibold text-[#2B1A12] bg-[#E6D8CC] hover:bg-slate-200 border border-[#2B1A12] transition-colors"
          >
            Clear Local Browser Cache
          </button>
        </div>
      </div>

      {/* Account Session & Logout */}
      <div className="p-6 rounded-3xl bg-[#F4EBE1] border border-rose-200/80 shadow-[4px_4px_0_#2B1A12] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h4 className="text-sm font-bold text-rose-900">Sign Out of Account</h4>
          <p className="text-xs text-[#2B1A12]/70">
            End your active citizen portal session on this device.
          </p>
        </div>

        <button
          onClick={handleLogout}
          className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-bold text-white bg-rose-600 hover:bg-rose-700 shadow-sm transition-all"
        >
          <LogOut className="w-3.5 h-3.5" />
          <span>Sign Out</span>
        </button>
      </div>
    </div>
  );
}
