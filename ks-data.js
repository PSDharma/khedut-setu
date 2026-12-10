/* KHEDUT SETU AI v11.0 PRO — Modular Static Agronomy, 2026-28 MSP & Localization Dataset */
(() => {
  'use strict';

  function deepFreeze(obj) {
    if (!obj || typeof obj !== 'object' || obj instanceof RegExp) return obj;
    Object.freeze(obj);
    Object.keys(obj).forEach((k) => deepFreeze(obj[k]));
    return obj;
  }

  const FARMER_DOC_CHECKLIST = [
    { id: 'land_712', gu: '📄 7/12 અને 8-અ ઉતારો (તાજો)', hi: '📄 7/12 व खतौनी (ताज़ा)', en: '📄 Updated 7/12 & 8-A Land Record' },
    { id: 'bank_dbt', gu: '🏦 બેંક ખાતું DBT / NPCI લિંક', hi: '🏦 बैंक खाता DBT / NPCI लिंक', en: '🏦 Bank Account DBT / NPCI Linked' },
    { id: 'ekyc_done', gu: '📱 મોબાઇલ લિંક અને e-KYC પૂર્ણ', hi: '📱 मोबाइल लिंक व e-KYC पूर्ण', en: '📱 Mobile Linked & e-KYC Completed' },
    { id: 'soil_card', gu: '🌱 સોઇલ હેલ્થ કાર્ડ (માટી રિપોર્ટ)', hi: '🌱 मृदा स्वास्थ्य कार्ड', en: '🌱 Soil Health Card Report' },
    { id: 'kcc_card', gu: '💳 કિસાન ક્રેડિટ કાર્ડ (KCC)', hi: '💳 किसान क्रेडिट कार्ड (KCC)', en: '💳 Kisan Credit Card (KCC)' },
    { id: 'farmer_id', gu: '🆔 ખેડૂત ઓળખ / AgriStack નોંધણી', hi: '🆔 किसान आईडी / AgriStack पंजीकरण', en: '🆔 Digital Farmer ID / Registry' }
  ];

  // Standard ICAR / Gujarat SAU General NPK Baseline (kg/ha) — adjust via Soil Health Card
  const FERTILIZER_CROPS = [
    { key: 'cotton', gu: 'કપાસ (Bt Cotton)', hi: 'कपास (Bt Cotton)', en: 'Cotton (Bt)', n: 160, p: 80, k: 40, micro_gu: 'મેગ્નેશિયમ અને ઝિંક સલ્ફેટની ઉણપ જણાય તો પાન પર છંટકાવ લાભદાયી.', micro_hi: 'मैग्नीशियम व जिंक सल्फेट कमी दिखने पर पर्णीय छिड़काव लाभकारी।', micro_en: 'Foliar MgSO4 & ZnSO4 spray helps prevent reddening and boll drop.', split_gu: 'પાયામાં: સંપૂર્ણ DAP/SSP + પોટાશ + 25% યુરિયા. બાકી 75% યુરિયા 30, 60 અને 85 દિવસે 3 હપ્તામાં.', split_hi: 'बुवाई पर: पूरा DAP/SSP + पोटाश + 25% यूरिया। शेष 75% यूरिया 30, 60 व 85 दिन पर 3 किस्तों में।', split_en: 'Basal: 100% DAP/SSP + MOP + 25% Urea. Top-dress remaining 75% Urea in 3 splits at 30, 60 & 85 days.' },
    { key: 'paddy', gu: 'ડાંગર (Paddy)', hi: 'धान (Paddy)', en: 'Paddy / Rice', n: 100, p: 50, k: 50, micro_gu: 'ખૈરા રોગ અટકાવવા 25 કિલો/હે. ઝિંક સલ્ફેટ પાયામાં આપવું.', micro_hi: 'खैरा रोग से बचाव हेतु 25 किग्रा/हे. जिंक सल्फेट बुवाई पर दें।', micro_en: 'Apply 25 kg/ha Zinc Sulphate basal to prevent Khaira disease.', split_gu: 'રોપણી વખતે: 100% DAP/SSP + પોટાશ + 50% યુરિયા. બાકી 50% યુરિયા ફૂટ (25 દિવસ) અને ગર્ભ અવસ્થાએ (50 દિવસ).', split_hi: 'रोपाई पर: 100% DAP/SSP + पोटाश + 50% यूरिया। शेष 50% यूरिया कल्ले निकलने (25 दिन) व गभोट (50 दिन) पर।', split_en: 'Basal: 100% DAP/SSP + MOP + 50% Urea. Remaining 50% Urea at tillering (25d) & panicle initiation (50d).' },
    { key: 'wheat', gu: 'ઘઉં (Wheat)', hi: 'गेहूं (Wheat)', en: 'Wheat', n: 120, p: 60, k: 40, micro_gu: 'રેતાળ જમીનમાં ઝિંક અને લોહતત્વની તપાસ કરાવવી.', micro_hi: 'रेतीली मिट्टी में जिंक व आयरन की जांच कराएं।', micro_en: 'Check Zinc & Iron levels in light sandy soils.', split_gu: 'વાવણી સમયે: 100% DAP/SSP + પોટાશ + 50% યુરિયા. બાકી 50% યુરિયા પ્રથમ પિયત (21-25 દિવસે).', split_hi: 'बुवाई पर: 100% DAP/SSP + पोटाश + 50% यूरिया। शेष 50% यूरिया पहली सिंचाई (21-25 दिन) पर।', split_en: 'Basal: 100% DAP/SSP + MOP + 50% Urea. Remaining 50% Urea at crown-root irrigation (21–25 days).' },
    { key: 'groundnut', gu: 'મગફળી (Groundnut)', hi: 'मूंगफली (Groundnut)', en: 'Groundnut', n: 25, p: 50, k: 25, micro_gu: 'SSP પસંદ કરવાથી 11% સલ્ફર અને 19% કેલ્શિયમ મફત મળે છે — ડોડવા ભરાવા ઉત્તમ.', micro_hi: 'SSP चुनने से 11% सल्फर व 19% कैल्शियम अतिरिक्त मिलता है — फली भराव के लिए उत्तम।', micro_en: 'Choosing SSP adds 11% Sulphur + 19% Calcium for better pod filling.', split_gu: 'વાવણી સમયે સંપૂર્ણ ખાતર ચાસમાં પાયામાં આપો. ફૂલ અવસ્થાએ જિપ્સમ (250 કિલો/હે.) ફાયદાકારક રહે છે.', split_hi: 'बुवाई के समय पूरा खाद कतार में दें। फूल आने पर जिप्सम (250 किग्रा/हे.) लाभकारी होता है।', split_en: 'Apply 100% basal in furrows at sowing. Gypsum (250 kg/ha) at pegging improves pod filling.' },
    { key: 'castor', gu: 'એરંડા (Castor)', hi: 'अरंडी (Castor)', en: 'Castor', n: 120, p: 50, k: 0, micro_gu: 'સલ્ફર (20 કિલો/હે.) તેલની ટકાવારી વધારે છે.', micro_hi: 'सल्फर (20 किग्रा/हे.) तेल की मात्रा बढ़ाता है।', micro_en: 'Sulphur (20 kg/ha) improves oil content.', split_gu: 'વાવણી વખતે: 100% DAP/SSP + 50% યુરિયા. બાકી 50% યુરિયા 40 અને 75 દિવસે 2 હપ્તામાં.', split_hi: 'बुवाई पर: 100% DAP/SSP + 50% यूरिया। शेष 50% यूरिया 40 व 75 दिन पर 2 किस्तों में।', split_en: 'Basal: 100% DAP/SSP + 50% Urea. Split remaining 50% Urea at 40 & 75 days after sowing.' },
    { key: 'cumin', gu: 'જીરું (Cumin)', hi: 'जीरा (Cumin)', en: 'Cumin (Jeera)', n: 30, p: 15, k: 0, micro_gu: 'વધારે નાઇટ્રોજન ટાળવું, નહીંતર કાળિયો (ફૂગ) વધે છે.', micro_hi: 'अधिक नाइट्रोजन से बचें, वरना कालिया (झुलसा) रोग बढ़ता है।', micro_en: 'Avoid excess Nitrogen as lush growth increases Alternaria Blight risk.', split_gu: 'વાવણી સમયે: 100% DAP/SSP + 50% યુરિયા. બાકી 50% યુરિયા 30 દિવસે પિયત સાથે.', split_hi: 'बुवाई पर: 100% DAP/SSP + 50% यूरिया। शेष 50% यूरिया 30 दिन पर सिंचाई के साथ।', split_en: 'Basal: 100% DAP/SSP + 50% Urea. Apply remaining 50% Urea at 30 days with irrigation.' },
    { key: 'bajra', gu: 'બાજરી (Bajra)', hi: 'बाजरा (Bajra)', en: 'Bajra (Pearl Millet)', n: 80, p: 40, k: 0, micro_gu: 'ઓછા વરસાદમાં યુરિયાનો બીજો હપ્તો ભેજ જોઈને આપવો.', micro_hi: 'कम बारिश में यूरिया की दूसरी किस्त नमी देखकर दें।', micro_en: 'Apply second Urea split only with adequate soil moisture.', split_gu: 'વાવણી વખતે: 100% DAP/SSP + 50% યુરિયા. બાકી 50% યુરિયા 25–30 દિવસે પૂર્તિ ખાતર તરીકે.', split_hi: 'बुवाई पर: 100% DAP/SSP + 50% यूरिया। शेष 50% यूरिया 25–30 दिन पर।', split_en: 'Basal: 100% DAP/SSP + 50% Urea. Top-dress remaining 50% Urea at 25–30 days.' },
    { key: 'maize', gu: 'મકાઈ (Maize)', hi: 'मक्का (Maize)', en: 'Maize / Corn', n: 120, p: 60, k: 40, micro_gu: 'ઝિંકની ઉણપથી પાનમાં સફેદ પટ્ટા પડે તો ઝિંક સલ્ફેટ આપવું.', micro_hi: 'जिंक कमी से पत्तियों पर सफेद धारियां दिखें तो जिंक सल्फेट दें।', micro_en: 'Apply Zinc Sulphate if white bud / interveinal striping appears.', split_gu: 'વાવણી વખતે: 100% DAP/SSP + પોટાશ + 33% યુરિયા. બાકી યુરિયા ઘૂંટણ ઊંચાઈએ (30 દિવસ) અને ચમરી સમયે (50 દિવસ).', split_hi: 'बुवाई पर: 100% DAP/SSP + पोटाश + 33% यूरिया। शेष यूरिया 30 व 50 दिन पर 2 बार।', split_en: 'Basal: 100% DAP/SSP + MOP + 33% Urea. Split remaining Urea at knee-high (30d) & tasseling (50d).' },
    { key: 'potato', gu: 'બટાટા (Potato)', hi: 'आलू (Potato)', en: 'Potato', n: 220, p: 110, k: 220, micro_gu: 'બટાટામાં પોટાશ પૂરતું આપવાથી કંદનું વજન અને ચમક વધે છે.', micro_hi: 'पर्याप्त पोटाश से कंद का वजन व चमक बढ़ती है।', micro_en: 'Adequate Potassium improves tuber size, weight, and shelf life.', split_gu: 'વાવણી સમયે: 100% DAP/SSP + 100% પોટાશ + 50% યુરિયા. બાકી 50% યુરિયા 30 દિવસે પાળા ચડાવતી વખતે.', split_hi: 'बुवाई पर: 100% DAP/SSP + 100% पोटाश + 50% यूरिया। शेष 50% यूरिया 30 दिन पर मिट्टी चढ़ाते समय।', split_en: 'Basal: 100% DAP/SSP + 100% MOP + 50% Urea. Top-dress remaining 50% Urea at earthing-up (30d).' },
    { key: 'onion', gu: 'ડુંગળી (Onion)', hi: 'प्याज़ (Onion)', en: 'Onion', n: 100, p: 50, k: 50, micro_gu: 'SSP (સલ્ફરયુક્ત) આપવાથી ડુંગળીનો રંગ, તીખાશ અને સંગ્રહશક્તિ વધે છે.', micro_hi: 'SSP (सल्फर युक्त) देने से प्याज़ का रंग व भंडारण क्षमता बढ़ती है।', micro_en: 'SSP supplies Sulphur which boosts bulb pungency and storage life.', split_gu: 'રોપણી વખતે: 100% DAP/SSP + પોટાશ + 50% યુરિયા. બાકી 50% યુરિયા 30 અને 45 દિવસે 2 હપ્તામાં (સલ્ફર ઉમેરવું ઉત્તમ).', split_hi: 'रोपाई पर: 100% DAP/SSP + पोटाश + 50% यूरिया। शेष 50% यूरिया 30 व 45 दिन पर।', split_en: 'Basal: 100% DAP/SSP + MOP + 50% Urea. Apply remaining 50% Urea at 30 & 45 days after transplanting.' },
    { key: 'tomato', gu: 'ટામેટા (Tomato)', hi: 'टमाटर (Tomato)', en: 'Tomato', n: 120, p: 60, k: 60, micro_gu: 'ફળ ફાટતા અટકાવવા કેલ્શિયમ અને બોરોન ઉપયોગી.', micro_hi: 'फल फटने से रोकने के लिए कैल्शियम व बोरॉन उपयोगी है।', micro_en: 'Calcium & Boron sprays reduce blossom-end rot and fruit cracking.', split_gu: 'રોપણી વખતે: 100% DAP/SSP + પોટાશ + 50% યુરિયા. બાકી 50% યુરિયા 25 અને 45 દિવસે.', split_hi: 'रोपाई पर: 100% DAP/SSP + पोटाश + 50% यूरिया। शेष 50% यूरिया 25 व 45 दिन पर।', split_en: 'Basal: 100% DAP/SSP + MOP + 50% Urea. Split remaining 50% Urea at 25 & 45 days.' },
    { key: 'sugarcane', gu: 'શેરડી (Sugarcane)', hi: 'गन्ना (Sugarcane)', en: 'Sugarcane', n: 250, p: 125, k: 125, micro_gu: 'ફેરસ સલ્ફેટ અને ઝિંક આપવાથી પીળાશ અટકે છે.', micro_hi: 'फेरस सल्फेट व जिंक से क्लोरोसिस (पीलापन) रुकता है।', micro_en: 'Ferrous Sulphate + Zinc prevent lime-induced chlorosis.', split_gu: 'રોપણી વખતે: 100% DAP/SSP + પોટાશ + 15% યુરિયા. બાકી યુરિયા 45, 90 અને 120 દિવસે 3 હપ્તામાં.', split_hi: 'रोपाई पर: 100% DAP/SSP + पोटाश + 15% यूरिया। शेष यूरिया 45, 90 व 120 दिन पर 3 बार।', split_en: 'Basal: 100% DAP/SSP + MOP + 15% Urea. Split remaining Urea at 45, 90 & 120 days.' }
  ];

  const WEATHER_DISTRICTS = [
    { key: 'anand', gu: 'આણંદ', hi: 'आनंद', en: 'Anand', lat: 22.5645, lon: 72.9289 },
    { key: 'ahmedabad', gu: 'અમદાવાદ', hi: 'अहमदाबाद', en: 'Ahmedabad', lat: 23.0225, lon: 72.5714 },
    { key: 'rajkot', gu: 'રાજકોટ', hi: 'राजकोट', en: 'Rajkot', lat: 22.3039, lon: 70.8022 },
    { key: 'surat', gu: 'સુરત', hi: 'सूरत', en: 'Surat', lat: 21.1702, lon: 72.8311 },
    { key: 'vadodara', gu: 'વડોદરા', hi: 'वडोदरा', en: 'Vadodara', lat: 22.3072, lon: 73.1812 },
    { key: 'kheda', gu: 'ખેડા (નડિયાદ)', hi: 'खेड़ा (नडियाद)', en: 'Kheda (Nadiad)', lat: 22.6916, lon: 72.8634 },
    { key: 'mehsana', gu: 'મહેસાણા (ઊંઝા)', hi: 'मेहसाणा (ऊंझा)', en: 'Mehsana (Unjha)', lat: 23.5880, lon: 72.3693 },
    { key: 'gandhinagar', gu: 'ગાંધીનગર', hi: 'गांधीनगर', en: 'Gandhinagar', lat: 23.2156, lon: 72.6369 },
    { key: 'junagadh', gu: 'જૂનાગઢ', hi: 'जूनागढ़', en: 'Junagadh', lat: 21.5222, lon: 70.4579 },
    { key: 'bhavnagar', gu: 'ભાવનગર', hi: 'भावनगर', en: 'Bhavnagar', lat: 21.7645, lon: 72.1519 },
    { key: 'jamnagar', gu: 'જામનગર', hi: 'जामनगर', en: 'Jamnagar', lat: 22.4707, lon: 70.0577 },
    { key: 'amreli', gu: 'અમરેલી', hi: 'अमरेली', en: 'Amreli', lat: 21.6015, lon: 71.2204 },
    { key: 'banaskantha', gu: 'બનાસકાંઠા (પાલનપુર)', hi: 'बनासकांठा (पालनपुर)', en: 'Banaskantha (Palanpur)', lat: 24.1724, lon: 72.4346 },
    { key: 'sabarkantha', gu: 'સાબરકાંઠા (હિંમતનગર)', hi: 'साबरकांठा', en: 'Sabarkantha', lat: 23.5977, lon: 72.9698 },
    { key: 'kachchh', gu: 'કચ્છ (ભુજ)', hi: 'कच्छ (भुज)', en: 'Kachchh (Bhuj)', lat: 23.2420, lon: 69.6669 },
    { key: 'surendranagar', gu: 'સુરેન્દ્રનગર', hi: 'सुरेंद्रनगर', en: 'Surendranagar', lat: 22.7284, lon: 71.6370 },
    { key: 'morbi', gu: 'મોરબી', hi: 'मोरबी', en: 'Morbi', lat: 22.8173, lon: 70.8377 },
    { key: 'bharuch', gu: 'ભરૂચ', hi: 'भरूच', en: 'Bharuch', lat: 21.7051, lon: 72.9959 },
    { key: 'navsari', gu: 'નવસારી', hi: 'नवसारी', en: 'Navsari', lat: 20.9467, lon: 72.9520 },
    { key: 'valsad', gu: 'વલસાડ', hi: 'वलसाड', en: 'Valsad', lat: 20.5992, lon: 72.9342 },
    { key: 'patan', gu: 'પાટણ', hi: 'पाटन', en: 'Patan', lat: 23.8493, lon: 72.1266 },
    { key: 'panchmahal', gu: 'પંચમહાલ (ગોધરા)', hi: 'पंचमहल (गोधरा)', en: 'Panchmahal (Godhra)', lat: 22.7788, lon: 73.6143 },
    { key: 'dahod', gu: 'દાહોદ', hi: 'दाहोद', en: 'Dahod', lat: 22.8396, lon: 74.2531 },
    { key: 'botad', gu: 'બોટાદ', hi: 'बोटाद', en: 'Botad', lat: 22.1714, lon: 71.6636 },
    { key: 'gir_somnath', gu: 'ગીર સોમનાથ (વેરાવળ)', hi: 'गीर सोमनाथ', en: 'Gir Somnath', lat: 20.9159, lon: 70.3629 },
    { key: 'porbandar', gu: 'પોરબંદર', hi: 'पोरबंदर', en: 'Porbandar', lat: 21.6417, lon: 69.6293 },
    { key: 'aravalli', gu: 'અરવલ્લી (મોડાસા)', hi: 'अरावली (मोडासा)', en: 'Aravalli (Modasa)', lat: 23.4643, lon: 73.2988 },
    { key: 'mahisagar', gu: 'મહીસાગર', hi: 'महीसागर', en: 'Mahisagar', lat: 23.1333, lon: 73.6167 },
    { key: 'tapi', gu: 'તાપી (વ્યારા)', hi: 'तापी (व्यारा)', en: 'Tapi (Vyara)', lat: 21.1140, lon: 73.3958 },
    { key: 'narmada', gu: 'નર્મદા (રાજપીપળા)', hi: 'नर्मदा', en: 'Narmada', lat: 21.8690, lon: 73.5040 },
    { key: 'chhota_udepur', gu: 'છોટા ઉદેપુર', hi: 'छोटा उदेपुर', en: 'Chhota Udepur', lat: 22.3050, lon: 74.0124 },
    { key: 'dwarka', gu: 'દેવભૂમિ દ્વારકા', hi: 'देवभूमि द्वारका', en: 'Devbhumi Dwarka', lat: 22.2442, lon: 68.9685 },
    { key: 'dang', gu: 'ડાંગ (આહવા)', hi: 'डांग (आहवा)', en: 'Dang (Ahwa)', lat: 20.7556, lon: 73.6881 },
    { key: 'pune', gu: 'પુણે (મહારાષ્ટ્ર)', hi: 'पुणे (महाराष्ट्र)', en: 'Pune (Maharashtra)', lat: 18.5204, lon: 73.8567 },
    { key: 'indore', gu: 'ઇન્દોર (મધ્ય પ્રદેશ)', hi: 'इंदौर (मध्य प्रदेश)', en: 'Indore (MP)', lat: 22.7196, lon: 75.8577 },
    { key: 'jaipur', gu: 'જયપુર (રાજસ્થાન)', hi: 'जयपुर (राजस्थान)', en: 'Jaipur (Rajasthan)', lat: 26.9124, lon: 75.7873 },
    { key: 'ludhiana', gu: 'લુધિયાણા (પંજાબ)', hi: 'लुधियाना (पंजाब)', en: 'Ludhiana (Punjab)', lat: 30.9010, lon: 75.8573 },
    { key: 'lucknow', gu: 'લખનૌ (ઉત્તર પ્રદેશ)', hi: 'लखनऊ (उत्तर प्रदेश)', en: 'Lucknow (UP)', lat: 26.8467, lon: 80.9462 }
  ];

  // v11.0 Mandi Net-Realization Arbitrage Coordinates & Freight Profiles
  const GUJARAT_APMC_COORDS = {
    anand: { lat: 22.556, lon: 72.951 }, nadiad: { lat: 22.691, lon: 72.863 },
    borsad: { lat: 22.409, lon: 72.898 }, petlad: { lat: 22.473, lon: 72.800 },
    khambhat: { lat: 22.318, lon: 72.619 }, vadodara: { lat: 22.307, lon: 73.181 },
    padra: { lat: 22.241, lon: 73.084 }, ahmedabad: { lat: 22.996, lon: 72.587 },
    bavla: { lat: 22.827, lon: 72.362 }, dholka: { lat: 22.724, lon: 72.444 },
    unjha: { lat: 23.804, lon: 72.391 }, mehsana: { lat: 23.588, lon: 72.369 },
    deesa: { lat: 24.258, lon: 72.190 }, rajkot: { lat: 22.304, lon: 70.802 },
    gondal: { lat: 21.962, lon: 70.792 }, jamnagar: { lat: 22.471, lon: 70.058 },
    junagadh: { lat: 21.522, lon: 70.458 }, bhavnagar: { lat: 21.765, lon: 72.152 },
    mahuva: { lat: 21.092, lon: 71.770 }, amreli: { lat: 21.602, lon: 71.220 },
    surat: { lat: 21.170, lon: 72.831 }, bardoli: { lat: 21.125, lon: 73.112 },
    bharuch: { lat: 21.705, lon: 72.996 }, ankleshwar: { lat: 21.626, lon: 73.015 },
    morbi: { lat: 22.817, lon: 70.838 }, bhuj: { lat: 23.242, lon: 69.667 },
    godhra: { lat: 22.779, lon: 73.614 }, himmatnagar: { lat: 23.598, lon: 72.970 }
  };

  const VEHICLE_FREIGHT_PROFILES = {
    chhota_hathi: { gu: 'છોટા હાથી (0.75 ટન)', hi: 'छोटा हाथी (0.75 टन)', en: 'Chhota Hathi (0.75T)', baseInr: 250, perKmRoundTripInr: 18, maxMann: 45 },
    bolero_pickup: { gu: 'બોલેરો પિકઅપ (1.5 ટન)', hi: 'बोलेरो पिकअप (1.5 टन)', en: 'Bolero Pickup (1.5T)', baseInr: 350, perKmRoundTripInr: 22, maxMann: 85 },
    tata_407: { gu: 'ટાટા 407 / ટેમ્પો (2.5 ટન)', hi: 'टाटा 407 / टेम्पो (2.5 टन)', en: 'Tata 407 / LCV (2.5T)', baseInr: 450, perKmRoundTripInr: 28, maxMann: 150 },
    tractor_trolley: { gu: 'ટ્રેક્ટર ટ્રોલી (3.5 ટન)', hi: 'ट्रैक्टर ट्रॉली (3.5 टन)', en: 'Tractor Trolley (3.5T)', baseInr: 400, perKmRoundTripInr: 25, maxMann: 200 }
  };

  const FARMER_SCHEMES = [
    { id: 'pm-kisan', cat: 'cash', level: 'central', title_gu: 'PM-KISAN સન્માન નિધિ (₹6,000/વર્ષ હપ્તો)', title_hi: 'PM-KISAN सम्मान निधि (₹6,000/वर्ष किस्त)', title_en: 'PM-KISAN Samman Nidhi (₹6,000/year)', benefit_gu: 'દર વર્ષે ₹2,000 ના 3 હપ્તા સીધા બેંક ખાતામાં (DBT). નવી નોંધણી, e-KYC અને હપ્તાનું સ્ટેટસ જાતે ચેક કરો.', benefit_hi: 'हर वर्ष ₹2,000 की 3 किस्तें सीधे बैंक खाते में (DBT)। नया पंजीकरण, e-KYC व किस्त स्थिति जांचें।', benefit_en: '₹6,000/year in 3 equal installments via DBT. Complete e-KYC, new registration & status check.', docs: '7/12 & 8-A, Bank DBT Account, Mobile, ID Proof', applyUrl: 'https://pmkisan.gov.in/', statusUrl: 'https://pmkisan.gov.in/BeneficiaryStatus_New.aspx' },
    { id: 'pm-kmy', cat: 'cash', level: 'central', title_gu: 'PM-KISAN માનધન પેન્શન યોજના (₹3,000/મહિનો)', title_hi: 'PM-KISAN मानधन पेंशन योजना (₹3,000/माह)', title_en: 'PM-KISAN Maandhan Pension (₹3,000/month)', benefit_gu: '18 થી 40 વર્ષના નાના અને સીમાંત ખેડૂતોને 60 વર્ષ પછી દર મહિને ₹3,000 નું નિશ્ચિત પેન્શન.', benefit_hi: '18 से 40 वर्ष के लघु व सीमांत किसानों को 60 वर्ष के बाद ₹3,000 मासिक पेंशन।', benefit_en: 'Assured ₹3,000/month pension after age 60 for small & marginal farmers aged 18-40.', docs: 'ID Proof, Savings Bank / PM-KISAN Account, Mobile', applyUrl: 'https://maandhan.in/', statusUrl: 'https://maandhan.in/' },
    { id: 'ikhedut-gujarat', cat: 'subsidy', level: 'gujarat', title_gu: 'આઈ-ખેડૂત પોર્ટલ (iKhedut — ગુજરાતની તમામ ખેતી સહાય)', title_hi: 'आई-खेड़ूत पोर्टल (iKhedut — गुजरात कृषि सब्सिडी)', title_en: 'iKhedut Portal (All Gujarat Agriculture Subsidies)', benefit_gu: 'ટ્રેક્ટર, રોટાવેટર, તાડપત્રી, સ્માર્ટફોન, તારની વાડ, ગોડાઉન, બાગાયત, દેશી ગાય નિભાવ અને પશુપાલન સબસિડી માટે સીધી અરજી.', benefit_hi: 'ट्रैक्टर, रोटावेटर, तिरपाल, स्मार्टफोन, बाड़, गोदाम, बागवानी व पशुपालन पर गुजरात सरकार की सब्सिडी।', benefit_en: 'Single window for Gujarat subsidies: tractors, machinery, tarpaulin, fencing, godown, horticulture & dairy.', docs: '7/12 & 8-A, Bank Passbook, Ration Card, Mobile', applyUrl: 'https://ikhedut.gujarat.gov.in/', statusUrl: 'https://ikhedut.gujarat.gov.in/' },
    { id: 'anyror-712', cat: 'land', level: 'gujarat', title_gu: 'AnyROR ગુજરાત — 7/12, 8-અ અને 6-નંબર હક્ક પત્રક', title_hi: 'AnyROR गुजरात — ऑनलाइन 7/12, 8-अ भूलेख उतारा', title_en: 'AnyROR Gujarat — Online 7/12 & 8-A Land Records', benefit_gu: 'જમીનનો 7/12, 8-અ, હક્ક પત્રક (VF-6) અને નોંધની વિગતો ઘરે બેઠા મોબાઇલમાં જાતે જુઓ.', benefit_hi: 'अपनी जमीन का 7/12, 8-अ और हक पत्रक ऑनलाइन मोबाइल पर स्वयं देखें।', benefit_en: 'View your village 7/12, 8-A and VF-6 land mutation records directly online.', docs: 'District, Taluka, Village & Survey/Khata Number', applyUrl: 'https://anyror.gujarat.gov.in/', statusUrl: 'https://anyror.gujarat.gov.in/' },
    { id: 'pmfby', cat: 'insurance', level: 'central', title_gu: 'પ્રધાનમંત્રી ફસલ બીમા યોજના (PMFBY — પાક વીમો)', title_hi: 'प्रधानमंत्री फसल बीमा योजना (PMFBY)', title_en: 'Pradhan Mantri Fasal Bima Yojana (PMFBY)', benefit_gu: 'અતિવૃષ્ટિ, દુષ્કાળ કે કુદરતી આફતમાં પાક નુકસાન સામે વીમો (ખરીફ 2%, રવિ 1.5%). નુકસાનના 72 કલાકમાં 14447 પર જાણ કરો.', benefit_hi: 'प्राकृतिक आपदा में फसल नुकसान बीमा कवर (खरीफ 2%, रबी 1.5%)। नुकसान के 72 घंटे में 14447 पर सूचना दें।', benefit_en: 'Crop insurance cover (2% Kharif, 1.5% Rabi). Report localized crop loss within 72 hours on 14447.', docs: 'Land 7/12, Sowing Proof, Bank Account, ID Proof', applyUrl: 'https://pmfby.gov.in/', statusUrl: 'https://pmfby.gov.in/' },
    { id: 'kcc-loan', cat: 'insurance', level: 'central', title_gu: 'કિસાન ક્રેડિટ કાર્ડ (KCC — ઓછા વ્યાજે પાક અને પશુપાલન લોન)', title_hi: 'किसान क्रेडिट कार्ड (KCC — कम ब्याज फसल व पशुपालन ऋण)', title_en: 'Kisan Credit Card (KCC — Crop & Livestock Credit)', benefit_gu: '₹3 લાખ સુધી 12 મહિનામાં સમયસર ભરપાઈ પર કેન્દ્રની 4% અસરકારક વ્યાજ (અને ગુજરાત સહકારી બેંકમાં 0% વ્યાજ સહાય).', benefit_hi: '₹3 लाख तक 12 माह में समय पर भुगतान पर 4% प्रभावी ब्याज (गुजरात सहकारी बैंकों में 0% ब्याज सहायता)।', benefit_en: 'Short-term crop credit up to ₹3 Lakh at 4% effective interest on timely 12-month repayment (0% in Gujarat coop banks).', docs: 'Land 7/12 & 8-A, PAN/ID, Bank Account, Passport Photo', applyUrl: 'https://www.myscheme.gov.in/schemes/kcc', statusUrl: 'https://www.myscheme.gov.in/schemes/kcc' },
    { id: 'pm-kusum', cat: 'subsidy', level: 'central', title_gu: 'PM-KUSUM સોલાર પંપ સહાય યોજના', title_hi: 'PM-KUSUM सोलर पंप सब्सिडी योजना', title_en: 'PM-KUSUM Solar Water Pump Subsidy', benefit_gu: 'ખેતરમાં સોલાર વોટર પંપ લગાવવા માટે મોટી સરકારી સબસિડી — દિવસે મફત સિંચાઈ અને વીજળી બિલમાંથી મુક્તિ.', benefit_hi: 'खेत में सोलर वॉटर पंप पर बड़ी सब्सिडी — दिन में सिंचाई और बिजली बिल से राहत।', benefit_en: 'Major government subsidy for standalone & grid-connected solar agricultural water pumps.', docs: 'Land Record, Borewell Details, Bank Account, ID Proof', applyUrl: 'https://pmkusum.mnre.gov.in/', statusUrl: 'https://pmkusum.mnre.gov.in/' },
    { id: 'ggrc-drip', cat: 'subsidy', level: 'gujarat', title_gu: 'ટપક અને ફુવારા સિંચાઈ સહાય (PMKSY — GGRC ગુજરાત)', title_hi: 'ड्रिप व स्प्रिंकलर सिंचाई सब्सिडी (PMKSY — GGRC)', title_en: 'Micro-Irrigation Drip/Sprinkler Subsidy (PMKSY / GGRC)', benefit_gu: 'પાણીની 50% બચત અને વધારે ઉત્પાદન માટે ટપક (Drip) તથા ફુવારા સિંચાઈ પર સરકારી સબસિડી.', benefit_hi: 'पानी की बचत और अधिक उपज के लिए ड्रिप व स्प्रिंकलर सिंचाई पर सब्सिडी।', benefit_en: 'Per Drop More Crop subsidy on drip and sprinkler micro-irrigation systems.', docs: '7/12 & 8-A, Water Source Proof, Bank Passbook', applyUrl: 'https://ggrc.co.in/', statusUrl: 'https://pmksy.gov.in/' },
    { id: 'smam-machinery', cat: 'subsidy', level: 'central', title_gu: 'કૃષિ યાંત્રિકીકરણ સહાય (SMAM — ટ્રેક્ટર, રોટાવેટર, CHC)', title_hi: 'कृषि यंत्रीकरण सब्सिडी (SMAM — कृषि यंत्र व CHC)', title_en: 'Farm Mechanization Subsidy (SMAM & Custom Hiring)', benefit_gu: 'પાવર ટીલર, થ્રેશર, સીડ ડ્રિલ, ડ્રોન અને કસ્ટમ હાયરિંગ સેન્ટર માટે કેન્દ્ર સરકારની સબસિડી.', benefit_hi: 'पावर टिलर, थ्रेशर, सीड ड्रिल, ड्रोन व कस्टम हायरिंग सेंटर पर केंद्रीय सब्सिडी।', benefit_en: 'Central assistance for modern farm equipment, sprayers, threshers & Custom Hiring Centers.', docs: 'Land Record, Bank Details, Quotation, ID Proof', applyUrl: 'https://agrimachinery.nic.in/', statusUrl: 'https://agrimachinery.nic.in/' },
    { id: 'aif-infra', cat: 'subsidy', level: 'central', title_gu: 'એગ્રીકલ્ચર ઇન્ફ્રાસ્ટ્રક્ચર ફંડ (AIF — ગોડાઉન, કોલ્ડ સ્ટોરેજ)', title_hi: 'कृषि अवसंरचना कोष (AIF — गोदाम, कोल्ड स्टोरेज)', title_en: 'Agriculture Infrastructure Fund (AIF — Cold Storage/Warehouse)', benefit_gu: 'ખેતર પર ગોડાઉન, કોલ્ડ સ્ટોરેજ, ગ્રેડિંગ કે પ્રોસેસિંગ યુનિટ માટે 3% વ્યાજ સહાય અને ક્રેડિટ ગેરંટી.', benefit_hi: 'गोदाम, कोल्ड स्टोरेज, ग्रेडिंग व प्रोसेसिंग यूनिट के लिए 3% ब्याज छूट व लोन सहायता।', benefit_en: '3% interest subvention & credit guarantee for warehouses, cold storages & grading units.', docs: 'Project Report (DPR), Land Papers, Bank KYC', applyUrl: 'https://agriinfra.dac.gov.in/', statusUrl: 'https://agriinfra.dac.gov.in/' },
    { id: 'soil-health-card', cat: 'land', level: 'central', title_gu: 'સોઇલ હેલ્થ કાર્ડ (મફત માટી ચકાસણી & ખાતર ભલામણ)', title_hi: 'मृदा स्वास्थ्य कार्ड (निःशुल्क मिट्टी जांच व खाद सलाह)', title_en: 'Soil Health Card (Free Soil Testing & Fertilizer Guide)', benefit_gu: 'ખેતરની માટીના પોષક તત્વોની તપાસ કરી કયું ખાતર કેટલું નાખવું તેની વૈજ્ઞાનિક ભલામણ — ખર્ચ ઘટાડો, ઉત્પાદન વધારો.', benefit_hi: 'मिट्टी के पोषक तत्वों की जांच कर सही खाद मात्रा की वैज्ञानिक सलाह।', benefit_en: 'Scientific soil nutrient testing and balanced crop-wise fertilizer dosage card.', docs: 'Mobile Number, Farm Survey No., Soil Sample', applyUrl: 'https://soilhealth.dac.gov.in/', statusUrl: 'https://soilhealth.dac.gov.in/' },
    { id: 'enam-portal', cat: 'land', level: 'central', title_gu: 'e-NAM રાષ્ટ્રીય કૃષિ બજાર (ઓનલાઇન મંડી હરાજી)', title_hi: 'e-NAM राष्ट्रीय कृषि बाज़ार (ऑनलाइन मंडी नीलामी)', title_en: 'e-NAM National Agriculture Market', benefit_gu: 'દેશભરની મંડીઓના લાઇવ ભાવ અને પારદર્શક ઓનલાઇન હરાજી દ્વારા સીધું વેચાણ અને બેંકમાં પેમેન્ટ.', benefit_hi: 'देशभर की मंडियों के लाइव भाव और पारदर्शी ऑनलाइन नीलामी से सीधी बिक्री।', benefit_en: 'Pan-India electronic APMC portal for transparent price discovery and online settlement.', docs: 'Bank Passbook, Mobile Number, ID Proof', applyUrl: 'https://www.enam.gov.in/', statusUrl: 'https://www.enam.gov.in/web/dashboard/trade-data' },
    { id: 'esamridhi-msp', cat: 'land', level: 'central', title_gu: 'e-Samridhi (NAFED — ટેકાના ભાવે કઠોળ/તેલીબિયાં નોંધણી)', title_hi: 'e-Samridhi (NAFED — MSP पर दलहन/तिलहन खरीद पंजीकरण)', title_en: 'e-Samridhi (NAFED MSP Procurement Registration)', benefit_gu: 'તુવેર, મગ, અડદ, ચણા, મગફળી, સોયાબીન વગેરે સરકારી ટેકાના ભાવે વેચવા ઓનલાઇન નોંધણી.', benefit_hi: 'तुअर, मूंग, उड़द, चना, मूंगफली व सोयाबीन की सरकारी MSP खरीद के लिए ऑनलाइन पंजीकरण।', benefit_en: 'Online farmer registration for direct MSP procurement of pulses & oilseeds by NAFED.', docs: 'Land 7/12, Bank Account, Mobile Number', applyUrl: 'https://esamridhi.in/', statusUrl: 'https://esamridhi.in/' },
    { id: 'natural-farming', cat: 'land', level: 'central', title_gu: 'પ્રાકૃતિક ખેતી & દેશી ગાય નિભાવ સહાય (PKVY / NMNF)', title_hi: 'प्राकृतिक खेती व जैविक कृषि सहायता (PKVY / NMNF)', title_en: 'National Mission on Natural Farming & Organic (PKVY)', benefit_gu: 'ઝેરમુક્ત પ્રાકૃતિક ખેતીની તાલીમ, જીવામૃત-ઘનામૃત માર્ગદર્શન અને ગુજરાતમાં દેશી ગાય નિભાવ ખર્ચ સહાય (iKhedut).', benefit_hi: 'प्राकृतिक व जैविक खेती प्रशिक्षण, क्लस्टर सहायता और देसी गाय आधारित खेती लाभ।', benefit_en: 'Support & training for chemical-free natural/organic farming and Gujarat desi cow maintenance aid.', docs: '7/12 Record, Bank Account, Livestock Tag (for Gujarat aid)', applyUrl: 'https://naturalfarming.dac.gov.in/', statusUrl: 'https://ikhedut.gujarat.gov.in/' },
    { id: 'nlm-livestock', cat: 'livestock', level: 'central', title_gu: 'રાષ્ટ્રીય પશુધન મિશન (NLM — ડેરી, બકરા, મરઘાં & ઘાસચારો)', title_hi: 'राष्ट्रीय पशुधन मिशन (NLM — डेयरी, बकरी, मुर्गी व चारा)', title_en: 'National Livestock Mission (NLM — Dairy, Goat, Poultry)', benefit_gu: 'બકરા-ઘેટાં પાલન, મરઘાં ઉછેર અને ઘાસચારા પ્રોસેસિંગ યુનિટ માટે કેન્દ્ર સરકારની 50% સુધી મૂડી સબસિડી.', benefit_hi: 'बकरी-भेड़, मुर्गी पालन व चारा उद्यम के लिए केंद्र सरकार की 50% तक पूंजी सब्सिडी।', benefit_en: 'Up to 50% capital subsidy for goat, sheep, poultry & fodder entrepreneurship.', docs: 'Project Proposal, Land/Lease Proof, Bank Account', applyUrl: 'https://nlm.udyamimitra.in/', statusUrl: 'https://nlm.udyamimitra.in/' },
    { id: 'pmmsy-fisheries', cat: 'livestock', level: 'central', title_gu: 'પ્રધાનમંત્રી મત્સ્ય સંપદા યોજના (PMMSY — મત્સ્યપાલન સહાય)', title_hi: 'प्रधानमंत्री मत्स्य संपदा योजना (PMMSY)', title_en: 'PM Matsya Sampada Yojana (PMMSY — Fisheries)', benefit_gu: 'ખેત-તલાવડીમાં મત્સ્ય ઉછેર, બાયોફ્લોક, કોલ્ડ બોક્સ અને મત્સ્ય વ્યવસાય પર 40% થી 60% સુધી સરકારી સહાય.', benefit_hi: 'मछली पालन तालाब, बायोफ्लॉक व मत्स्य व्यवसाय पर 40% से 60% तक सरकारी सब्सिडी।', benefit_en: '40% to 60% government subsidy for aquaculture ponds, biofloc & fisheries infrastructure.', docs: 'Land/Pond Details, Bank Account, ID Proof', applyUrl: 'https://pmmsy.dof.gov.in/', statusUrl: 'https://pmmsy.dof.gov.in/' },
    { id: 'myscheme-portal', cat: 'cash', level: 'central', title_gu: 'myScheme ભારત સરકાર — તમારી પાત્રતા મુજબ બધી યોજના શોધો', title_hi: 'myScheme भारत सरकार — अपनी पात्रता के अनुसार योजनाएं खोजें', title_en: 'myScheme Govt of India — Official Scheme Eligibility Finder', benefit_gu: 'તમારી ઉંમર, રાજ્ય અને જમીન મુજબ ભારત સરકારની કઈ-કઈ યોજનાઓ તમને લાગુ પડે છે તે 2 મિનિટમાં જાતે ચેક કરો.', benefit_hi: 'अपनी उम्र, राज्य और पात्रता के अनुसार केंद्र व राज्य की सभी योजनाएं एक जगह जांचें।', benefit_en: 'Official Government of India platform to discover every central & state scheme you qualify for.', docs: 'Basic Profile Details (No document upload needed to check)', applyUrl: 'https://www.myscheme.gov.in/', statusUrl: 'https://www.myscheme.gov.in/' },
    { id: 'digilocker-docs', cat: 'land', level: 'central', title_gu: 'DigiLocker — ખેડૂતના બધા સરકારી દસ્તાવેજ મોબાઇલમાં સુરક્ષિત રાખો', title_hi: 'DigiLocker — सभी सरकारी दस्तावेज़ मोबाइल में सुरक्षित रखें', title_en: 'DigiLocker — Digital Government Document Wallet', benefit_gu: 'બધા અસલ સરકારી દસ્તાવેજ મોબાઇલમાં ડિજિટલ સ્વરૂપે માન્ય અને સુરક્ષિત રાખો — કોઈપણ યોજનાની અરજીમાં તરત ઉપયોગી.', benefit_hi: 'सभी आधिकारिक दस्तावेज़ मोबाइल में डिजिटल और मान्य रूप में सुरक्षित रखें।', benefit_en: 'Store legally valid digital government certificates safely on your phone for instant applications.', docs: 'Mobile Number', applyUrl: 'https://www.digilocker.gov.in/', statusUrl: 'https://www.digilocker.gov.in/' }
  ];

  const VERIFIED_AGRI_CENTERS = [
    { id: 'kvk-anand', type: 'kvk', name_gu: 'કૃષિ વિજ્ઞાન કેન્દ્ર (KVK), આણંદ (આણંદ કૃષિ યુનિવર્સિટી)', name_hi: 'कृषि विज्ञान केंद्र (KVK), आनंद', name_en: 'Krishi Vigyan Kendra (KVK), Anand (AAU)', address_gu: 'આણંદ કૃષિ યુનિવર્સિટી કેમ્પસ, આણંદ, ગુજરાત 388110', address_hi: 'आनंद कृषि विश्वविद्यालय परिसर, आनंद, गुजरात 388110', address_en: 'Anand Agricultural University Campus, Anand, Gujarat 388110', district: 'Anand', phone: '18001801551', services_gu: 'માટી ચકાસણી, પાક રોગ નિદાન, બિયારણ માર્ગદર્શન', services_hi: 'मिट्टी जांच, फसल रोग निदान, बीज मार्गदर्शन', services_en: 'Soil testing, crop disease diagnosis, seed guidance' },
    { id: 'gsfc-anand', type: 'khatar', name_gu: 'GSFC એગ્રો અને ખાતર ડેપો — આણંદ / બોરસદ રોડ', name_hi: 'GSFC एग्रो व खाद डिपो — आनंद / बोरसद रोड', name_en: 'GSFC Agro & Fertilizer Depot — Anand / Borsad Road', address_gu: 'એપીએમસી માર્કેટ યાર્ડ રોડ, આણંદ, ગુજરાત', address_hi: 'एपीएमसी मार्केट यार्ड रोड, आनंद, गुजरात', address_en: 'APMC Market Yard Road, Anand, Gujarat', district: 'Anand', phone: '18002332025', services_gu: 'યુરિયા, DAP, NPK, સલ્ફર, બાયો-ખાતર', services_hi: 'यूरिया, DAP, NPK, सल्फर, बायो-खाद', services_en: 'Urea, DAP, NPK, Sulphur, Bio-fertilizer' },
    { id: 'iffco-guj', type: 'khatar', name_gu: 'IFFCO ઈ-બજાર / કિસાન સેવા કેન્દ્ર (ગુજરાત)', name_hi: 'IFFCO ई-बाज़ार / किसान सेवा केंद्र (गुजरात)', name_en: 'IFFCO eBazar / Kisan Seva Kendra (Gujarat)', address_gu: 'જિલ્લા સહકારી સંઘ / તાલુકા સેવા સહકારી મંડળી', address_hi: 'जिला सहकारी संघ / तालुका सेवा सहकारी मंडली', address_en: 'District Cooperative Sangh / Taluka Seva Sahakari Mandali', district: 'Gujarat', phone: '18001031967', services_gu: 'નેનો યુરિયા, નેનો DAP, સાગરિકા, ખાતર અને બિયારણ', services_hi: 'नैनो यूरिया, नैनो DAP, सागरिका, खाद व बीज', services_en: 'Nano Urea, Nano DAP, Sagarika, fertilizers & seeds' },
    { id: 'kvk-rajkot', type: 'kvk', name_gu: 'કૃષિ વિજ્ઞાન કેન્દ્ર (KVK), તરઘડિયા — રાજકોટ', name_hi: 'कृषि विज्ञान केंद्र (KVK), तरघड़िया — राजकोट', name_en: 'Krishi Vigyan Kendra (KVK), Targhadia — Rajkot', address_gu: 'તરઘડિયા, રાજકોટ-મોરબી હાઇવે, રાજકોટ, ગુજરાત', address_hi: 'तरघड़िया, राजकोट-मोरबी हाईवे, राजकोट, गुजरात', address_en: 'Targhadia, Rajkot-Morbi Highway, Rajkot, Gujarat', district: 'Rajkot', phone: '18001801551', services_gu: 'કપાસ-મગફળી નિદાન, બિયારણ, તાલીમ કેન્દ્ર', services_hi: 'कपास-मूंगफली निदान, बीज, प्रशिक्षण केंद्र', services_en: 'Cotton-groundnut diagnosis, seeds, training center' },
    { id: 'kvk-ahmedabad', type: 'kvk', name_gu: 'કૃષિ વિજ્ઞાન કેન્દ્ર (KVK), અરણેજ — અમદાવાદ', name_hi: 'कृषि विज्ञान केंद्र (KVK), अरनेज — अहमदाबाद', name_en: 'Krishi Vigyan Kendra (KVK), Arnej — Ahmedabad', address_gu: 'અરણેજ, તાલુકો ધોળકા, અમદાવાદ, ગુજરાત', address_hi: 'अरनेज, तालुका धोलका, अहमदाबाद, गुजरात', address_en: 'Arnej, Taluka Dholka, Ahmedabad, Gujarat', district: 'Ahmedabad', phone: '18001801551', services_gu: 'ઘઉં-ડાંગર સલાહ, માટી-પાણી તપાસ, દવા માર્ગદર્શન', services_hi: 'गेहूं-धान सलाह, मिट्टी-पानी जांच, दवा मार्गदर्शन', services_en: 'Wheat-paddy advice, soil-water testing, crop care' },
    { id: 'kvk-surat', type: 'kvk', name_gu: 'કૃષિ વિજ્ઞાન કેન્દ્ર (KVK), સુરત (નવસારી કૃષિ યુનિવર્સિટી)', name_hi: 'कृषि विज्ञान केंद्र (KVK), सूरत', name_en: 'Krishi Vigyan Kendra (KVK), Surat (NAU)', address_gu: 'અઠવા ફાર્મ, ઘોડદોડ રોડ, સુરત, ગુજરાત', address_hi: 'अठवा फार्म, घोड़दौड़ रोड, सूरत, गुजरात', address_en: 'Athwa Farm, Ghod Dod Road, Surat, Gujarat', district: 'Surat', phone: '18001801551', services_gu: 'શાકભાજી-ફળ-શેરડી નિદાન, જૈવિક ખાતર અને દવા', services_hi: 'सब्ज़ी-फल-गन्ना निदान, जैविक खाद व दवा', services_en: 'Veg-fruit-sugarcane diagnosis, organic inputs' },
    { id: 'apmc-unjha', type: 'apmc', name_gu: 'એપીએમસી ઊંઝા — જીરું, વરિયાળી અને ઈસબગુલ માર્કેટ યાર્ડ', name_hi: 'एपीएमसी ऊंझा — जीरा, सौंफ व ईसबगोल मंडी', name_en: 'APMC Unjha — Cumin, Fennel & Isabgol Market Yard', address_gu: 'સ્ટેશન રોડ, ઊંઝા, જિલ્લો મહેસાણા, ગુજરાત', address_hi: 'स्टेशन रोड, ऊंझा, जिला मेहसाणा, गुजरात', address_en: 'Station Road, Unjha, District Mehsana, Gujarat', district: 'Mehsana', phone: '18001801551', services_gu: 'દૈનિક હરાજી, મસાલા પાક, બિયારણ અને એગ્રો સ્ટોર્સ', services_hi: 'दैनिक नीलामी, मसाला फसल, बीज व एग्रो स्टोर्स', services_en: 'Daily auction, spice crops, seeds & agro stores' },
    { id: 'apmc-gondal', type: 'apmc', name_gu: 'એપીએમસી ગોંડલ — મગફળી, કપાસ, મરચા અને શાકભાજી યાર્ડ', name_hi: 'एपीएमसी गोंडल — मूंगफली, कपास, मिर्च व सब्ज़ी मंडी', name_en: 'APMC Gondal — Groundnut, Cotton, Chilli & Veg Yard', address_gu: 'નેશનલ હાઇવે-27, ગોંડલ, જિલ્લો રાજકોટ, ગુજરાત', address_hi: 'नेशनल हाईवे-27, गोंडल, जिला राजकोट, गुजरात', address_en: 'NH-27, Gondal, District Rajkot, Gujarat', district: 'Rajkot', phone: '18001801551', services_gu: 'દૈનિક મંડી ભાવ, ખાતર-બિયારણ-દવા કેન્દ્રો', services_hi: 'दैनिक मंडी भाव, खाद-बीज-दवा केंद्र', services_en: 'Daily mandi rates, agri input centers' }
  ];

  // Updated to 2026-28 MSP/Market Baseline (₹ per 20 kg Mann)
  const AI_CROPS = {
    paddy: { gu: 'ડાંગર', hi: 'धान', en: 'Paddy / Rice', term: 'paddy', terms: ['paddy', 'rice'], mann: 488 },
    wheat: { gu: 'ઘઉં', hi: 'गेहूं', en: 'Wheat', term: 'wheat', terms: ['wheat'], mann: 522 },
    bajra: { gu: 'બાજરી', hi: 'बाजरा', en: 'Bajra', term: 'bajra', terms: ['bajra', 'pearl millet'], mann: 580 },
    maize: { gu: 'મકાઈ', hi: 'मक्का', en: 'Maize', term: 'maize', terms: ['maize', 'corn'], mann: 482 },
    jowar: { gu: 'જુવાર', hi: 'ज्वार', en: 'Jowar', term: 'jowar', terms: ['jowar', 'sorghum'], mann: 805 },
    cotton: { gu: 'કપાસ', hi: 'कपास', en: 'Cotton', term: 'cotton', terms: ['cotton'], mann: 1653 },
    groundnut: { gu: 'મગફળી', hi: 'मूंगफली', en: 'Groundnut', term: 'groundnut', terms: ['groundnut', 'peanut'], mann: 1503 },
    castor: { gu: 'એરંડા', hi: 'अरंडी', en: 'Castor Seed', term: 'castor', terms: ['castor'], mann: 1240 },
    mustard: { gu: 'રાયડો', hi: 'सरसों', en: 'Mustard', term: 'mustard', terms: ['mustard', 'raydo'], mann: 1323 },
    sesame: { gu: 'તલ', hi: 'तिल', en: 'Sesamum / Til', term: 'sesamum', terms: ['sesamum', 'sesame', 'til'], mann: 2069 },
    soyabean: { gu: 'સોયાબીન', hi: 'सोयाबीन', en: 'Soyabean', term: 'soyabean', terms: ['soyabean', 'soybean'], mann: 1142 },
    cumin: { gu: 'જીરું', hi: 'जीरा', en: 'Cumin Seed (Jeera)', term: 'cummin', terms: ['cummin', 'cumin', 'jeera'], mann: 4600 },
    fennel: { gu: 'વરિયાળી', hi: 'सौंफ', en: 'Fennel / Saunf', term: 'fennel', terms: ['fennel', 'saunf', 'variyali'], mann: 1700 },
    coriander: { gu: 'ધાણા', hi: 'धनिया', en: 'Coriander', term: 'coriander', terms: ['coriander', 'dhania'], mann: 1400 },
    isabgol: { gu: 'ઈસબગુલ', hi: 'ईसबगोल', en: 'Isabgol (Psyllium)', term: 'isabgol', terms: ['isabgol', 'psyllium'], mann: 2650 },
    ajwain: { gu: 'અજમો', hi: 'अजवाइन', en: 'Ajwain', term: 'ajwan', terms: ['ajwan', 'ajwain'], mann: 2800 },
    methi: { gu: 'મેથી', hi: 'मेथी', en: 'Fenugreek (Methi)', term: 'methi', terms: ['methi', 'fenugreek'], mann: 1200 },
    turmeric: { gu: 'હળદર', hi: 'हल्दी', en: 'Turmeric', term: 'turmeric', terms: ['turmeric'], mann: 2600 },
    garlic: { gu: 'લસણ', hi: 'लहसुन', en: 'Garlic', term: 'garlic', terms: ['garlic'], mann: 1800 },
    ginger: { gu: 'આદુ', hi: 'अदरक', en: 'Ginger', term: 'ginger', terms: ['ginger'], mann: 1200 },
    tuver: { gu: 'તુવેર', hi: 'तुअर / अरहर', en: 'Arhar / Tur', term: 'arhar', terms: ['arhar', 'tur', 'tuver', 'red gram'], mann: 1690 },
    moong: { gu: 'મગ', hi: 'मूंग', en: 'Green Gram (Moong)', term: 'green gram', terms: ['green gram', 'moong', 'mung'], mann: 1756 },
    chana: { gu: 'ચણા', hi: 'चना', en: 'Bengal Gram (Chana)', term: 'bengal gram', terms: ['bengal gram', 'gram', 'chana'], mann: 1192 },
    urad: { gu: 'અડદ', hi: 'उड़द', en: 'Black Gram (Urad)', term: 'black gram', terms: ['black gram', 'urad'], mann: 1640 },
    guar: { gu: 'ગુવાર', hi: 'ग्वार', en: 'Guar / Cluster Beans', term: 'guar', terms: ['guar', 'cluster'], mann: 1050 },
    onion: { gu: 'ડુંગળી', hi: 'प्याज़', en: 'Onion', term: 'onion', terms: ['onion'], mann: 450 },
    potato: { gu: 'બટાટા', hi: 'आलू', en: 'Potato', term: 'potato', terms: ['potato'], mann: 380 },
    tomato: { gu: 'ટામેટા', hi: 'टमाटर', en: 'Tomato', term: 'tomato', terms: ['tomato'], mann: 420 },
    green_chilli: { gu: 'લીલા મરચા', hi: 'हरी मिर्च', en: 'Green Chilli', term: 'green chilli', terms: ['green chilli', 'chilli', 'chilly'], mann: 500 },
    carrot: { gu: 'ગાજર', hi: 'गाजर', en: 'Carrot', term: 'carrot', terms: ['carrot'], mann: 450 },
    bitter_gourd: { gu: 'કારેલા', hi: 'करेला', en: 'Bitter Gourd', term: 'bitter gourd', terms: ['bitter gourd'], mann: 450 },
    bottle_gourd: { gu: 'દૂધી', hi: 'लौकी', en: 'Bottle Gourd', term: 'bottle gourd', terms: ['bottle gourd'], mann: 320 },
    bhindi: { gu: 'ભીંડા', hi: 'भिंडी', en: 'Bhindi (Ladies Finger)', term: 'bhindi', terms: ['bhindi', 'ladies finger', 'okra'], mann: 520 },
    brinjal: { gu: 'રીંગણ', hi: 'बैंगन', en: 'Brinjal', term: 'brinjal', terms: ['brinjal'], mann: 360 },
    cabbage: { gu: 'કોબીજ', hi: 'पत्ता गोभी', en: 'Cabbage', term: 'cabbage', terms: ['cabbage'], mann: 300 },
    cauliflower: { gu: 'ફ્લાવર', hi: 'फूल गोभी', en: 'Cauliflower', term: 'cauliflower', terms: ['cauliflower'], mann: 380 },
    lemon: { gu: 'લીંબુ', hi: 'नींबू', en: 'Lemon / Lime', term: 'lemon', terms: ['lemon', 'lime'], mann: 900 },
    banana: { gu: 'કેળા', hi: 'केला', en: 'Banana', term: 'banana', terms: ['banana'], mann: 360 },
    mango: { gu: 'કેરી', hi: 'आम', en: 'Mango', term: 'mango', terms: ['mango'], mann: 1100 },
    pomegranate: { gu: 'દાડમ', hi: 'अनार', en: 'Pomegranate', term: 'pomegranate', terms: ['pomegranate'], mann: 1600 },
    papaya: { gu: 'પપૈયા', hi: 'पपीता', en: 'Papaya', term: 'papaya', terms: ['papaya'], mann: 340 }
  };

  const STATE_LABELS = {
    gu: {
      'Gujarat': 'ગુજરાત', 'Maharashtra': 'મહારાષ્ટ્ર', 'Rajasthan': 'રાજસ્થાન', 'Madhya Pradesh': 'મધ્ય પ્રદેશ',
      'Punjab': 'પંજાબ', 'Haryana': 'હરિયાણા', 'Uttar Pradesh': 'ઉત્તર પ્રદેશ', 'Karnataka': 'કર્ણાટક',
      'Tamil Nadu': 'તમિલનાડુ', 'Andhra Pradesh': 'આંધ્ર પ્રદેશ', 'Telangana': 'તેલંગાણા', 'Bihar': 'બિહાર',
      'West Bengal': 'પશ્ચિમ બંગાળ', 'Odisha': 'ઓડિશા', 'Chhattisgarh': 'છત્તીસગઢ', 'Jharkhand': 'ઝારખંડ',
      'Assam': 'આસામ', 'Kerala': 'કેરળ', 'Himachal Pradesh': 'હિમાચલ પ્રદેશ', 'Uttarakhand': 'ઉત્તરાખંડ',
      'Goa': 'ગોવા', 'Arunachal Pradesh': 'અરુણાચલ પ્રદેશ', 'Manipur': 'મણિપુર', 'Meghalaya': 'મેઘાલય', 'Mizoram': 'મિઝોરમ', 'Nagaland': 'નાગાલેન્ડ', 'Sikkim': 'સિક્કિમ', 'Tripura': 'ત્રિપુરા', 'Delhi': 'દિલ્હી', 'Jammu & Kashmir': 'જમ્મુ અને કાશ્મીર', 'Ladakh': 'લદ્દાખ', 'Chandigarh': 'ચંદીગઢ', 'Puducherry': 'પુડુચેરી', 'Dadra & Nagar Haveli and Daman & Diu': 'દાદરા-નગર હવેલી અને દમણ-દીવ', 'Andaman & Nicobar Islands': 'આંદામાન અને નિકોબાર', 'Lakshadweep': 'લક્ષદ્વીપ'
    },
    hi: {
      'Gujarat': 'गुजरात', 'Maharashtra': 'महाराष्ट्र', 'Rajasthan': 'राजस्थान', 'Madhya Pradesh': 'मध्य प्रदेश',
      'Punjab': 'पंजाब', 'Haryana': 'हरियाणा', 'Uttar Pradesh': 'उत्तर प्रदेश', 'Karnataka': 'कर्नाटक',
      'Tamil Nadu': 'तमिलनाडु', 'Andhra Pradesh': 'आंध्र प्रदेश', 'Telangana': 'तेलंगाना', 'Bihar': 'बिहार',
      'West Bengal': 'पश्चिम बंगाल', 'Odisha': 'ओडिशा', 'Chhattisgarh': 'छत्तीसगढ़', 'Jharkhand': 'झारखंड',
      'Assam': 'असम', 'Kerala': 'केरल', 'Himachal Pradesh': 'हिमाचल प्रदेश', 'Uttarakhand': 'उत्तराखंड',
      'Goa': 'गोवा', 'Arunachal Pradesh': 'अरुणाचल प्रदेश', 'Manipur': 'मणिपुर', 'Meghalaya': 'मेघालय', 'Mizoram': 'मिज़ोरम', 'Nagaland': 'नागालैंड', 'Sikkim': 'सिक्किम', 'Tripura': 'त्रिपुरा', 'Delhi': 'दिल्ली', 'Jammu & Kashmir': 'जम्मू और कश्मीर', 'Ladakh': 'लद्दाख', 'Chandigarh': 'चंडीगढ़', 'Puducherry': 'पुडुचेरी', 'Dadra & Nagar Haveli and Daman & Diu': 'दादरा व नगर हवेली और दमन व दीव', 'Andaman & Nicobar Islands': 'अंडमान और निकोबार', 'Lakshadweep': 'लक्षद्वीप'
    }
  };

  const GOV_CROP_DICT = [
    [/sweet\s*potato|shakarkand/i, 'શક્કરિયા', 'शकरकंद'], [/bitter\s*gourd|karela/i, 'કારેલા', 'करेला'],
    [/bottle\s*gourd|lauki|dudhi/i, 'દૂધી', 'लौकी'], [/ridge\s*gourd|turai|turiya/i, 'તુરિયા', 'तुरई'],
    [/sponge\s*gourd|galka|nenua/i, 'ગલકા', 'गिलकी'], [/pointed\s*gourd|parwal/i, 'પરવળ', 'परवल'],
    [/ivy\s*gourd|tinda|tindora|little\s*gourd|donda/i, 'ટીંડોળા', 'टिंडोरा'], [/ash\s*gourd|petha/i, 'સફેદ કોળું', 'पेठा कद्दू'],
    [/snake\s*gourd|padwal/i, 'પંડોળા', 'चिचिंडा'], [/green\s*chill|chillies?\s*green/i, 'લીલા મરચા', 'हरी मिर्च'],
    [/dry\s*chill|red\s*chill/i, 'સૂકા લાલ મરચા', 'सूखी लाल मिर्च'], [/chilli|chilly/i, 'મરચા', 'मिर्च'],
    [/capsicum|shimla/i, 'શિમલા મરચા', 'शिमला मिर्च'], [/cauliflower|gobhi/i, 'ફ્લાવર', 'फूल गोभी'],
    [/cabbage/i, 'કોબીજ', 'पत्ता गोभी'], [/carrot/i, 'ગાજર', 'गाजर'], [/tomato/i, 'ટામેટા', 'टमाटर'],
    [/potato/i, 'બટાટા', 'आलू'], [/onion\s*green|spring\s*onion/i, 'લીલી ડુંગળી', 'हरा प्याज़'],
    [/onion/i, 'ડુંગળી', 'प्याज़'], [/garlic/i, 'લસણ', 'लहसुन'], [/ginger\s*\(green\)|green\s*ginger/i, 'લીલું આદુ', 'हरा अदरक'],
    [/ginger\s*\(dry\)/i, 'સૂંઠ', 'सोंठ'], [/ginger/i, 'આદુ', 'अदरक'], [/brinjal|eggplant|baingan/i, 'રીંગણ', 'बैंगन'],
    [/bhindi|ladies\s*finger|okra/i, 'ભીંડા', 'भिंडी'], [/cucumber|kheera/i, 'કાકડી', 'खीरा'],
    [/pumpkin|kaddu/i, 'કોળું', 'कद्दू'], [/drumstick|moringa/i, 'સરગવો', 'सहजन'], [/spinach|palak/i, 'પાલક', 'पालक'],
    [/methi\s*leaves|fenugreek\s*leaves/i, 'લીલી મેથી', 'हरी मेथी'], [/methi|fenugreek/i, 'મેથી', 'मेथी'],
    [/coriander\s*\(leaves\)|corriander\s*leaves/i, 'લીલા ધાણા (કોથમીર)', 'हरा धनिया'], [/coriander|corriander|dhania/i, 'ધાણા', 'धनिया'],
    [/mint|pudina/i, 'ફુદીનો', 'पुदीना'], [/curry\s*leaves/i, 'મીઠો લીમડો', 'कड़ी पत्ता'], [/lemon|lime|nimbu/i, 'લીંબુ', 'नींबू'],
    [/radish|mooli/i, 'મૂળા', 'मूली'], [/beetroot|beet/i, 'બીટ', 'चुकंदर'], [/turnip|shalgam/i, 'સલગમ', 'शलजम'],
    [/yam|suran|elephant/i, 'સૂરણ', 'सूरन'], [/colacasia|arvi|taro/i, 'અળવી', 'अरबी'],
    [/peas\s*green|green\s*peas/i, 'લીલા વટાણા', 'हरी मटर'], [/peas|matar/i, 'વટાણા', 'मटर'],
    [/cluster\s*bean|guar\s*seed|guar|gawar/i, 'ગુવાર', 'ग्वार'], [/french\s*bean|beans/i, 'ફણસી', 'फली / बीन्स'],
    [/cowpea\s*\(veg\)|lobia|choli/i, 'ચોળી', 'लोबिया / चौली'], [/broad\s*bean|papdi|val/i, 'વાલોળ / પાપડી', 'सेम फली'],
    [/indian\s*beans|sem/i, 'વાલોળ', 'सेम'], [/green\s*avare|tuver\s*lilva/i, 'તુવેર લીલવા', 'हरी तुअर'],
    [/amla|gooseberry/i, 'આંબળા', 'आंवला'], [/tamarind|imli/i, 'આમલી', 'इमली'],
    [/paddy|dhan/i, 'ડાંગર', 'धान'], [/rice|chawal/i, 'ચોખા', 'चावल'], [/wheat|gehu/i, 'ઘઉં', 'गेहूं'],
    [/bajra|pearl\s*millet/i, 'બાજરી', 'बाजरा'], [/maize|corn|makka/i, 'મકાઈ', 'मक्का'], [/jowar|sorghum/i, 'જુવાર', 'ज्वार'],
    [/ragi|finger\s*millet/i, 'રાગી / નાગલી', 'रागी'], [/barley|jau/i, 'જવ', 'जौ'],
    [/cotton\s*seed/i, 'કપાસિયા', 'बिनौला'], [/cotton|kapas/i, 'કપાસ', 'कपास'],
    [/groundnut\s*pods|groundnut/i, 'મગફળી', 'मूंगफली'], [/castor\s*seed|castor/i, 'એરંડા', 'अरंडी'],
    [/mustard|raydo|sarson/i, 'રાયડો', 'सरसों'], [/sesamum|sesame|til\b/i, 'તલ', 'तिल'],
    [/soyabean|soybean/i, 'સોયાબીન', 'सोयाबीन'], [/sunflower/i, 'સૂર્યમુખી', 'सूरजमुखी'], [/safflower/i, 'કસુંબી', 'कुसुम'],
    [/nigerseed|ramtil/i, 'રામતલ', 'रामतिल'], [/linseed|alsi/i, 'અળસી', 'अलसी'],
    [/cummin|cumin|jeera/i, 'જીરું', 'जीरा'], [/fennel|saunf|variyali/i, 'વરિયાળી', 'सौंफ'],
    [/ajwan|ajwain/i, 'અજમો', 'अजवाइन'], [/isabgol|psyllium/i, 'ઈસબગુલ', 'ईसबगोल'],
    [/turmeric|haldi/i, 'હળદર', 'हल्दी'], [/black\s*pepper/i, 'કાળા મરી', 'काली मिर्च'], [/cardamom/i, 'એલચી', 'इलायची'],
    [/sugarcane/i, 'શેરડી', 'गन्ना'], [/jaggery|gur\b/i, 'ગોળ', 'गुड़'], [/tobacco/i, 'તમાકુ', 'तंबाकू'],
    [/arhar|tur\b|tuver|red\s*gram/i, 'તુવેર', 'तुअर / अरहर'], [/green\s*gram|moong|mung/i, 'મગ', 'मूंग'],
    [/bengal\s*gram|chana|gram\b/i, 'ચણા', 'चना'], [/black\s*gram|urad/i, 'અડદ', 'उड़द'],
    [/lentil|masur/i, 'મસૂર', 'मसूर'], [/moth\b/i, 'મઠ', 'मोठ'], [/kabuli\s*chana/i, 'કાબુલી ચણા', 'काबुली चना'],
    [/rajma/i, 'રાજમા', 'राजमा'], [/banana\s*-\s*green|green\s*banana/i, 'કાચા કેળા', 'कच्चा केला'],
    [/banana/i, 'કેળા', 'केला'], [/mango\s*\(raw\)|raw\s*mango/i, 'કાચી કેરી', 'कच्चा आम'], [/mango/i, 'કેરી', 'आम'],
    [/papaya/i, 'પપૈયા', 'पपीता'], [/pomegranate|anar/i, 'દાડમ', 'अनार'], [/guava|amrud/i, 'જામફળ', 'अमरूद'],
    [/apple/i, 'સફરજન', 'सेब'], [/grapes?/i, 'દ્રાક્ષ', 'अंगूर'], [/mousambi|mosambi|sweet\s*lime/i, 'મોસંબી', 'मौसंबी'],
    [/orange|santra/i, 'સંતરા', 'संतरा'], [/chikoo|sapota/i, 'ચીકુ', 'चीकू'],
    [/water\s*melon|watermelon/i, 'તરબૂચ', 'तरबूज'], [/musk\s*melon|kharbuja/i, 'ટેટી / શક્કરટેટી', 'खरबूजा'],
    [/pineapple/i, 'અનાનસ', 'अनानास'], [/coconut|tender\s*coconut/i, 'નાળિયેર', 'नारियल'],
    [/custard\s*apple|sitaphal/i, 'સીતાફળ', 'सीताफल'], [/ber\b|zizyphus/i, 'બોર', 'बेर'],
    [/jamun/i, 'જાંબુ', 'जामुन'], [/fig\b|anjeer/i, 'અંજીર', 'अंजीर'], [/kinnow/i, 'કિન્નૂ', 'किन्नू'],
    [/pear\b/i, 'નાસપતી', 'नाशपाती'], [/marigold/i, 'ગલગોટા', 'गेंदा'], [/rose\b/i, 'ગુલાબ', 'गुलाब'],
    [/jasmine|mogra/i, 'મોગરા / ચમેલી', 'मोगरा / चमेली'], [/chrysanthemum/i, 'સેવંતી', 'गुलदाउदी'],
    [/tuberose/i, 'રજનીગંધા', 'रजनीगंधा'], [/flower/i, 'ફૂલ', 'फूल']
  ];

  const VARIETY_DICT = [
    [/^other$|^faq$|^non-faq$|^average$|^mixed$/i, '', ''],
    [/deshi|desi|local/i, 'દેશી', 'देसी'], [/hybrid/i, 'હાઇબ્રિડ', 'हाइब्रिड'], [/common/i, 'સામાન્ય', 'सामान्य'],
    [/fine|super\s*fine/i, 'ઝીણો / ઉત્તમ', 'बढ़िया / पतला'], [/bold|big|large/i, 'મોટો', 'बड़ा'],
    [/medium/i, 'મધ્યમ', 'मध्यम'], [/small/i, 'નાનો', 'छोटा'], [/red/i, 'લાલ', 'लाल'], [/white/i, 'સફેદ', 'सफेद'],
    [/yellow/i, 'પીળો', 'पीला'], [/green/i, 'લીલો', 'हरा'], [/black/i, 'કાળો', 'काला'],
    [/lokwan/i, 'લોકવન', 'लोकवन'], [/sharbati/i, 'શરબતી', 'शरबती'], [/tukdi|tukada/i, 'ટુકડી', 'टुकड़ी'],
    [/basmati/i, 'બાસમતી', 'बासमती'], [/sona\s*masuri/i, 'સોના મસૂરી', 'सोना मसूरी'],
    [/shankar\s*-?\s*6/i, 'શંકર-6', 'शंकर-6'], [/bt\s*cotton/i, 'બીટી', 'बीटी'],
    [/kesar/i, 'કેસર', 'केसर'], [/nasik/i, 'નાસિક', 'नासिक'], [/g-?20/i, 'જી-20', 'जी-20']
  ];

  const PLACE_DICT = [
    [/\bgujarat\b/gi, 'ગુજરાત', 'गुजरात'], [/\bmaharashtra\b/gi, 'મહારાષ્ટ્ર', 'महाराष्ट्र'], [/\brajasthan\b/gi, 'રાજસ્થાન', 'राजस्थान'],
    [/\bmadhya\s*pradesh\b/gi, 'મધ્ય પ્રદેશ', 'मध्य प्रदेश'], [/\buttar\s*pradesh\b/gi, 'ઉત્તર પ્રદેશ', 'उत्तर प्रदेश'], [/\bpunjab\b/gi, 'પંજાબ', 'पंजाब'],
    [/\bharyana\b/gi, 'હરિયાણા', 'हरियाणा'], [/\bkarnataka\b/gi, 'કર્ણાટક', 'कर्नाटक'], [/\btamil\s*nadu\b/gi, 'તમિલનાડુ', 'तमिलनाडु'],
    [/\bandhra\s*pradesh\b/gi, 'આંધ્ર પ્રદેશ', 'आंध्र प्रदेश'], [/\btelangana\b/gi, 'તેલંગાણા', 'तेलंगाना'], [/\bbihar\b/gi, 'બિહાર', 'बिहार'],
    [/\bwest\s*bengal\b/gi, 'પશ્ચિમ બંગાળ', 'पश्चिम बंगाल'], [/\bodisha\b/gi, 'ઓડિશા', 'ओडिशा'], [/\bchhattisgarh\b/gi, 'છત્તીસગઢ', 'छत्तीसगढ़'],
    [/\bkerala\b/gi, 'કેરળ', 'केरल'], [/\bdelhi\b/gi, 'દિલ્હી', 'दिल्ली'], [/\ball[\s-]*india\b/gi, 'સમગ્ર ભારત', 'संपूर्ण भारत'], [/\bindia\b/gi, 'ભારત', 'भारत'],
    [/\banand\b/gi, 'આણંદ', 'आनंद'], [/\bahmedabad\b/gi, 'અમદાવાદ', 'अहमदाबाद'], [/\brajkot\b/gi, 'રાજકોટ', 'राजकोट'],
    [/\bsurat\b/gi, 'સુરત', 'सूरत'], [/\bvadodara\b|\bbaroda\b/gi, 'વડોદરા', 'वडोदरा'], [/\bmehsana\b|\bmahesana\b/gi, 'મહેસાણા', 'मेहसाणा'],
    [/\bunjha\b/gi, 'ઊંઝા', 'ऊंझा'], [/\bgondal\b/gi, 'ગોંડલ', 'गोंडल'], [/\bjunagadh\b/gi, 'જૂનાગઢ', 'जूनागढ़'],
    [/\bbhavnagar\b/gi, 'ભાવનગર', 'भावनगर'], [/\bjamnagar\b/gi, 'જામનગર', 'जामनगर'], [/\bkachchh\b|\bkutch\b/gi, 'કચ્છ', 'कच्छ'],
    [/\bbanaskantha\b|\bbanaskanth\b/gi, 'બનાસકાંઠા', 'बनासकांठा'], [/\bsabarkantha\b|\bsabarkanth\b/gi, 'સાબરકાંઠા', 'साबरकांठा'], [/\bamreli\b/gi, 'અમરેલી', 'अमरेली'],
    [/\bkheda\b/gi, 'ખેડા', 'खेड़ा'], [/\bnadiad\b/gi, 'નડિયાદ', 'नडियाद'], [/\bgandhinagar\b/gi, 'ગાંધીનગર', 'गांधीनगर'],
    [/\bnavsari\b/gi, 'નવસારી', 'नवसारी'], [/\bvalsad\b/gi, 'વલસાડ', 'वलसाड'], [/\bbharuch\b/gi, 'ભરૂચ', 'भरूच'],
    [/\bsurendranagar\b/gi, 'સુરેન્દ્રનગર', 'सुरेंद्रनगर'], [/\bmorbi\b/gi, 'મોરબી', 'मोरबी'], [/\bporbandar\b/gi, 'પોરબંદર', 'पोरबंदर'],
    [/\bpanchmahals?\b/gi, 'પંચમહાલ', 'पंचमहल'], [/\bdahod\b/gi, 'દાહોદ', 'दाहोद'], [/\bpatan\b/gi, 'પાટણ', 'पाटन'],
    [/\bbotad\b/gi, 'બોટાદ', 'बोटाद'], [/\bgir\s*somnath\b/gi, 'ગીર સોમનાથ', 'गीर सोमनाथ'], [/\baravalli\b/gi, 'અરવલ્લી', 'अरावली'],
    [/\bmahisagar\b/gi, 'મહીસાગર', 'महीसागर'], [/\btapi\b/gi, 'તાપી', 'तापी'], [/\bnarmada\b/gi, 'નર્મદા', 'नर्मदा'],
    [/\bchhota\s*udepur\b/gi, 'છોટા ઉદેપુર', 'छोटा उदेपुर'], [/\bdevbhumi\s*dwarka\b/gi, 'દેવભૂમિ દ્વારકા', 'देवभूमि द्वारका'],
    [/\bdehgam\b|\bdahegam\b/gi, 'દહેગામ', 'दहेगाम'], [/\bborsad\b/gi, 'બોરસદ', 'बोरसद'], [/\bpetlad\b/gi, 'પેટલાદ', 'पेटलाद'],
    [/\bkhambhat\b/gi, 'ખંભાત', 'खंभात'], [/\bumreth\b/gi, 'ઉમરેઠ', 'उमरेठ'], [/\btarasapur\b|\btarapur\b/gi, 'તારાપુર', 'तारापुर'],
    [/\bsojitra\b/gi, 'સોજિત્રા', 'सोजित्रा'], [/\bkapadvanj\b|\bkapadwanj\b/gi, 'કપડવંજ', 'कपड़वंज'], [/\bmahudha\b/gi, 'મહુધા', 'महुधा'],
    [/\bdeesa\b|\bdisa\b/gi, 'ડીસા', 'डीसा'], [/\bpalanpur\b/gi, 'પાલનપુર', 'पालनपुर'], [/\bvisnagar\b/gi, 'વિસનગર', 'विसनगर'],
    [/\bvijapur\b/gi, 'વિજાપુર', 'विजापुर'], [/\bkadi\b/gi, 'કડી', 'कड़ी'], [/\bkalol\b/gi, 'કલોલ', 'कलोल'],
    [/\bmansa\b/gi, 'માણસા', 'माणसा'], [/\bhimmatnagar\b|\bhimatnagar\b/gi, 'હિંમતનગર', 'हिम्मतनगर'], [/\bmodasa\b/gi, 'મોડાસા', 'मोडासा'],
    [/\bgodhra\b/gi, 'ગોધરા', 'गोधरा'], [/\bbavla\b/gi, 'બાવળા', 'बावला'], [/\bsanand\b/gi, 'સાણંદ', 'साणंद'],
    [/\bviramgam\b/gi, 'વિરમગામ', 'विरमगाम'], [/\bdholka\b/gi, 'ધોળકા', 'धोलका'], [/\bjetpur\b/gi, 'જેતપુર', 'जेतपुर'],
    [/\bjasdan\b/gi, 'જસદણ', 'जसदण'], [/\bdhoraji\b/gi, 'ધોરાજી', 'धोराजी'], [/\bveraval\b/gi, 'વેરાવળ', 'वेरावल'],
    [/\bmahuva\b/gi, 'મહુવા', 'महुवा'], [/\bhalvad\b/gi, 'હળવદ', 'हलवद'], [/\bwankaner\b/gi, 'વાંકાનેર', 'वांकानेर'],
    [/\bbhuj\b/gi, 'ભુજ', 'भुज'], [/\banjar\b/gi, 'અંજાર', 'अंजार'], [/\bpadra\b/gi, 'પાદરા', 'पादरा'],
    [/\bdabhoi\b/gi, 'ડભોઇ', 'डभोई'], [/\bkarjan\b/gi, 'કરજણ', 'करजण'], [/\bankleshwar\b/gi, 'અંકલેશ્વર', 'अंकलेश्वर'],
    [/\bbardoli\b/gi, 'બારડોલી', 'बारडोली'], [/\bvyara\b/gi, 'વ્યારા', 'व्यारा'], [/\bbilimora\b/gi, 'બિલીમોરા', 'बिलिमोरा'],
    [/\bchikhli\b/gi, 'ચીખલી', 'चिखली'], [/\bdamnagar\b/gi, 'દામનગર', 'दामनगर'], [/\bsavarkundla\b/gi, 'સાવરકુંડલા', 'सावरकुंडला'],
    [/\bbabra\b/gi, 'બાબરા', 'बाबरा'], [/\blathi\b/gi, 'લાઠી', 'लाठी'], [/\brajula\b/gi, 'રાજુલા', 'राजुला'],
    [/\btalaja\b/gi, 'તળાજા', 'तलाजा'], [/\bpalitana\b/gi, 'પાલીતાણા', 'पालिताणा'], [/\bdhrangadhra\b/gi, 'ધ્રાંગધ્રા', 'ध्रांगध्रा'],
    [/\blimbdi\b/gi, 'લીંબડી', 'लींबडी'], [/\bkodinar\b/gi, 'કોડીનાર', 'कोडिनार'], [/\buna\b/gi, 'ઉના', 'उना'],
    [/\bkeshod\b/gi, 'કેશોદ', 'केशोद'], [/\bmangrol\b/gi, 'માંગરોળ', 'मांगरोल'], [/\btharad\b/gi, 'થરાદ', 'थराद'],
    [/\bdhanera\b/gi, 'ધાનેરા', 'धानेरा'], [/\bradhanpur\b/gi, 'રાધનપુર', 'राधनपुर'], [/\bsidhpur\b/gi, 'સિદ્ધપુર', 'सिद्धपुर'],
    [/\bidar\b/gi, 'ઇડર', 'इडर'], [/\btalod\b/gi, 'તલોદ', 'तलोद'], [/\bbayad\b/gi, 'બાયડ', 'बायड'],
    [/\blunawada\b/gi, 'લુણાવાડા', 'लूणावाड़ा'], [/\bhalol\b/gi, 'હાલોલ', 'हालोल'], [/\bbodeli\b/gi, 'બોડેલી', 'बोडेली'],
    [/\banklav\b/gi, 'આંકલાવ', 'आंकलाव'], [/\bmatar\b/gi, 'માતર', 'मातर'], [/\bkathlal\b/gi, 'કઠલાલ', 'कठलाल'],
    [/\bthasra\b/gi, 'ઠાસરા', 'ठासरा'], [/\bvapi\b/gi, 'વાપી', 'वापी'], [/\bpardi\b/gi, 'પારડી', 'पारडी'], [/\bsongadh\b/gi, 'સોનગઢ', 'सोनगढ़'],
    [/\bveg(?:etable)?[\s,.\-]*yard\b/gi, 'શાકભાજી યાર્ડ', 'सब्ज़ी मंडी'], [/\bveg(?:etable)?[\s,.\-]*market\b/gi, 'શાકભાજી બજાર', 'सब्ज़ी बाज़ार'],
    [/\bfruit[\s,.\-]*market\b/gi, 'ફળ બજાર', 'फल बाज़ार'], [/\bgrain[\s,.\-]*market\b/gi, 'અનાજ બજાર', 'अनाज मंडी'],
    [/\bflower[\s,.\-]*market\b/gi, 'ફૂલ બજાર', 'फूल बाज़ार'], [/\bmarket[\s,.\-]*yard\b/gi, 'માર્કેટ યાર્ડ', 'मार्केट यार्ड'],
    [/\bsub[\s,.\-]*yard\b/gi, 'સબ યાર્ડ', 'सब यार्ड'], [/\byard\b/gi, 'યાર્ડ', 'यार्ड'],
    [/\bmarket\b/gi, 'માર્કેટ', 'मार्केट'], [/\bapmc\b/gi, 'એપીએમસી', 'एपीएमसी']
  ];

  // Merged Gujarati + Hindi custom crop dictionary for instant Agmarknet search parity
  const GU_CUSTOM_TO_EN = {
    'ડાંગર': 'paddy', 'ધાન': 'paddy', 'धान': 'paddy', 'ઘઉં': 'wheat', 'गेहूं': 'wheat',
    'બાજરી': 'bajra', 'बाजरा': 'bajra', 'મકાઈ': 'maize', 'मक्का': 'maize', 'જુવાર': 'jowar', 'ज्वार': 'jowar',
    'કપાસ': 'cotton', 'कपास': 'cotton', 'મગફળી': 'groundnut', 'मूंगफली': 'groundnut',
    'એરંડા': 'castor', 'अरंडी': 'castor', 'રાયડો': 'mustard', 'सरसों': 'mustard',
    'તલ': 'sesamum', 'तिल': 'sesamum', 'સોયાબીન': 'soyabean', 'सोयाबीन': 'soyabean',
    'જીરું': 'cummin', 'જીરૂ': 'cummin', 'जीरा': 'cummin', 'વરિયાળી': 'fennel', 'सौंफ': 'fennel',
    'ધાણા': 'coriander', 'धनिया': 'coriander', 'ઈસબગુલ': 'isabgol', 'ईसबगोल': 'isabgol',
    'અજમો': 'ajwan', 'अजवाइन': 'ajwan', 'મેથી': 'methi', 'मेथी': 'methi',
    'હળદર': 'turmeric', 'हल्दी': 'turmeric', 'લસણ': 'garlic', 'लहसुन': 'garlic',
    'આદુ': 'ginger', 'अदरक': 'ginger', 'તુવેર': 'arhar', 'तुअर': 'arhar', 'अरहर': 'arhar',
    'મગ': 'green gram', 'मूंग': 'green gram', 'ચણા': 'bengal gram', 'चना': 'bengal gram',
    'અડદ': 'black gram', 'उड़द': 'black gram', 'ગુવાર': 'guar', 'ग्वार': 'guar',
    'ડુંગળી': 'onion', 'प्याज़': 'onion', 'प्याज': 'onion', 'બટાટા': 'potato', 'आलू': 'potato',
    'ટામેટા': 'tomato', 'टमाटर': 'tomato', 'મરચા': 'chilli', 'मिर्च': 'chilli',
    'લીલા મરચા': 'green chilli', 'हरी मिर्च': 'green chilli', 'ગાજર': 'carrot', 'गाजर': 'carrot',
    'કારેલા': 'bitter gourd', 'करेला': 'bitter gourd', 'દૂધી': 'bottle gourd', 'लौकी': 'bottle gourd',
    'ભીંડા': 'bhindi', 'भिंडी': 'bhindi', 'રીંગણ': 'brinjal', 'बैंगन': 'brinjal',
    'કોબીજ': 'cabbage', 'पत्ता गोभी': 'cabbage', 'ફ્લાવર': 'cauliflower', 'फूल गोभी': 'cauliflower',
    'કાકડી': 'cucumber', 'खीरा': 'cucumber', 'લીંબુ': 'lemon', 'नींबू': 'lemon',
    'કેળા': 'banana', 'केला': 'banana', 'કેરી': 'mango', 'आम': 'mango',
    'દાડમ': 'pomegranate', 'अनार': 'pomegranate', 'પપૈયા': 'papaya', 'पपीता': 'papaya',
    'પાલક': 'spinach', 'पालक': 'spinach', 'કોળું': 'pumpkin', 'कद्दू': 'pumpkin',
    'મૂળા': 'radish', 'मूली': 'radish', 'વટાણા': 'peas', 'मटर': 'peas',
    'સરગવો': 'drumstick', 'सहजन': 'drumstick', 'ગલગોટા': 'marigold', 'गेंदा': 'marigold',
    'ગુલાબ': 'rose', 'गुलाब': 'rose'
  };

  const GUJ_LOCAL_TOWNS = [
    { gu: 'સોજિત્રા', hi: 'सोजित्रा', en: 'Sojitra', dist: 'Anand', lat: 22.5431, lon: 72.7176 },
    { gu: 'પેટલાદ', hi: 'पेटलाद', en: 'Petlad', dist: 'Anand', lat: 22.4735, lon: 72.8005 },
    { gu: 'બોરસદ', hi: 'बोरसद', en: 'Borsad', dist: 'Anand', lat: 22.4090, lon: 72.8980 },
    { gu: 'ખંભાત', hi: 'खंभात', en: 'Khambhat', dist: 'Anand', lat: 22.3181, lon: 72.6190 },
    { gu: 'તારાપુર', hi: 'तारापुर', en: 'Tarapur', dist: 'Anand', lat: 22.4871, lon: 72.6587 },
    { gu: 'ઉમરેઠ', hi: 'उमरेठ', en: 'Umreth', dist: 'Anand', lat: 22.6997, lon: 73.1165 },
    { gu: 'આંકલાવ', hi: 'आंकलाव', en: 'Anklav', dist: 'Anand', lat: 22.3820, lon: 73.0110 },
    { gu: 'ધર્મજ', hi: 'धर्मज', en: 'Dharmaj', dist: 'Anand', lat: 22.4222, lon: 72.7960 },
    { gu: 'જલુંધ', hi: 'जलुंध', en: 'Jalundh', dist: 'Anand', lat: 22.3450, lon: 72.6620 },
    { gu: 'કલમસર', hi: 'कलमसर', en: 'Kalamsar', dist: 'Anand', lat: 22.3260, lon: 72.6480 },
    { gu: 'નડિયાદ', hi: 'नडियाद', en: 'Nadiad', dist: 'Kheda', lat: 22.6916, lon: 72.8634 },
    { gu: 'વસો', hi: 'वसो', en: 'Vaso', dist: 'Kheda', lat: 22.6594, lon: 72.7623 },
    { gu: 'માતર', hi: 'मातर', en: 'Matar', dist: 'Kheda', lat: 22.7070, lon: 72.6610 },
    { gu: 'કપડવંજ', hi: 'कपड़वंज', en: 'Kapadvanj', dist: 'Kheda', lat: 23.0218, lon: 73.0715 },
    { gu: 'મહુધા', hi: 'महुधा', en: 'Mahudha', dist: 'Kheda', lat: 22.8159, lon: 72.9317 },
    { gu: 'ઠાસરા', hi: 'ठासरा', en: 'Thasra', dist: 'Kheda', lat: 22.8012, lon: 73.2147 },
    { gu: 'ઊંઝા', hi: 'ऊंझा', en: 'Unjha', dist: 'Mehsana', lat: 23.8037, lon: 72.3910 },
    { gu: 'ગોંડલ', hi: 'गोंडल', en: 'Gondal', dist: 'Rajkot', lat: 21.9619, lon: 70.7923 },
    { gu: 'જેતપુર', hi: 'जेतपुर', en: 'Jetpur', dist: 'Rajkot', lat: 21.7549, lon: 70.6231 },
    { gu: 'ડીસા', hi: 'डीसा', en: 'Deesa', dist: 'Banaskantha', lat: 24.2585, lon: 72.1907 },
    { gu: 'મહુવા', hi: 'महुवा', en: 'Mahuva', dist: 'Bhavnagar', lat: 21.0922, lon: 71.7705 },
    { gu: 'દામનગર', hi: 'दामनगर', en: 'Damnagar', dist: 'Amreli', lat: 21.7037, lon: 71.5197 },
    { gu: 'બારડોલી', hi: 'बारडोली', en: 'Bardoli', dist: 'Surat', lat: 21.1255, lon: 73.1122 },
    { gu: 'અંકલેશ્વર', hi: 'अंकलेश्वर', en: 'Ankleshwar', dist: 'Bharuch', lat: 21.6264, lon: 73.0152 },
    { gu: 'જંબુસર', hi: 'जंबुसर', en: 'Jambusar', dist: 'Bharuch', lat: 22.0545, lon: 72.8027 },
    { gu: 'પાદરા', hi: 'पादरा', en: 'Padra', dist: 'Vadodara', lat: 22.2412, lon: 73.0846 },
    { gu: 'કરજણ', hi: 'करजण', en: 'Karjan', dist: 'Vadodara', lat: 22.0528, lon: 73.1223 },
    { gu: 'ધોળકા', hi: 'धोलका', en: 'Dholka', dist: 'Ahmedabad', lat: 22.7248, lon: 72.4446 },
    { gu: 'બાવળા', hi: 'बावला', en: 'Bavla', dist: 'Ahmedabad', lat: 22.8271, lon: 72.3627 },
    { gu: 'સાણંદ', hi: 'साणंद', en: 'Sanand', dist: 'Ahmedabad', lat: 22.9918, lon: 72.3818 }
  ];

  // Official CACP / DESAgri 2026-27 Kharif & 2027-28 Rabi MSP (₹ / 20 kg Mann = Quintal MSP / 5)
  const MSP_REF_MANN = [
    [/paddy.*grade\s*a|sona\s*masuri/i, 492.2],
    [/paddy|rice|ડાંગર|धान/i, 488.2],
    [/maldandi/i, 814.6],
    [/jowar|sorghum|જુવાર|ज्वार/i, 804.6],
    [/shankar\s*-?\s*6|long\s*staple|શંકર-6/i, 1733.4],
    [/cotton|kapas|કપાસ|कपास/i, 1653.4],
    [/bajra|pearl\s*millet|બાજરી|बाजरा/i, 580.0],
    [/ragi|finger\s*millet|રાગી|નાગલી|रागी/i, 1041.0],
    [/maize|corn|મકાઈ|मक्का/i, 482.0],
    [/arhar|tur\b|tuver|red\s*gram|તુવેર|तुअर/i, 1690.0],
    [/green\s*gram|moong|mung|મગ|मूंग/i, 1756.0],
    [/black\s*gram|urad|અડદ|उड़द/i, 1640.0],
    [/groundnut|peanut|મગફળી|मूंगफली/i, 1503.4],
    [/sunflower|સૂર્યમુખી|सूरजमुखी/i, 1668.6],
    [/soyabean|soybean|સોયાબીન|सोयाबीन/i, 1141.6],
    [/sesamum|sesame|\btil\b|તલ|तिल/i, 2069.2],
    [/nigerseed|ramtil|રામતલ/i, 2010.4],
    [/wheat|gehu|ઘઉં|गेहूं/i, 522.0],
    [/barley|\bjau\b|જવ|जौ/i, 457.2],
    [/bengal\s*gram|chana|\bgram\b|ચણા|चना/i, 1191.6],
    [/lentil|masur|મસૂર|मसूर/i, 1478.0],
    [/mustard|rapeseed|raydo|sarson|રાયડો|सरसों/i, 1322.6],
    [/safflower|કસુંબી|कुसुम/i, 1443.0]
  ];

  window.KS_DATA = deepFreeze({
    VERSION: '11.0-pro',
    FARMER_DOC_CHECKLIST,
    FERTILIZER_CROPS,
    WEATHER_DISTRICTS,
    GUJARAT_APMC_COORDS,
    VEHICLE_FREIGHT_PROFILES,
    FARMER_SCHEMES,
    VERIFIED_AGRI_CENTERS,
    AI_CROPS,
    STATE_LABELS,
    GOV_CROP_DICT,
    VARIETY_DICT,
    PLACE_DICT,
    GU_CUSTOM_TO_EN,
    CUSTOM_CROP_TO_EN: GU_CUSTOM_TO_EN,
    GUJ_LOCAL_TOWNS,
    MSP_REF_MANN
  });
})();
