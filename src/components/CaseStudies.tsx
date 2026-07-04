/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { CaseStudy } from '../types';
import { Eye, MapPin, Layers, Award, Landmark, Building, Calendar, DollarSign, X } from 'lucide-react';

// Import newly generated project images
import xianResidentialImg from '../assets/images/xian_residential_1782732281806.jpg';
import steelWarehouseImg from '../assets/images/steel_warehouse_1782732297403.jpg';
import techIncubatorImg from '../assets/images/tech_incubator_1782732310679.jpg';
import ecologicalSlopeImg from '../assets/images/ecological_slope_1782732323514.jpg';

export default function CaseStudies() {
  const [activeCase, setActiveCase] = useState<CaseStudy | null>(null);

  const cases: CaseStudy[] = [
    {
      id: 'case-1',
      title: '西安航天基地“御景华庭”高层小区全过程造价咨询项目',
      type: '高层民用住宅小区',
      scale: '总建筑面积 12.8万㎡ (含地下车库与人防)',
      cost: '3.20 亿元',
      location: '西安市航天基地开发区',
      highlight: '通过全过程造价咨询，进行限额优化设计并严密监控工程变更，中途索赔规避率100%，审计核减额达1450余万元。',
      details: '本项目涵盖地上6栋高层住宅及配套商业、地下2层地下室。我司造价工程师自施工图设计阶段提前介入，查核设计漏洞图纸纠偏34处。在施工中，面对特种钢筋、混凝土建材价格剧烈调价波动，依据《陕西定额》计价调差规则合理核算，有效维护了建设单位的投资利益。结算终审顺利通过西安市及省级审计部门复核。',
      image: xianResidentialImg
    },
    {
      id: 'case-2',
      title: '陕北神木红柳林煤炭集运现代化智慧物流园钢结构仓储区概算',
      type: '大跨度钢结构厂房/仓储',
      scale: '仓储面积 5.6万㎡ (最大跨度36米，起重吊装等级高)',
      cost: '8500 万元',
      location: '榆林市神木市大保当工业园',
      highlight: '大跨度结构清单细化，控制套项偏高漏洞，标段合理划分，编制控制价偏差在±1%以内。',
      details: '大跨度预应力网架及轻钢厂房造价极易因特殊吊装及地质而失控。由于神木地处陕北毛乌素沙漠地貌，地基持力层深浅不一，基础工程含有大量灌注桩施工。筑久团队多次实地踏勘土石方，精准计算灌注桩与旋喷桩工程量，优化标段采购方案，将最高控制价（控制上限）压实在合理合规的利润点，规避了不良供应商 of 围标与哄抬标价风险。',
      image: steelWarehouseImg
    },
    {
      id: 'case-3',
      title: '咸阳秦都区“高新产业园电子产业孵化器一期”预算编制与控制价',
      type: '高新技术产业化研发楼/写字楼',
      scale: '建筑面积 8.4万㎡ (框架剪力墙结构)',
      cost: '2.10 亿元',
      location: '咸阳市秦都区高新区',
      highlight: '招标控制价高精编制，一标一审，100%合规性审查，帮助政府平台投资公司顺利通过国有资产绩效评估。',
      details: '该项目由高层产业孵化基地研发写字楼及配套变电所、中控室组成，包含复杂的中央空调管道工程、智能化楼宇网络系统和环保幕墙玻璃工程。筑久恒业接受业主委托后，组织10名注册造价师在短短12个工作日内完成了极其繁杂的机电、弱电清单与计价编制。清单准确率经政府审计复审，达到99.8%的行业极高水准。',
      image: techIncubatorImg
    },
    {
      id: 'case-4',
      title: '渭南沿黄观光路生态护坡恢复治理标段结算争议司法造价鉴定',
      type: '市政路桥与水利工程生态治理',
      scale: '治理段总长 12 公里 (水毁恢复与护坡喷锚网支护)',
      cost: '4800 万元',
      location: '渭南市黄河湿地沿线',
      highlight: '由于汛期不可抗力水毁导致严重造价索赔纠纷。筑久出具 of 司法鉴定意见书被陕西省高级人民法院予以完全采信，促进纠纷和解。',
      details: '原施工单位与发包方因多雨汛期塌方导致的多次水毁抢险签证量产生激烈纠纷，诉至法庭。陕西筑久恒业项目管理有限公司接受法院委托作为第三方司法鉴定单位。造价鉴定组调取历史气象站雨量和水文监测报告，还原了黄河漫灌标高与坍塌物理界限。造价鉴定书分级列清“不可抗力应补偿部分”及“施工方保管不善自损部分”，有理有据，令双方心服口服，在开庭中当场达成民事调解协议。',
      image: ecologicalSlopeImg
    }
  ];

  return (
    <section className="py-20 bg-white" id="cases-section">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Title */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12">
          <div>
            <div className="inline-flex items-center space-x-1.5 bg-slate-900 text-amber-400 text-xs px-3 py-1 rounded font-bold uppercase tracking-wider mb-3">
              <span>经典业绩 Classic Track Record</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
              筑久恒业 • 经典造价精品项目业绩
            </h2>
            <p className="mt-2.5 text-sm text-slate-500 max-w-xl">
              我们承接了大批省市重点房建、钢构、市政与司法审判领域的量价算量审核。
            </p>
          </div>
          
          <div className="mt-4 md:mt-0 text-xs text-slate-400 font-mono">
            <span>数据源自陕西省建设厅企业备案库</span>
          </div>
        </div>

        {/* Grid cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {cases.map((cs) => (
            <div 
              key={cs.id}
              className="bg-slate-50 rounded-2xl border border-slate-200/80 overflow-hidden flex flex-col hover:border-slate-300 hover:shadow-xl transition-all duration-300 group text-left"
              id={`case-card-${cs.id}`}
            >
              {/* Image cover */}
              <div className="relative h-48 overflow-hidden bg-slate-200">
                <img 
                  src={cs.image} 
                  alt={cs.title} 
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" 
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-slate-950/20 to-transparent" />
                <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between text-white">
                  <span className="text-xs font-bold bg-amber-500 text-slate-950 px-2 py-1 rounded">
                    {cs.type}
                  </span>
                  <div className="flex items-center text-xs font-mono">
                    <MapPin className="w-3.5 h-3.5 mr-1" />
                    <span>{cs.location.split('市')[0]}市</span>
                  </div>
                </div>
              </div>

              {/* Body */}
              <div className="p-6 flex-1 flex flex-col justify-between space-y-4">
                <div className="space-y-3">
                  <h3 className="font-extrabold text-slate-950 text-base sm:text-lg leading-snug hover:text-amber-600 transition-colors">
                    {cs.title}
                  </h3>
                  
                  {/* Scope details row */}
                  <div className="grid grid-cols-2 gap-2 py-2 border-y border-slate-200/60 text-xs text-slate-600">
                    <div>
                      <p className="text-[10px] text-slate-400 font-mono uppercase">核算规模 Scale</p>
                      <p className="font-bold text-slate-800 mt-0.5 truncate">{cs.scale.split(' (')[0]}</p>
                    </div>
                    <div>
                      <p className="text-[10px] text-slate-400 font-mono uppercase">审定/预算值 Capital</p>
                      <p className="font-bold text-amber-600 mt-0.5 font-mono">{cs.cost}</p>
                    </div>
                  </div>

                  <p className="text-xs text-slate-500 leading-relaxed line-clamp-2">
                    <strong>造价控制成效：</strong>{cs.highlight}
                  </p>
                </div>

                <button
                  onClick={() => setActiveCase(cs)}
                  className="w-full py-2.5 bg-slate-900 hover:bg-slate-800 text-white font-bold text-xs rounded-lg transition-colors flex items-center justify-center space-x-1.5 cursor-pointer"
                  id={`btn-case-detail-${cs.id}`}
                >
                  <Eye className="w-4 h-4" />
                  <span>查看该项目审核详情报告</span>
                </button>
              </div>
            </div>
          ))}
        </div>

      </div>

      {/* Pop up Modal for deep reports */}
      {activeCase && (
        <div className="fixed inset-0 z-50 overflow-y-auto bg-slate-950/60 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl max-w-2xl w-full border border-slate-200 shadow-2xl overflow-hidden animate-scale-up text-left">
            {/* Modal header */}
            <div className="bg-slate-950 text-white p-6 flex justify-between items-center">
              <div className="flex items-center space-x-2">
                <Landmark className="w-5 h-5 text-amber-500" />
                <span className="font-bold text-sm tracking-wider uppercase">筑久恒业 • 工程案例终结审计报告</span>
              </div>
              <button 
                onClick={() => setActiveCase(null)}
                className="p-1 hover:bg-slate-800 rounded-md text-slate-400 hover:text-white transition-colors"
                id="btn-close-case-modal"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Modal Body */}
            <div className="p-6 sm:p-8 space-y-6 overflow-y-auto max-h-[500px]">
              <div className="space-y-2">
                <span className="px-2 py-1 text-[10px] bg-amber-500/10 border border-amber-500/20 text-amber-800 rounded font-bold uppercase">
                  {activeCase.type}
                </span>
                <h3 className="text-xl font-black text-slate-950 leading-snug">
                  {activeCase.title}
                </h3>
              </div>

              {/* Scope parameters */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 p-4 bg-slate-50 border border-slate-200/80 rounded-xl text-xs">
                <div className="space-y-1">
                  <p className="text-slate-400">核算规模及参数</p>
                  <p className="font-bold text-slate-800 leading-normal">{activeCase.scale}</p>
                </div>
                <div className="space-y-1 border-t sm:border-t-0 sm:border-l border-slate-200 pt-2 sm:pt-0 sm:pl-4">
                  <p className="text-slate-400">工程最终造价额</p>
                  <p className="font-bold text-amber-600 text-sm font-mono">{activeCase.cost}</p>
                </div>
                <div className="space-y-1 border-t sm:border-t-0 sm:border-l border-slate-200 pt-2 sm:pt-0 sm:pl-4">
                  <p className="text-slate-400">地缘建设市级</p>
                  <p className="font-bold text-slate-800">{activeCase.location}</p>
                </div>
              </div>

              {/* Case Highlights */}
              <div className="space-y-2">
                <h4 className="text-xs font-black uppercase tracking-wider text-slate-800">造价师核心成果:</h4>
                <p className="text-xs bg-emerald-50 text-emerald-900 border border-emerald-200 p-3 rounded-lg leading-relaxed font-semibold">
                  {activeCase.highlight}
                </p>
              </div>

              {/* Deep Narrative */}
              <div className="space-y-2 text-xs leading-relaxed text-slate-600">
                <h4 className="text-xs font-black uppercase tracking-wider text-slate-800">算量套价深度复查叙述:</h4>
                <p className="whitespace-pre-line bg-slate-50 p-4 border border-slate-100 rounded-xl leading-relaxed">
                  {activeCase.details}
                </p>
              </div>

              {/* Industry compliance signature stamp */}
              <div className="pt-4 border-t border-slate-100 flex items-center justify-between flex-wrap gap-2 text-[10px] text-slate-400 font-mono">
                <div className="flex items-center space-x-1">
                  <Award className="w-4 h-4 text-amber-500" />
                  <span>国家一级注册造价师执业图章核准</span>
                </div>
                <span>筑久恒业造价鉴定中心</span>
              </div>
            </div>

            {/* Footer buttons */}
            <div className="bg-slate-50 p-4 border-t border-slate-200 flex justify-end">
              <button
                onClick={() => setActiveCase(null)}
                className="px-5 py-2.5 bg-slate-900 hover:bg-slate-800 text-white text-xs font-bold rounded-lg transition-colors cursor-pointer"
                id="btn-close-modal-footer"
              >
                关闭报告
              </button>
            </div>
          </div>
        </div>
      )}

    </section>
  );
}
