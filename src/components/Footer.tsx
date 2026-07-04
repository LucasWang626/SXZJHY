/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { Building2, Phone, Mail, MapPin, Shield, Scroll, Award } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-slate-950 text-slate-300 pt-16 pb-8 border-t border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Company Brief */}
          <div className="space-y-4">
            <div className="flex items-center space-x-3">
              <div className="p-2 bg-amber-500 rounded text-slate-950">
                <Building2 className="w-6 h-6" />
              </div>
              <span className="font-extrabold text-lg text-white tracking-wider">
                陕西筑久恒业
              </span>
            </div>
            <p className="text-sm text-slate-400 leading-relaxed">
              陕西筑久恒业项目管理有限公司，是一家立足于陕西西安、服务西北、辐射全国的专业化建设工程项目管理与造价咨询服务机构。我们秉持“筑福百代，久拓恒业”的企业宗旨，以最专业的测算规避投资风险，以最严谨的管理创造工程价值。
            </p>
            <div className="flex space-x-4 pt-2">
              <div className="flex items-center space-x-1 text-xs text-amber-500/80 bg-amber-500/10 px-2 py-1 border border-amber-500/20 rounded">
                <Shield className="w-3.5 h-3.5" />
                <span>诚信备案资质</span>
              </div>
              <div className="flex items-center space-x-1 text-xs text-cyan-400/80 bg-cyan-400/10 px-2 py-1 border border-cyan-400/20 rounded">
                <Award className="w-3.5 h-3.5" />
                <span>注册造价工程师</span>
              </div>
            </div>
          </div>

          {/* Core Focus Areas */}
          <div>
            <h3 className="text-white font-bold text-base tracking-wide border-l-4 border-amber-500 pl-3 mb-6">
              核心服务板块
            </h3>
            <ul className="space-y-3 text-sm">
              <li>
                <a href="#services" className="hover:text-amber-400 transition-colors flex items-center space-x-1">
                  <span>• 建设工程概、预算与结算审核</span>
                </a>
              </li>
              <li>
                <a href="#services" className="hover:text-amber-400 transition-colors flex items-center space-x-1">
                  <span>• 全过程造价管理咨询 (Full Lifecycle)</span>
                </a>
              </li>
              <li>
                <a href="#services" className="hover:text-amber-400 transition-colors flex items-center space-x-1">
                  <span>• 工程项目招标代理及控制价编制</span>
                </a>
              </li>
              <li>
                <a href="#services" className="hover:text-amber-400 transition-colors flex items-center space-x-1">
                  <span>• 建设项目全流程管理与工程监理</span>
                </a>
              </li>
              <li>
                <a href="#services" className="hover:text-amber-400 transition-colors flex items-center space-x-1">
                  <span>• 财政投资评审与司法造价鉴定</span>
                </a>
              </li>
            </ul>
          </div>

          {/* Industry Code Standards */}
          <div>
            <h3 className="text-white font-bold text-base tracking-wide border-l-4 border-amber-500 pl-3 mb-6">
              执业执行标准
            </h3>
            <div className="space-y-4">
              <div className="flex items-start space-x-2.5">
                <Scroll className="w-5 h-5 text-amber-500 shrink-0 mt-0.5" />
                <div className="text-xs">
                  <p className="font-bold text-slate-200">GB50500-2013 规范</p>
                  <p className="text-slate-400">建设工程工程量清单计价规范，国家强制执行标准。</p>
                </div>
              </div>
              <div className="flex items-start space-x-2.5">
                <Scroll className="w-5 h-5 text-amber-500 shrink-0 mt-0.5" />
                <div className="text-xs">
                  <p className="font-bold text-slate-200">陕西省建设工程消耗量定额</p>
                  <p className="text-slate-400">陕西省住建厅最新土木、建筑、安装、市政消耗定额。</p>
                </div>
              </div>
            </div>
          </div>

          {/* Contact Details */}
          <div>
            <h3 className="text-white font-bold text-base tracking-wide border-l-4 border-amber-500 pl-3 mb-6">
              联系我们
            </h3>
            <ul className="space-y-4 text-sm">
              <li className="flex items-start space-x-3">
                <MapPin className="w-5 h-5 text-amber-500 shrink-0 mt-1" />
                <span className="text-slate-300 leading-relaxed">
                  陕西省西安市高新区锦业路绿地领海大厦A座18层1806室
                </span>
              </li>
              <li className="flex items-center space-x-3">
                <Phone className="w-5 h-5 text-amber-500 shrink-0" />
                <span className="text-slate-300">029-8845-6677</span>
              </li>
              <li className="flex items-center space-x-3">
                <Mail className="w-5 h-5 text-amber-500 shrink-0" />
                <span className="text-slate-300">service@sxzjhy.com</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Divider & Copyright */}
        <div className="border-t border-slate-800 mt-12 pt-8 flex flex-col sm:flex-row items-center justify-between text-xs text-slate-400">
          <p>© 2026 陕西筑久恒业项目管理有限公司. 保留所有权利。</p>
          <div className="flex space-x-6 mt-4 sm:mt-0">
            <span className="hover:text-amber-400 cursor-pointer transition-colors">陕ICP备2026008129号-1</span>
            <span className="hover:text-amber-400 cursor-pointer transition-colors">建设厅备案合规机构</span>
            <span className="hover:text-amber-400 cursor-pointer transition-colors">服务条款</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
