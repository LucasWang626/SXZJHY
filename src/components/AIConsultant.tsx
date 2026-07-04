/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useRef, useEffect } from 'react';
import { ChatMessage } from '../types';
import { Cpu, Send, Bot, User, Trash2, HelpCircle, Loader2, Landmark, Calculator } from 'lucide-react';

export default function AIConsultant() {
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: 'welcome',
      role: 'model',
      text: `您好！我是陕西筑久恒业项目管理有限公司的 **AI造价控制与工程咨询助手**。

我熟悉《建设工程工程量清单计价规范》(GB50500-2013)、《陕西省建设工程消耗量定额》以及关中、陕北等地区的建安单方指标。

您可以问我任何关于：
1. **各类建设项目单方造价参考** (写字楼、钢厂房、住宅、人防车库)
2. **全过程造价管控方案** (决策、招标、施工现场签证审核、决算审计)
3. **招投标合规性建议与招标控制价编制要求**
4. **地基处理（如湿陷性黄土强夯、水泥桩）成本预估**

请问您手头有什么项目需要我帮您出谋划策吗？`,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    },
  ]);

  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const chatEndRef = useRef<HTMLDivElement>(null);

  const starterQuestions = [
    "陕西地区高层住宅单方造价一般是多少？",
    "全过程造价控制的关键节点是什么？",
    "钢结构厂房预算编制中常见漏项有哪些？",
    "陕北地貌地基处理会增加多少造价？"
  ];

  const scrollToBottom = () => {
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, loading]);

  const handleSend = async (textToSend: string) => {
    const trimmed = textToSend.trim();
    if (!trimmed || loading) return;

    const userMessage: ChatMessage = {
      id: `user-${Date.now()}`,
      role: 'user',
      text: trimmed,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    };

    setMessages((prev) => [...prev, userMessage]);
    setInput('');
    setLoading(true);

    try {
      const response = await fetch('/api/gemini/budget-consult', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          messages: [...messages, userMessage].map((m) => ({
            role: m.role,
            text: m.text,
          })),
        }),
      });

      if (!response.ok) {
        throw new Error('API request failed');
      }

      const data = await response.json();
      const modelMessage: ChatMessage = {
        id: `model-${Date.now()}`,
        role: 'model',
        text: data.reply,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      };

      setMessages((prev) => [...prev, modelMessage]);
    } catch (error) {
      console.error("Failed to fetch advice:", error);
      const errorMessage: ChatMessage = {
        id: `error-${Date.now()}`,
        role: 'model',
        text: "抱歉，造价咨询服务网络连接出现了问题。请确认您的后台服务器已正确配置，或者在下方留下您的电话，我们的注册造价师会直接与您电话沟通解答疑问。",
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      };
      setMessages((prev) => [...prev, errorMessage]);
    } finally {
      setLoading(false);
    }
  };

  const clearChat = () => {
    if (window.confirm("确定要清空与造价专家的对话历史吗？")) {
      setMessages([
        {
          id: 'welcome-reset',
          role: 'model',
          text: "对话已重置。我是筑久恒业首席造价顾问，请问您有新的工程项目需要估算或评估吗？",
          timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        }
      ]);
    }
  };

  // Safe renderer to render text with bold syntax (**bold**) and elegant lists/linebreaks
  const renderMessageContent = (text: string) => {
    const lines = text.split('\n');
    return lines.map((line, lineIdx) => {
      // Check if it's a heading-like or strong bold sentence
      let processedLine = line;
      
      // Parse **text** into <strong>text</strong>
      const boldRegex = /\*\*(.*?)\*\*/g;
      const parts = [];
      let lastIndex = 0;
      let match;
      
      while ((match = boldRegex.exec(line)) !== null) {
        if (match.index > lastIndex) {
          parts.push(line.substring(lastIndex, match.index));
        }
        parts.push(<strong key={match.index} className="text-slate-900 font-extrabold font-semibold bg-amber-500/10 px-1 rounded text-amber-950">{match[1]}</strong>);
        lastIndex = boldRegex.lastIndex;
      }
      
      if (lastIndex < line.length) {
        parts.push(line.substring(lastIndex));
      }

      const isListItem = line.trim().startsWith('-') || line.trim().startsWith('•') || /^\d+\./.test(line.trim());

      return (
        <div 
          key={lineIdx} 
          className={`min-h-[1.5rem] leading-relaxed text-sm ${
            isListItem ? 'pl-4 my-1.5 text-slate-800' : 'my-1 text-slate-700'
          }`}
        >
          {parts.length > 0 ? parts : line}
        </div>
      );
    });
  };

  return (
    <div className="bg-slate-50 rounded-2xl border border-slate-200 shadow-xl overflow-hidden flex flex-col h-[650px]" id="ai-consultant-wrapper">
      {/* Header */}
      <div className="bg-slate-900 px-6 py-4 flex items-center justify-between text-white border-b border-slate-800 shrink-0">
        <div className="flex items-center space-x-3">
          <div className="p-2 bg-amber-500 text-slate-950 rounded-lg shadow-md shadow-amber-500/10">
            <Bot className="w-5 h-5" />
          </div>
          <div>
            <h3 className="text-base font-bold flex items-center">
              <span>筑久AI智能造价助理</span>
              <span className="ml-2 px-1.5 py-0.5 text-[9px] font-mono font-bold bg-amber-500/20 border border-amber-500/30 text-amber-400 rounded">
                国家注册造价师知识库
              </span>
            </h3>
            <p className="text-[10px] text-slate-400">
              实时解答：定额套算、单方成本指标、招标合规及全过程管控要点
            </p>
          </div>
        </div>
        <button
          onClick={clearChat}
          className="p-1.5 hover:bg-slate-800 rounded-md text-slate-400 hover:text-red-400 transition-colors"
          title="清空对话"
          id="btn-clear-chat"
        >
          <Trash2 className="w-4 h-4" />
        </button>
      </div>

      {/* Main chat board */}
      <div className="flex-1 overflow-y-auto p-4 sm:p-6 space-y-4" id="chat-messages-container">
        {messages.map((msg) => {
          const isModel = msg.role === 'model';
          return (
            <div
              key={msg.id}
              className={`flex items-start space-x-3 max-w-[85%] ${
                isModel ? 'mr-auto' : 'ml-auto flex-row-reverse space-x-reverse'
              }`}
            >
              {/* Avatar */}
              <div
                className={`w-8 h-8 rounded-full shrink-0 flex items-center justify-center text-xs font-bold ${
                  isModel 
                    ? 'bg-gradient-to-br from-amber-500 to-amber-600 text-slate-950 shadow-sm' 
                    : 'bg-slate-800 text-white shadow-sm'
                }`}
              >
                {isModel ? <Bot className="w-4 h-4" /> : <User className="w-4 h-4" />}
              </div>

              {/* Bubble body */}
              <div className="space-y-1">
                <div
                  className={`p-3.5 sm:p-4 rounded-2xl shadow-sm text-sm ${
                    isModel
                      ? 'bg-white text-slate-800 border border-slate-200/80 rounded-tl-sm'
                      : 'bg-slate-900 text-white rounded-tr-sm'
                  }`}
                >
                  {isModel ? renderMessageContent(msg.text) : <p className="leading-relaxed">{msg.text}</p>}
                </div>
                {/* Time */}
                <p className={`text-[10px] text-slate-400 px-2 ${isModel ? 'text-left' : 'text-right'}`}>
                  {msg.timestamp}
                </p>
              </div>
            </div>
          );
        })}

        {/* Loading Indicator */}
        {loading && (
          <div className="flex items-start space-x-3 mr-auto max-w-[80%] animate-pulse">
            <div className="w-8 h-8 rounded-full bg-amber-500 text-slate-950 flex items-center justify-center shrink-0">
              <Bot className="w-4 h-4" />
            </div>
            <div className="bg-white border border-slate-200/80 p-4 rounded-2xl rounded-tl-sm flex items-center space-x-2 text-slate-500 text-xs">
              <Loader2 className="w-4 h-4 animate-spin text-amber-500" />
              <span>造价专家正在调阅陕西消耗定额及单方成本库，计算中...</span>
            </div>
          </div>
        )}
        <div ref={chatEndRef} />
      </div>

      {/* Quick starter questions panel */}
      <div className="px-4 py-2 border-t border-slate-200 bg-white shrink-0">
        <p className="text-[10px] text-slate-400 font-bold mb-1.5 flex items-center space-x-1 uppercase tracking-wider">
          <HelpCircle className="w-3 h-3 text-amber-500" />
          <span>您可能想咨询：</span>
        </p>
        <div className="flex gap-1.5 overflow-x-auto pb-1 scrollbar-hide flex-wrap">
          {starterQuestions.map((q, idx) => (
            <button
              key={idx}
              onClick={() => handleSend(q)}
              disabled={loading}
              className="text-[11px] bg-slate-100 hover:bg-amber-500/10 hover:text-amber-900 hover:border-amber-500/40 text-slate-600 px-2.5 py-1.5 border border-slate-200 rounded-full transition-all shrink-0 cursor-pointer disabled:opacity-50"
              id={`chat-starter-${idx}`}
            >
              {q}
            </button>
          ))}
        </div>
      </div>

      {/* Input container */}
      <div className="p-4 border-t border-slate-200 bg-white shrink-0 flex items-center space-x-2">
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === 'Enter') handleSend(input);
          }}
          placeholder="输入您的项目咨询（如：西安写字楼造价、钢结构厂房预算常见漏项）..."
          className="flex-1 rounded-xl bg-slate-50 border border-slate-200 px-4 py-3 text-xs sm:text-sm text-slate-800 focus:outline-none focus:ring-2 focus:ring-slate-900 focus:bg-white transition-all"
          disabled={loading}
          id="chat-input-text"
        />
        <button
          onClick={() => handleSend(input)}
          disabled={!input.trim() || loading}
          className="p-3 bg-slate-900 hover:bg-slate-800 disabled:bg-slate-200 text-white disabled:text-slate-400 rounded-xl transition-all flex items-center justify-center shadow-md cursor-pointer disabled:cursor-not-allowed"
          id="chat-send-btn"
        >
          <Send className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
}
