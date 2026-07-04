/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { Inquiry } from '../types';
import { Send, CheckCircle2, Phone, AlertTriangle, HelpCircle, Loader2 } from 'lucide-react';

interface InquiryFormProps {
  preFilledData: any;
  onSuccess: () => void;
}

export default function InquiryForm({ preFilledData, onSuccess }: InquiryFormProps) {
  const [formData, setFormData] = useState({
    projectName: '',
    clientName: '',
    contactPerson: '',
    phone: '',
    serviceType: '工程预决算编制',
    estimatedArea: 10000,
    projectLocation: '西安市',
    projectDescription: '',
  });

  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  // Handle pre-fill from Cost Calculator export
  useEffect(() => {
    if (preFilledData) {
      setFormData(prev => ({
        ...prev,
        serviceType: preFilledData.serviceType || prev.serviceType,
        estimatedArea: preFilledData.estimatedArea || prev.estimatedArea,
        projectLocation: preFilledData.projectLocation || prev.projectLocation,
        projectDescription: preFilledData.projectDescription || prev.projectDescription,
      }));
    }
  }, [preFilledData]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg('');

    if (!formData.projectName.trim()) {
      setErrorMsg('请输入项目名称。');
      return;
    }
    if (!formData.clientName.trim()) {
      setErrorMsg('请输入委托业主单位名称。');
      return;
    }
    if (!formData.contactPerson.trim()) {
      setErrorMsg('请输入联系人姓名。');
      return;
    }
    if (!formData.phone.trim()) {
      setErrorMsg('请输入联系电话。');
      return;
    }

    setLoading(true);

    try {
      const response = await fetch('/api/inquiries', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData),
      });

      if (response.ok) {
        setSubmitted(true);
        onSuccess();
        // Reset form
        setFormData({
          projectName: '',
          clientName: '',
          contactPerson: '',
          phone: '',
          serviceType: '工程预决算编制',
          estimatedArea: 10000,
          projectLocation: '西安市',
          projectDescription: '',
        });
      } else {
        const errData = await response.json();
        setErrorMsg(errData.error || '提交失败，请稍后重试。');
      }
    } catch (err) {
      console.error("Inquiry submission error:", err);
      setErrorMsg('网络连接异常，无法连通筑久恒业CRM服务器。');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="bg-white rounded-2xl shadow-xl border border-slate-200 overflow-hidden" id="inquiry-form-container">
      <div className="bg-slate-900 px-6 py-6 text-white border-b border-slate-800">
        <h3 className="text-lg font-bold tracking-tight">合作意向与项目造价估算登记表</h3>
        <p className="text-xs text-slate-400 mt-1 leading-normal">
          一经提交，系统将在秒级内通知我们西安总部的国家注册造价师，并在1个工作日内与您联系，提供精确商务概算方案。
        </p>
      </div>

      {submitted ? (
        <div className="p-8 text-center space-y-4 animate-fade-in" id="inquiry-success-block">
          <div className="w-16 h-16 bg-emerald-100 rounded-full flex items-center justify-center text-emerald-600 mx-auto">
            <CheckCircle2 className="w-10 h-10" />
          </div>
          <div className="space-y-2">
            <h4 className="text-lg font-extrabold text-slate-900">项目需求登记成功！</h4>
            <p className="text-sm text-slate-500 leading-relaxed max-w-md mx-auto">
              感谢您对陕西筑久恒业项目管理有限公司的信任。您的项目造价与服务申请已录入系统，您可以点击导航栏的<strong>【智能CRM后台】</strong>查看您刚提交的意向单流转进度！
            </p>
          </div>
          <button
            onClick={() => setSubmitted(false)}
            className="px-5 py-2.5 bg-slate-900 hover:bg-slate-800 text-white text-xs font-bold rounded-lg transition-colors cursor-pointer"
            id="btn-register-another"
          >
            继续登记新项目
          </button>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="p-6 sm:p-8 space-y-5 text-left">
          {errorMsg && (
            <div className="p-3 bg-red-50 text-red-800 border border-red-200 rounded-lg text-xs flex items-center space-x-2 animate-fade-in">
              <AlertTriangle className="w-4 h-4 text-red-600 shrink-0" />
              <span>{errorMsg}</span>
            </div>
          )}

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            {/* Project Name */}
            <div className="space-y-1.5">
              <label className="block text-xs font-bold text-slate-700">项目工程名称 <span className="text-red-500">*</span></label>
              <input
                type="text"
                value={formData.projectName}
                onChange={(e) => setFormData({ ...formData, projectName: e.target.value })}
                className="w-full rounded-lg border border-slate-200 px-3.5 py-2 text-xs sm:text-sm text-slate-800 focus:outline-none focus:ring-2 focus:ring-slate-900"
                placeholder="如：西安高新区办公研发大楼土建预算"
                id="inq-projectName-input"
              />
            </div>

            {/* Client Name */}
            <div className="space-y-1.5">
              <label className="block text-xs font-bold text-slate-700">委托/业主单位名称 <span className="text-red-500">*</span></label>
              <input
                type="text"
                value={formData.clientName}
                onChange={(e) => setFormData({ ...formData, clientName: e.target.value })}
                className="w-full rounded-lg border border-slate-200 px-3.5 py-2 text-xs sm:text-sm text-slate-800 focus:outline-none focus:ring-2 focus:ring-slate-900"
                placeholder="如：陕西建工集团/个人开发单位"
                id="inq-clientName-input"
              />
            </div>

            {/* Contact Person */}
            <div className="space-y-1.5">
              <label className="block text-xs font-bold text-slate-700">联系人姓名 <span className="text-red-500">*</span></label>
              <input
                type="text"
                value={formData.contactPerson}
                onChange={(e) => setFormData({ ...formData, contactPerson: e.target.value })}
                className="w-full rounded-lg border border-slate-200 px-3.5 py-2 text-xs sm:text-sm text-slate-800 focus:outline-none focus:ring-2 focus:ring-slate-900"
                placeholder="请输入您的姓名"
                id="inq-contactPerson-input"
              />
            </div>

            {/* Contact Phone */}
            <div className="space-y-1.5">
              <label className="block text-xs font-bold text-slate-700">联系电话 (Mobi/Tel) <span className="text-red-500">*</span></label>
              <input
                type="text"
                value={formData.phone}
                onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                className="w-full rounded-lg border border-slate-200 px-3.5 py-2 text-xs sm:text-sm text-slate-800 font-mono focus:outline-none focus:ring-2 focus:ring-slate-900"
                placeholder="注册造价工程师联系时使用"
                id="inq-phone-input"
              />
            </div>

            {/* Service Type */}
            <div className="space-y-1.5">
              <label className="block text-xs font-bold text-slate-700">需委托业务类别</label>
              <select
                value={formData.serviceType}
                onChange={(e) => setFormData({ ...formData, serviceType: e.target.value })}
                className="w-full rounded-lg border border-slate-200 bg-white px-3.5 py-2 text-xs sm:text-sm text-slate-800 focus:outline-none focus:ring-2 focus:ring-slate-900"
                id="inq-serviceType-select"
              >
                <option value="工程预决算编制">工程概预算、竣工结算审核</option>
                <option value="全过程造价管理">全过程造价咨询服务 (全周期)</option>
                <option value="标底及最高控制价编制">招标工程量清单、控制价编制</option>
                <option value="财政投资评审/司法鉴定">财政评审或司法造价鉴定</option>
                <option value="通用项目管理咨询">工程项目管理与监理咨询</option>
              </select>
            </div>

            {/* Estimated Area */}
            <div className="space-y-1.5">
              <label className="block text-xs font-bold text-slate-700 font-sans">预估总建筑面积 (㎡)</label>
              <input
                type="number"
                value={formData.estimatedArea}
                onChange={(e) => setFormData({ ...formData, estimatedArea: Math.max(0, Number(e.target.value)) })}
                className="w-full rounded-lg border border-slate-200 px-3.5 py-2 text-xs sm:text-sm text-slate-800 font-mono focus:outline-none focus:ring-2 focus:ring-slate-900"
                placeholder="面积 (平方米)"
                id="inq-area-input"
              />
            </div>
          </div>

          {/* Project Location */}
          <div className="space-y-1.5">
            <label className="block text-xs font-bold text-slate-700">工程建设区域 (Location)</label>
            <select
              value={formData.projectLocation}
              onChange={(e) => setFormData({ ...formData, projectLocation: e.target.value })}
              className="w-full rounded-lg border border-slate-200 bg-white px-3.5 py-2 text-xs sm:text-sm text-slate-800 focus:outline-none focus:ring-2 focus:ring-slate-900"
              id="inq-location-select"
            >
              <option value="西安市">陕西省西安市</option>
              <option value="咸阳市">陕西省咸阳市</option>
              <option value="宝鸡市">陕西省宝鸡市</option>
              <option value="榆林市">陕西省榆林市</option>
              <option value="延安市">陕西省延安市</option>
              <option value="汉中市">陕西省汉中市</option>
              <option value="渭南市">陕西省渭南市</option>
              <option value="安康市">陕西省安康市</option>
              <option value="商洛市">陕西省商洛市</option>
              <option value="铜川市">陕西省铜川市</option>
              <option value="外省区域">陕西省外项目</option>
            </select>
          </div>

          {/* Description */}
          <div className="space-y-1.5">
            <label className="block text-xs font-bold text-slate-700">项目工程概况及补充要求描述</label>
            <textarea
              value={formData.projectDescription}
              onChange={(e) => setFormData({ ...formData, projectDescription: e.target.value })}
              rows={4}
              className="w-full rounded-lg border border-slate-200 px-3.5 py-3 text-xs sm:text-sm text-slate-800 focus:outline-none focus:ring-2 focus:ring-slate-900 font-sans leading-relaxed"
              placeholder="请输入您需要的测算内容，比如：层高、基础开挖深度、是否急需出具清单等。若从自助计算器导入，结果将自动合并至此。"
              id="inq-description-textarea"
            />
          </div>

          {/* Tips block */}
          <div className="p-3 bg-blue-50 border border-blue-100 rounded-lg text-blue-800 text-[11px] leading-relaxed flex items-start space-x-2">
            <HelpCircle className="w-4 h-4 shrink-0 mt-0.5 text-blue-600" />
            <div>
              <p className="font-bold text-blue-950">筑久客户承诺：</p>
              <p className="mt-0.5">
                我司绝对保密所有商业资料（包括施工设计图、拿地估算和成本规划书）。我们承诺在未获得委托方书面许可前，绝不向任何第三方（包括竞品、行政审核无关人员）透露任何项目财务数据。
              </p>
            </div>
          </div>

          {/* Submit */}
          <button
            type="submit"
            disabled={loading}
            className="w-full py-3.5 bg-slate-900 hover:bg-slate-800 disabled:bg-slate-300 text-white disabled:text-slate-500 font-extrabold rounded-xl transition-all flex items-center justify-center space-x-2 text-sm shadow-lg cursor-pointer"
            id="inq-submit-btn"
          >
            {loading ? (
              <>
                <Loader2 className="w-4 h-4 animate-spin text-white" />
                <span>正在派发派单，正在录入筑久恒业数据中心...</span>
              </>
            ) : (
              <>
                <Send className="w-4 h-4" />
                <span>立即提交造价委托咨询</span>
              </>
            )}
          </button>
        </form>
      )}
    </div>
  );
}
