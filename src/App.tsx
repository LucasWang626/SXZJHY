/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useRef } from 'react';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import ServicesSection from './components/ServicesSection';
import CostCalculator from './components/CostCalculator';
import AIConsultant from './components/AIConsultant';
import CaseStudies from './components/CaseStudies';
import InquiryForm from './components/InquiryForm';
import CrmPanel from './components/CrmPanel';

import { 
  Building2, 
  ChevronRight, 
  Users, 
  Briefcase, 
  TrendingUp, 
  ShieldCheck, 
  Award, 
  MapPin, 
  Phone, 
  Mail, 
  Clock, 
  Target, 
  BookOpen, 
  Database,
  Calculator,
  Bot
} from 'lucide-react';

// Import our beautiful custom generated corporate hero image
import heroBg from './assets/images/construction_budget_hero_1782580898632.jpg';

export default function App() {
  const [activeSection, setActiveSection] = useState('home');
  const [showCrm, setShowCrm] = useState(false);
  const [preFilledData, setPreFilledData] = useState<any>(null);

  // Refs for scrolling to sections smoothly
  const homeRef = useRef<HTMLDivElement>(null);
  const servicesRef = useRef<HTMLDivElement>(null);
  const calculatorRef = useRef<HTMLDivElement>(null);
  const aiRef = useRef<HTMLDivElement>(null);
  const casesRef = useRef<HTMLDivElement>(null);
  const contactRef = useRef<HTMLDivElement>(null);

  const handleScrollTo = (ref: React.RefObject<HTMLDivElement | null>, id: string) => {
    setShowCrm(false);
    setActiveSection(id);
    setTimeout(() => {
      ref.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }, 100);
  };

  const handleCalculatorExport = (data: any) => {
    setPreFilledData(data);
    // Scroll to contact form
    handleScrollTo(contactRef, 'contact');
  };

  const handleInquirySuccess = () => {
    // We could do a toast or modal. The InquiryForm handles its success view internally.
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-800 flex flex-col font-sans selection:bg-amber-500 selection:text-slate-950">
      
      {/* Header Navigation */}
      <Navbar 
        activeSection={activeSection} 
        setActiveSection={(sec) => {
          if (sec === 'home') handleScrollTo(homeRef, 'home');
          else if (sec === 'services') handleScrollTo(servicesRef, 'services');
          else if (sec === 'calculator') handleScrollTo(calculatorRef, 'calculator');
          else if (sec === 'ai-consult') handleScrollTo(aiRef, 'ai-consult');
          else if (sec === 'cases') handleScrollTo(casesRef, 'cases');
          else if (sec === 'contact') handleScrollTo(contactRef, 'contact');
          else setActiveSection(sec);
        }}
        showCrm={showCrm}
        setShowCrm={setShowCrm}
      />

      {showCrm ? (
        /* CRM Panel View */
        <main className="flex-grow max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-10 animate-fade-in" id="main-crm-wrapper">
          <CrmPanel />
        </main>
      ) : (
        /* Main Corporate Portal View */
        <main className="flex-grow">
          
          {/* Section 1: Hero Banner */}
          <div 
            ref={homeRef}
            className="relative min-h-[550px] lg:min-h-[620px] bg-slate-950 flex items-center justify-center text-white overflow-hidden py-16 px-4"
            style={{
              backgroundImage: `linear-gradient(to right, rgba(15, 23, 42, 0.95) 45%, rgba(15, 23, 42, 0.6) 80%, rgba(15, 23, 42, 0.95) 100%), url(${heroBg})`,
              backgroundSize: 'cover',
              backgroundPosition: 'center',
            }}
            id="hero-banner-section"
          >
            {/* Ambient pattern */}
            <div className="absolute inset-0 bg-grid-white/[0.02] pointer-events-none" />
            
            <div className="max-w-7xl w-full mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 relative z-10">
              {/* Left text */}
              <div className="lg:col-span-7 space-y-6 text-left flex flex-col justify-center">
                <div className="inline-flex items-center space-x-2 bg-amber-500/20 border border-amber-500/35 text-amber-400 text-xs px-3.5 py-1.5 rounded-full font-bold uppercase tracking-wider self-start">
                  <Award className="w-4 h-4 text-amber-500 shrink-0" />
                  <span>陕西住建厅合规备案造价机构</span>
                </div>
                
                <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black tracking-tight leading-tight">
                  筑福百代，久拓恒业 <br />
                  <span className="bg-gradient-to-r from-amber-400 via-amber-300 to-white bg-clip-text text-transparent">
                    陕西筑久恒业项目管理有限公司
                  </span>
                </h1>
                
                <p className="text-sm sm:text-base text-slate-300 leading-relaxed max-w-xl">
                  深耕西北、专于算量的全生命周期造价管理大师。为政府项目、商业地产、工业厂房及市政道路工程，提供无可挑剔的概预算编制、招标控制价与竣工结算审计服务。
                </p>

                {/* Micro CTA links */}
                <div className="flex flex-wrap gap-4 pt-3">
                  <button 
                    onClick={() => handleScrollTo(calculatorRef, 'calculator')}
                    className="px-6 py-3.5 bg-amber-500 hover:bg-amber-600 text-slate-950 font-bold text-xs sm:text-sm rounded-xl transition-all shadow-lg shadow-amber-500/20 flex items-center space-x-2 cursor-pointer"
                    id="btn-hero-calc"
                  >
                    <Calculator className="w-4 h-4" />
                    <span>自助造价快速测算</span>
                  </button>
                  <button 
                    onClick={() => handleScrollTo(aiRef, 'ai-consult')}
                    className="px-6 py-3.5 bg-slate-800 hover:bg-slate-700 text-slate-100 border border-slate-700 font-bold text-xs sm:text-sm rounded-xl transition-all flex items-center space-x-2 cursor-pointer"
                    id="btn-hero-ai"
                  >
                    <Bot className="w-4 h-4 text-amber-400 animate-pulse" />
                    <span>咨询AI造价顾问</span>
                  </button>
                </div>
              </div>

              {/* Right decorative visual box */}
              <div className="lg:col-span-5 hidden lg:flex items-center justify-center">
                <div className="w-full bg-slate-900/80 border border-slate-800 p-6 rounded-2xl shadow-2xl backdrop-blur-sm space-y-6">
                  <h3 className="text-white font-extrabold text-sm uppercase tracking-wider border-l-4 border-amber-500 pl-2">
                    筑久造价承诺与标准
                  </h3>
                  <div className="space-y-4 text-xs text-slate-300">
                    <div className="flex items-start space-x-3">
                      <ShieldCheck className="w-5 h-5 text-amber-500 shrink-0" />
                      <div>
                        <p className="font-bold text-slate-100">一不漏项，二不重叠</p>
                        <p className="text-slate-400 mt-0.5">严格按照图纸节点、计算规范精细算量，绝不估算。数差控制在国家标准偏差1%以下。</p>
                      </div>
                    </div>
                    <div className="flex items-start space-x-3">
                      <Target className="w-5 h-5 text-amber-500 shrink-0" />
                      <div>
                        <p className="font-bold text-slate-100">本土调差，定额咬合</p>
                        <p className="text-slate-400 mt-0.5">紧密追踪陕西各地级市信息价（水泥、粗骨料、钢材、型材），契合本地地质与施工气候系数。</p>
                      </div>
                    </div>
                    <div className="flex items-start space-x-3">
                      <Users className="w-5 h-5 text-amber-500 shrink-0" />
                      <div>
                        <p className="font-bold text-slate-100">资深造价师（一级/注册）把关</p>
                        <p className="text-slate-400 mt-0.5">每一个清单报价本，均由具备10年以上陕晋甘宁地区房建、桥路、矿山经验的注册师二审终签。</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Section 2: Industrial Stats Ribbon */}
          <section className="bg-slate-900 text-white border-y border-slate-800" id="stats-ribbon-section">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
              <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center divide-y md:divide-y-0 md:divide-x divide-slate-800">
                <div className="pt-4 md:pt-0">
                  <p className="text-slate-400 text-[10px] font-bold uppercase tracking-widest">累计完成审定控制价</p>
                  <p className="text-3xl font-black text-amber-400 font-mono mt-1">50亿 <span className="text-xs text-white">元+</span></p>
                </div>
                <div className="pt-4 md:pt-0">
                  <p className="text-slate-400 text-[10px] font-bold uppercase tracking-widest">国家注册造价师执业队伍</p>
                  <p className="text-3xl font-black text-slate-100 font-mono mt-1">12 <span className="text-xs text-slate-400">名</span></p>
                </div>
                <div className="pt-4 md:pt-0">
                  <p className="text-slate-400 text-[10px] font-bold uppercase tracking-widest">服务西北标杆项目</p>
                  <p className="text-3xl font-black text-slate-100 font-mono mt-1">200 <span className="text-xs text-slate-400">个+</span></p>
                </div>
                <div className="pt-4 md:pt-0">
                  <p className="text-slate-400 text-[10px] font-bold uppercase tracking-widest">财政、司法与企业采信率</p>
                  <p className="text-3xl font-black text-emerald-400 font-mono mt-1">100 <span className="text-xs text-white">%</span></p>
                </div>
              </div>
            </div>
          </section>

          {/* Section 3: Corporate Mission / Culture banner */}
          <section className="py-16 bg-white border-b border-slate-200" id="philosophy-section">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
              <div className="max-w-3xl mx-auto space-y-4">
                <h3 className="text-xs font-bold text-amber-600 uppercase tracking-widest">企业精神 • ZHUJIU SPIRIT</h3>
                <p className="text-2xl sm:text-3xl font-bold text-slate-900 leading-tight">
                  “筑福百代”是追求，筑百年传世广厦；<br className="hidden sm:inline" />
                  “久拓恒业”是基石，创久远常青伟业。
                </p>
                <div className="w-16 h-1 bg-amber-500 mx-auto my-4 rounded" />
                <p className="text-sm text-slate-500 leading-relaxed max-w-2xl mx-auto">
                  建筑预算不仅是数字的计算，更是建设投资方与施工建设者互信合作的法律准绳。多算一分，增加项目投资冗余；少套一厘，增加施工索赔扯皮。陕西筑久恒业致力于做工程界“最精确的法官”，确保投资发挥最大效用。
                </p>
              </div>
            </div>
          </section>

          {/* Section 4: Core Services Section */}
          <div ref={servicesRef} id="services-anchor">
            <ServicesSection />
          </div>

          {/* Section 5: Dynamic Interactive Cost Estimator */}
          <section ref={calculatorRef} className="py-20 bg-slate-50 border-b border-slate-200" id="calculator-section">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
              <div className="max-w-3xl mx-auto mb-12">
                <div className="inline-flex items-center space-x-1 bg-indigo-50 border border-indigo-100 text-indigo-800 text-xs px-2.5 py-1 rounded-full font-bold uppercase tracking-wider mb-3">
                  <span>数字赋能 Dynamic Platform</span>
                </div>
                <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
                  陕西本地化建筑工程造价测算工具
                </h2>
                <p className="mt-3 text-sm text-slate-500 leading-relaxed">
                  选择您的工程业态及结构形式，自动依据陕西关中（西安、咸阳、宝鸡）或陕北（延安、榆林）、陕南（汉中）系数模型动态输出建安单方造价预算区间。
                </p>
              </div>

              {/* Cost Calculator Component */}
              <CostCalculator onPreFillInquiry={handleCalculatorExport} />
            </div>
          </section>

          {/* Section 6: AI Cost Advisor Consultant Section */}
          <section ref={aiRef} className="py-20 bg-slate-900 text-white" id="ai-section">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
                
                {/* Intro on left */}
                <div className="lg:col-span-4 space-y-6 text-left">
                  <div className="inline-flex items-center space-x-1.5 bg-amber-500 text-slate-950 text-xs px-3 py-1 rounded font-bold uppercase tracking-wider">
                    <Bot className="w-3.5 h-3.5" />
                    <span>智能工程脑 Intelligence</span>
                  </div>
                  
                  <h2 className="text-2xl sm:text-3xl font-black tracking-tight text-white">
                    筑久造价大模型 <br />
                    24小时全天候顾问
                  </h2>
                  
                  <p className="text-xs sm:text-sm text-slate-400 leading-relaxed">
                    基于谷歌先进的 Gemini AI 神经网络，深度嵌入《陕西省消耗量定额》及建安大宗材料调价规程，为您提供即时、专业的技术套算及招投标合规解答。
                  </p>

                  <div className="space-y-4 text-xs pt-2">
                    <div className="flex items-center space-x-3 text-slate-300">
                      <div className="p-1.5 bg-slate-800 rounded">
                        <BookOpen className="w-4 h-4 text-amber-500" />
                      </div>
                      <span>契合 GB50500 算量原则</span>
                    </div>
                    <div className="flex items-center space-x-3 text-slate-300">
                      <div className="p-1.5 bg-slate-800 rounded">
                        <Database className="w-4 h-4 text-amber-500" />
                      </div>
                      <span>关中/陕北/陕南工程定额调差</span>
                    </div>
                  </div>
                </div>

                {/* AIConsultant Chat Room on right */}
                <div className="lg:col-span-8 w-full">
                  <AIConsultant />
                </div>

              </div>
            </div>
          </section>

          {/* Section 7: Classic cases track record */}
          <div ref={casesRef} id="cases-anchor">
            <CaseStudies />
          </div>

          {/* Section 8: Cooperation & Request section */}
          <section ref={contactRef} className="py-20 bg-slate-50 border-t border-slate-200" id="contact-section">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
                
                {/* Left contact info */}
                <div className="lg:col-span-5 space-y-8 text-left">
                  <div>
                    <span className="text-xs font-bold text-amber-600 uppercase tracking-widest block mb-2">预约登记 Booking</span>
                    <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
                      联系筑久恒业，规划工程未来
                    </h2>
                    <p className="mt-3 text-sm text-slate-500 leading-relaxed">
                      欢迎建设单位、设计院、施工总承包方及财政监察部门来电或留言委托。我们提供专业、极具性价比的造价成果及终签服务。
                    </p>
                  </div>

                  {/* Coordinates list */}
                  <div className="space-y-4">
                    <div className="flex items-start space-x-4">
                      <div className="p-3 bg-white border border-slate-200 rounded-xl text-slate-900 shadow-sm shrink-0">
                        <MapPin className="w-5 h-5" />
                      </div>
                      <div>
                        <p className="text-[10px] uppercase text-slate-400 font-bold">西安总部地址 Address</p>
                        <p className="text-xs sm:text-sm font-semibold text-slate-900 mt-1">
                          陕西省西安市高新区锦业路绿地领海大厦A座18层
                        </p>
                      </div>
                    </div>

                    <div className="flex items-start space-x-4">
                      <div className="p-3 bg-white border border-slate-200 rounded-xl text-slate-900 shadow-sm shrink-0">
                        <Phone className="w-5 h-5" />
                      </div>
                      <div>
                        <p className="text-[10px] uppercase text-slate-400 font-bold">业务咨询专线 Hotline</p>
                        <p className="text-xs sm:text-sm font-bold text-amber-600 mt-1">
                          029-8845-6677 / 138-0290-XXXX
                        </p>
                      </div>
                    </div>

                    <div className="flex items-start space-x-4">
                      <div className="p-3 bg-white border border-slate-200 rounded-xl text-slate-900 shadow-sm shrink-0">
                        <Mail className="w-5 h-5" />
                      </div>
                      <div>
                        <p className="text-[10px] uppercase text-slate-400 font-bold">商务直连邮箱 Email</p>
                        <p className="text-xs sm:text-sm font-semibold text-slate-900 mt-1">
                          cooperate@sxzjhy.com
                        </p>
                      </div>
                    </div>

                    <div className="flex items-start space-x-4">
                      <div className="p-3 bg-white border border-slate-200 rounded-xl text-slate-900 shadow-sm shrink-0">
                        <Clock className="w-5 h-5" />
                      </div>
                      <div>
                        <p className="text-[10px] uppercase text-slate-400 font-bold">执业工作时间 Work Hours</p>
                        <p className="text-xs sm:text-sm text-slate-600 mt-1">
                          周一至周五 09:00 - 18:00 (法定节假日除外，造价大模型24小时在线)
                        </p>
                      </div>
                    </div>
                  </div>

                  {/* Shaanxi geography layout placeholder card */}
                  <div className="p-5 bg-gradient-to-br from-slate-900 to-slate-800 rounded-2xl text-white space-y-3.5 relative overflow-hidden shadow-xl">
                    <div className="absolute right-0 bottom-0 opacity-10 text-8xl font-black -mr-4 -mb-4 font-mono">
                      MAP
                    </div>
                    <h4 className="text-xs font-bold text-amber-400 flex items-center space-x-1">
                      <Target className="w-4 h-4" />
                      <span>陕西本地化服务交付圈</span>
                    </h4>
                    <p className="text-[11px] text-slate-300 leading-relaxed">
                      公司在西安设总院，于**榆林**设陕北造价分中心（辐射神木、府谷），在**咸阳、宝鸡**派驻现场踏勘工程顾问，高效对接施工现场计量，24小时到达关中各大项目红线。
                    </p>
                  </div>
                </div>

                {/* Right form block */}
                <div className="lg:col-span-7">
                  <InquiryForm 
                    preFilledData={preFilledData} 
                    onSuccess={handleInquirySuccess} 
                  />
                </div>

              </div>
            </div>
          </section>

        </main>
      )}

      {/* Footer Credentials */}
      <Footer />

    </div>
  );
}
