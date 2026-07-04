/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { Inquiry } from '../types';
import { Inbox, Calendar, MapPin, Layers, Phone, User, CheckCircle2, AlertCircle, RefreshCw, Briefcase, FileText, Settings, ShieldAlert } from 'lucide-react';

export default function CrmPanel() {
  const [inquiries, setInquiries] = useState<Inquiry[]>([]);
  const [loading, setLoading] = useState(false);
  const [updatingId, setUpdatingId] = useState<string | null>(null);
  const [activeTab, setActiveTab] = useState<'all' | 'pending' | 'reviewed'>('all');

  const fetchInquiries = async () => {
    setLoading(true);
    try {
      const response = await fetch('/api/inquiries');
      if (response.ok) {
        const data = await response.json();
        setInquiries(data.inquiries);
      }
    } catch (e) {
      console.error("Failed to fetch inquiries:", e);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchInquiries();
  }, []);

  const handleToggleReview = async (id: string) => {
    setUpdatingId(id);
    try {
      const response = await fetch(`/api/inquiries/${id}/review`, {
        method: 'POST'
      });
      if (response.ok) {
        const data = await response.json();
        // Update local list
        setInquiries(prev => prev.map(inq => inq.id === id ? data.inquiry : inq));
      }
    } catch (e) {
      console.error("Failed to update inquiry status:", e);
    } finally {
      setUpdatingId(null);
    }
  };

  // Stats
  const totalCount = inquiries.length;
  const pendingCount = inquiries.filter(i => i.status === 'pending').length;
  const reviewedCount = inquiries.filter(i => i.status === 'reviewed').length;

  const filteredInquiries = inquiries.filter(inq => {
    if (activeTab === 'pending') return inq.status === 'pending';
    if (activeTab === 'reviewed') return inq.status === 'reviewed';
    return true;
  });

  return (
    <div className="bg-slate-900 text-slate-100 rounded-2xl shadow-2xl border border-slate-800 overflow-hidden" id="crm-panel-container">
      {/* CRM Header */}
      <div className="bg-gradient-to-r from-slate-950 to-slate-900 px-6 py-6 border-b border-slate-800 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div className="flex items-center space-x-3.5">
          <div className="p-3 bg-amber-500 rounded-xl text-slate-950 font-bold flex items-center justify-center shadow-lg shadow-amber-500/10">
            <Inbox className="w-6 h-6" />
          </div>
          <div>
            <div className="flex items-center space-x-2">
              <h2 className="text-xl font-bold tracking-tight text-white">
                筑久恒业 • 智能工程咨询CRM后台
              </h2>
              <span className="px-2 py-0.5 text-[9px] font-mono bg-emerald-500/15 text-emerald-400 border border-emerald-500/35 rounded-full uppercase tracking-wider font-bold">
                Live Server Connected
              </span>
            </div>
            <p className="text-xs text-slate-400 mt-1">
              企业专属商务总控台，实时承接前台自助测算及合作预约线索，分配高级造价师进行定额复核
            </p>
          </div>
        </div>

        <button
          onClick={fetchInquiries}
          disabled={loading}
          className="self-start sm:self-center px-4 py-2 bg-slate-800 hover:bg-slate-700 disabled:bg-slate-800 text-slate-300 rounded-lg text-xs font-semibold flex items-center space-x-1.5 border border-slate-700 transition-all cursor-pointer"
          id="btn-crm-refresh"
        >
          <RefreshCw className={`w-3.5 h-3.5 ${loading ? 'animate-spin' : ''}`} />
          <span>刷新数据</span>
        </button>
      </div>

      {/* Stats Ribbon */}
      <div className="grid grid-cols-1 sm:grid-cols-3 divide-y sm:divide-y-0 sm:divide-x divide-slate-800 border-b border-slate-800 bg-slate-950/40">
        <div className="p-5 flex items-center space-x-4">
          <div className="p-2.5 bg-slate-800 text-amber-500 rounded-lg">
            <FileText className="w-5 h-5" />
          </div>
          <div>
            <p className="text-xs text-slate-400 uppercase font-mono tracking-wider">意向单总数 (Total Clues)</p>
            <p className="text-2xl font-black font-mono text-white mt-1">{totalCount}</p>
          </div>
        </div>
        <div className="p-5 flex items-center space-x-4">
          <div className="p-2.5 bg-slate-800 text-red-400 rounded-lg">
            <AlertCircle className="w-5 h-5" />
          </div>
          <div>
            <p className="text-xs text-slate-400 uppercase font-mono tracking-wider">待对接分派 (Pending)</p>
            <p className="text-2xl font-black font-mono text-red-400 mt-1">{pendingCount}</p>
          </div>
        </div>
        <div className="p-5 flex items-center space-x-4">
          <div className="p-2.5 bg-slate-800 text-emerald-400 rounded-lg">
            <CheckCircle2 className="w-5 h-5" />
          </div>
          <div>
            <p className="text-xs text-slate-400 uppercase font-mono tracking-wider">已联络复核 (Reviewed)</p>
            <p className="text-2xl font-black font-mono text-emerald-400 mt-1">{reviewedCount}</p>
          </div>
        </div>
      </div>

      {/* Tabs */}
      <div className="px-6 py-4 bg-slate-900 border-b border-slate-800/80 flex items-center justify-between">
        <div className="flex space-x-2 bg-slate-950/60 p-1 rounded-lg border border-slate-800/80">
          {[
            { id: 'all', label: '全部线索' },
            { id: 'pending', label: '待分配对接' },
            { id: 'reviewed', label: '已完成联络' },
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id as any)}
              className={`px-3.5 py-1.5 rounded-md text-xs font-bold transition-all cursor-pointer ${
                activeTab === tab.id
                  ? 'bg-amber-500 text-slate-950'
                  : 'text-slate-400 hover:text-white'
              }`}
              id={`crm-tab-${tab.id}`}
            >
              {tab.label}
            </button>
          ))}
        </div>
        
        <div className="hidden sm:flex items-center space-x-1.5 text-[10px] text-slate-500 font-bold">
          <ShieldAlert className="w-3.5 h-3.5 text-amber-500/80" />
          <span>合规脱敏加密模式</span>
        </div>
      </div>

      {/* CRM Content */}
      <div className="p-6">
        {loading && inquiries.length === 0 ? (
          <div className="py-20 flex flex-col items-center justify-center">
            <RefreshCw className="w-8 h-8 text-amber-500 animate-spin" />
            <p className="text-xs text-slate-400 mt-3 font-semibold">正在同步云端数据库...</p>
          </div>
        ) : filteredInquiries.length === 0 ? (
          <div className="py-16 text-center border border-dashed border-slate-800 rounded-xl">
            <Inbox className="w-12 h-12 text-slate-700 mx-auto" />
            <p className="text-sm text-slate-500 font-bold mt-3">暂无匹配分类的合作登记记录</p>
            <p className="text-xs text-slate-600 mt-1">您可以返回首页，填写并提交“合作登记意向表”，这里将即时为您录入新记录</p>
          </div>
        ) : (
          <div className="space-y-4">
            {filteredInquiries.map((inq, index) => (
              <div 
                key={inq.id} 
                className={`border p-5 rounded-xl transition-all ${
                  inq.status === 'reviewed' 
                    ? 'border-slate-800/60 bg-slate-950/20 opacity-80' 
                    : 'border-slate-700/80 bg-slate-950/50 shadow-md hover:border-slate-600'
                }`}
                id={`crm-item-${inq.id}`}
              >
                <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
                  {/* Left block */}
                  <div className="space-y-3 flex-1">
                    <div className="flex items-center space-x-2.5 flex-wrap gap-y-1.5">
                      <span className="text-sm font-extrabold text-white">
                        {inq.projectName}
                      </span>
                      <span className="px-2 py-0.5 text-[10px] bg-slate-800 text-amber-400 border border-slate-700 rounded-md flex items-center space-x-1 font-semibold">
                        <Briefcase className="w-3 h-3 text-amber-500" />
                        <span>{inq.serviceType}</span>
                      </span>
                      {inq.estimatedArea > 0 && (
                        <span className="px-2 py-0.5 text-[10px] bg-slate-800 text-slate-300 border border-slate-700 rounded-md font-mono">
                          {inq.estimatedArea.toLocaleString()} ㎡
                        </span>
                      )}
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-y-2 gap-x-4 text-xs text-slate-400 pt-1">
                      <div className="flex items-center space-x-1.5">
                        <User className="w-3.5 h-3.5 text-slate-500" />
                        <span className="text-slate-300 font-semibold">{inq.clientName}</span>
                        <span className="text-slate-500">({inq.contactPerson})</span>
                      </div>
                      <div className="flex items-center space-x-1.5">
                        <Phone className="w-3.5 h-3.5 text-slate-500" />
                        <span className="text-slate-300 font-mono">{inq.phone}</span>
                      </div>
                      <div className="flex items-center space-x-1.5">
                        <MapPin className="w-3.5 h-3.5 text-slate-500" />
                        <span className="truncate">{inq.projectLocation}</span>
                      </div>
                    </div>

                    {/* Detailed desc */}
                    <div className="p-3 bg-slate-900/80 border border-slate-800 rounded-lg text-xs leading-relaxed text-slate-400 font-sans whitespace-pre-line">
                      {inq.projectDescription}
                    </div>
                  </div>

                  {/* Right Action Block */}
                  <div className="flex items-center lg:flex-col lg:items-end justify-between lg:justify-center border-t lg:border-t-0 border-slate-800 pt-3 lg:pt-0 gap-3 shrink-0">
                    <div className="text-left lg:text-right">
                      <p className="text-[10px] text-slate-500 flex items-center space-x-1">
                        <Calendar className="w-3 h-3" />
                        <span>提交时间:</span>
                      </p>
                      <p className="text-xs text-slate-300 font-mono mt-1 font-semibold">
                        {inq.submittedAt}
                      </p>
                    </div>

                    <button
                      onClick={() => handleToggleReview(inq.id)}
                      disabled={updatingId === inq.id}
                      className={`px-4 py-2 rounded-lg text-xs font-bold transition-all flex items-center space-x-1.5 cursor-pointer border ${
                        inq.status === 'reviewed'
                          ? 'bg-slate-800 text-slate-400 border-slate-700 hover:text-amber-400 hover:border-amber-400/50'
                          : 'bg-amber-500 text-slate-950 border-amber-400 hover:bg-amber-400 hover:shadow-lg hover:shadow-amber-500/10'
                      }`}
                      id={`crm-toggle-btn-${inq.id}`}
                    >
                      {updatingId === inq.id ? (
                        <RefreshCw className="w-3.5 h-3.5 animate-spin" />
                      ) : inq.status === 'reviewed' ? (
                        <>
                          <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500" />
                          <span>已跟进复核 (可撤回)</span>
                        </>
                      ) : (
                        <>
                          <AlertCircle className="w-3.5 h-3.5 text-slate-950" />
                          <span>标记为“已对接造价师”</span>
                        </>
                      )}
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
