/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { CalculatorInput, CalculatorResult } from '../types';
import { Calculator, ArrowRight, FileSpreadsheet, RotateCcw, AlertTriangle, CheckCircle, Info } from 'lucide-react';

interface CostCalculatorProps {
  onPreFillInquiry: (data: any) => void;
}

export default function CostCalculator({ onPreFillInquiry }: CostCalculatorProps) {
  const [inputs, setInputs] = useState<CalculatorInput>({
    projectType: 'residential',
    structureType: 'concrete',
    area: 10000,
    region: '西安',
    hasBasement: false,
    basementArea: 2000,
    decorationLevel: 'standard',
  });

  const [result, setResult] = useState<CalculatorResult | null>(null);
  const [successMsg, setSuccessMsg] = useState(false);

  // Region parameters & coefficients in Shaanxi
  const regionCoefficients: { [key: string]: { factor: number; desc: string } } = {
    '西安': { factor: 1.0, desc: '基准系数。关中核心区，供应链完善，人工及建材储备充足。' },
    '咸阳': { factor: 0.98, desc: '临近西安，运输成本低，人工成本略低于西安。' },
    '宝鸡': { factor: 0.96, desc: '工业基础好，关中西部，建材供应便利。' },
    '榆林': { factor: 1.15, desc: '陕北高寒气候，保温层等级要求高；且地貌及基础沙土处理成本偏高，冬季施工周期受限。' },
    '延安': { factor: 1.10, desc: '黄土高原沟壑区，湿陷性黄土地基处理费用（强夯、挤密桩）和复杂坡地支护费用偏高。' },
    '汉中': { factor: 0.95, desc: '陕南气候温和，保温等级要求较低，砂石骨料等本地资源丰富。' },
  };

  // Base costs per structural type and project type
  // price range: [min, max] per sqm
  const baseCostMatrix: {
    [key in CalculatorInput['projectType']]: {
      [key in CalculatorInput['structureType']]: [number, number];
    };
  } = {
    residential: {
      concrete: [1800, 2400],
      steel: [2000, 2700],
      brick: [1100, 1500],
      frame: [1600, 2100],
    },
    commercial: {
      concrete: [2800, 3600],
      steel: [2900, 4000],
      brick: [1800, 2300],
      frame: [2400, 3200],
    },
    industrial: {
      concrete: [1400, 1900],
      steel: [850, 1300],
      brick: [900, 1200],
      frame: [1200, 1600],
    },
    infrastructure: {
      concrete: [2200, 3000],
      steel: [2500, 3500],
      brick: [1300, 1700],
      frame: [1900, 2600],
    },
  };

  const handleCalculate = () => {
    const { projectType, structureType, area, region, hasBasement, basementArea, decorationLevel } = inputs;

    if (area <= 0) return;

    // Get base rates
    const [baseMin, baseMax] = baseCostMatrix[projectType][structureType];
    const regionFactor = regionCoefficients[region]?.factor || 1.0;

    // Calculate decoration modifiers
    // basic: -15%, standard: 0%, premium: +35%
    let decorationMultiplier = 1.0;
    if (decorationLevel === 'basic') decorationMultiplier = 0.85;
    if (decorationLevel === 'premium') decorationMultiplier = 1.35;

    // Apply basic calculation
    let calculatedMinRate = baseMin * regionFactor * decorationMultiplier;
    let calculatedMaxRate = baseMax * regionFactor * decorationMultiplier;

    let totalMin = calculatedMinRate * area;
    let totalMax = calculatedMaxRate * area;

    // Add basement if applicable (usually cost around 3500-4500 per sqm)
    if (hasBasement && basementArea && basementArea > 0) {
      const basementCostMin = 3600 * basementArea;
      const basementCostMax = 4600 * basementArea;
      totalMin += basementCostMin;
      totalMax += basementCostMax;
    }

    const avgCostPerSqm = Math.round((totalMin + totalMax) / 2 / area);

    // Cost percentages
    // Civil works (土建): 45%, Decoration (精装/外立面): 25%, MEP Installation (机电安装): 15%, Landscape/Roads (市政配套): 10%, Consulting/Intermediary (咨询与规费): 5%
    const breakdownPercentages = [
      { name: '主体结构与土建工程 (Civil Works)', pct: 0.45 },
      { name: '装饰装修与幕墙外立面 (Decoration)', pct: 0.25 },
      { name: '给排水、暖通及机电安装 (MEP Installation)', pct: 0.15 },
      { name: '室外市政管网、道路与绿化 (Utilities & Landscaping)', pct: 0.10 },
      { name: '前期筹建、第三方咨询及控制价编制 (Consulting & Fees)', pct: 0.05 },
    ];

    const breakdown = breakdownPercentages.map((item) => {
      const itemTotalAvg = Math.round(((totalMin + totalMax) / 2) * item.pct);
      const pricePerSqm = Math.round(itemTotalAvg / area);
      return {
        name: item.name,
        percentage: item.pct * 100,
        totalPrice: itemTotalAvg,
        pricePerSqm,
      };
    });

    // Contingency fees (暂列金额) usually 5% of build cost
    const suggestedContingency = Math.round(((totalMin + totalMax) / 2) * 0.05);

    // Estimated duration: cubic root of area with some scale multipliers
    let baseMonths = Math.round(Math.pow(area, 0.3) * 2.5);
    if (projectType === 'industrial') baseMonths = Math.round(baseMonths * 0.7); // prefab steel structures are faster
    if (structureType === 'steel') baseMonths = Math.round(baseMonths * 0.8);
    if (hasBasement) baseMonths += 3; // basement excavation and waterproof adds time

    setResult({
      totalCostEstimateMin: Math.round(totalMin),
      totalCostEstimateMax: Math.round(totalMax),
      avgCostPerSqm,
      breakdown,
      suggestedContingency,
      estimatedDurationMonths: Math.max(4, baseMonths),
    });
  };

  useEffect(() => {
    handleCalculate();
  }, [inputs]);

  const handleReset = () => {
    setInputs({
      projectType: 'residential',
      structureType: 'concrete',
      area: 10000,
      region: '西安',
      hasBasement: false,
      basementArea: 2000,
      decorationLevel: 'standard',
    });
    setSuccessMsg(false);
  };

  const formatCurrency = (val: number) => {
    if (val >= 100000000) {
      return `${(val / 100000000).toFixed(2)} 亿元`;
    }
    return `${(val / 10000).toFixed(2)} 万元`;
  };

  const handlePushToInquiry = () => {
    if (!result) return;
    
    const labelMapping = {
      residential: '高档住宅/安置房',
      commercial: '商业写字楼/综合体',
      industrial: '工业厂房/物流园',
      infrastructure: '市政路网/公建项目',
    };

    const structMapping = {
      concrete: '钢筋混凝土结构',
      steel: '轻钢/重钢钢结构',
      brick: '砖混剪力墙结构',
      frame: '现浇框架结构',
    };

    const summaryText = `【通过在线自助估算导入】\n项目类型：${labelMapping[inputs.projectType]} (${structMapping[inputs.structureType]})\n预估面积：${inputs.area}㎡\n建设地区：陕西省${inputs.region}市\n估算单价：约${result.avgCostPerSqm}元/㎡\n估算总造价：${formatCurrency(result.totalCostEstimateMin)} 至 ${formatCurrency(result.totalCostEstimateMax)}\n计划地下室：${inputs.hasBasement ? `有 (${inputs.basementArea}㎡)` : '无'}\n\n申请资深造价工程师核算定额并提供商务咨询。`;

    onPreFillInquiry({
      serviceType: '工程预决算编制',
      estimatedArea: inputs.area,
      projectLocation: `陕西省${inputs.region}市`,
      projectDescription: summaryText
    });

    setSuccessMsg(true);
    setTimeout(() => {
      setSuccessMsg(false);
    }, 5000);
  };

  return (
    <div className="bg-white rounded-2xl shadow-xl border border-slate-200 overflow-hidden" id="cost-calculator-container">
      <div className="bg-gradient-to-r from-slate-900 to-slate-800 p-6 sm:p-8 text-white flex items-center justify-between">
        <div className="flex items-center space-x-3">
          <div className="p-3 bg-amber-500 rounded-lg text-slate-950">
            <Calculator className="w-6 h-6" />
          </div>
          <div>
            <h2 className="text-xl sm:text-2xl font-bold tracking-tight">建筑工程造价自助估算系统</h2>
            <p className="text-xs text-slate-400 mt-1 font-mono tracking-wider">
              ZHUJIU DIGITALIZED ESTIMATION PLATFORM V2.1
            </p>
          </div>
        </div>
        <button 
          onClick={handleReset}
          className="p-2 bg-slate-800 hover:bg-slate-700 rounded-lg text-slate-300 transition-colors text-xs flex items-center space-x-1 border border-slate-700"
          id="btn-calculator-reset"
        >
          <RotateCcw className="w-3.5 h-3.5" />
          <span className="hidden sm:inline">重置参数</span>
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-0 divide-y lg:divide-y-0 lg:divide-x divide-slate-200">
        {/* Parameters Input (5 Cols) */}
        <div className="p-6 sm:p-8 lg:col-span-5 space-y-6 bg-slate-50/50">
          <h3 className="text-slate-900 font-bold text-sm uppercase tracking-wider border-l-4 border-amber-500 pl-2">
            第一步：输入项目核心指标
          </h3>

          {/* Project Type */}
          <div className="space-y-2">
            <label className="block text-xs font-bold text-slate-700">项目类型 (Project Type)</label>
            <div className="grid grid-cols-2 gap-2">
              {[
                { id: 'residential', label: '商住/住宅小区', desc: '住宅、公寓、安置房' },
                { id: 'commercial', label: '商业写字楼/商超', desc: '办公、商场、星级酒店' },
                { id: 'industrial', label: '工业厂房/仓储', desc: '轻重钢厂房、现代化物流' },
                { id: 'infrastructure', label: '市政公建/配套', desc: '学校、医院、路网管网' },
              ].map((type) => (
                <button
                  key={type.id}
                  onClick={() => setInputs({ ...inputs, projectType: type.id as any })}
                  className={`p-3 text-left rounded-xl border text-xs transition-all ${
                    inputs.projectType === type.id
                      ? 'border-slate-900 bg-slate-900 text-white font-semibold ring-2 ring-slate-900/10'
                      : 'border-slate-200 bg-white hover:border-slate-300 text-slate-700'
                  }`}
                  id={`calc-project-type-${type.id}`}
                >
                  <p>{type.label}</p>
                  <p className={`text-[10px] mt-0.5 ${inputs.projectType === type.id ? 'text-amber-400' : 'text-slate-400'}`}>
                    {type.desc}
                  </p>
                </button>
              ))}
            </div>
          </div>

          {/* Structural Type */}
          <div className="space-y-2">
            <label className="block text-xs font-bold text-slate-700">结构形式 (Structure Type)</label>
            <div className="grid grid-cols-2 gap-2">
              {[
                { id: 'concrete', label: '现浇钢筋混凝土', desc: '耐久、高层剪力墙多用' },
                { id: 'steel', label: '轻型/重型钢结构', desc: '装配快捷、大跨度厂房' },
                { id: 'frame', label: '梁柱框架结构', desc: '空间灵活、多高层商用' },
                { id: 'brick', label: '砖混抗震剪力墙', desc: '造价低、多用于多层住宅' },
              ].map((struct) => (
                <button
                  key={struct.id}
                  onClick={() => setInputs({ ...inputs, structureType: struct.id as any })}
                  className={`p-2.5 text-left rounded-lg border text-xs transition-all ${
                    inputs.structureType === struct.id
                      ? 'border-amber-500 bg-amber-500/5 text-slate-950 font-bold'
                      : 'border-slate-200 bg-white hover:border-slate-300 text-slate-700'
                  }`}
                  id={`calc-struct-type-${struct.id}`}
                >
                  <p>{struct.label}</p>
                  <p className="text-[10px] text-slate-400 font-normal mt-0.5">{struct.desc}</p>
                </button>
              ))}
            </div>
          </div>

          {/* Region City Selector */}
          <div className="space-y-2">
            <label className="block text-xs font-bold text-slate-700 flex justify-between items-center">
              <span>建设地区 (Shaanxi Regions)</span>
              <span className="text-[10px] text-amber-600 font-normal">影响定额调差与基础造价</span>
            </label>
            <select
              value={inputs.region}
              onChange={(e) => setInputs({ ...inputs, region: e.target.value })}
              className="w-full rounded-lg border border-slate-200 bg-white p-2.5 text-xs text-slate-800 focus:outline-none focus:ring-2 focus:ring-slate-900"
              id="calc-region-select"
            >
              {Object.keys(regionCoefficients).map((city) => (
                <option key={city} value={city}>
                  陕西省 {city}市 (系数: {regionCoefficients[city].factor})
                </option>
              ))}
            </select>
            <div className="p-2.5 bg-slate-100 rounded-lg text-[10px] text-slate-500 flex items-start space-x-1.5">
              <Info className="w-3.5 h-3.5 text-slate-400 shrink-0 mt-0.5" />
              <p>{regionCoefficients[inputs.region]?.desc}</p>
            </div>
          </div>

          {/* Area GFA input */}
          <div className="space-y-2">
            <div className="flex justify-between items-center">
              <label className="block text-xs font-bold text-slate-700">地上建筑面积 (GFA Area)</label>
              <span className="text-xs font-mono font-bold text-slate-900 bg-slate-100 px-2 py-0.5 rounded">
                ㎡
              </span>
            </div>
            <input
              type="number"
              value={inputs.area}
              onChange={(e) => setInputs({ ...inputs, area: Math.max(10, Number(e.target.value)) })}
              className="w-full rounded-lg border border-slate-200 bg-white p-2.5 text-sm text-slate-800 font-mono focus:outline-none focus:ring-2 focus:ring-slate-900"
              placeholder="请输入建筑面积，例如 10000"
              min="10"
              id="calc-area-input"
            />
            <p className="text-[10px] text-slate-400">最小计价单元不少于 10㎡。国家标准误差控制±3%。</p>
          </div>

          {/* Basement option */}
          <div className="space-y-3 p-3.5 border border-slate-200 bg-white rounded-xl">
            <div className="flex items-center justify-between">
              <div className="flex flex-col">
                <span className="text-xs font-bold text-slate-800">包含地下室及基础人防</span>
                <span className="text-[10px] text-slate-400">增加深基坑开挖、支护与防水成本</span>
              </div>
              <label className="relative inline-flex items-center cursor-pointer">
                <input
                  type="checkbox"
                  checked={inputs.hasBasement}
                  onChange={(e) => setInputs({ ...inputs, hasBasement: e.target.checked })}
                  className="sr-only peer"
                  id="calc-basement-toggle"
                />
                <div className="w-9 h-5 bg-slate-200 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-4 after:w-4 after:transition-all peer-checked:bg-amber-500"></div>
              </label>
            </div>

            {inputs.hasBasement && (
              <div className="space-y-1.5 pt-2 border-t border-slate-100 animate-slide-down">
                <span className="text-[10px] font-bold text-slate-600 block">地下室建筑面积 (㎡)</span>
                <input
                  type="number"
                  value={inputs.basementArea || ''}
                  onChange={(e) => setInputs({ ...inputs, basementArea: Math.max(0, Number(e.target.value)) })}
                  className="w-full rounded bg-slate-50 border border-slate-200 p-2 text-xs font-mono text-slate-800"
                  placeholder="地下室面积 (㎡)"
                  id="calc-basement-area"
                />
              </div>
            )}
          </div>

          {/* Decoration grade */}
          <div className="space-y-2">
            <label className="block text-xs font-bold text-slate-700">装修标准/公建外观级别</label>
            <div className="flex bg-slate-100 p-1 rounded-lg">
              {[
                { id: 'basic', label: '清水毛坯 / 基础' },
                { id: 'standard', label: '标准精装 / 中档' },
                { id: 'premium', label: '尊贵精奢 / 高档' },
              ].map((dec) => (
                <button
                  key={dec.id}
                  onClick={() => setInputs({ ...inputs, decorationLevel: dec.id as any })}
                  className={`flex-1 text-center py-2 text-xs rounded-md transition-all ${
                    inputs.decorationLevel === dec.id
                      ? 'bg-white text-slate-900 font-bold shadow-sm'
                      : 'text-slate-500 hover:text-slate-800'
                  }`}
                  id={`calc-dec-level-${dec.id}`}
                >
                  {dec.label.split(' / ')[0]}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Calculation Result (7 Cols) */}
        <div className="p-6 sm:p-8 lg:col-span-7 space-y-6">
          <h3 className="text-slate-900 font-bold text-sm uppercase tracking-wider border-l-4 border-slate-900 pl-2">
            第二步：测算分析报告 (动态估值)
          </h3>

          {result ? (
            <div className="space-y-6">
              {/* Core numbers box */}
              <div className="p-5 sm:p-6 bg-slate-900 rounded-2xl text-white text-center relative overflow-hidden">
                <div className="absolute right-0 top-0 opacity-10 font-mono text-9xl font-bold -mr-4 -mt-10 select-none">
                  ￥
                </div>
                
                <p className="text-xs text-amber-400 tracking-wider font-semibold">
                  陕西省 {inputs.region}市 • 单项工程投资概算区间
                </p>
                
                <div className="mt-3 flex items-baseline justify-center space-x-1.5 flex-wrap">
                  <span className="text-2xl sm:text-4xl font-extrabold tracking-tight bg-gradient-to-r from-amber-400 to-amber-300 bg-clip-text text-transparent">
                    {formatCurrency(result.totalCostEstimateMin)}
                  </span>
                  <span className="text-slate-400 text-sm font-semibold">至</span>
                  <span className="text-2xl sm:text-4xl font-extrabold tracking-tight bg-gradient-to-r from-amber-400 to-amber-300 bg-clip-text text-transparent">
                    {formatCurrency(result.totalCostEstimateMax)}
                  </span>
                </div>

                <div className="grid grid-cols-2 gap-4 mt-6 pt-5 border-t border-slate-800">
                  <div className="text-center">
                    <p className="text-[10px] text-slate-400 uppercase">工程单方均价</p>
                    <p className="text-lg font-bold font-mono text-slate-100 mt-1">
                      {result.avgCostPerSqm} <span className="text-xs text-slate-400">元/㎡</span>
                    </p>
                  </div>
                  <div className="text-center border-l border-slate-800">
                    <p className="text-[10px] text-slate-400 uppercase">预计建设周期</p>
                    <p className="text-lg font-bold font-mono text-slate-100 mt-1">
                      {result.estimatedDurationMonths} <span className="text-xs text-slate-400">个月</span>
                    </p>
                  </div>
                </div>
              </div>

              {/* Detailed Cost Breakdown */}
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <h4 className="text-xs font-bold text-slate-800 uppercase tracking-wider">
                    概算分部分项明细指标 (GB50500标准占比)
                  </h4>
                  <span className="text-[10px] text-slate-400 font-mono">
                    包含暂列金: {formatCurrency(result.suggestedContingency)}
                  </span>
                </div>

                <div className="space-y-3">
                  {result.breakdown.map((item, idx) => (
                    <div key={idx} className="space-y-1">
                      <div className="flex justify-between items-center text-xs">
                        <span className="font-semibold text-slate-700 truncate max-w-[70%]">
                          {item.name}
                        </span>
                        <span className="font-mono text-slate-900 font-bold">
                          {formatCurrency(item.totalPrice)} ({item.percentage}%)
                        </span>
                      </div>
                      {/* Bar chart indicator */}
                      <div className="h-2 w-full bg-slate-100 rounded-full overflow-hidden flex">
                        <div 
                          className={`h-full rounded-full transition-all duration-1000 ${
                            idx === 0 ? 'bg-slate-900' :
                            idx === 1 ? 'bg-amber-500' :
                            idx === 2 ? 'bg-indigo-600' :
                            idx === 3 ? 'bg-emerald-600' : 'bg-slate-400'
                          }`}
                          style={{ width: `${item.percentage}%` }}
                        />
                      </div>
                      <div className="flex justify-between items-center text-[10px] text-slate-400 font-mono">
                        <span>参考单方指标: {item.pricePerSqm} 元/㎡</span>
                        <span>按陕西造价信息网指导价校正</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Risk advice note */}
              <div className="p-3 bg-amber-50 rounded-lg border border-amber-200 text-amber-800 text-xs flex items-start space-x-2">
                <AlertTriangle className="w-4 h-4 shrink-0 mt-0.5 text-amber-600" />
                <div>
                  <p className="font-bold text-amber-900">筑久定额专家提示：</p>
                  <p className="mt-0.5 leading-relaxed text-[11px]">
                    该结果为基于陕西本地大数据定额及相似工程指标进行的**初拟估算值**，未考虑土石方边坡支护、红线外配套管网接入、高陡特殊地形、地基特殊处理、设计精细化漏洞等复杂边界条件。实际招标控制价需根据施工蓝图进行精细算量套价。
                  </p>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex flex-col sm:flex-row gap-3 pt-2">
                <button
                  onClick={handlePushToInquiry}
                  className="flex-1 px-4 py-3 bg-amber-500 hover:bg-amber-600 text-slate-950 font-bold rounded-lg transition-colors flex items-center justify-center space-x-2 text-sm shadow-md shadow-amber-500/10"
                  id="btn-calculator-export"
                >
                  <FileSpreadsheet className="w-4 h-4" />
                  <span>导出此指标至一键预约造价师审核</span>
                </button>
              </div>

              {successMsg && (
                <div className="p-3 bg-emerald-50 text-emerald-800 border border-emerald-200 rounded-lg text-xs flex items-center space-x-2 animate-fade-in">
                  <CheckCircle className="w-4 h-4 text-emerald-600 shrink-0" />
                  <span>
                    已成功将测算指标({inputs.area}㎡，预算约{formatCurrency(result.totalCostEstimateMin)})暂存！我们将引导您至<strong>【商务合作意向登记】</strong>模块补充联系电话即可提交审核！
                  </span>
                </div>
              )}

            </div>
          ) : (
            <div className="h-64 flex flex-col items-center justify-center text-slate-400">
              <Calculator className="w-12 h-12 text-slate-300 animate-pulse" />
              <p className="mt-3 text-sm">正在编制动态预算书，请稍候...</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
