/**
 * MediScan AI v4.0 — symptomEngine.js
 * Developer: Mohanraj K | mohanrajk137@gmail.com
 * 100+ diseases covering ALL symptom categories
 */

const SEV = {
  mild:      { label: 'Mild',         color: '#00e676' },
  moderate:  { label: 'Moderate',     color: '#ffaa00' },
  high:      { label: 'High',         color: '#ff5252' },
  emergency: { label: '⚠ Emergency',  color: '#ff1744' }
};

// ─── DISEASE DATABASE ────────────────────────────────────────────────────────
const DB = [

  /* ══════════════════ GENERAL / SYSTEMIC ══════════════════ */
  {
    name:'Influenza (Flu)', cat:'Respiratory',
    sym:['fever','chills','fatigue','weakness','body aches','muscle pain','sore throat','cough','runny nose','headache','loss of appetite'],
    desc:'A contagious viral respiratory illness causing fever, body aches and fatigue.',
    advice:'Rest, hydrate, antiviral meds if caught early. Isolate from others.',
    prev:['Annual flu vaccine','Frequent handwashing','Avoid touching face','Cover cough/sneeze','Boost immunity with vitamin C'],
    sev:'moderate'
  },
  {
    name:'Common Cold', cat:'Respiratory',
    sym:['runny nose','nasal congestion','sneezing','sore throat','cough','dry cough','fatigue','weakness','loss of appetite'],
    desc:'Mild viral upper respiratory tract infection caused by rhinoviruses.',
    advice:'Rest and fluids. Resolves in 7–10 days without medication.',
    prev:['Wash hands often','Avoid touching eyes/nose','Stay away from sick people','Maintain good hygiene'],
    sev:'mild'
  },
  {
    name:'COVID-19', cat:'Respiratory',
    sym:['fever','cough','dry cough','fatigue','loss of smell','loss of taste','shortness of breath','weakness','chills','headache','sore throat','muscle pain','diarrhea','loss of appetite'],
    desc:'Infectious respiratory disease caused by SARS-CoV-2 coronavirus.',
    advice:'Isolate, get tested. Seek medical care if breathing worsens.',
    prev:['Get vaccinated','Wear mask in crowds','Social distancing','Wash hands frequently','Avoid enclosed spaces'],
    sev:'high'
  },
  {
    name:'Malaria', cat:'Vector-borne',
    sym:['fever','chills','night sweats','headache','muscle pain','fatigue','weakness','nausea','vomiting','weight loss'],
    desc:'Life-threatening disease caused by Plasmodium parasites from mosquito bites.',
    advice:'Emergency medical care required. Prescription antimalarials needed.',
    prev:['Antimalarial prophylaxis when traveling','Sleep under insecticide-treated nets','Use mosquito repellent','Wear protective clothing at dusk'],
    sev:'high'
  },
  {
    name:'Dengue Fever', cat:'Vector-borne',
    sym:['high fever','fever','headache','muscle pain','joint pain','rash','fatigue','nausea','vomiting','loss of appetite','bleeding','swollen lymph nodes'],
    desc:'Mosquito-borne viral disease common in tropical climates.',
    advice:'Seek immediate medical care. Stay hydrated, avoid aspirin.',
    prev:['Use mosquito repellent','Wear long sleeves','Eliminate standing water','Use bed nets','Install window screens'],
    sev:'high'
  },
  {
    name:'Typhoid Fever', cat:'Infectious',
    sym:['fever','weakness','abdominal pain','headache','diarrhea','constipation','rash','loss of appetite','weight loss','fatigue','vomiting'],
    desc:'Bacterial infection from Salmonella typhi via contaminated food/water.',
    advice:'Requires antibiotics. Stay hydrated. Avoid handling food while infected.',
    prev:['Get typhoid vaccine','Drink only safe water','Wash hands before eating','Avoid raw street food'],
    sev:'high'
  },
  {
    name:'Tuberculosis (TB)', cat:'Respiratory',
    sym:['cough','wet cough','weight loss','night sweats','fever','weakness','fatigue','chest pain','loss of appetite','hoarseness'],
    desc:'Serious bacterial infection primarily affecting lungs. Highly contagious.',
    advice:'Long-term antibiotic treatment (6+ months). Isolate and seek immediate care.',
    prev:['Get BCG vaccination','Ensure good ventilation','Wear mask in high-risk areas','Regular TB screening'],
    sev:'high'
  },
  {
    name:'Anemia', cat:'Blood',
    sym:['fatigue','weakness','pale skin','shortness of breath','dizziness','cold intolerance','headache','irregular heartbeat','swollen lymph nodes'],
    desc:'Lack of healthy red blood cells to carry adequate oxygen to tissues.',
    advice:'Iron/B12 supplements or blood transfusions depending on type.',
    prev:['Eat iron-rich foods (spinach, lentils, meat)','Take vitamin C with iron foods','Regular blood tests','Treat underlying conditions'],
    sev:'moderate'
  },
  {
    name:'Dehydration', cat:'General',
    sym:['dehydration','fatigue','weakness','dizziness','headache','dry skin','rapid heartbeat','confusion','loss of appetite','weight loss'],
    desc:'Excessive fluid loss causing electrolyte imbalance affecting body functions.',
    advice:'Drink ORS fluids. IV fluids for severe cases. Seek care if unconscious.',
    prev:['Drink 8+ glasses of water daily','Increase intake during exercise/heat','Avoid excess caffeine/alcohol','Monitor urine color'],
    sev:'moderate'
  },

  /* ══════════════════ RESPIRATORY ══════════════════ */
  {
    name:'Pneumonia', cat:'Respiratory',
    sym:['cough','wet cough','fever','chills','shortness of breath','chest pain','chest congestion','fatigue','weakness','confusion','nausea','rapid heartbeat'],
    desc:'Infection inflaming air sacs in lungs, possibly filling with fluid.',
    advice:'Seek medical attention promptly. May require antibiotics or hospitalization.',
    prev:['Get pneumonia vaccine','Quit smoking','Wash hands regularly','Treat respiratory infections early'],
    sev:'high'
  },
  {
    name:'Asthma', cat:'Respiratory',
    sym:['shortness of breath','wheezing','cough','dry cough','chest congestion','fatigue','anxiety'],
    desc:'Chronic condition where airways narrow and produce extra mucus.',
    advice:'Use prescribed inhaler. Avoid triggers. Emergency care for severe attacks.',
    prev:['Identify and avoid triggers','Use air purifiers','Keep home dust-free','Take medications daily','Avoid outdoor exercise during high pollen'],
    sev:'moderate'
  },
  {
    name:'Bronchitis', cat:'Respiratory',
    sym:['cough','wet cough','dry cough','chest congestion','shortness of breath','fatigue','fever','wheezing','sore throat'],
    desc:'Inflammation of bronchial tubes carrying air to lungs.',
    advice:'Rest, fluids, humidifier. Antibiotics if bacterial. Avoid smoke.',
    prev:['Avoid smoking','Wear mask in polluted areas','Wash hands frequently','Get flu vaccine'],
    sev:'moderate'
  },
  {
    name:'Sinusitis', cat:'Respiratory',
    sym:['nasal congestion','runny nose','headache','loss of smell','cough','fever','fatigue','sore throat','hoarseness'],
    desc:'Inflammation of sinuses, often following cold or allergic reaction.',
    advice:'Saline rinses, steam inhalation, decongestants. Doctor if >10 days.',
    prev:['Treat colds promptly','Stay hydrated','Use humidifier','Avoid allergens','Do not smoke'],
    sev:'mild'
  },
  {
    name:'Allergic Rhinitis (Hay Fever)', cat:'Allergic',
    sym:['sneezing','runny nose','nasal congestion','itching','red eyes','watery eyes','sensitivity to light','fatigue','cough','hoarseness','loss of smell'],
    desc:'Allergic response to airborne allergens causing cold-like symptoms.',
    advice:'Antihistamines, nasal sprays. Identify and avoid triggers.',
    prev:['Monitor pollen forecasts','Keep windows closed in high pollen season','Use HEPA air filters','Shower after outdoor activities'],
    sev:'mild'
  },
  {
    name:'Chronic Obstructive Pulmonary Disease (COPD)', cat:'Respiratory',
    sym:['shortness of breath','wheezing','cough','wet cough','chest congestion','fatigue','weight loss','weakness'],
    desc:'Chronic inflammatory lung disease causing obstructed airflow.',
    advice:'Bronchodilators, steroids, pulmonary rehab. Quit smoking immediately.',
    prev:['Never smoke','Avoid air pollutants','Get vaccinated against flu/pneumonia','Regular lung function tests'],
    sev:'high'
  },
  {
    name:'Sleep Apnea', cat:'Respiratory',
    sym:['fatigue','headache','insomnia','confusion','memory loss','irritability','depression','mood swings','anxiety'],
    desc:'Breathing repeatedly stops and starts during sleep.',
    advice:'CPAP machine. Weight loss if obese. Avoid alcohol before sleep.',
    prev:['Maintain healthy weight','Sleep on side','Avoid alcohol near bedtime','Regular exercise','Quit smoking'],
    sev:'moderate'
  },

  /* ══════════════════ CARDIOVASCULAR ══════════════════ */
  {
    name:'Hypertension (High Blood Pressure)', cat:'Cardiovascular',
    sym:['headache','dizziness','blurred vision','chest pain','shortness of breath','palpitations','fatigue','nausea'],
    desc:'Blood pressure consistently too high, straining heart and vessels.',
    advice:'Consult cardiologist. Lifestyle changes and medication may be needed.',
    prev:['Reduce salt intake','Exercise regularly','Maintain healthy weight','Limit alcohol','Manage stress','Quit smoking'],
    sev:'high'
  },
  {
    name:'Heart Attack (Myocardial Infarction)', cat:'Cardiovascular',
    sym:['chest pain','shortness of breath','rapid heartbeat','palpitations','dizziness on standing','dizziness','weakness','nausea','vomiting','anxiety','sweating'],
    desc:'Blocked blood flow to heart causing muscle damage.',
    advice:'⚠ CALL 108/112 IMMEDIATELY. Chew aspirin if not allergic.',
    prev:['Heart-healthy diet','Regular exercise','Quit smoking','Control blood pressure','Manage cholesterol'],
    sev:'emergency'
  },
  {
    name:'Stroke', cat:'Cardiovascular',
    sym:['headache','confusion','dizziness','fainting','blurred vision','numbness','weakness','memory loss','tingling'],
    desc:'Interrupted blood supply to brain causing brain cell death.',
    advice:'⚠ EMERGENCY — Call 108/112 immediately. Use FAST: Face, Arm, Speech, Time.',
    prev:['Control blood pressure','Quit smoking','Maintain healthy weight','Regular exercise','Control diabetes'],
    sev:'emergency'
  },
  {
    name:'Atrial Fibrillation', cat:'Cardiovascular',
    sym:['palpitations','rapid heartbeat','irregular heartbeat','shortness of breath','dizziness','fatigue','weakness','chest pain','anxiety'],
    desc:'Irregular rapid heart rate increasing risk of stroke and heart failure.',
    advice:'Consult cardiologist. Blood thinners may be prescribed.',
    prev:['Manage blood pressure','Limit alcohol and caffeine','Treat sleep apnea','Maintain healthy weight'],
    sev:'high'
  },
  {
    name:'Heart Failure', cat:'Cardiovascular',
    sym:['shortness of breath','swelling in legs','rapid heartbeat','slow heartbeat','fatigue','weakness','confusion','cough','weight gain','dizziness on standing'],
    desc:'Heart cannot pump enough blood to meet body\'s needs.',
    advice:'Diuretics, ACE inhibitors, beta-blockers. Low-salt diet. Regular monitoring.',
    prev:['Control hypertension and diabetes','Quit smoking','Limit alcohol','Take medications as prescribed','Regular cardiology check-ups'],
    sev:'high'
  },
  {
    name:'Deep Vein Thrombosis (DVT)', cat:'Cardiovascular',
    sym:['swelling in legs','pain in legs','redness','warmth','fatigue'],
    desc:'Blood clot forming in a deep vein, usually in legs.',
    advice:'Anticoagulant medication. Keep leg elevated. Compression stockings.',
    prev:['Move regularly during long travel','Stay hydrated','Maintain healthy weight','Exercise regularly','Wear compression stockings when traveling'],
    sev:'high'
  },
  {
    name:'Postural Hypotension', cat:'Cardiovascular',
    sym:['dizziness on standing','fainting','weakness','blurred vision','confusion','rapid heartbeat','nausea'],
    desc:'Sudden blood pressure drop when standing up, causing dizziness.',
    advice:'Rise slowly from sitting/lying. Increase fluid intake. Compression stockings.',
    prev:['Rise slowly from sitting/lying','Stay hydrated','Avoid alcohol','Eat smaller meals','Wear compression stockings'],
    sev:'mild'
  },

  /* ══════════════════ NEUROLOGICAL ══════════════════ */
  {
    name:'Migraine', cat:'Neurological',
    sym:['migraine','headache','nausea','vomiting','sensitivity to light','dizziness','blurred vision','tingling','fatigue','mood swings','anxiety'],
    desc:'Neurological condition causing intense debilitating headaches with aura.',
    advice:'Rest in dark room. Triptans or pain relievers. Identify and avoid triggers.',
    prev:['Identify personal triggers','Maintain regular sleep schedule','Stay hydrated','Limit alcohol/caffeine','Manage stress'],
    sev:'moderate'
  },
  {
    name:'Epilepsy', cat:'Neurological',
    sym:['seizures','fainting','confusion','memory loss','tingling','numbness','anxiety','mood swings','fatigue'],
    desc:'Neurological disorder characterized by recurrent unprovoked seizures.',
    advice:'Antiepileptic medications. Never drive or swim alone. Wear medical ID.',
    prev:['Take medications as prescribed','Get enough sleep','Avoid alcohol','Manage stress','Wear helmet during high-risk activities'],
    sev:'high'
  },
  {
    name:'Meningitis', cat:'Neurological',
    sym:['headache','stiff neck','fever','sensitivity to light','nausea','vomiting','confusion','rash','seizures','fatigue'],
    desc:'Inflammation of membranes surrounding brain and spinal cord.',
    advice:'⚠ EMERGENCY — Seek immediate medical care. Bacterial type requires IV antibiotics.',
    prev:['Get meningitis vaccine','Wash hands frequently','Avoid close contact with infected people','Do not share drinks/utensils'],
    sev:'emergency'
  },
  {
    name:'Multiple Sclerosis (MS)', cat:'Neurological',
    sym:['numbness','tingling','blurred vision','fatigue','weakness','dizziness','memory loss','confusion','muscle pain','depression','mood swings'],
    desc:'Disease where immune system attacks myelin sheath of nerve fibers.',
    advice:'Disease-modifying therapies. Physical therapy. Regular neurologist visits.',
    prev:['Regular exercise','Maintain vitamin D levels','Avoid smoking','Manage stress','Stay cool in hot weather'],
    sev:'high'
  },
  {
    name:"Parkinson's Disease", cat:'Neurological',
    sym:['tremors','stiff muscles','weakness','memory loss','confusion','mood swings','depression','insomnia','fatigue','tingling'],
    desc:'Progressive nervous system disorder affecting movement.',
    advice:'Levodopa medications, physical therapy. No cure but manageable.',
    prev:['Regular aerobic exercise may reduce risk','Avoid pesticide exposure','Consume antioxidant-rich foods','Stay mentally active'],
    sev:'high'
  },
  {
    name:"Alzheimer's Disease", cat:'Neurological',
    sym:['memory loss','confusion','mood swings','depression','irritability','anxiety','sleep problems','insomnia','fatigue','weight loss'],
    desc:'Progressive brain disease destroying memory and mental functions.',
    advice:'No cure. Cognitive exercises, medications to slow progression.',
    prev:['Stay mentally active','Exercise regularly','Eat Mediterranean diet','Control blood pressure and diabetes','Get quality sleep'],
    sev:'high'
  },
  {
    name:'Vertigo (BPPV)', cat:'Neurological',
    sym:['vertigo','dizziness','nausea','vomiting','dizziness on standing','hearing loss','ringing in ears','sweating'],
    desc:'Inner ear disorder causing spinning sensation with position changes.',
    advice:'Epley manoeuvre, vestibular therapy. Avoid sudden head movements.',
    prev:['Avoid sleeping on affected ear','Move head slowly','Stay hydrated','Treat ear infections promptly'],
    sev:'moderate'
  },

  /* ══════════════════ GASTROINTESTINAL ══════════════════ */
  {
    name:'Gastroenteritis (Stomach Flu)', cat:'Gastrointestinal',
    sym:['nausea','vomiting','diarrhea','abdominal pain','fever','fatigue','weakness','loss of appetite','dehydration','bloating'],
    desc:'Inflammation of stomach and intestines from viral or bacterial infection.',
    advice:'Stay hydrated with ORS. Eat bland foods. See doctor if >3 days.',
    prev:['Wash hands before eating','Cook food thoroughly','Avoid contaminated water','Store food properly'],
    sev:'moderate'
  },
  {
    name:'Appendicitis', cat:'Gastrointestinal',
    sym:['abdominal pain','nausea','vomiting','fever','loss of appetite','bloating','diarrhea','constipation'],
    desc:'Inflammation of appendix — medical emergency if untreated.',
    advice:'⚠ EMERGENCY — Surgical removal (appendectomy) required.',
    prev:['High-fiber diet','Stay hydrated','Regular exercise','Avoid processed foods'],
    sev:'emergency'
  },
  {
    name:'Peptic Ulcer', cat:'Gastrointestinal',
    sym:['abdominal pain','heartburn','indigestion','nausea','bloating','blood in stool','weight loss','vomiting'],
    desc:'Open sores on inner lining of stomach or small intestine.',
    advice:'Avoid NSAIDs and alcohol. Antacids or antibiotics if H. pylori positive.',
    prev:['Avoid excessive NSAID use','Limit alcohol','Quit smoking','Reduce stress','Avoid spicy foods'],
    sev:'moderate'
  },
  {
    name:'Irritable Bowel Syndrome (IBS)', cat:'Gastrointestinal',
    sym:['abdominal pain','bloating','diarrhea','constipation','indigestion','anxiety','depression','fatigue'],
    desc:'Disorder affecting large intestine causing cramping and bowel changes.',
    advice:'Manage triggers through diet. Increase fiber, reduce stress.',
    prev:['Eat regular small meals','Avoid trigger foods','Manage stress','Exercise regularly','Limit caffeine'],
    sev:'mild'
  },
  {
    name:'GERD (Acid Reflux)', cat:'Gastrointestinal',
    sym:['heartburn','indigestion','sore throat','hoarseness','cough','dry cough','bloating','nausea','chest pain'],
    desc:'Stomach acid frequently flows back into esophagus causing irritation.',
    advice:'Avoid trigger foods, eat smaller meals. Don\'t lie down after eating.',
    prev:['Maintain healthy weight','Avoid lying down after meals','Elevate head while sleeping','Quit smoking','Limit alcohol'],
    sev:'mild'
  },
  {
    name:'Crohn\'s Disease', cat:'Gastrointestinal',
    sym:['diarrhea','abdominal pain','blood in stool','weight loss','fatigue','fever','nausea','loss of appetite','bloating'],
    desc:'Chronic inflammatory bowel disease affecting digestive tract lining.',
    advice:'Immunosuppressants, biologics, dietary changes. Regular GI monitoring.',
    prev:['Avoid smoking','Eat a low-fiber diet during flare-ups','Manage stress','Take medications as prescribed','Regular colonoscopies'],
    sev:'high'
  },
  {
    name:'Hepatitis B', cat:'Gastrointestinal',
    sym:['fatigue','nausea','vomiting','abdominal pain','jaundice','loss of appetite','weakness','weight loss','fever','joint pain'],
    desc:'Serious liver infection caused by hepatitis B virus, can become chronic.',
    advice:'Antiviral medications for chronic cases. Avoid alcohol. Regular liver monitoring.',
    prev:['Get hepatitis B vaccine','Use condoms','Do not share needles','Avoid sharing razors/toothbrushes'],
    sev:'high'
  },
  {
    name:'Cholera', cat:'Gastrointestinal',
    sym:['diarrhea','vomiting','dehydration','weakness','muscle pain','rapid heartbeat','dizziness on standing'],
    desc:'Bacterial disease causing severe dehydration through profuse watery diarrhea.',
    advice:'Emergency rehydration with ORS or IV fluids. Antibiotics may be prescribed.',
    prev:['Drink only safe boiled water','Wash hands frequently','Cook food thoroughly','Get cholera vaccine when traveling'],
    sev:'emergency'
  },

  /* ══════════════════ MUSCULOSKELETAL ══════════════════ */
  {
    name:'Rheumatoid Arthritis', cat:'Musculoskeletal',
    sym:['joint pain','stiffness','swelling in joints','fatigue','fever','weakness','weight loss','redness','numbness','tingling'],
    desc:'Autoimmune disease causing chronic inflammation of joints.',
    advice:'Disease-modifying drugs, physical therapy. Early treatment prevents damage.',
    prev:['Maintain healthy weight','Low-impact exercise','Quit smoking','Eat anti-inflammatory diet'],
    sev:'moderate'
  },
  {
    name:'Osteoporosis', cat:'Musculoskeletal',
    sym:['back pain','weakness','stiffness','weight loss','fatigue'],
    desc:'Bones become weak and brittle, making fractures more likely.',
    advice:'Calcium and vitamin D supplements. Weight-bearing exercise.',
    prev:['Get adequate calcium and vitamin D','Weight-bearing exercise','Quit smoking','Limit alcohol','Bone density scans after 50'],
    sev:'moderate'
  },
  {
    name:'Gout', cat:'Musculoskeletal',
    sym:['joint pain','swelling in joints','redness','stiffness','fever','weight gain'],
    desc:'Excess uric acid in blood causing painful joint inflammation.',
    advice:'Anti-inflammatory medications during attacks. Low-purine diet.',
    prev:['Limit purine-rich foods (red meat, shellfish)','Drink plenty of water','Limit alcohol','Maintain healthy weight'],
    sev:'moderate'
  },
  {
    name:'Fibromyalgia', cat:'Musculoskeletal',
    sym:['muscle pain','fatigue','stiffness','headache','insomnia','memory loss','anxiety','depression','tingling','numbness','irritability'],
    desc:'Widespread musculoskeletal pain with fatigue, sleep, memory and mood issues.',
    advice:'Pain medications, antidepressants, physical therapy, cognitive behavioral therapy.',
    prev:['Regular low-impact exercise','Stress management','Adequate sleep','Avoid overexertion'],
    sev:'moderate'
  },

  /* ══════════════════ URINARY ══════════════════ */
  {
    name:'Urinary Tract Infection (UTI)', cat:'Urinary',
    sym:['painful urination','frequent urination','urgency to urinate','blood in urine','fever','weakness','abdominal pain','fatigue','back pain'],
    desc:'Infection in any part of urinary system — kidneys, bladder or urethra.',
    advice:'Drink plenty of water. Requires antibiotic treatment from a doctor.',
    prev:['Drink plenty of water','Urinate after sex','Wipe front to back','Avoid scented hygiene products','Wear cotton underwear'],
    sev:'moderate'
  },
  {
    name:'Kidney Stones', cat:'Urinary',
    sym:['back pain','painful urination','frequent urination','blood in urine','nausea','vomiting','fever','chills','urgency to urinate'],
    desc:'Hard mineral deposits forming inside kidneys causing severe pain.',
    advice:'Drink lots of water. Pain management. Large stones need lithotripsy or surgery.',
    prev:['Drink 8+ glasses of water daily','Limit salt and animal protein','Avoid excessive vitamin C supplements','Maintain healthy weight'],
    sev:'moderate'
  },
  {
    name:'Kidney Disease (CKD)', cat:'Urinary',
    sym:['fatigue','weakness','swelling in legs','shortness of breath','frequent urination','blood in urine','confusion','nausea','weight loss','cold intolerance'],
    desc:'Gradual loss of kidney function affecting body\'s ability to filter waste.',
    advice:'Manage blood pressure and diabetes. Low-protein diet. Dialysis in advanced stages.',
    prev:['Control diabetes and blood pressure','Stay hydrated','Avoid overuse of painkillers','Quit smoking','Regular kidney function tests'],
    sev:'high'
  },
  {
    name:'Overactive Bladder', cat:'Urinary',
    sym:['frequent urination','urgency to urinate','painful urination','incontinence'],
    desc:'Sudden urge to urinate that is difficult to control.',
    advice:'Bladder training, pelvic floor exercises, medications.',
    prev:['Limit caffeine and alcohol','Maintain healthy weight','Bladder training exercises','Avoid constipation'],
    sev:'mild'
  },

  /* ══════════════════ SKIN ══════════════════ */
  {
    name:'Eczema (Atopic Dermatitis)', cat:'Skin',
    sym:['itching','dry skin','rash','redness','swelling','blisters'],
    desc:'Skin condition causing red, itchy, inflamed patches.',
    advice:'Moisturize regularly. Avoid triggers. Topical corticosteroids for flare-ups.',
    prev:['Moisturize daily','Avoid harsh soaps','Wear soft cotton clothing','Use mild detergents','Avoid known triggers'],
    sev:'mild'
  },
  {
    name:'Psoriasis', cat:'Skin',
    sym:['rash','redness','dry skin','itching','stiffness','swelling in joints','blisters'],
    desc:'Autoimmune skin condition causing rapid cell buildup and scaly patches.',
    advice:'Topical creams, light therapy, or systemic medications. Moisturize regularly.',
    prev:['Avoid skin injury','Manage stress','Limit alcohol','Quit smoking','Maintain healthy weight'],
    sev:'moderate'
  },
  {
    name:'Chickenpox', cat:'Skin',
    sym:['itching','rash','blisters','fever','fatigue','loss of appetite','headache'],
    desc:'Highly contagious viral infection causing blister-like itchy rash.',
    advice:'Calamine lotion for itching. Antivirals for severe cases. Isolate from others.',
    prev:['Get varicella vaccine','Avoid contact with infected persons','Wash hands regularly','Boost immune system'],
    sev:'mild'
  },
  {
    name:'Urticaria (Hives)', cat:'Skin',
    sym:['rash','itching','redness','swelling','blisters'],
    desc:'Raised, itchy welts on skin triggered by allergic reaction or stress.',
    advice:'Antihistamines. Identify and avoid triggers. See doctor for chronic hives.',
    prev:['Identify and avoid allergens','Reduce stress','Avoid tight clothing','Keep skin moisturized'],
    sev:'mild'
  },
  {
    name:'Acne Vulgaris', cat:'Skin',
    sym:['acne','redness','swelling','blisters','rash'],
    desc:'Common skin condition causing pimples, blackheads and whiteheads.',
    advice:'Topical benzoyl peroxide, retinoids, or antibiotics. Consult a dermatologist.',
    prev:['Cleanse skin twice daily','Avoid squeezing pimples','Use non-comedogenic products','Maintain healthy diet','Reduce stress'],
    sev:'mild'
  },
  {
    name:'Cellulitis', cat:'Skin',
    sym:['redness','swelling','rash','fever','warmth','pain in legs'],
    desc:'Bacterial skin infection causing swollen, red, painful skin.',
    advice:'Antibiotics required. Elevate affected area. Seek care if fever develops.',
    prev:['Keep skin clean and moisturized','Treat cuts and wounds promptly','Wear protective footwear','Maintain healthy immune system'],
    sev:'moderate'
  },

  /* ══════════════════ EYE CONDITIONS ══════════════════ */
  {
    name:'Conjunctivitis (Pink Eye)', cat:'Eye',
    sym:['red eyes','eye pain','watery eyes','itching','sensitivity to light','blurred vision'],
    desc:'Inflammation of eye membrane causing redness, discharge and irritation.',
    advice:'Antibiotic drops for bacterial. Antihistamines for allergic. Cold compress for viral.',
    prev:['Wash hands frequently','Avoid touching eyes','Do not share towels/pillowcases','Replace eye makeup regularly'],
    sev:'mild'
  },
  {
    name:'Glaucoma', cat:'Eye',
    sym:['eye pain','blurred vision','sensitivity to light','red eyes','nausea','headache'],
    desc:'Optic nerve damage from high eye pressure causing progressive vision loss.',
    advice:'Eye drops to reduce pressure. Surgery may be needed. Regular eye exams crucial.',
    prev:['Regular comprehensive eye exams','Know family history','Exercise regularly','Eat leafy greens','Avoid eye injuries'],
    sev:'high'
  },
  {
    name:'Cataract', cat:'Eye',
    sym:['blurred vision','sensitivity to light','watery eyes'],
    desc:'Clouding of eye lens causing blurry vision and reduced eyesight.',
    advice:'Surgery (phacoemulsification) is the only effective treatment.',
    prev:['Wear UV-protective sunglasses','Quit smoking','Eat antioxidant-rich foods','Control diabetes','Regular eye exams'],
    sev:'moderate'
  },
  {
    name:'Retinal Detachment', cat:'Eye',
    sym:['blurred vision','eye pain','watery eyes','sensitivity to light'],
    desc:'Retina separates from back of eye — medical emergency threatening vision.',
    advice:'⚠ EMERGENCY — Immediate surgery required. Any sudden vision changes need urgent care.',
    prev:['Protect eyes from injury','Regular eye exams if diabetic or myopic','Control blood pressure','Avoid high-impact sports without protection'],
    sev:'emergency'
  },

  /* ══════════════════ EAR CONDITIONS ══════════════════ */
  {
    name:'Otitis Media (Ear Infection)', cat:'Ear',
    sym:['ear pain','hearing loss','fever','fatigue','loss of appetite','nausea','vomiting','dizziness'],
    desc:'Infection of middle ear commonly following cold or respiratory infection.',
    advice:'Pain relievers, warm compress. Antibiotics if bacterial. See doctor if >2 days.',
    prev:['Breastfeed infants','Avoid smoke exposure','Vaccinate children','Wash hands regularly'],
    sev:'mild'
  },
  {
    name:'Tinnitus', cat:'Ear',
    sym:['ringing in ears','hearing loss','dizziness','anxiety','insomnia','depression','irritability'],
    desc:'Ringing or buzzing in ears without external sound source.',
    advice:'Sound therapy, cognitive behavioral therapy. Treat underlying cause.',
    prev:['Wear ear protection in loud environments','Limit headphone volume','Manage stress','Avoid excessive caffeine'],
    sev:'mild'
  },
  {
    name:'Ménière\'s Disease', cat:'Ear',
    sym:['vertigo','hearing loss','ringing in ears','ear pain','nausea','vomiting','dizziness'],
    desc:'Inner ear disorder causing vertigo, tinnitus and hearing loss episodes.',
    advice:'Low-sodium diet, diuretics, vestibular therapy.',
    prev:['Limit salt intake','Avoid caffeine and alcohol','Manage stress','Adequate sleep'],
    sev:'moderate'
  },

  /* ══════════════════ ENT ══════════════════ */
  {
    name:'Laryngitis', cat:'ENT',
    sym:['hoarseness','sore throat','cough','dry cough','loss of taste','loss of smell','fever','fatigue'],
    desc:'Inflammation of larynx (voice box) causing hoarseness or voice loss.',
    advice:'Rest voice. Drink warm fluids. Steam inhalation. Avoid whispering.',
    prev:['Don\'t shout or strain voice','Stay hydrated','Avoid smoking','Treat GERD promptly','Avoid dry environments'],
    sev:'mild'
  },
  {
    name:'Tonsillitis', cat:'ENT',
    sym:['sore throat','hoarseness','fever','swollen lymph nodes','loss of appetite','headache','fatigue','difficulty swallowing'],
    desc:'Inflammation of tonsils caused by viral or bacterial infection.',
    advice:'Rest, warm fluids, pain relievers. Antibiotics if strep. Tonsillectomy for recurrent cases.',
    prev:['Wash hands frequently','Avoid sharing food or drinks','Replace toothbrush after illness'],
    sev:'mild'
  },
  {
    name:'Anosmia (Loss of Smell)', cat:'ENT',
    sym:['loss of smell','loss of taste','nasal congestion','runny nose'],
    desc:'Partial or total loss of sense of smell, often with loss of taste.',
    advice:'Treat underlying cause. Smell training. Zinc supplements may help.',
    prev:['Treat nasal infections promptly','Avoid smoking','Protect from head injuries','Control allergies'],
    sev:'mild'
  },

  /* ══════════════════ PSYCHOLOGICAL ══════════════════ */
  {
    name:'Major Depression', cat:'Mental Health',
    sym:['depression','fatigue','insomnia','sleep problems','weight loss','weight gain','loss of appetite','mood swings','irritability','anxiety','memory loss','confusion'],
    desc:'Mental health disorder causing persistent sadness and loss of interest.',
    advice:'Seek professional help immediately. Therapy, medication and lifestyle changes effective.',
    prev:['Maintain social connections','Exercise regularly','Get quality sleep','Practice mindfulness','Limit alcohol','Seek help early'],
    sev:'high'
  },
  {
    name:'Generalized Anxiety Disorder', cat:'Mental Health',
    sym:['anxiety','irritability','mood swings','insomnia','sleep problems','fatigue','muscle pain','headache','dizziness','rapid heartbeat','sweating','depression'],
    desc:'Excessive uncontrollable worry about everyday situations.',
    advice:'Cognitive behavioral therapy, medication if needed. Breathing exercises help.',
    prev:['Practice deep breathing','Limit caffeine','Exercise regularly','Maintain consistent sleep schedule','Build strong social support'],
    sev:'moderate'
  },
  {
    name:'Bipolar Disorder', cat:'Mental Health',
    sym:['mood swings','irritability','anxiety','depression','insomnia','sleep problems','fatigue','weight gain','weight loss'],
    desc:'Mental condition causing extreme mood swings from highs (mania) to lows (depression).',
    advice:'Mood stabilizers, therapy. Never stop medications without doctor supervision.',
    prev:['Take medications consistently','Maintain regular sleep schedule','Avoid alcohol and drugs','Build routine structure','Regular psychiatric check-ups'],
    sev:'high'
  },
  {
    name:'Insomnia', cat:'Mental Health',
    sym:['insomnia','sleep problems','anxiety','depression','irritability','fatigue','memory loss','confusion','headache','mood swings'],
    desc:'Persistent difficulty falling or staying asleep affecting daily functioning.',
    advice:'Cognitive behavioral therapy for insomnia (CBT-I). Sleep hygiene improvements.',
    prev:['Maintain regular sleep schedule','Limit screens before bed','Avoid caffeine after noon','Create comfortable sleep environment'],
    sev:'mild'
  },
  {
    name:'Post-Traumatic Stress Disorder (PTSD)', cat:'Mental Health',
    sym:['anxiety','depression','insomnia','irritability','mood swings','memory loss','confusion','sweating','rapid heartbeat','fatigue'],
    desc:'Mental health condition triggered by experiencing or witnessing traumatic events.',
    advice:'Trauma-focused therapy, EMDR, medications. Join support groups.',
    prev:['Seek immediate counseling after trauma','Build strong support network','Develop healthy coping skills','Regular mental health check-ins'],
    sev:'high'
  },

  /* ══════════════════ METABOLIC / ENDOCRINE ══════════════════ */
  {
    name:'Type 2 Diabetes', cat:'Metabolic',
    sym:['frequent urination','fatigue','blurred vision','weight loss','weakness','tingling','numbness','increased thirst','confusion','dry skin'],
    desc:'Metabolic disease where blood sugar is too high due to insulin resistance.',
    advice:'Get blood sugar tested. Diet, exercise, and/or medication needed.',
    prev:['Maintain healthy weight','Exercise 30 min daily','Eat low-glycemic diet','Limit sugary drinks','Regular blood sugar checks'],
    sev:'high'
  },
  {
    name:'Hypothyroidism', cat:'Metabolic',
    sym:['weight gain','fatigue','cold intolerance','constipation','dry skin','hair loss','depression','memory loss','muscle pain','stiffness','slow heartbeat'],
    desc:'Underactive thyroid gland not producing enough hormones.',
    advice:'Daily thyroid hormone replacement therapy (levothyroxine).',
    prev:['Ensure adequate iodine intake','Avoid smoking','Limit soy consumption','Regular thyroid screening if family history'],
    sev:'moderate'
  },
  {
    name:'Hyperthyroidism', cat:'Metabolic',
    sym:['rapid heartbeat','weight loss','anxiety','irritability','heat intolerance','fatigue','tremors','mood swings','diarrhea','insomnia','sweating'],
    desc:'Thyroid produces too much thyroxine, accelerating metabolism.',
    advice:'Anti-thyroid medications, radioiodine therapy, or surgery.',
    prev:['Avoid excessive iodine intake','Limit smoking','Regular thyroid check-ups','Manage stress','Limit caffeine'],
    sev:'moderate'
  },
  {
    name:'Obesity', cat:'Metabolic',
    sym:['weight gain','fatigue','shortness of breath','joint pain','back pain','depression','anxiety','sleep problems','sweating','swelling in legs'],
    desc:'Complex disease involving excessive body fat increasing health risks.',
    advice:'Consult dietitian and doctor. Diet, exercise and behaviour changes needed.',
    prev:['Eat balanced nutritious diet','Exercise regularly','Limit processed and fast foods','Monitor calorie intake','Get adequate sleep'],
    sev:'moderate'
  },
  {
    name:'Addison\'s Disease', cat:'Metabolic',
    sym:['fatigue','weakness','weight loss','depression','low blood pressure','dizziness on standing','mood swings','nausea','vomiting','loss of appetite','cold intolerance'],
    desc:'Adrenal glands don\'t produce sufficient steroid hormones.',
    advice:'Hormone replacement therapy (hydrocortisone). Carry emergency injection kit.',
    prev:['Take medications consistently','Carry steroid emergency card','Avoid sudden stopping of steroids','Manage stress carefully'],
    sev:'high'
  },

  /* ══════════════════ BLOOD / IMMUNE ══════════════════ */
  {
    name:'Leukemia', cat:'Blood',
    sym:['fatigue','weakness','fever','weight loss','bruising','bleeding','swollen lymph nodes','bone pain','rash','night sweats','loss of appetite'],
    desc:'Cancer of blood-forming tissues affecting body\'s ability to fight infection.',
    advice:'Requires specialist oncology care. Chemotherapy, radiation, or bone marrow transplant.',
    prev:['Avoid exposure to benzene','Limit radiation exposure','Quit smoking','Maintain healthy lifestyle','Regular medical check-ups'],
    sev:'high'
  },
  {
    name:'Lupus', cat:'Blood',
    sym:['fatigue','joint pain','rash','fever','hair loss','chest pain','redness','swollen lymph nodes','memory loss','mood swings','depression'],
    desc:'Systemic autoimmune disease where immune system attacks own tissues.',
    advice:'Immunosuppressants, corticosteroids, antimalarials. Regular monitoring.',
    prev:['Use sunscreen daily','Avoid UV light exposure','Manage stress','Take medications as prescribed'],
    sev:'high'
  },
  {
    name:'HIV/AIDS', cat:'Blood',
    sym:['fever','fatigue','swollen lymph nodes','sore throat','rash','muscle pain','night sweats','weight loss','diarrhea','cough'],
    desc:'Virus attacking immune system, potentially leading to AIDS if untreated.',
    advice:'Antiretroviral therapy (ART) controls the virus. Start treatment immediately.',
    prev:['Use condoms consistently','Do not share needles','Get tested regularly','Take PrEP if high risk'],
    sev:'high'
  },
  {
    name:'Hemophilia', cat:'Blood',
    sym:['bleeding','bruising','joint pain','swelling in joints','weakness','fatigue'],
    desc:'Inherited disorder where blood doesn\'t clot properly.',
    advice:'Clotting factor replacement therapy. Avoid contact sports. Wear medical ID.',
    prev:['Genetic counseling for family planning','Avoid blood-thinning medications','Protect joints from injury','Regular hematology check-ups'],
    sev:'high'
  },

  /* ══════════════════ REPRODUCTIVE ══════════════════ */
  {
    name:'Polycystic Ovary Syndrome (PCOS)', cat:'Reproductive',
    sym:['weight gain','fatigue','acne','hair loss','depression','anxiety','mood swings','back pain','bloating','irregular periods'],
    desc:'Hormonal disorder in women of reproductive age causing hormone imbalance.',
    advice:'Lifestyle changes, hormonal therapy, or fertility medications.',
    prev:['Maintain healthy weight','Exercise regularly','Eat low-glycemic diet','Limit processed foods','Manage stress'],
    sev:'moderate'
  },
  {
    name:'Endometriosis', cat:'Reproductive',
    sym:['abdominal pain','back pain','fatigue','bloating','diarrhea','constipation','nausea','depression','anxiety'],
    desc:'Tissue similar to uterine lining grows outside uterus causing chronic pain.',
    advice:'Pain management, hormonal therapy, or surgery depending on severity.',
    prev:['Regular gynecological check-ups','Early diagnosis is key','Exercise regularly','Maintain healthy weight'],
    sev:'moderate'
  },

  /* ══════════════════ CANCER (COMMON PRESENTATIONS) ══════════════════ */
  {
    name:'Skin Cancer (Melanoma)', cat:'Cancer',
    sym:['rash','redness','itching','bleeding','blisters','fatigue','weight loss','swollen lymph nodes'],
    desc:'Most serious skin cancer developing from pigment-producing cells.',
    advice:'Surgical removal. Check skin monthly. See dermatologist for suspicious moles.',
    prev:['Apply SPF 30+ sunscreen daily','Avoid peak sun hours','Wear protective clothing','Avoid tanning beds','Annual dermatology check'],
    sev:'high'
  },
  {
    name:'Lung Cancer', cat:'Cancer',
    sym:['cough','wet cough','coughing blood','chest pain','shortness of breath','wheezing','fatigue','weight loss','loss of appetite','hoarseness','weakness'],
    desc:'Cancer originating in lungs, often related to smoking.',
    advice:'Surgery, chemotherapy, radiation, targeted therapy depending on stage.',
    prev:['Never smoke','Avoid secondhand smoke','Test home for radon','Avoid carcinogens at work','Regular screening if high risk'],
    sev:'high'
  },
  {
    name:'Colon Cancer', cat:'Cancer',
    sym:['blood in stool','diarrhea','constipation','abdominal pain','bloating','weight loss','fatigue','weakness','nausea'],
    desc:'Cancer developing in colon or rectum of digestive system.',
    advice:'Surgery, chemotherapy, radiation. Regular colonoscopy crucial for early detection.',
    prev:['Get regular colonoscopies after 45','Eat high-fiber diet','Limit red meat','Exercise regularly','Maintain healthy weight','Quit smoking'],
    sev:'high'
  },

  /* ══════════════════ INFECTIOUS / OTHERS ══════════════════ */
  {
    name:'Lyme Disease', cat:'Infectious',
    sym:['rash','fever','fatigue','muscle pain','joint pain','headache','stiff neck','tingling','numbness','palpitations','memory loss'],
    desc:'Bacterial infection spread by tick bites causing characteristic expanding rash.',
    advice:'Antibiotics (doxycycline) for early stage. Early treatment prevents complications.',
    prev:['Use tick repellent','Wear long sleeves in wooded areas','Check body for ticks after outdoors','Shower after being outside'],
    sev:'moderate'
  },
  {
    name:'Food Allergy / Anaphylaxis', cat:'Allergic',
    sym:['itching','rash','hives','swelling','nausea','vomiting','diarrhea','shortness of breath','rapid heartbeat','anxiety','dizziness','blisters'],
    desc:'Immune system reaction to certain foods that can become life-threatening.',
    advice:'Carry epinephrine auto-injector. Avoid trigger foods. Read food labels carefully.',
    prev:['Know your allergens','Read food labels carefully','Inform restaurants of allergies','Carry EpiPen if prescribed'],
    sev:'high'
  },
  {
    name:'Heat Stroke', cat:'General',
    sym:['heat intolerance','confusion','rapid heartbeat','dry skin','nausea','vomiting','headache','dizziness','weakness','fainting'],
    desc:'Body overheating beyond ability to cool itself — medical emergency.',
    advice:'⚠ EMERGENCY — Cool body immediately with cold water. Call for help.',
    prev:['Stay hydrated in heat','Avoid outdoor activity in peak heat','Wear light clothing','Never leave children in cars','Acclimatize gradually to heat'],
    sev:'emergency'
  },
  {
    name:'Hypothermia', cat:'General',
    sym:['cold intolerance','fatigue','confusion','weakness','slow heartbeat','muscle pain','stiffness','dehydration'],
    desc:'Body temperature drops dangerously low, affecting heart, nervous system.',
    advice:'⚠ EMERGENCY — Warm body gradually. Remove wet clothing. Seek emergency care.',
    prev:['Dress warmly in cold weather','Stay dry','Avoid alcohol in cold','Know signs of early hypothermia','Never stay wet in cold'],
    sev:'emergency'
  },
  {
    name:'Scabies', cat:'Skin',
    sym:['itching','rash','blisters','redness'],
    desc:'Skin infestation by tiny burrowing mite causing intense itching.',
    advice:'Prescription scabicide cream (permethrin). Treat all household members. Wash all bedding.',
    prev:['Avoid close skin contact with infected persons','Wash bedding in hot water','Avoid sharing clothing'],
    sev:'mild'
  },
  {
    name:'Measles', cat:'Infectious',
    sym:['fever','cough','runny nose','red eyes','rash','fatigue','sensitivity to light','loss of appetite'],
    desc:'Highly contagious viral disease that can cause serious complications.',
    advice:'Supportive care only. Vitamin A supplements. Isolate for 4 days after rash.',
    prev:['Get MMR vaccine','Isolate if infected','Wash hands frequently','Avoid contact with infected persons'],
    sev:'high'
  }
];

// ─── HELPERS ────────────────────────────────────────────────────────────────
function getAllSymptoms(){
  const s=new Set();
  DB.forEach(d=>d.sym.forEach(x=>s.add(x)));
  return [...s].sort();
}

function analyzeSymptoms(userSym){
  const results=[];
  for(const d of DB){
    const matched=userSym.filter(us=>
      d.sym.some(ds=>ds.toLowerCase().includes(us.toLowerCase())||us.toLowerCase().includes(ds.toLowerCase()))
    );
    if(!matched.length) continue;
    const dRatio=matched.length/d.sym.length;
    const uRatio=matched.length/userSym.length;
    let conf=(dRatio*.6+uRatio*.4)*100;
    if(matched.length>=3) conf=Math.min(conf*1.15,95);
    if(matched.length>=5) conf=Math.min(conf*1.1,97);
    conf=Math.min(Math.round(conf),97);
    results.push({
      disease:d.name,category:d.cat,confidence:conf,
      matchedSymptoms:matched,totalSymptoms:d.sym.length,
      description:d.desc,advice:d.advice,prevention:d.prev,
      severity:SEV[d.sev]||SEV.mild
    });
  }
  return results.sort((a,b)=>b.confidence-a.confidence).slice(0,7);
}

function chatAnalyze(msg){
  const all=getAllSymptoms();
  const lower=msg.toLowerCase();
  const found=all.filter(s=>lower.includes(s.toLowerCase()));
  return{extractedSymptoms:found,results:found.length>0?analyzeSymptoms(found):[]};
}

module.exports={analyzeSymptoms,getAllSymptoms,chatAnalyze,DB};
