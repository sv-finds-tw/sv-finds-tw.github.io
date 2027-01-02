// 案例與查法的唯一資料來源。改完在 repo 根目錄跑：node facts.js（會重做 index、en、track、track-en）
// 每筆案例都要有日期與出處；o：lost 錢沒追回、stop 擋下來、back 追回、hold 凍結中、part 只扣住一部分、warn 官方提醒。信件都是示意，不是真人。{{n|字}}＝可疑的第 n 處
(function(w){
const S={
spf5:['新加坡警方 2026-05-05','Singapore Police, May 5, 2026','https://www.police.gov.sg/media-hub/news/2026/05/20260505_international_cooperation_leads_to_the_recovery_of_over'],
spf29:['新加坡警方 2026-10-29','Singapore Police, Oct 29, 2026','https://www.police.gov.sg/Media-Hub/News/2026/10/20261029_usd_12_8_million_recovered_from_business_email_compromise_scam_through_strong'],
spf20:['新加坡警方 2026-05-20','Singapore Police, May 20, 2026','https://www.police.gov.sg/media-hub/news/2026/05/20260520_operation_frontier_iii_joint_two_month_crackdown_on_transnational_scams'],
moth:['Mothership 2026-05-21','Mothership, May 21, 2026','https://mothership.sg/2026/05/scammers-trick-ceo-transfer-money/'],
fpj:['Free Press Journal 2024-09-15','Free Press Journal, Sep 15, 2024','https://www.freepressjournal.in/amp/mumbai/mumbai-63-yr-old-businessman-loses-103-lakh-in-man-in-the-middle-cyber-fraud-during-transaction-with-taiwan-firm'],
ith18:['iThome 2018-10-16','iThome, Oct 16, 2018','https://www.ithome.com.tw/news/126447'],
ith24:['iThome 2024-07-09','iThome, Jul 9, 2024','https://www.ithome.com.tw/news/163841'],
ith16:['iThome：聯防案例','iThome, two 2016 cases','https://www.ithome.com.tw/news/116961'],
ith17:['iThome：匯錯後怎麼做','iThome, what to do next','https://www.ithome.com.tw/news/116970'],
ith14:['刑事局案例（新店分局轉載）','Taiwan CIB case via New Taipei police','https://www.xindian.police.ntpc.gov.tw/cp-182-9863-16.html'],
bali:['新北市八里區公所轉載警方資料','New Taipei City, police notice','https://www.bali.ntpc.gov.tw/userfiles/3180200/files/%E9%AD%94%E9%AC%BC%E8%97%8F%E5%9C%A8%E7%B4%B0%E7%AF%80%E8%A3%A1%EF%BC%8C%E5%81%87%E9%9B%BB%E9%83%B5%E9%A8%99%E5%8F%96%E4%BC%81%E6%A5%AD%E5%8C%AF%E6%AC%BE.pdf'],
cnews:['烏日警分局（匯流新聞網 2026-03-19）','Taichung police via CNEWS, Mar 19, 2026','https://cnews.com.tw/204260319a07/'],
udn:['聯合報 2026-01','UDN, Jan 2026','https://udn.com/news/story/124490/9296204'],
cio:['中華數位與 ASRC（CIO Taiwan）','ASRC via CIO Taiwan','https://www.cio.com.tw/103637/'],
tvbs:['警政署 165 案例（TVBS 2025-12）','Taiwan police 165 case via TVBS, Dec 2025','https://news.tvbs.com.tw/local/3063555'],
ltn:['自由時報','Liberty Times','https://news.ltn.com.tw/news/society/paper/1772414'],
ltn27:['彰化地院判決（自由時報 2026-12-27）','Changhua court ruling via Liberty Times, Dec 27, 2026','https://news.ltn.com.tw/news/society/paper/1783830'],
lon:['外貿協會倫敦 2022-08-11','TAITRA London, Aug 11, 2022','https://www.taitra.org.tw/News_Content.aspx?n=104&s=43124'],
lag:['外貿協會拉哥斯 2024-02-19','TAITRA Lagos, Feb 19, 2024','https://www.taitra.org.tw/News_Content.aspx?n=104&s=82878'],
togo:['台灣經貿網 2014-08-21','Taiwantrade, Aug 21, 2014','https://info.taiwantrade.com/biznews/%E8%A5%BF%E9%9D%9E%E5%A4%9A%E5%93%A5%E8%A9%90%E9%A8%99%E6%A1%88%E4%BE%8B-2014-8-21-46560.html'],
exim:['輸出入銀行（工商時報 2026-12-31）','Export-Import Bank of Taiwan via Commercial Times, Dec 31, 2026','https://www.ctee.com.tw/news/20261231700186-439901'],
fbi:['FBI 2014-10-27','FBI, Oct 27, 2014','https://www.fbi.gov/news/stories/purchase-order-scam-leaves-a-trail-of-victims'],
ic3:['FBI IC3 2023-03-24','FBI IC3, Mar 24, 2023','https://www.ic3.gov/PSA/2023/psa230324'],
jpn:['日本駐奈及利亞大使館','Embassy of Japan in Nigeria','https://www.ng.emb-japan.go.jp/files/100108953.pdf'],
har:['Harris Sliwoski 律師事務所','Harris Sliwoski','https://harris-sliwoski.com/blog/the-bank-account-switch-scam-what-to-do-before-and-after-it-happens-to-you/'],
tfc:['Taiwan Factory Check（工廠名單 2026-12-21）','Taiwan Factory Check, official list dated Dec 21, 2026','https://binchang2026.github.io/taiwan-factory-check/'],
hkcd:['香港警方「守網者」（AASTOCKS 2026-11-23）','Hong Kong police via AASTOCKS, Nov 23, 2026','https://hk.finance.yahoo.com/news/%E6%97%85%E9%81%8A%E5%85%AC%E5%8F%B8%E6%9C%83%E8%A8%88%E8%81%B7%E5%93%A1%E5%A2%AE%E9%9B%BB%E9%83%B5%E9%A8%99%E6%A1%88-%E5%85%AC%E5%8F%B8%E6%90%8D%E5%A4%B1%E9%80%BE300%E8%90%AC%E5%85%83-095117897.html'],
ith25:['iThome 2025-09-09','iThome, Sep 9, 2025','https://www.ithome.com.tw/news/171075'],
biz:['經濟部商工登記公示資料','Official company register','https://findbiz.nat.gov.tw/fts/query/QueryBar/queryInit.do?fhl=en']
};
const zh=[
{id:1,ic:'bank',n:'換匯款帳號',q:'供應商來信說換帳號，是真的嗎？',line:'供應商來信要換匯款帳號',art:'a/supplier-changed-bank-account.html',
 msg:{app:'mail',from:'Anna Meyer',addr:'anna@{{1|meyer-wrie}}.example',sub:'Re: PO 2291 尾款，匯款資料更新',
  body:['您好，{{2|因年度查帳，原帳戶暫停收款}}。','尾款請改匯：戶名 {{3|MW Trading Ltd}}，銀行在 {{3|阿曼}}。','{{4|請今天下班前匯出}}，並回傳水單。','我整天開會，{{5|請不要打電話，回信就好}}。']},
 cells:[
 {k:'signs',n:'信上哪裡不對',t:'一封換帳號的信，5 個地方不對',i:[
  ['網域有兩個字母對調','原本是 meyer-wire，信上變成 meyer-wrie。新加坡一家貿易公司就是沒看出兩個字母對調，匯出 660 萬美元。','spf5'],
  ['突然說原帳戶不能用','查帳、稅務、銀行升級都是常見理由。理由再合理，換帳號都要另外求證。','har'],
  ['戶名和地點都變了','受款戶名不是原本的公司，銀行也換了國家。只要戶名或國家變了，就先停。','har'],
  ['催你今天匯','對方趁付款日前一刻寄信，讓你沒時間查。台中一家肉品商收到的信，要求 7 天內匯出。','ith18'],
  ['叫你不要打電話','真的供應商不怕你打電話。不讓你打，就更要打，而且打舊名片上的號碼。','spf5']]},
 {k:'cases',n:'真的發生過',t:'5 個換帳號的真實案例',i:[
  ['新加坡貿易公司','660 萬美元','back','2026-04','假信的網域對調兩個字母，隔天就匯到阿曼。真的供應商第三天說沒換過帳號，馬上報警，全數追回。','spf5'],
  ['崴寶精密的客戶','105 萬美元','hold','2024-05','有人假冒東莞子公司，叫客戶改匯香港帳戶。崴寶 6 月查逾期帳款才發現，隔天報案，香港警方凍結帳戶。','ith24'],
  ['香港一家旅遊公司','逾 300 萬港元','lost','2026-11 公布','信箱和真的供應商很像，理由是「原帳戶不能收款」「上期款項被退回」「換了附屬公司」。會計照新帳號匯出。報導沒寫錢有沒有追回。','hkcd'],
  ['奈米醫材的美國子公司','142.5 萬美元','lost','2025-08','兩家子公司之間發股利，寫信確認帳號，回信的卻是騙子。照信上的帳號匯出後，錢已被提領。公司公告最多損失 142.5 萬美元，已向 FBI 報案。','ith25'],
  ['新加坡石化公司','1,280 萬美元','back','2026-10','公司看出付款文件有出入，對方補一張有簽名、有公司章的授權書，就匯到柬埔寨。13 天後真的供應商說沒收到錢，當天報警，全數追回。','spf29']]},
 {k:'check',n:'付款前查 5 件事',t:'換帳號的信，付款前查這 5 件事',i:[
  ['先停，不要回那封信','不按「回覆」，也不打信裡的電話，那都是對方準備好的。','spf5'],
  ['打舊名片上的號碼','找以前合約、名片或上次通話的號碼，請對方親口念一次新帳號。','spf5'],
  ['一個字一個字對網域','把舊信和新信的寄件網域並排看，留意對調、多一個字、l 和 1、w 和 vv。','bali'],
  ['看戶名和國家','戶名要和合約上的公司一模一樣。換了公司名或國家，請對方出正式文件。','har'],
  ['第二個人簽名才放行','換帳號一律要兩個人確認。金額大的，先匯一小筆，對方確認收到再匯其餘。','har']]}]},
{id:2,ic:'boss',n:'假老闆叫匯款',q:'老闆在 LINE 叫會計匯款，是本人嗎？',line:'老闆或主管在 LINE 叫會計匯款',art:'a/boss-line-group-transfer-check.html',
 msg:{app:'line',from:'王董（本人頭像）',addr:'{{1|剛建立的群組・3 人}}',sub:'',
  body:['這個群組{{2|不要加其他人}}，把會計拉進來。','先{{3|拍一下公司帳戶餘額}}給我看。','今天先匯 {{4|11.5 萬美元到這個國外帳戶}}，','我在談併購，{{5|合約晚點補，先不要講}}。']},
 cells:[
 {k:'signs',n:'群組哪裡不對',t:'一個假老闆的群組，5 個地方不對',i:[
  ['群組是剛開的','先寄一封掛老闆名字的信，叫員工開 LINE 群組。寄件信箱常是免費信箱，不是公司信箱。','cio'],
  ['不准加別人','嘉義縣那個案子，真老闆進了群組，還被踢出去，騙子再用一樣的名稱假冒老闆。','udn'],
  ['要看帳戶餘額','真老闆知道去哪裡看帳。先問餘額，是在算能騙多少。','udn'],
  ['急著匯到國外','第一次出現的國外帳戶，又說今天就要，這兩件事同時發生就先停。','cio'],
  ['叫你保密','併購、大案子、先不要講，都是為了不讓你去問別人。新加坡那位執行長就是這樣被騙。','spf20']]},
 {k:'cases',n:'真的發生過',t:'5 個假老闆的真實案例',i:[
  ['新加坡公司的執行長','3,630 萬美元','part','2026-04','假董事長用 WhatsApp 打來，說有併購案。執行長匯出後問了真的董事長才知道，警方扣住一部分。','moth'],
  ['香港投資公司的會計','480 萬美元','part','2016-10','照著假負責人的信匯到台灣的帳戶。台新銀行行員覺得不對，通報 165，還沒領走的錢被凍結。','ith16'],
  ['台中的公司','44 萬美元','stop','2026-03','騙子在群組裡一人演老闆和國外廠商，叫會計臨櫃匯款。行員覺得金額不像平常，通報警方；會計打給人在國外的真老闆，錢沒匯出去。','cnews'],
  ['嘉義縣的公司','約 3,370 萬台幣','stop','2026-01','對方要會計拍餘額，再匯美元和台幣。會計覺得不對，向警方求證，錢都沒出去。','udn'],
  ['傳統產業公司的總務','55 萬美元','lost','2025-11','假經理用 Gmail 叫他開 LINE 群組，他跑 3 次銀行，匯出 18 萬、10 萬、27 萬美元，約 1,722 萬台幣。行員有問用途，他答「訂單預付款」。報導沒寫錢有沒有追回。','tvbs']]},
 {k:'check',n:'匯款前做 4 件事',t:'老闆叫匯款，會計先做這 4 件事',i:[
  ['打老闆本來的手機','不在群組裡問，也不打群組給的號碼。聽到本人聲音才算數，最好見到面。','moth'],
  ['不傳餘額、不拍存摺','任何群組要看帳戶餘額，都當成警訊。','udn'],
  ['照原本的簽核走','沒有單據、沒有第二個人簽名，就不匯。老闆本人也要遵守。','har'],
  ['先跟老闆講好一句話','平常就約好：急著匯款時，會計一定會打電話確認，老闆不會生氣。',''] ]}]},
{id:3,ic:'buyer',n:'假買家騙貨',q:'國外客戶要先出貨後付款，是真的買家嗎？',line:'國外客戶第一次下單，不確定是不是真的',art:'',
 msg:{app:'mail',from:'Paul, Purchasing Manager',addr:'paul@{{1|mail-purchase}}.example',sub:'第一張訂單，50 萬美元',
  body:['我們是法國連鎖通路，{{2|第一次就下 50 萬美元}}。','{{3|不用寄樣品，直接出貨}}。','付款條件：{{4|出貨後 90 天}}。','請送到 {{5|港口旁的倉庫，不是公司地址}}。']},
 cells:[
 {k:'signs',n:'訂單哪裡不對',t:'一張假買家的訂單，5 個地方不對',i:[
  ['信箱不是公司的網域','上網找那家公司的官網，比對信箱網域。FBI 列的第一個警訊就是網域很像、但不一樣。','fbi'],
  ['第一次就下大單','從沒聯絡過，第一張單就很大。外貿協會和 FBI 都把這點列為警訊。','lag'],
  ['不看樣品就要出貨','沒確認過東西就急著要貨，要的是貨，不是合作。','lag'],
  ['出貨後才付款','有人冒用真公司名義申請 30 天或 60 天後付款，等你發現沒收到錢，貨早就不見了。','ic3'],
  ['收貨地址不是公司','倉庫、住家、貨代的地址要特別查。','fbi']]},
 {k:'cases',n:'真的發生過',t:'5 個假買家的真實案例',i:[
  ['23 家台灣供應商','1,768 萬台幣','lost','2017-07 到 11','有人接手一間沒在經營的真公司，找人頭當負責人，用公司支票訂水管蓋、螺絲、電線、不鏽鋼。交貨後支票跳票、公司停業。最慘的一家損失 264 萬。主謀判 4 年 6 月，報導沒寫錢有沒有追回。','ltn27'],
  ['屏東水族公司','45 萬台幣的貨','lost','2014 公布','駭客進了公司信箱，再用很像的信箱叫客戶把錢匯到英國。公司收到匯款憑證就寄出 45 萬元的觀賞魚，10 月查帳才發現錢沒進來。報導沒寫錢有沒有追回。','ith14'],
  ['展覽上遇到的假採購','名片是假的','warn','2026-12','輸出入銀行副總說，有人在展覽會場拿假名片，冒用真公司下單。廠商只用名片上的公司名去徵信，沒有再核對聯絡方式，就可能出貨後貨被騙走。輸出保險不賠詐騙。','exim'],
  ['倫敦「買家」要樣品','護照影本','warn','2022-08','要負責人護照影本，還要台灣公司先付錢買樣品。外貿協會去查，當地沒有這家公司，登記號碼是別人的。','lon'],
  ['冒用真公司下單','賒帳 30–60 天','warn','2023-03','美國 FBI 公布：有人假冒真公司的網域大量訂貨，附假的信用資料，取得 30 或 60 天後付款。','ic3']]},
 {k:'check',n:'出貨前查 5 件事',t:'第一次來的買家，出貨前查這 5 件事',i:[
  ['從官網找總機打過去','不打信裡的號碼。請總機轉接這個人，問他有沒有下這張單。','fbi'],
  ['查當地的公司登記','名稱、登記號碼、地址三個要對得起來。可以請外貿協會的駐外據點協助。','lon'],
  ['第一張單不賒帳','先收訂金，或用信用狀。要賒帳，先請輸出入銀行做徵信，再打報告上的電話確認。輸出保險不賠詐騙。','exim'],
  ['錢進帳才出貨','看自己銀行的入帳，不看對方傳來的匯款單。','ith14'],
  ['比對收貨地址','和公司登記地址不同，就請對方用公司信箱書面說明。','fbi']]}]},
{id:4,ic:'fee',n:'先付費才成交',q:'大訂單要先付律師費，是詐騙嗎？',line:'對方要我先付律師費、認證費或進口許可費',art:'',
 msg:{app:'mail',from:'Dr. Samuel, Procurement',addr:'samuel@{{1|只有信箱，沒有官網電話}}',sub:'政府標案採購通知',
  body:['恭喜，{{2|我們標到政府案，要買 3 個貨櫃}}。','請先付 {{3|律師費和進口許可費 3,200 美元}}，','我們就安排開信用狀。','另外請給 {{4|負責人護照影本和來台邀請函}}。']},
 cells:[
 {k:'signs',n:'通知哪裡不對',t:'一張「恭喜成交」通知，4 個地方不對',i:[
  ['查不到官網和電話','只有信箱，網路上也找不到。外貿協會拉哥斯中心列的第一個共同特點。','lag'],
  ['自稱標到政府案','說是非洲政府或國際組織的標案，讓你覺得單很大又可靠。','lag'],
  ['賣東西還要先付錢','賣方不用替買方付律師費、進口許可費或法院公證費。這筆錢就是目標。','lag'],
  ['要護照和邀請函','護照影本會被拿去冒用。邀請函可能被轉賣給想偷渡的人。','lag']]},
 {k:'cases',n:'真的發生過',t:'4 種先付費的手法',i:[
  ['西非大訂單','律師費、進口許可費','warn','2024-02','奈及利亞、多哥、迦納、喀麥隆的「買主」下大單，確認後要台灣廠商先付費。','lag'],
  ['付款前先付公證費','法院公證費','warn','2022-08','買主說付款前，賣方要先付當地法院的公證費，還附上假的銀行單據。','lon'],
  ['來台驗貨','邀請函','warn','2021 起','說金額太大要來台灣驗貨，請你開邀請函。外貿協會提醒，可能幫到人蛇集團。','lag'],
  ['政府標案登記費','登記費','warn','','日本大使館也提醒：有人假冒政府人員寄標案，要求匯高額的登記費。','jpn']]},
 {k:'check',n:'付錢前做 4 件事',t:'對方要你先付錢，先做這 4 件事',i:[
  ['一毛都先不付','真買家要付的費用，請他從貨款裡扣。他不肯，就結束。','lag'],
  ['問外貿協會駐外據點','把對方的公司名、地址、信件寄給當地據點，請他們看。','lag'],
  ['不給護照、不開邀請函','真的要來驗貨，先請對方付訂金，再走正式簽證。','lag'],
  ['已經付了，馬上打銀行','請匯款銀行止付，再打 165。匯到歐洲約要 2 到 3 天，越早越有機會。','lon']]}]},
{id:5,ic:'fac',n:'買家怎麼查你',q:'海外買家怎麼確認你的工廠是真的？',line:'想讓海外買家查得到我的工廠',art:'a/how-buyers-verify-taiwan-factory.html',
 msg:{app:'quote',from:'報價單 QUOTATION',addr:'Shun-X Metal Co.',sub:'買家打開你的報價單，會先看這 4 個地方',
  body:['Tax ID：{{1|（沒寫）}}','Bank account name：{{2|個人姓名}}','Factory：{{3|只有網路圖片，沒有地址}}','English name：{{4|和出進口登記不一樣}}']},
 cells:[
 {k:'signs',n:'報價單少了什麼',t:'買家會看你報價單的 4 個地方',i:[
  ['寫上 8 碼統編','海外買家可以用統編，查到公司登記和工廠登記。沒寫，買家就要多問一次。','biz'],
  ['戶名和公司名一樣','買家被教的第一件事，就是戶名不對不要匯。用個人戶收款，會被當成假的。','har'],
  ['放工廠地址和真的照片','一段手機拍的走廠影片，比十張網路圖有用。',''],
  ['英文名照出進口登記寫','買家用英文名查。名單裡有 376,294 個英文名，寫法不同就對不到。','tfc']]},
 {k:'live',n:'查查看自己',t:'輸入你的統編，看海外買家會看到什麼',i:[
  ['查到工廠登記','買家會看到地區、登記的產品、登記年月。名單上有 101,674 間工廠。','tfc'],
  ['只證明有登記','登記證明工廠存在，不代表品質、產能和價格。','tfc'],
  ['資料從哪裡來','經濟部產業發展署的公開工廠名單，每週更新一次。','tfc']]},
 {k:'means',n:'查到的意思',t:'查出來的 4 種結果，各代表什麼',i:[
  ['有工廠登記','存在','stop','','這個統編名下有登記中的工廠。下一步是看產品對不對。','tfc'],
  ['沒有工廠登記','不等於假','hold','','可能是貿易商、工廠登記在別的統編，或規模小、依規定不用登記。','tfc'],
  ['產品對不上','要問','hold','','登記做塑膠，卻報五金，買家會問是誰做的。先寫清楚比較好。','tfc'],
  ['檢查碼不對','打錯了','lost','','台灣統編有檢查規則，亂編的號碼一查就知道。','tfc']]}]}
];
const en=[
{id:1,ic:'fac',n:'Is the factory real?',q:'Is this Taiwan factory real?',art:'a/en-how-buyers-verify-taiwan-factory.html',
 msg:{app:'quote',from:'QUOTATION',addr:'Shun-X Metal Co., Taiwan',sub:'What is missing from this quote?',
  body:['Tax ID: {{1|(blank)}}','Pay to: {{2|a person, not the company}}','Factory: {{3|stock photos, no address}}','English name: {{4|not on the trade register}}']},
 cells:[
 {k:'signs',n:'Gaps in a quote',t:'Four gaps to look for in a Taiwan quote',i:[
  ['No 8-digit tax ID','Every registered company in Taiwan has an 8-digit number, called 統一編號. Ask for it. A refusal is a reason to stop.','tfc'],
  ['The payee is someone else','The account holder should be the company on the contract. If it is a person or another firm, ask why before you pay.','har'],
  ['No factory address','Ask for a short live video walk that starts at the front gate.','tfc'],
  ['The English name does not match','Exporters register an English name. The public list has 376,294 of them, so you can compare the spelling.','tfc']]},
 {k:'live',n:'Check it now',t:'Type a tax ID or English name',i:[
  ['What you will see','City, registered products and the month of registration. The list has 101,674 factories.','tfc'],
  ['What it does not prove','A registration shows that a factory exists. It says nothing about quality, capacity or price.','tfc'],
  ['Where it comes from','Taiwan’s official list of registered factories, refreshed weekly.','tfc']]},
 {k:'means',n:'Read the result',t:'Four results and what each one means',i:[
  ['Factory on record','It exists','stop','','A factory in operation is registered under this number. Next, see if the registered product is yours.','tfc'],
  ['No factory on record','Not proof of fraud','hold','','It can be a trading company, a group whose plant uses another number, or a workshop too small to register.','tfc'],
  ['Product does not match','Ask','hold','','A plastics plant quoting steel parts may be buying them in. Ask who makes your goods.','tfc'],
  ['Number fails the check','Typo or fake','lost','','Taiwan tax IDs follow a check-digit rule, so a made-up number usually fails.','tfc']]}]},
{id:2,ic:'boss',n:'Factory or trader?',q:'Is this supplier a factory or a trading company?',art:'',
 msg:{app:'mail',from:'Sales Dept.',addr:'sales@taiwan-supplier.example',sub:'Re: Are you a factory?',
  body:['Yes, {{1|we are the factory}}.','We make {{2|screws, toys and medical devices}}.','{{3|Visits are not possible}}, our partner is busy.','Please pay {{4|our company in Hong Kong}}.']},
 cells:[
 {k:'signs',n:'Clues in a reply',t:'Four clues in a supplier’s reply',i:[
  ['“We are the factory”, with no number','Ask for the tax ID and look it up. A real plant has nothing to lose by giving it.','tfc'],
  ['Unrelated products','Each registered factory lists its product groups. One small plant rarely makes screws, toys and medical devices.','tfc'],
  ['No visits, no video','Traders can be honest and useful. Hiding who makes the goods is the problem.','tfc'],
  ['Payment goes offshore','Lawyers who handle these cases say: ask why, and get the answer by phone.','har']]},
 {k:'check',n:'Five questions',t:'Five questions that settle it',i:[
  ['What is your tax ID?','Look it up. A factory on record under that number answers most of the question.','tfc'],
  ['Which factory makes my part?','If it is another company, ask for that company’s tax ID too.','tfc'],
  ['Is my product on your registration?','Compare it with the registered product group.','tfc'],
  ['Can we do a video walk this week?','Start at the gate, then the machine that makes your part.',''],
  ['Is the account in the company’s name?','The name on the account should match the name on the contract.','har']]}]},
{id:3,ic:'bank',n:'New bank details?',q:'Your Taiwan supplier emailed new bank details. Is it real?',art:'a/en-supplier-changed-bank-account.html',
 msg:{app:'mail',from:'Vivian Chen',addr:'vivian@{{1|fromo-bolt}}.example',sub:'Re: PO 2291 balance, updated bank details',
  body:['{{2|Our account is under audit}} this month.','Please pay {{3|FB Trading Ltd, Hong Kong}}.','{{4|Send it today}} so we can ship.','I am in meetings, {{5|please do not call}}.']},
 cells:[
 {k:'signs',n:'What is wrong',t:'Five things wrong with this email',i:[
  ['Two letters swapped','formo became fromo. A trading firm in Singapore missed the same trick and sent US$6.6 million.','spf5'],
  ['The old account “is under audit”','The reason always sounds fine. Every change of account needs a separate check.','har'],
  ['New name, new country','If the payee or the country changed, stop.','har'],
  ['Today, or no shipment','The email lands when a payment is due, so you have no time to think.','ith18'],
  ['“Do not call”','A real supplier is happy to take the call. Use the number on an old invoice.','spf5']]},
 {k:'cases',n:'It has happened',t:'Five real cases',i:[
  ['Singapore petrochemical company','US$12.8M','back','Oct 2026','Staff noticed a mismatch in the documents. The scammers sent a letter with a signature and company stamp, and the payment went to Cambodia. Reported 13 days later, fully recovered.','spf29'],
  ['A Taiwan factory’s customer','US$1.05M','hold','May 2024','Someone posed as Wei Bao Precision’s Dongguan unit and sent the customer to a Hong Kong account. Found in June, reported, account frozen.','ith24'],
  ['Singapore trading firm','US$6.6M','back','Apr 2026','Two letters swapped in the domain. Paid the next day, reported the day after, fully recovered from Oman.','spf5'],
  ['Indian buyer of a Taiwan mold maker','US$12,450','lost','Jun 2024','The real quote asked for a 30% deposit but gave no bank details. The buyer asked for them, and a look-alike address answered. He paid the next day. The report does not say if the money came back.','fpj'],
  ['Taiwan meat importer','US$175,000','lost','Sep 2018','A .com.py address became -py.com. The real supplier called to say no money had arrived.','ith18']]},
 {k:'check',n:'Before you pay',t:'Five checks before you pay a new account',i:[
  ['Stop. Do not reply','Do not use the reply button or the phone number in that email.','spf5'],
  ['Call the old number','Use a past contract or invoice. Ask them to read the new account aloud.','spf5'],
  ['Compare the domains','Put the old and new sender side by side, letter by letter.','spf5'],
  ['Match the payee','The name must match the contract. A new country needs a written reason.','har'],
  ['Two people approve','For a large sum, send a small test first and wait for a yes by phone.','har']]}]}
];
w.CASES={updated:'2027-01-02',S,zh,en};
})(typeof window!=='undefined'?window:globalThis);
