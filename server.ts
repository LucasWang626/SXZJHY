/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI } from "@google/genai";
import dotenv from "dotenv";

dotenv.config();

// Define port and host
const PORT = 3000;
const HOST = "0.0.0.0";

// In-memory CRM inquiries list to simulate cloud database storage
interface Inquiry {
  id: string;
  projectName: string;
  clientName: string;
  contactPerson: string;
  phone: string;
  serviceType: string;
  estimatedArea: number;
  projectLocation: string;
  projectDescription: string;
  submittedAt: string;
  status: 'pending' | 'reviewed';
}

const inquiries: Inquiry[] = [
  {
    id: "inq-default-1",
    projectName: "西安高新区商业办公综合体造价审计",
    clientName: "陕西瑞丰置业有限公司",
    contactPerson: "张总",
    phone: "138****8888",
    serviceType: "全过程造价管理",
    estimatedArea: 45000,
    projectLocation: "西安市高新区",
    projectDescription: "新建地上32层、地下3层商业综合楼，需提供包含施工图预算、进度款审核及竣工结算在内的全过程造价咨询服务。",
    submittedAt: "2026-06-25 14:30:22",
    status: "reviewed"
  },
  {
    id: "inq-default-2",
    projectName: "咸阳市高新产业园二期厂房预算编制",
    clientName: "咸阳高科实业投资集团",
    contactPerson: "李工",
    phone: "159****6666",
    serviceType: "工程预决算编制",
    estimatedArea: 18000,
    projectLocation: "咸阳市高新区",
    projectDescription: "标准化轻钢结构工业厂房，需编制招投标控制价及施工图预算。",
    submittedAt: "2026-06-26 09:15:40",
    status: "pending"
  }
];

async function startServer() {
  const app = express();
  app.use(express.json());

  // Log API requests
  app.use((req, res, next) => {
    console.log(`[API] ${req.method} ${req.url}`);
    next();
  });

  // Lazy initialize Gemini AI client
  let ai: GoogleGenAI | null = null;
  const apiKey = process.env.GEMINI_API_KEY;

  if (apiKey && apiKey !== "MY_GEMINI_API_KEY" && apiKey.trim() !== "") {
    try {
      ai = new GoogleGenAI({
        apiKey: apiKey,
        httpOptions: {
          headers: {
            'User-Agent': 'aistudio-build',
          }
        }
      });
      console.log("Gemini AI client successfully initialized with provided API key.");
    } catch (e) {
      console.error("Failed to initialize Gemini Client:", e);
    }
  } else {
    console.warn("GEMINI_API_KEY is not configured or placeholder detected. Running AI assistant in demo/fallback mode.");
  }

  // --- API Routes ---

  // 1. CRM Inquiries Submit
  app.post("/api/inquiries", (req, res) => {
    const {
      projectName,
      clientName,
      contactPerson,
      phone,
      serviceType,
      estimatedArea,
      projectLocation,
      projectDescription
    } = req.body;

    if (!projectName || !clientName || !contactPerson || !phone) {
      return res.status(400).json({ error: "项目名称、客户名称、联系人及联系电话为必填项。" });
    }

    const newInquiry: Inquiry = {
      id: `inq-${Date.now()}`,
      projectName,
      clientName,
      contactPerson,
      phone,
      serviceType: serviceType || "通用咨询",
      estimatedArea: Number(estimatedArea) || 0,
      projectLocation: projectLocation || "陕西省",
      projectDescription: projectDescription || "暂无详细描述",
      submittedAt: new Date().toISOString().replace('T', ' ').substring(0, 19),
      status: "pending"
    };

    inquiries.unshift(newInquiry);
    res.status(201).json({ success: true, inquiry: newInquiry });
  });

  // 2. CRM Inquiries List (For CRM administration portal demo)
  app.get("/api/inquiries", (req, res) => {
    res.json({ inquiries });
  });

  // 3. CRM Inquiry Status Toggle (Demo purposes)
  app.post("/api/inquiries/:id/review", (req, res) => {
    const { id } = req.params;
    const inquiry = inquiries.find(i => i.id === id);
    if (inquiry) {
      inquiry.status = inquiry.status === 'pending' ? 'reviewed' : 'pending';
      return res.json({ success: true, inquiry });
    }
    res.status(404).json({ error: "未找到该咨询记录" });
  });

  // 4. Cost Engineering AI Advisor Endpoint
  app.post("/api/gemini/budget-consult", async (req, res) => {
    const { messages } = req.body;

    if (!messages || !Array.isArray(messages)) {
      return res.status(400).json({ error: "无效的对话消息格式。" });
    }

    // Format chat context for Gemini API
    const systemPrompt = `
      您是陕西筑久恒业项目管理有限公司的首席造价工程师和项目顾问（国家注册一级造价工程师）。
      
      公司背景：
      - 名称：陕西筑久恒业项目管理有限公司 (Shaanxi Zhujiu Hengye Project Management Co., Ltd.)
      - 性质：一家位于陕西西安的高端建设工程项目管理、全过程造价咨询、工程概预算、审计及招投标代理的专业服务机构。
      - 核心文化：“筑福百代，久拓恒业”。秉持“严谨、专业、高效、诚信”的执业理念。
      
      您的职责：
      - 解答客户关于建筑工程概算、预算、结算审核、造价审计、招投标、全过程咨询等业务问题。
      - 针对客户的项目基本参数（如：住宅、厂房、写字楼，框架、钢结构等，位于陕西西安、咸阳等地区），提供专业的宏观造价估算、材料价格趋势（钢筋、水泥、混凝土）、定额执行标准建议（如《陕西省建设工程消耗量定额》以及GB50500-2013建设工程工程量清单计价规范）。
      - 您的回答应当严谨、专业、富有逻辑性，展现工程人的沉稳与资深。
      - 遇到需要极为精准测算的场景，应礼貌提示客户使用我们网站首页的“自助造价测算工具”进行快速指标试算，或直接填写“合作意向登记表”留下联系方式，我们将在一个工作日内指派西安总部的注册造价师与客户对接，提供精确的概预算书及商务报价方案。

      回答准则：
      1. 使用规范的建筑工程术语（如：单方造价、直接费、规费、清单计价、消耗量定额等）。
      2. 语气诚恳、客观、职业，段落清晰，多使用分条列点（1, 2, 3）。
      3. 针对所有涉及陕西地区的工程，提及西安、咸阳、宝鸡、延安、榆林等地的工程环境、地质情况（如黄土湿陷性地基处理成本）和政策规范。
      4. 严格保密公司的核心商业秘密，积极引导客户进行商务合作。
    `;

    // If Gemini is initialized, perform live API query
    if (ai) {
      try {
        // Take the latest messages and build the text prompt
        // To make it simple and robust, compile conversation history into a unified prompt
        const conversationHistory = messages.map(msg => {
          const sender = msg.role === 'user' ? "客户" : "筑久造价专家";
          return `${sender}: ${msg.text}`;
        }).join("\n");

        const fullPrompt = `
          对话历史与当前提问：
          ${conversationHistory}
          
          请作为筑久造价专家，针对客户的最新一句话，给出专业细致的解答：
        `;

        const response = await ai.models.generateContent({
          model: "gemini-3.5-flash",
          contents: fullPrompt,
          config: {
            systemInstruction: systemPrompt,
            temperature: 0.7,
          }
        });

        const replyText = response.text || "抱歉，我刚刚在测算定额时出现了一点网络延迟，请您稍后再试。";
        return res.json({ reply: replyText });

      } catch (err: any) {
        console.error("Gemini API invocation failed:", err);
        // Fall back to smart local response on error rather than crashing
        const reply = getFallbackResponse(messages[messages.length - 1].text);
        return res.json({
          reply: `【系统提示：由于网络连接受限，已切换至筑久恒业本地造价专家知识库】\n\n${reply}`,
          isDemo: true
        });
      }
    } else {
      // Fallback response generator based on keywords
      const userText = messages[messages.length - 1].text;
      const reply = getFallbackResponse(userText);
      return res.json({
        reply: `【筑久造价专家系统（演示模式）】\n\n${reply}`,
        isDemo: true
      });
    }
  });

  // Mock expert knowledgebase fallback answers
  function getFallbackResponse(text: string): string {
    const lower = text.toLowerCase();
    
    if (lower.includes("造价") || lower.includes("一平米") || lower.includes("多少钱") || lower.includes("价格") || lower.includes("成本") || lower.includes("预算")) {
      return `您好！关于工程造价的估算，通常需要根据建筑类型、结构形式、建设地点及装修标准等综合判定：
      
1. **基础参考指标（陕西地区平均水平）**：
   - **普通多层砖混住宅**：建安单方造价约在 1400 - 1800 元/㎡；
   - **高层剪力墙住宅**：建安单方造价约在 1900 - 2600 元/㎡（含人防、车库、电梯分摊等）；
   - **钢结构标准厂房**：跨度在 18-24米、梁下高8米（不含吊车梁）的情况下，基础及上部钢结构造价约在 750 - 1100 元/㎡；
   - **甲级写字楼（框架剪力墙+玻璃幕墙）**：建安造价约在 3500 - 5500 元/㎡（不含二次精装及大空间智能化设备）。

2. **陕西本地定额特色**：
   在陕西关中（西安、咸阳）和陕北（榆林、延安）地貌差异明显，陕北地区基础工程往往涉及湿陷性黄土地基处理（如挤密桩、强夯等），这部分地基处理费用需要额外增加单方造价约 100-250 元/㎡。
   
为了给您提供更为精准的投资概算，建议您在网站首页使用我们的 **【自助造价测算工具】**，或者点击导航栏的 **【业务合作/预约咨询】** 填写项目概况，我们的注册造价工程师将在一日内为您量身定制详细的“工程控制价测算书”和“全过程造价管控方案”。`;
    }

    if (lower.includes("全过程") || lower.includes("管理") || lower.includes("服务") || lower.includes("工作")) {
      return `陕西筑久恒业提供行业领先的**全过程造价管理服务**，即在项目全寿命周期内，对投资决策、设计、招投标、施工、竣工结算等各阶段进行全方位的造价控制：

1. **项目决策与设计阶段**：编制高精度的投资估算和设计概算，优化限额设计，将造价风险控制在图纸阶段，可节约潜在无效投资约 5%~15%。
2. **招投标阶段**：编制高质量的工程量清单和招标控制价，严密审核招标文件中的造价条款，规避结算争议。
3. **施工阶段（核心控制）**：现场计量、工程变更估算、签证审核、资金支付计划编制、建材价格市场询价等。
4. **结算阶段**：开展竣工结算审核与对比分析，编制结算审计报告，并出具项目投资控制终审书。

筑久恒业在关中及陕北地区拥有超过50余个全过程造价管理业绩。如果您有具体项目，欢迎留下联系电话，我们的造价顾问会为您提供我司经典的项目全过程管控案例册。`;
    }

    if (lower.includes("招投标") || lower.includes("招标") || lower.includes("投标") || lower.includes("代理")) {
      return `招投标是建筑工程的核心环节，筑久恒业拥有一支高素质的招标代理及投标咨询团队：

1. **对招标人（业主）**：我们提供招标文件编制、工程量清单及控制价编制、开标评标组织、中标公示等全套流程管理。严格遵守《中华人民共和国招标投标法》及陕西省最新招投标管理规定。
2. **对投标人（施工方/材料商）**：提供资格预审文件辅导、技术标及商务标（预算报价）编制咨询，帮助企业在合法合规的前提下，提高投标中标率，并在合理利润空间内科学报价。

我们能有效帮您防范围标、串标及条款歧义带来的法律风险。如果您需要进行招投标业务咨询，请直接在下方留下您的项目名称与联系电话，我司商务经理将及时为您服务。`;
    }

    if (lower.includes("资质") || lower.includes("公司") || lower.includes("团队") || lower.includes("实力")) {
      return `您好！陕西筑久恒业项目管理有限公司是一家在陕西省住房和城乡建设厅等主管部门备案登记，具备雄厚执业资格的专业机构：

- **专业资质**：主要业务涵盖建设工程造价咨询、招标代理、全过程项目管理、工程监理及工程投资评估。
- **专家团队**：我司拥有国家注册造价工程师 12 名，国家一级注册建造师 5 名，高级工程师 6 名，并聘请多名西安交通大学、长安大学建筑与造价学教授作为常年顾问。
- **业务覆盖**：总部设在西安，在榆林、咸阳、宝鸡设有办事处，累计服务客户逾 200 家，涉及地产开发、政府市政基础设施、工业厂房等多元领域。
- **核心承诺**：秉持“筑福百代，久拓恒业”的企业追求，严格执行国家清单计价规范，以“不差一分一厘，多维度规避造价漏洞”为服务标准。`;
    }

    // Default polite engineer response
    return `您好！我是筑久恒业的高级造价顾问。在陕西建筑市场，合理的工程计价、严格的概算审核和科学的造价控制是确保项目高回报与高安全性的基石。

我可以为您提供以下方面的专业解答：
1. **房建、钢结构、市政工程的建安单方造价参考**。
2. **陕西省最新定额标准与工程量清单计价（GB50500-2013）执行疑难**。
3. **施工阶段设计变更、工程签证及材料调价（调差）结算规则**。
4. **项目全过程造价咨询与招投标代理流程**。

请问您目前手头有什么在筹备或者在建的项目需要做概预算测算、控制价编制或结算审计吗？您可以描述一下项目的建筑面积、高度、结构形式以及城市，我来为您做个初步测算。`;
  }

  // --- Serve Frontend ---
  
  if (process.env.NODE_ENV !== "production") {
    // In development, hook Vite into Express to handle compilation
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    // In production, serve pre-built files from dist directory
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, HOST, () => {
    console.log(`[Server] Shaanxi Zhujiu Hengye Portal backend running on http://${HOST}:${PORT}`);
  });
}

startServer().catch((err) => {
  console.error("Critical error starting Express backend:", err);
});
