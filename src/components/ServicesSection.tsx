/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { ServiceItem } from '../types';
import { FileEdit, ShieldAlert, Award, Landmark, Building2, Layers, CheckCircle2, FileText, Compass } from 'lucide-react';

export default function ServicesSection() {
  const [selectedService, setSelectedService] = useState<string | null>(null);

  const services: ServiceItem[] = [
    {
      id: 'srv-1',
      title: '工程预决算编制与结算审核',
      englishTitle: 'Construction Budgeting & Settlement',
      iconName: 'FileEdit',
      description: '严格执行《工程量清单计价规范》与陕西省最新定额标准，为住宅、商场、工业及市政项目提供高精度的估、概、预、结算编制与全套复核审核。',
      details: [
        '工程施工图预算编制与控制价审核 (误差控制极严)',
        '竣工结算量价对数、核减对比与终审报告出具',
        '地块开发前期投资估算、方案指标测算及设计概算审核',
        '专业精细化的土建、装饰、机电、市政、绿化算量服务'
      ]
    },
    {
      id: 'srv-2',
      title: '全过程工程造价咨询 (全寿命周期)',
      englishTitle: 'Full-Process Construction Cost Management',
      iconName: 'Layers',
      description: '贯穿项目可研、限额设计、招投标、现场施工至竣工审计，建立动态造价监控体系。实现全生命周期的成本控制，防止超预算和签证失控。',
      details: [
        '方案设计阶段限额优化，降低潜在无效投资 (5%~15% 降幅)',
        '施工图纸查漏纠错，规避施工中途由于图纸争议带来的索赔隐患',
        '现场变更签证现场踏勘与计量审核，动态测算投资偏差',
        '定期出具工程投资动态监控分析表，指导业主进度款按比例拨付'
      ]
    },
    {
      id: 'srv-3',
      title: '招标代理与控制价（最高限价）编制',
      englishTitle: 'Bidding Agency & Controls Compilation',
      iconName: 'Compass',
      description: '为建设方代理全流程招标事务，并编制符合国家《招标投标法》及陕西省住建厅备案标准的招标文件、工程量清单和标段规划。',
      details: [
        '招标文件编制、标书质量审核、澄清疑问文件拟定',
        '工程量清单（BOQ）及招标最高控制价（一标一审）独立编制',
        '提供合规、合理的标段划分方案，设计评标商务及技术规则',
        '承接投标方商务标、技术标的专家级咨询与报价控制策略'
      ]
    },
    {
      id: 'srv-4',
      title: '财政评审与司法造价纠纷鉴定',
      englishTitle: 'Fiscal Review & Judicial Cost Appraisal',
      iconName: 'Landmark',
      description: '配合各级财政部门开展财政性资金投资项目评审；为法院或民商事仲裁机构提供专业权威的工程纠纷量价抗辩、鉴定报告。',
      details: [
        '政府财政投资评审 (公建、学校、医院、保障房结算复审)',
        '省高法/市中法民事造价诉讼司法强制鉴定 (一案一鉴)',
        '处理索赔与反索赔（调差材料、窝工损失）第三方中立鉴定',
        '企业在建工程资产评估及清产核资成本测算审计'
      ]
    }
  ];

  const getIcon = (name: string) => {
    switch (name) {
      case 'FileEdit': return <FileEdit className="w-6 h-6" />;
      case 'Layers': return <Layers className="w-6 h-6" />;
      case 'Compass': return <Compass className="w-6 h-6" />;
      case 'Landmark': return <Landmark className="w-6 h-6" />;
      default: return <Building2 className="w-6 h-6" />;
    }
  };

  return (
    <section className="py-20 bg-slate-50 border-y border-slate-200" id="services-section">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Title Block */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center space-x-2 bg-amber-500/10 border border-amber-500/20 text-amber-800 text-xs px-3 py-1.5 rounded-full font-bold uppercase tracking-wider mb-4">
            <Award className="w-3.5 h-3.5 text-amber-600" />
            <span>筑久核心板块 Core Services</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
            筑久恒业 • 专业造价及项目管理业务
          </h2>
          <p className="mt-4 text-base text-slate-500 leading-relaxed">
            我们秉持科学计价与规范管理相统一的执业标准，为广大开发企业、政府机关、工业园区提供量化、精确、具有高度法律保障力的工程造价咨询。
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {services.map((srv) => {
            const isExpanded = selectedService === srv.id;
            return (
              <div 
                key={srv.id}
                onClick={() => setSelectedService(isExpanded ? null : srv.id)}
                className={`bg-white rounded-2xl p-6 sm:p-8 border transition-all duration-300 text-left cursor-pointer select-none group ${
                  isExpanded 
                    ? 'border-slate-900 shadow-xl ring-2 ring-slate-900/5' 
                    : 'border-slate-200 shadow-sm hover:border-slate-300 hover:shadow-md'
                }`}
                id={`service-card-${srv.id}`}
              >
                <div className="flex items-start space-x-4">
                  {/* Icon Wrapper */}
                  <div className={`p-3.5 rounded-xl transition-colors ${
                    isExpanded 
                      ? 'bg-slate-900 text-amber-400' 
                      : 'bg-amber-500/10 text-slate-900 group-hover:bg-slate-900 group-hover:text-amber-400'
                  }`}>
                    {getIcon(srv.iconName)}
                  </div>

                  <div className="space-y-1.5 flex-1">
                    <h3 className="text-lg font-bold text-slate-900 group-hover:text-slate-950 transition-colors flex items-center justify-between">
                      <span>{srv.title}</span>
                    </h3>
                    <p className="text-[10px] font-mono text-slate-400 font-bold uppercase tracking-wider">
                      {srv.englishTitle}
                    </p>
                    <p className="text-sm text-slate-500 leading-relaxed mt-2.5">
                      {srv.description}
                    </p>
                  </div>
                </div>

                {/* Expanded bullet details */}
                <div className={`mt-6 pt-5 border-t border-slate-100 space-y-3 transition-all duration-500 origin-top overflow-hidden ${
                  isExpanded ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'
                }`}>
                  <h4 className="text-xs font-extrabold text-slate-800 uppercase tracking-wider mb-2 flex items-center">
                    <FileText className="w-3.5 h-3.5 text-amber-500 mr-1.5 shrink-0" />
                    <span>具体服务范围 & 标准工作明细：</span>
                  </h4>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                    {srv.details.map((detail, dIdx) => (
                      <div key={dIdx} className="flex items-start space-x-2 text-xs text-slate-600 leading-relaxed">
                        <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
                        <span>{detail}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Trigger Indicator */}
                <div className="mt-4 flex items-center justify-end text-xs font-bold text-slate-400 group-hover:text-slate-900 transition-colors">
                  <span>{isExpanded ? '点击折叠服务明细' : '点击展开服务明细 & 执行细节'}</span>
                </div>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
