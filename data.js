window.SITE = {
  updated: "2026-12-28",
  line: "https://line.me/R/oaMessage/%40119czdud/?",
  mail: "mailto:b2blinktw@gmail.com?subject=SV%20Finds%20Taiwan%20-%20factory%20request",
  yt: { zh: "https://www.youtube.com/@svfindstw", en: "https://www.youtube.com/@svfindstaiwan" },
  goal: { zh: "2027-01-31 前 30 家台灣工廠登記想被媒合", en: "30 Taiwan factories ready to partner by Jan 31, 2027", target: 30, current: 0 },
  factories: [
    { id: "sew", zh: "車縫・成衣・鞋", en: "Sewing, apparel, footwear" },
    { id: "metal", zh: "金屬加工・扣件", en: "Metalwork & fasteners" },
    { id: "elec", zh: "電子組裝", en: "Electronics assembly" },
    { id: "food", zh: "食品・包裝", en: "Food & packaging" },
    { id: "plastic", zh: "塑膠・射出", en: "Plastics & molding" },
    { id: "other", zh: "其他製造", en: "Other manufacturing" }
  ],
  // 首頁地圖：每家新創＝矽谷那側的一個點；needs＝它要的工廠類型（連到台灣那側）
  startups: [
    { id: "hermai", name: "Hermai", sec: "1-1", x: 14, y: 12, needs: ["sew","elec","metal","food"],
      zh: { buy: "向台灣工廠買作業員第一人稱的雙手操作影片", money: "未公開", how: "已和數十間台灣工廠合作" },
      en: { buy: "Buys first-person hands-on footage from Taiwan factory floors", money: "Not disclosed", how: "Already works with dozens of Taiwan factories" } },
    { id: "visionlab", name: "Vision Lab", sec: "1-2", x: 30, y: 24, needs: ["elec","metal","food","plastic"],
      zh: { buy: "工廠第一人稱影片＋SOP 等級的流程知識", money: "種子輪 600 萬美元", how: "合作工廠合計已賺逾 100 萬美元授權收入" },
      en: { buy: "First-person factory video paired with SOP-level process knowledge", money: "US$6M seed", how: "Partner factories have earned over US$1M combined" } },
    { id: "allus", name: "Allus AI", sec: "1-3", x: 12, y: 36, needs: ["elec","food","plastic"],
      zh: { buy: "用工廠影片抓瑕疵、把人工作業標準化", money: "種子輪 600 萬美元", how: "按每座工廠收月費" },
      en: { buy: "Factory video for defect checks and task standardization", money: "US$6M seed", how: "Monthly fee per factory" } },
    { id: "bloom", name: "Bloom", sec: "2-1", x: 30, y: 48, needs: ["metal","elec","plastic"],
      zh: { buy: "幫無人機、機器人公司找零件供應商", money: "種子輪 360 萬美元", how: "已有 140 多家硬體公司用過" },
      en: { buy: "Finds part suppliers for drone and robotics companies", money: "US$3.6M seed", how: "Used by 140+ hardware companies" } },
    { id: "forgepoint", name: "Forgepoint", sec: "2-2", x: 10, y: 60, needs: ["metal","plastic","other"],
      zh: { buy: "替工廠做 AI 報價與業務", money: "種子輪 980 萬美元", how: "讓工廠更快回覆詢價" },
      en: { buy: "AI quoting and sales for factories", money: "US$9.8M seed", how: "Helps factories answer RFQs faster" } },
    { id: "sixsense", name: "SixSense", sec: "3-1", x: 28, y: 72, needs: ["elec"],
      zh: { buy: "把產線缺陷影像變成良率洞察", money: "850 萬美元", how: "正在拓展台灣市場" },
      en: { buy: "Turns defect images into yield insight", money: "US$8.5M", how: "Expanding into Taiwan" } },
    { id: "autofac", name: "Autofac", sec: "3-7", x: 16, y: 84, needs: ["metal"],
      zh: { buy: "自動化做金屬油管、冷卻管，檢驗是瓶頸", money: "種子前輪 450 萬美元", how: "2027 年開工；台灣彎管廠出貨附檢驗紀錄" },
      en: { buy: "Automates metal fuel and coolant lines; inspection is the bottleneck", money: "US$4.5M pre-seed", how: "Starts 2027; Taiwan tube shops can ship with test records" } },
    { id: "oaasis", name: "OAASIS", sec: "3-8", x: 32, y: 90, needs: ["food","plastic","other"],
      zh: { buy: "替中型消費品牌用 AI 排採購與生產，會算進最小訂購量與產能", money: "累計 740 萬歐元", how: "供應商報價要寫清楚最小訂購量、產能與保存期限" },
      en: { buy: "AI purchase and production planning for mid-size consumer brands, built around MOQ and capacity", money: "€7.4M total", how: "Suppliers should state MOQ, capacity and shelf life up front" } },
    { id: "aktoria", name: "Aktoria Robotics", sec: "1-5", x: 21, y: 54, needs: ["metal","elec","sew"],
      zh: { buy: "在真實工廠、倉庫收機器人遠端操作與第一人稱影片資料", money: "種子輪 600 萬美元", how: "資料來自自己的部署與合作場地；錄前先確認客戶准不准錄、按哪種時數付錢" },
      en: { buy: "Collects teleop and egocentric robot data in working factories and warehouses", money: "US$6M seed", how: "Uses its own deployments and partner sites; agree on filming rights and paid hours first" } },
    { id: "aleph", name: "Aleph", sec: "3-9", x: 8, y: 76, needs: ["plastic","food","other"],
      zh: { buy: "用 AI 優化化工、製藥廠的製程，減少非計畫停機", money: "pre-Series A 200 萬美元", how: "試點前先量好停機時數、每噸能耗、良率" },
      en: { buy: "AI process optimization for chemical and pharma plants to cut unplanned downtime", money: "US$2M pre-Series A", how: "Measure downtime, energy per ton and yield before a pilot" } },
    { id: "assemblean", name: "assemblean", sec: "2-7", x: 22, y: 6, needs: ["metal","elec","other"],
      zh: { buy: "AI 幾秒報價的整機代工，機構、電子、配線外包給歐洲與亞洲合作工廠", money: "A 輪 1,750 萬歐元", how: "報價把材料、工時、表面處理、測試分開列" },
      en: { buy: "AI-quoted contract manufacturing of complete machines, with partner factories in Europe and Asia", money: "€17.5M Series A", how: "Quote material, machining time, finishing and testing line by line" } },
    { id: "minoic", name: "Minoic Intelligence", sec: "3-10", x: 26, y: 40, needs: ["metal","food","other"],
      zh: { buy: "讓 AI 接上工廠現有的重型設備，監看生產並操作機器；採石場之後做水泥、金屬、食品廠", money: "種子前輪＋種子輪 590 萬美元", how: "先把每台機器分成「看、建議、動手」三級，指定誰能叫停" },
      en: { buy: "AI that works with a plant's existing heavy equipment to supervise production and operate machines; quarries first, then cement, metals and food", money: "US$5.9M pre-seed + seed", how: "Sort each machine into read, suggest or act, and name who can stop it" } }
  ],
  numbers: {
    zh: [ { v: 27, u: "家", l: "追蹤中的新創" }, { v: 3, u: "種", l: "工廠能接的生意" }, { v: 6, u: "百萬美元", l: "這類新創常見的種子輪" } ],
    en: [ { v: 27, u: "", l: "startups tracked" }, { v: 3, u: "", l: "ways factories can earn" }, { v: 6, u: "M USD", l: "a typical seed round here" } ]
  },
  sections: [
    { id: "1", zh: "工廠影片換收入", en: "Factory video → income", subs: [
      { id: "1-1", zh: "Hermai", en: "Hermai",
        kpis: { zh: [["未公開","募資"],["數十間","合作的台灣工廠"],["2026-05","成立"]], en: [["Not disclosed","Funding"],["Dozens","Taiwan factories"],["May 2026","Founded"]] },
        rec: [
          { d: "2026-12-15", u: "https://meet.bnext.com.tw/articles/view/53725", s: "數位時代 Meet",
            zh: ["台灣人在矽谷創辦，請工廠作業員戴雙目相機帽錄下雙手操作，清洗標註後交給矽谷 AI 實驗室", "最初做「網頁轉 API」工具，營收未達目標後轉向 AI 訓練資料；台灣工廠是最大的資料來源。產線分析等附加服務目前不收費。"],
            en: ["Founded in Silicon Valley by Taiwanese founders; operators wear stereo-camera caps to record hand work, which is cleaned, labeled and delivered to frontier AI labs", "It pivoted from a web-to-API tool to AI training data. Taiwan factories are its largest data source; line-analysis add-ons are currently free."] }
        ] },
      { id: "1-2", zh: "Vision Lab", en: "Vision Lab",
        kpis: { zh: [["600 萬美元","種子輪"],["25 人","團隊"],["逾 100 萬美元","合作工廠合計收入"]], en: [["US$6M","Seed"],["25","Team"],["US$1M+","Earned by factories, combined"]] },
        rec: [
          { d: "2026-06-16", u: "https://www.backscoop.com/newsletter-posts/vision-labs-raises-6m-to-teach-robots", s: "BackScoop",
            zh: ["2,000 多家合作工廠，合計賺了逾 100 萬美元的影片授權收入", "平均一家約 500 美元（本站換算，報導沒有寫期間與每家金額）。工廠主要在中國、印度，正往東南亞擴張，沒有提到台灣。"],
            en: ["2,000+ partner factories have earned over US$1M combined in data licensing", "That averages about US$500 each (our arithmetic; no time period or per-factory figures given). Factories are mainly in China and India, expanding into Southeast Asia; Taiwan is not mentioned."] },
          { d: "2026-06", u: "https://runtimewire.com/article/startup-spotlight-praxis-robotics-robot-training-data", s: "Runtime Wire",
            zh: ["種子輪 600 萬美元，Race Capital 領投，YC、Foothill、500 Global 參與", "在真實產線錄第一人稱與外部影片，搭配 SOP 等級的流程知識，給機器人與 AI 實驗室訓練。"],
            en: ["US$6M seed led by Race Capital with YC, Foothill and 500 Global", "Records first-person and external video on live lines, paired with SOP-level process knowledge for robotics and AI labs."] },
          { d: "2025", u: "https://www.ycombinator.com/companies/vision-lab", s: "Y Combinator",
            zh: ["宣稱 27 國、2,000 多家工廠網絡，工廠夥伴可拿資料授權收入", "工廠主與作業員在錄製現場一起確認每個步驟、工具與手法，資料才算正確。"],
            en: ["Claims a 2,000+ factory network in 27 countries; factory partners earn licensing revenue", "Owners and operators take part in capture so each step, tool and technique is recorded correctly."] }
        ] },
      { id: "1-3", zh: "Allus AI", en: "Allus AI",
        kpis: { zh: [["600 萬美元","種子輪"],["2023","成立"],["月費","按工廠收"]], en: [["US$6M","Seed"],["2023","Founded"],["Monthly","Per factory"]] },
        rec: [
          { d: "2026-12", u: "https://www.automate.org/ai/industry-insights/allus-is-building-a-bridge-to-physical-ai", s: "A3 Automate",
            zh: ["2026 春完成 600 萬美元種子輪（YC、Transpose、Pioneer）", "模型在客戶工廠本地執行，客戶可選擇不分享自家資料；正與一家知名實體 AI 公司合作，2027 年要擴大客戶。"],
            en: ["Closed a US$6M seed in spring 2026 (YC, Transpose, Pioneer)", "Models run on-site and customers can opt out of sharing data; working with a prominent physical-AI company, scaling customers in 2027."] },
          { d: "2025", u: "https://ycombinator.com/companies/allus-ai", s: "Y Combinator",
            zh: ["客戶橫跨電子、汽車、食品飲料、快消與高性能材料工廠", "用製造業專用的視覺基礎模型看機器、人與流程。"],
            en: ["Customers span electronics, automotive, food & beverage, FMCG and advanced materials", "A vision foundation model built for machines, people and processes on the floor."] }
        ] },
      { id: "1-4", zh: "Praxis・Memories.ai", en: "Praxis · Memories.ai",
        kpis: { zh: [["3 人","Praxis 團隊"],["1,600 萬美元","Memories.ai 累計"],["100 萬小時","首月錄到的影片"]], en: [["3","Praxis team"],["US$16M","Memories.ai total"],["1M hours","First-month video"]] },
        rec: [
          { d: "2026", u: "https://runtimewire.com/article/startup-spotlight-praxis-robotics-robot-training-data", s: "Runtime Wire",
            zh: ["Praxis Robotics：YC 2026 夏季，3 人，錄第一人稱示範給機器人學", "目前只確認 YC 投資，未公布金額與客戶。"],
            en: ["Praxis Robotics: YC Summer 2026, three people, records first-person demonstrations", "Only YC is confirmed as an investor; no amount or customers disclosed."] },
          { d: "2026-11-10", u: "https://fortune.com/2026/11/10/exclusive-in-the-race-for-robot-training-data-ex-meta-researchers-startup-turns-to-gig-workers-with-cameras/", s: "Fortune",
            zh: ["Memories.ai：付費請一般人戴相機錄做菜、上架、維修，累計募資 1,600 萬美元", "首月錄到逾 100 萬小時第一人稱影片，目標 2027 年 3 月前 1,000 萬小時。"],
            en: ["Memories.ai pays people to record cooking, shelving and repairs; US$16M raised", "1M+ hours in its first month; aims for 10M hours by March 2027."] }
        ] },
      { id: "1-5", zh: "Aktoria Robotics", en: "Aktoria Robotics",
        kpis: { zh: [["600 萬美元","種子輪"],["約 50 人","團隊"],["1 萬小時+","每月可用資料"]], en: [["US$6M","Seed"],["~50","Team"],["10,000+ hrs","Usable data a month"]] },
        rec: [
          { d: "2026-12-15", u: "https://analyticsindiamag.com/ai-news/aktoria-robotics-raises-6-million-seed-round-led-by-accel-to-build-robot-training-data-embargoed-for-730pm-15th-dec", s: "Analytics India Magazine",
            zh: ["舊金山，種子輪 600 萬美元，Accel 領投，YC、Pioneer Fund、Duke Capital Partners 參與", "作業員遠端操作機械手臂與人形機器人，在工廠、倉庫、醫院、實驗室做真實任務，收遠端操作、人工介入、第一人稱影片、手持夾爪 4 種資料；約 50 人多在印度，資料來自自己部署與合作場地，沒有提到台灣。"],
            en: ["San Francisco; US$6M seed led by Accel with YC, Pioneer Fund and Duke Capital Partners", "Operators remotely run arms and humanoids on real tasks in factories, warehouses, hospitals and labs, capturing teleop, intervention, egocentric video and handheld-gripper data. ~50 staff, mostly in India; uses its own deployments and partner sites; Taiwan not mentioned."] },
          { d: "2026-12-15", u: "https://www.forbes.com/sites/johnkoetsier/2026/12/15/robots-fail-all-the-time-this-startup-just-raised-6-million-to-monetize-that/", s: "Forbes",
            zh: ["成立約半年，每月交出逾 1 萬小時通過品質檢查的資料", "公司說已獲利、每週簽約營收六位數美元（未經第三方驗證）；客戶名稱未公開。"],
            en: ["About six months old; delivers 10,000+ hours a month that pass quality checks", "Says it is profitable with six figures of weekly contracted revenue (unverified); customers unnamed."] }
        ] }
    ] },
    { id: "2", zh: "AI 幫買方找工廠", en: "AI sourcing", subs: [
      { id: "2-1", zh: "Bloom", en: "Bloom",
        kpis: { zh: [["360 萬美元","種子輪"],["140+","用過的硬體公司"],["2,000+","完成媒合"]], en: [["US$3.6M","Seed"],["140+","Hardware companies"],["2,000+","Matches"]] },
        rec: [
          { d: "2026-10", u: "https://techcrunch.com/?p=3174527", s: "TechCrunch",
            zh: ["底特律，自稱美國製造版的 AI 阿里巴巴", "用 AI 處理需求、媒合、報價與議價，客戶是無人機、機器人、移動載具公司；也提供 BloomPay 融資。"],
            en: ["Detroit; calls itself an AI-native Alibaba for American manufacturing", "AI handles intake, matching, quoting and negotiation for drone, robotics and mobility companies; offers BloomPay financing."] },
          { d: "2026-09-05", u: "https://taiwannews.com.tw/en/news/6434577", s: "Taiwan News",
            zh: ["Bloom 主要找美國廠；台灣這邊，工研院 6 月起可在台灣做美國 AUVSI 的 Green UAS 評估，20 多家業者申請", "台灣零件廠接美國無人機、機器人訂單，先備好每個關鍵料的來源清單（本站 12/22 文章）。"],
            en: ["Bloom mainly sources US suppliers; in Taiwan, ITRI has run AUVSI Green UAS assessments since June, with 20+ applicants", "Buyers vetting Taiwan parts makers should ask for a component-origin list first (our Dec 22 article)."] }
        ] },
      { id: "2-2", zh: "工廠端 AI 業務", en: "AI sales for factories",
        kpis: { zh: [["980 萬美元","Forgepoint"],["600 萬美元","Modern Industrials"],["470 萬美元","Pedestal AI"]], en: [["US$9.8M","Forgepoint"],["US$6M","Modern Industrials"],["US$4.7M","Pedestal AI"]] },
        rec: [
          { d: "2026", u: "https://hackernoon.com/forgepoint-raises-$98m-from-primary-and-a16z-speedrun-to-give-factories-an-ai-sales-team", s: "HackerNoon",
            zh: ["Forgepoint 種子輪 980 萬美元，替工廠做 AI 報價與業務", "工廠接到詢價常常來不及報價，這是它要解的問題。"],
            en: ["Forgepoint raised a US$9.8M seed to give factories an AI sales team", "Factories often can't quote as fast as requests arrive."] },
          { d: "2026-11-26", u: "https://theaiinsider.tech/2026/11/26/modern-industrials-announces-6m-in-funding-to-deploy-custom-ai-solutions-to-manufacturers-and-distributors", s: "The AI Insider",
            zh: ["Modern Industrials 種子輪 600 萬美元", "不換既有系統，直接疊上 AI 處理報價、接單、預測與供應商管理。"],
            en: ["Modern Industrials raised a US$6M seed", "Custom AI on top of existing systems for quoting, orders, forecasting and suppliers."] },
          { d: "2026-11", u: "https://www.industrialbriefs.com/pedestal-ai-secures-funding-supply-chain/", s: "Industrial Briefs",
            zh: ["Pedestal AI 種子輪 470 萬美元", "AI 直接在企業既有系統上執行供應鏈與物流任務。"],
            en: ["Pedestal AI raised a US$4.7M seed", "AI agents run supply-chain tasks inside existing systems."] }
        ] },
      { id: "2-3", zh: "Atmospheric AI", en: "Atmospheric AI",
        kpis: { zh: [["1,000 萬美元","種子輪"],["約 100 家","製造商客戶"],["5 萬座","工廠成本模型"]], en: [["US$10M","Seed"],["~100","Manufacturers"],["50k","Factory cost models"]] },
        rec: [
          { d: "2026-11", u: "https://www.unite.ai/atmospheric-ai-secures-10m-seed-for-procurement-modeling-push/", s: "Unite.AI",
            zh: ["用約 5 萬座工廠模型推算原物料「應該多少錢」", "買方用它判斷漲價是否合理；已與 Haleon 合作。賣方報價時也要說得出自己的成本結構。"],
            en: ["Models ~50,000 factories to estimate what materials should cost", "Buyers use it to test price increases; works with Haleon. Sellers need to explain their own cost structure."] }
        ] },
      { id: "2-4", zh: "Loombotic", en: "Loombotic",
        kpis: { zh: [["620 萬美元","累計募資"],["25 人","團隊"],["3–6 工作天","最急件"]], en: [["US$6.2M","Total raised"],["25","Team"],["3–6 days","Fastest tier"]] },
        rec: [
          { d: "2026-12-08", u: "https://betakit.com/canadian-led-loombotic-nabs-5-million-usd-to-automate-wire-harness-manufacturing/", s: "BetaKit",
            zh: ["線上報價的線束廠，種子輪 500 萬美元，Root Ventures 領投", "總部在美國奧斯汀，客戶是資料中心、機器人、醫療器材公司，名稱未公開。執行長說單價還比不過海外工廠；官網寫明不做隔離線、雙絞線、多芯線。沒有提到向台灣採購。"],
            en: ["Wire harness maker with instant online quotes; US$5M seed led by Root Ventures", "Based in Austin; sells to data-center, robotics and medical-device companies (unnamed). Its CEO says it can't yet beat overseas makers on unit price, and its site rules out shielded, twisted-pair and multi-conductor cable. No mention of sourcing from Taiwan."] }
        ] },
      { id: "2-5", zh: "Rapidflare", en: "Rapidflare",
        kpis: { zh: [["820 萬美元","累計募資"],["28 家","客戶"],["2023","成立"]], en: [["US$8.2M","Total raised"],["28","Customers"],["2023","Founded"]] },
        rec: [
          { d: "2026-12-20", u: "https://fireworks.ai/specialized-intelligence-index/benchmarks/electronics/rapidbench", s: "Fireworks AI",
            zh: ["Rapidbench：116 題選型題，AI 單靠模型約 17%、加網路搜尋約 48%、接上整理好的規格資料約 92%", "題目是 NVIDIA 實體 AI 相關電子產品，標準答案是 2,130 項產品的型錄；測試由 Rapidflare 自己設計。工廠怎麼做，看 12/20 的文章。"],
            en: ["Rapidbench: 116 selection questions; AI alone ~17%, with web search ~48%, with curated spec data ~92%", "Questions cover NVIDIA Physical AI electronics against a 2,130-product catalog; Rapidflare designed the test."] },
          { d: "2026-12-16", u: "https://www.prnewswire.com/news-releases/rapidflare-raises-5-7-million-to-build-the-product-intelligence-network-for-the-electronics-industry-302969045.html", s: "PR Newswire",
            zh: ["種子輪 570 萬美元，把電子零件規格書整理成 AI 答得對的資料", "總部在美國聖荷西，Mucker Capital 領投，客戶有 AMD、Amphenol、Qorvo；團隊人數未公開，沒有提到台灣。工廠可以先做一件事：把型錄從圖片改成文字規格表，買方的 AI 才查得到你。"],
            en: ["US$5.7M seed to turn electronics datasheets into answers AI can get right", "San Jose; led by Mucker Capital, with AMD, Amphenol and Qorvo as customers. Team size not disclosed; Taiwan not mentioned. A first step for factories: publish specs as text tables, not images, so a buyer's AI can find them."] }
        ] },
      { id: "2-6", zh: "Uptool", en: "Uptool",
        kpis: { zh: [["600 萬美元","種子輪"],["2024","成立"],["約 1.5 分鐘","每個零件報價"]], en: [["US$6M","Seed"],["2024","Founded"],["~1.5 min","Quote per part"]] },
        rec: [
          { d: "2026-12-02", u: "https://www.webull.com/news/16024502337299456", s: "PR Newswire",
            zh: ["美國小型加工廠的 AI 報價，五軸與車銑複合也能自動算", "總部在矽谷 San Mateo，種子輪 600 萬美元（Khosla、Eclipse、Bessemer、Kleiner Perkins），團隊人數未公開。客戶是美國本地加工廠，沒有提到台灣。它讓美國工廠報價變快，台灣工廠要在收到當天回，才不會落後。"],
            en: ["AI quoting for small US machine shops, now including 5-axis and mill-turn", "Based in San Mateo; US$6M seed from Khosla, Eclipse, Bessemer and Kleiner Perkins; team size not disclosed. It serves US shops and does not mention Taiwan. Faster US quotes raise the bar for Taiwan shops to answer the same day."] }
        ] },
      { id: "2-7", zh: "assemblean", en: "assemblean",
        kpis: { zh: [["1,750 萬歐元","A 輪"],["35 人","團隊"],["300+","客戶"]], en: [["€17.5M","Series A"],["35","Team"],["300+","Customers"]] },
        rec: [
          { d: "2026-12-15", u: "https://techfundingnews.com/assemblean-17-5m-series-a-bmw-i-ventures/", s: "Tech Funding News",
            zh: ["德國帕德博恩的整機代工新創，A 輪 1,750 萬歐元，BMW i Ventures、Move Capital 共同領投", "2021 年成立、35 人，年經常性收入 1,000 萬歐元，300 多家客戶多在德奧瑞（名稱未公開）。客戶上傳產品資料就給初步報價，報價對照真實供應商成本、用供應商回饋訓練 AI；在自家工廠或歐洲、亞洲合作工廠生產，沒有提到台灣。台灣加工廠報價把材料、工時、表面處理、測試分開列。"],
            en: ["German contract-manufacturing startup; €17.5M Series A co-led by BMW i Ventures and Move Capital", "Founded 2021, 35 people, €10M ARR, 300+ customers mostly in DACH (unnamed). Quotes from an upload, checks estimates against real supplier costs and trains its AI on supplier feedback; builds in its own plant or at partners in Europe and Asia. Taiwan not mentioned."] }
        ] },
      { id: "2-8", zh: "Saudara AI", en: "Saudara AI",
        kpis: { zh: [["未公開","募資（YC 2026 春季）"],["2 人","團隊"],["40+","服務過的美國品牌"]], en: [["Not disclosed","Funding (YC Spring 2026)"],["2","Team"],["40+","US brands served"]] },
        rec: [
          { d: "2026-12-28", u: "https://ycombinator.com/companies/saudara-ai", s: "Y Combinator",
            zh: ["舊金山，幫美國品牌找海外工廠的 AI 採購仲介，每筆交易都有真人經手", "2025 年成立，兩位創辦人分別來自 Amazon 採購與 Microsoft、Meta。代辦查廠、報價、品管、物流；公司自報 5 個月替 40 多個品牌採購逾 100 萬美元。目前從印尼工廠開始，沒有提到台灣。"],
            en: ["San Francisco; an AI-assisted sourcing broker that matches US brands with overseas factories, with a person on every deal", "Founded 2025 by an ex-Amazon buyer and an ex-Microsoft and Meta engineer. Handles vetting, quotes, QC and logistics; says it sourced over US$1M for 40+ brands in five months. It starts with Indonesian factories; Taiwan not mentioned."] }
        ] },
      { id: "2-9", zh: "Tenkara", en: "Tenkara",
        kpis: { zh: [["700 萬美元","募資"],["2024","成立"],["未公開","團隊人數"]], en: [["US$7M","Raised"],["2024","Founded"],["Not disclosed","Team size"]] },
        rec: [
          { d: "2026-03-30", u: "https://tools.prnewswire.com/en-us/live/20823/release/20260330EN18406", s: "PR Newswire",
            zh: ["舊金山，替美國中小工廠做 AI 採購助理：找供應商、下單、法規文件、貨運", "募資 700 萬美元，True Ventures 領投，輪次名稱未公開。公司說成立 18 個月內簽下多份七位數美元合約，客戶名稱未公開；沒有提到台灣。"],
            en: ["San Francisco; AI agents that handle supplier discovery, purchasing, compliance and freight for US manufacturers", "Raised US$7M led by True Ventures; round name not stated. Says it signed several seven-figure contracts in its first 18 months; customers unnamed; Taiwan not mentioned."] }
        ] }
    ] },
    { id: "3", zh: "工廠數據與品質", en: "Factory data & quality", subs: [
      { id: "3-1", zh: "SixSense", en: "SixSense",
        kpis: { zh: [["850 萬美元","募資"],["新加坡","總部"],["台灣","拓展中"]], en: [["US$8.5M","Raised"],["Singapore","HQ"],["Taiwan","Expanding"]] },
        rec: [
          { d: "2025-08", u: "https://india.entrepreneur.com/?p=84112", s: "Entrepreneur",
            zh: ["Peak XV 旗下 Surge 領投 850 萬美元", "把缺陷影像與機台訊號變成即時良率洞察，資金用於拓展台灣、馬來西亞與美國。"],
            en: ["US$8.5M led by Peak XV's Surge", "Turns defect images and tool signals into real-time yield insight; expanding to Taiwan, Malaysia and the US."] }
        ] },
      { id: "3-2", zh: "NCredible", en: "NCredible",
        kpis: { zh: [["種子輪","金額未公開"],["韓國","食品廠"],["法規文件","自動產出"]], en: [["Seed","Undisclosed"],["Korea","Food plants"],["Compliance","Auto-generated"]] },
        rec: [
          { d: "2026-11-26", u: "https://view.asiae.co.kr/en/article/stock-etc/2026112608283353403", s: "The Asia Business Daily",
            zh: ["Kakao Ventures 種子輪，做食品廠的生產管理 AI", "一套系統處理收料、庫存、生產，並自動產出食品安全與履歷文件。"],
            en: ["Seed from Kakao Ventures for food-plant production AI", "One system for receiving, stock and production, with food-safety records generated automatically."] }
        ] },
      { id: "3-3", zh: "Tristar AI", en: "Tristar AI",
        kpis: { zh: [["1,240 萬美元","A 輪"],["車廠供應商","客戶"],["接現有設備","不換系統"]], en: [["US$12.4M","Series A"],["Auto suppliers","Customers"],["Existing gear","No rip-and-replace"]] },
        rec: [
          { d: "2026-11", u: "https://www.tristar.ai/press/tristar-ai-raises-12-4m-series-a-to-give-manufacturers-a-quality-inspector-that-never-blinks", s: "Tristar AI",
            zh: ["A 輪 1,240 萬美元，產線即時抓瑕疵並通知作業員", "客戶是 Toyota、Honda、Mercedes 的大型供應商，直接接既有攝影機與生產系統。"],
            en: ["US$12.4M Series A for real-time defect detection on the line", "Serves large suppliers to Toyota, Honda and Mercedes using existing cameras and systems."] }
        ] },
      { id: "3-4", zh: "JISHIN", en: "JISHIN",
        kpis: { zh: [["約 160 萬美元","累計募資"],["韓國","總部"],["2025","成立"]], en: [["~US$1.6M","Total raised"],["Korea","HQ"],["2025","Founded"]] },
        rec: [
          { d: "2026-12-10", u: "https://platum.kr/archives/300696", s: "Platum",
            zh: ["韓國新創，A 輪前募到約 150 萬美元，Gravity Ventures 領投", "用 AI 排生產計畫和訂料，減少換模損失；接在工廠原本的 ERP、MES 和倉儲系統上。客戶是汽車零件廠，名稱未公開，團隊人數未公開。"],
            en: ["Korean startup raised about US$1.5M pre-Series A led by Gravity Ventures", "AI plans production and material orders to cut mold-change losses, on top of a factory's existing ERP, MES and warehouse systems. Customers are auto-parts makers (unnamed); team size not disclosed."] }
        ] },
      { id: "3-5", zh: "Flexxbotics", en: "Flexxbotics",
        kpis: { zh: [["600 萬美元","種子輪"],["波士頓","美國"],["機台＋機器人","接在一起"]], en: [["US$6M","Seed"],["Boston","US"],["Machines + robots","Connected"]] },
        rec: [
          { d: "2026-12-16", u: "https://finance.yahoo.com/technology/ai/articles/flexxbotics-announces-investment-round-led-140000417.html", s: "Yahoo Finance",
            zh: ["種子輪 600 萬美元，Momenta 領投，讓不同廠牌的機台和機器人互通", "客戶有 Miba、Orizon Aerostructures、SITES Medical；新聞稿沒有寫累計募資和團隊人數，也沒有提到台灣。CNC 廠可以先列出自己的機台廠牌、控制器和量測點，談導入時用得到。"],
            en: ["US$6M seed led by Momenta to connect machines and robots from different brands", "Customers include Miba, Orizon Aerostructures and SITES Medical. The release gives no total funding or team size and does not mention Taiwan. CNC shops can start by listing machine brands, controllers and inspection points."] }
        ] },
      { id: "3-6", zh: "Nexus Additive", en: "Nexus Additive",
        kpis: { zh: [["460 萬美元","種子輪"],["倫敦","英國"],["30–50%","檢驗占零件成本"]], en: [["US$4.6M","Seed"],["London","UK"],["30–50%","QA share of part cost"]] },
        rec: [
          { d: "2026-12-08", u: "https://www.businesswire.com/news/home/20261208973276/en/Nexus-Additive-Closes-$4.6-Million-to-Accelerate-Digital-Inspection-of-Metal-3D-Printing", s: "Business Wire",
            zh: ["金屬 3D 列印時邊印邊抓瑕疵，種子輪 460 萬美元，Empirical Ventures 領投", "2024 年從倫敦帝國學院成立，正在和英國航太國防大廠試用（名稱未公開），預計 2027 年量產導入；團隊人數未公開，沒有提到台灣。它說安全關鍵零件的檢驗費最高占成本 30–50%。做金屬列印的工廠，可以先把每次列印的感測紀錄存下來。"],
            en: ["Flags defects while metal parts are being 3D-printed; US$4.6M seed led by Empirical Ventures", "Spun out of Imperial College London in 2024; piloting with UK aerospace and defense primes (unnamed), aiming for production use in 2027. Team size not disclosed; no mention of Taiwan. It says QA can reach 30–50% of a safety-critical part's cost. Metal AM shops can start by keeping each build's sensor logs."] }
        ] },
      { id: "3-7", zh: "Autofac", en: "Autofac",
        kpis: { zh: [["450 萬美元","種子前輪"],["3 人","團隊"],["一半以上","檢驗占生產時間"]], en: [["US$4.5M","Pre-seed"],["3","Team"],["50%+","Cycle spent on inspection"]] },
        rec: [
          { d: "2026-12-17", u: "https://www.geekwire.com/2026/former-spacex-welder-raises-4-5m-to-automate-fluid-line-manufacturing-for-rockets-reactors-and-data-centers/", s: "GeekWire",
            zh: ["自動化生產金屬油管、冷卻管、氣體管，種子前輪 450 萬美元，Root Ventures 領投", "總部在美國華盛頓州 Kent，2026 年夏天成立、3 人，執行長曾是 SpaceX 焊工。說檢驗占管路生產一半以上時間、交期可縮短 60%，2027 年開工；客戶未公開，沒有提到台灣。台灣彎管廠可以先做一件事：每條管附上壓力、洩漏與清潔度紀錄。"],
            en: ["Automated production of metal fuel, coolant and gas lines; US$4.5M pre-seed led by Root Ventures", "Kent, Washington; founded summer 2026, three people, CEO a former SpaceX welder. Says inspection is over half the cycle and lead times can drop 60%; production starts 2027. No named customers; no mention of Taiwan. Taiwan tube shops can start shipping per-line pressure, leak and cleanliness records."] }
        ] },
      { id: "3-8", zh: "OAASIS", en: "OAASIS",
        kpis: { zh: [["740 萬歐元","累計募資"],["25 人","團隊"],["20–30%","客戶說庫存減少"]], en: [["€7.4M","Total raised"],["25","Team"],["20–30%","Inventory cut, per customers"]] },
        rec: [
          { d: "2026-12-17", u: "https://techfundingnews.com/oaasis-4-5m-hgt-invest-ai-supply-chain-planning/", s: "Tech Funding News",
            zh: ["荷蘭新創，HGT Invest 再投 450 萬歐元，累計 740 萬歐元", "2024 年成立、25 人，替中型消費品牌用 AI 預測需求並排採購、生產與庫存；具名客戶有 Lemonaid、Marcel's Green Soap、e-Luscious。輪次名稱與台灣都沒有提到。"],
            en: ["Dutch startup; HGT Invest added €4.5M, bringing the total to €7.4M", "Founded 2024, 25 people; AI demand forecasting plus purchase, production and inventory planning for mid-size consumer brands. Named customers: Lemonaid, Marcel's Green Soap, e-Luscious. Round name and Taiwan not mentioned."] },
          { d: "2026-12-17", u: "https://tech.eu/2026/12/17/oaasis-raises-eur45m-to-scale-ai-native-supply-chain-planning/", s: "Tech.eu",
            zh: ["它排出的計畫會算進產能、倉容、最小訂購量與保存期限", "要往歐洲與美國擴張。對台灣食品、包材代工廠的意思：品牌的 AI 會照你的最小訂購量與交期下單，報價時這幾個數字要寫清楚。"],
            en: ["Plans account for production and storage capacity, minimum order quantities and shelf life", "Expanding across Europe and the US. For Taiwan food and packaging suppliers: brands' planning tools will order against your MOQ and lead time, so state them clearly."] }
        ] },
      { id: "3-9", zh: "Aleph", en: "Aleph",
        kpis: { zh: [["200 萬美元","pre-Series A"],["新加坡","總部"],["35%","說的停機降幅（單一工廠）"]], en: [["US$2M","Pre-Series A"],["Singapore","HQ"],["35%","Downtime cut claimed (one plant)"]] },
        rec: [
          { d: "2026-12-22", u: "https://www.dealstreetasia.com/stories/aleph-technologies-secures-2m-504684", s: "DealStreetAsia",
            zh: ["新加坡工業 AI 新創，pre-Series A 200 萬美元，累計募資與補助 275 萬美元", "投資人有 The Radical Fund、ADB Ventures 等；2023 年成立，產品 Aleph Omega 給化工、製藥、焚化發電與公用事業。具名客戶 Pfizer、Evonik、AVR、ACWA Power；說在一家全球化工廠把非計畫停機降了 35%（目標 10%），公司自己公布。團隊人數未公開，沒有提到台灣。台灣製程廠想試，先量好停機時數、每噸能耗、良率。"],
            en: ["Singapore industrial AI startup; US$2M pre-Series A, US$2.75M total funding and grants", "Investors include The Radical Fund and ADB Ventures; founded 2023. Aleph Omega serves chemicals, pharma, energy-from-waste and utilities. Named customers: Pfizer, Evonik, AVR, ACWA Power. Says it cut unplanned downtime 35% (vs a 10% target) at one global chemical plant, company-reported. Team size not disclosed; no mention of Taiwan. Taiwan process plants should baseline downtime, energy per ton and yield first."] }
        ] },
      { id: "3-10", zh: "Minoic Intelligence", en: "Minoic Intelligence",
        kpis: { zh: [["590 萬美元","種子前輪＋種子輪"],["2025","成立"],["採石場","第一站"]], en: [["US$5.9M","Pre-seed + seed"],["2025","Founded"],["Quarries","First sites"]] },
        rec: [
          { d: "2026-12-17", u: "https://siliconangle.com/2026/12/17/minoic-intelligence-launches-with-5-9m-to-bring-autonomous-operations-to-industrial-plants/", s: "SiliconANGLE",
            zh: ["美國麻州劍橋，帶著種子前輪＋種子輪 590 萬美元出關，讓 AI 操作工廠現有的重型設備", "2025 年由 MIT 機器人研究出身的 Charis Georgiou、Yun Chang 與 Jingnan Shi 創立；投資人有 A*、Sunflower、Valkyrie Ventures、Bobcat 等，領投未公開。產品 AI Super Operator 彙整廠區感測資料，監看生產與物料品質，人從遠處監督。先做露天石灰石採石場，下一步是水泥、金屬、食品廠。團隊人數、具名客戶與成效數字都未公開，沒有提到台灣。台灣工廠先把每台機器分成「看、建議、動手」三級。"],
            en: ["Cambridge, Massachusetts; out of stealth with US$5.9M pre-seed and seed to let AI operate a plant's existing heavy equipment", "Founded in 2025 by MIT robotics researchers Charis Georgiou and Yun Chang with Jingnan Shi; investors include A*, Sunflower, Valkyrie Ventures and Bobcat, lead not disclosed. Its AI Super Operator pulls site-wide sensor data, supervises production and material quality, and lets crews supervise from a safer distance. Quarries first, then cement, metals and food plants. Team size, named customers and results not disclosed; no mention of Taiwan. Taiwan plants should sort each machine into read, suggest or act first."] }
        ] }
    ] },
    { id: "4", zh: "工廠怎麼接", en: "How to partner", subs: [
      { id: "4-1", zh: "錄影前要準備什麼", en: "Before recording",
        kpis: { zh: [["SOP","先寫清楚"],["同意書","作業員簽"],["機密","先遮"]], en: [["SOP","Written first"],["Consent","Every operator"],["Secrets","Masked"]] },
        rec: [
          { d: "", u: "", s: "本站整理",
            zh: ["先把每一站的步驟、工具與標準時間寫清楚", "買方要的不是隨便錄的影片，而是「每一步在做什麼」都對得上的資料。先把工序拆清楚，錄出來才值錢。"],
            en: ["Write down every station's steps, tools and standard time first", "Buyers want footage where every step is labeled correctly. Breaking the process down first is what makes the data valuable."] },
          { d: "", u: "", s: "本站整理",
            zh: ["作業員同意、客戶機密與個資要先處理", "錄影前取得作業員書面同意、說明用途與報酬；客戶的圖面、商標與臉部先遮蔽。不確定的地方請先問法律專業人士。"],
            en: ["Handle operator consent, client secrets and privacy first", "Get written consent from operators and explain use and pay; mask client drawings, logos and faces. Ask a legal professional when unsure."] }
        ] },
      { id: "4-2", zh: "登記方式", en: "Get listed",
        kpis: { zh: [["1 分鐘","登記"],["LINE","工廠"],["Email","海外新創"]], en: [["1 min","To register"],["LINE","Factories"],["Email","Startups"]] },
        rec: [
          { d: "", u: "", s: "本站",
            zh: ["工廠：在首頁選工廠類型，按「用 LINE 登記」", "我們會用 LINE 回覆，了解你的產線與可錄的工序；有新創在找這一類工廠時優先通知你。"],
            en: ["Factories: pick your type on the homepage and register on LINE", "We reply on LINE to learn your line and processes, and alert you first when a startup needs your kind of factory."] },
          { d: "", u: "", s: "本站",
            zh: ["海外新創：在英文首頁寫下需要的工廠類型與數量", "我們協助找廠、先做工序與 SOP 標準化，再安排錄製或試產。"],
            en: ["Startups: tell us the factory type and how many you need on the English homepage", "We find factories, standardize processes and SOPs first, then arrange capture or pilot runs."] }
        ] }
    ] }
  ],
  bottom: [
    { zh: "最新動態", en: "Latest", items: { zh: ["2026-12-28 新增 Saudara AI、Tenkara：兩家都用 AI 幫美國買方找供應商", "2026-12-23 新增 Minoic Intelligence：美國，種子前輪＋種子輪 590 萬美元，讓 AI 操作工廠現有設備；新文章：工廠舊設備能讓 AI 直接操作嗎？先分「看、建議、動手」三級", "2026-12-22 新增 Aleph：新加坡工業 AI，pre-Series A 200 萬美元；新文章：化工廠導入 AI 能少停機多少？試點前先量好 3 個基準數字", "2026-12-22 新文章：台灣無人機零件廠怎麼接美國訂單？先備好料源清單（Bloom、工研院 Green UAS 評估）", "2026-12-21 新文章：工廠可以賣機器人訓練資料嗎？錄影前先確認 4 件事（Aktoria Robotics）", "2026-12-21 新增 Aktoria Robotics：舊金山，種子輪 600 萬美元，在真實工廠收機器人資料", "2026-12-21 新文章：品牌用 AI 排採購（OAASIS），食品包材代工廠報價要寫哪 4 個數字", "2026-12-20 新增 assemblean：德國 AI 整機代工，找歐洲與亞洲合作工廠；台灣加工廠報價怎麼寫，看今天的文章", "2026-12-20 新增 OAASIS：荷蘭新創替消費品牌用 AI 排採購，會算進你的最小訂購量；另一篇：怎麼讓買方的 AI 找得到你的工廠", "2026-12-19 新增 Autofac：美國管路新創，說檢驗占一半以上工時；台灣彎管廠怎麼接，看今天的文章", "2026-12-18 新增 Uptool：幫美國加工廠用 AI 幾分鐘報價；台灣工廠要多快回，看今天的文章", "2026-12-18 新增 Nexus Additive：金屬 3D 列印邊印邊抓瑕疵，種子輪 460 萬美元", "2026-12-17 新增 Rapidflare、Flexxbotics：兩家都在 12/16 宣布種子輪", "2026-12-17 新增 Loombotic：公開線束報價，隔離線和多芯線它不做", "2026-12-16 新增 JISHIN：韓國新創，用 AI 幫工廠排生產計畫", "2026-12-16 Vision Lab 合作工廠合計賺逾 100 萬美元授權收入", "2026-12-16 開站：追蹤 13 家在找工廠或工廠數據的新創", "2026-12-15 數位時代報導 Hermai 向數十間台灣工廠買影片"], en: ["Dec 28, 2026: added Saudara AI and Tenkara, both using AI to find suppliers for US buyers", "Dec 23, 2026: added Minoic Intelligence, US AI for existing plant equipment (US$5.9M pre-seed + seed); new article: can AI run a factory's existing machines? Sort each into read, suggest, act", "Dec 22, 2026: added Aleph, Singapore process-plant AI (US$2M pre-Series A); new article: what to measure before an AI downtime pilot", "Dec 22, 2026: new article: need non-China drone parts? How to vet Taiwan suppliers (Bloom, ITRI Green UAS)", "Dec 21, 2026: new article: can a factory sell robot training data? 4 checks before recording (Aktoria Robotics)", "Dec 21, 2026: added Aktoria Robotics, San Francisco, US$6M seed, collects robot data in working factories", "Dec 21, 2026: new article: what to ask a Taiwan food or packaging supplier for when you plan with AI (OAASIS)", "Dec 20, 2026: added assemblean, a German AI contract manufacturer using partner factories in Europe and Asia; new article on how these platforms choose suppliers", "Dec 20, 2026: added OAASIS, AI purchase planning for consumer brands; new article: can AI find the right Taiwan factory?", "Dec 19, 2026: added Autofac, a US fluid-line startup that says inspection is over half the work; see where to get fluid lines made", "Dec 18, 2026: added Uptool, AI quoting for US machine shops; see how fast Taiwan shops answer RFQs", "Dec 18, 2026: added Nexus Additive, in-process defect detection for metal 3D printing (US$4.6M seed)", "Dec 17, 2026: added Rapidflare and Flexxbotics, both with seed rounds announced Dec 16", "Dec 17, 2026: added Loombotic, a wire harness maker with public prices", "Dec 16, 2026: added JISHIN, a Korean startup using AI to plan factory production", "Dec 16, 2026: Vision Lab partner factories have earned over US$1M combined", "Dec 16, 2026: site launched with 13 startups tracked", "Dec 15, 2026: Hermai reported buying footage from dozens of Taiwan factories"] } },
    { zh: "常見問題", en: "FAQ", items: { zh: ["登記要錢嗎？不用。", "會公開我的工廠嗎？不會，只有你同意才會介紹給新創。", "大公司的新聞會收嗎？只收規模和台灣中小工廠接近、真的可能合作的新創。"], en: ["Is it free? Yes.", "Will my company be public? No, only shared with your consent.", "Do you cover big companies? No — only startups small enough to actually partner with Taiwan SMEs."] } },
    { zh: "資料來源與方法", en: "Sources & method", items: { zh: ["每筆紀錄附日期與原始報導連結。", "募資金額照公開報導，未公開就寫未公開，不估算。", "每天更新。"], en: ["Every record links to its original report.", "Funding figures as publicly reported; undisclosed means undisclosed.", "Updated daily."] } }
  ]
};
