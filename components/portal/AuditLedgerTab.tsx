'use client';

import React, { useState } from 'react';
import { ShieldCheck, Search, Filter, Layers, Clock, Activity, FileText } from 'lucide-react';
import { AuditLogEntry, PortalActor } from '../../lib/types/portal';

interface AuditLedgerTabProps {
  actor: PortalActor;
  auditLogs: AuditLogEntry[];
}

export default function AuditLedgerTab({ actor, auditLogs }: AuditLedgerTabProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [actionFilter, setActionFilter] = useState('ALL');

  const filteredLogs = auditLogs.filter((log) => {
    if (actionFilter !== 'ALL' && !log.action.includes(actionFilter)) {
      return false;
    }
    if (searchQuery.trim() !== '') {
      const q = searchQuery.toLowerCase().trim();
      const matchText = `${log.summary} ${log.authorName} ${log.authorRole} ${log.action} ${log.targetId} ${log.deanSignature || ''}`.toLowerCase();
      if (!matchText.includes(q)) return false;
    }
    return true;
  });

  return (
    <div className="space-y-6 max-w-5xl mx-auto">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-6 rounded-2xl bg-obsidian-surface border border-white/[0.08]">
        <div className="space-y-1">
          <div className="inline-flex items-center gap-2 text-xs font-mono font-semibold text-vedic-gold">
            <Activity className="w-4 h-4 text-emerald-400" />
            <span>Immutable Consortium Audit Trail</span>
          </div>
          <h2 className="text-2xl font-serif font-bold text-white">
            Administrative Audit Ledger
          </h2>
          <p className="text-xs text-titanium-muted font-mono">
            Cryptographically sealed activity stream across all 4 institutions
          </p>
        </div>

        {/* Total Count */}
        <div className="text-right">
          <div className="text-2xl font-serif font-bold text-vedic-gold">
            {filteredLogs.length}
          </div>
          <div className="text-[10px] font-mono text-titanium-muted">
            Logged Administrative Events
          </div>
        </div>
      </div>

      {/* Filter and Search Bar */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
        <div className="sm:col-span-2 relative">
          <Search className="w-4 h-4 text-titanium-muted absolute left-3.5 top-3" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search by author, title, signature or keyword..."
            className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-obsidian-surface border border-white/[0.1] text-xs font-mono text-white focus:outline-none focus:border-vedic-gold"
          />
        </div>

        <div>
          <select
            value={actionFilter}
            onChange={(e) => setActionFilter(e.target.value)}
            className="w-full px-3 py-2.5 rounded-xl bg-obsidian-surface border border-white/[0.1] text-xs font-mono text-white focus:outline-none focus:border-vedic-gold"
          >
            <option value="ALL">All Event Types</option>
            <option value="PROJECT">Projects (Created / Reviewed / Locked)</option>
            <option value="ENTERPRISE">Enterprise Updates</option>
            <option value="GALLERY">Gallery Moments</option>
            <option value="PORTAL_RESET">System Resets</option>
          </select>
        </div>
      </div>

      {/* Log Feed */}
      <div className="space-y-3">
        {filteredLogs.length === 0 ? (
          <div className="p-12 rounded-3xl bg-obsidian-surface border border-white/[0.06] text-center text-xs font-mono text-titanium-muted">
            No audit records found matching query.
          </div>
        ) : (
          filteredLogs.map((log) => {
            const isDeanAction = log.authorRole === 'Apex Admin' || !!log.deanSignature;

            return (
              <div
                key={log.id}
                className={`p-4 sm:p-5 rounded-2xl bg-obsidian-surface border transition-all space-y-2 ${
                  isDeanAction
                    ? 'border-vedic-gold/30 bg-gradient-to-r from-obsidian-surface to-obsidian-card'
                    : 'border-white/[0.06]'
                }`}
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex items-center gap-2">
                    <span className="px-2.5 py-0.5 rounded-full bg-white/[0.06] text-[10px] font-mono font-bold text-vedic-gold">
                      {log.action}
                    </span>
                    {log.campusId && (
                      <span className="px-2 py-0.5 rounded text-[10px] font-mono bg-obsidian-card text-titanium-muted">
                        {log.campusId}
                      </span>
                    )}
                  </div>
                  <div className="text-[10px] font-mono text-titanium-muted flex items-center gap-1">
                    <Clock className="w-3 h-3" />
                    <span>{new Date(log.timestamp).toLocaleString()}</span>
                  </div>
                </div>

                <div className="text-xs text-white font-sans leading-relaxed">
                  {log.summary}
                </div>

                <div className="pt-2 border-t border-white/[0.04] flex flex-wrap items-center justify-between gap-2 text-[11px] font-mono text-titanium-muted">
                  <div className="flex items-center gap-2">
                    <span>Author: <strong className="text-white">{log.authorName}</strong></span>
                    <span className="text-white/[0.2]">/</span>
                    <span className="text-vedic-gold">{log.authorRole}</span>
                  </div>

                  {log.deanSignature && (
                    <div className="flex items-center gap-1.5 text-vedic-amber text-[10px]">
                      <ShieldCheck className="w-3.5 h-3.5 text-vedic-gold" />
                      <span>Seal: {log.deanSignature}</span>
                    </div>
                  )}
                </div>
              </div>
            );
          })
        )}
      </div>
    </div>
  );
}
