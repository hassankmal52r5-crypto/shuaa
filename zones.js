/* شعاع - مناطق التمركز: مجسمات جسم بشري + ربط الوضعيات بالمناطق من نص كلارك */
window.CLZS={
hand:{vb:"0 0 200 300",art:'<g fill="#f0d2b4" stroke="#b07a4a" stroke-width="2" stroke-linejoin="round"><path d="M62 300 L64 262 Q50 254 45 238 Q37 216 36 196 Q35 182 30 175 Q22 166 20 155 Q19 146 25 143 Q31 141 36 147 Q43 155 48 162 Q50 150 50 130 Q50 114 51 96 L53 56 Q54 44 61 41 Q68 39 71 48 L72 92 L75 48 Q76 34 84 31 Q92 29 94 40 L94 88 L97 46 Q98 34 106 32 Q114 31 115 42 L115 90 L119 58 Q121 47 129 47 Q137 48 137 58 L135 100 Q141 99 145 107 Q150 122 150 150 Q150 190 146 218 Q143 250 136 262 L138 300 Z"/></g><g fill="none" stroke="#c89a6b" stroke-width="1.3" stroke-linecap="round"><path d="M56 84 Q63 81 69 84 M78 78 Q85 75 92 78 M99 76 Q106 73 113 76 M120 88 Q127 85 134 88"/><path d="M56 122 Q64 119 71 122 M77 118 Q86 115 94 118 M99 120 Q108 117 116 120 M121 128 Q129 125 136 128"/><path d="M25 156 Q32 161 38 158 M32 178 Q40 182 46 178"/><path d="M64 262 Q99 274 134 262"/></g>',zones:{
pip:{q:[54,64,90,26],n:"مفصل PIP بالأصابع"},
thumbip:{c:[30,168,12],n:"مفصل الإبهام IP"},
mcp1:{c:[44,205,12],n:"مفصل MCP الأول"},
mc1base:{c:[56,226,11],n:"قاعدة السنع الأول"},
mc2head:{c:[64,118,11],n:"رأس السنع الثاني"},
mc3head:{c:[87,112,11],n:"رأس السنع الثالث"},
mc5head:{c:[133,124,11],n:"رأس السنع الخامس"},
carpr:{c:[70,240,11],n:"الزورقي (scaphoid)"},
carpm:{c:[100,242,11],n:"منتصف الرسغ"},
carpu:{c:[130,240,11],n:"البازلاء/الخطافي"},
styr:{c:[62,266,10],n:"ناتئ الكعبرة"},
stym:{c:[100,268,10],n:"منتصف ما بين الناتئين"},
styu:{c:[138,266,10],n:"ناتئ الزند"}}},
arm:{vb:"0 0 200 320",art:'<g fill="#f0d2b4" stroke="#b07a4a" stroke-width="2" stroke-linejoin="round"><path d="M76 8 Q100 0 124 8 Q136 46 139 100 Q141 136 143 154 Q148 166 145 177 Q140 187 130 189 Q126 199 126 209 Q129 245 123 273 Q120 286 121 296 Q114 304 100 304 Q86 304 79 296 Q80 286 77 273 Q71 245 74 209 Q74 199 70 189 Q60 187 55 177 Q52 166 57 154 Q59 136 61 100 Q64 46 76 8 Z"/></g><g fill="none" stroke="#c89a6b" stroke-width="1.3" stroke-linecap="round"><path d="M71 150 Q100 160 129 150"/><path d="M72 178 Q100 186 128 178"/><path d="M84 24 Q100 16 116 24"/><path d="M84 296 L116 296"/></g>',zones:{
humhead:{c:[100,26,14],n:"رأس العضد"},
hummid:{c:[100,95,14],n:"منتصف العضد"},
armdist:{c:[100,140,12],n:"فوق الأولكرانون بـ 5 سم"},
epilat:{c:[72,170,11],n:"اللقيمة الوحشية"},
epimed:{c:[128,170,11],n:"اللقيمة الإنسية"},
elbowmid:{c:[100,178,12],n:"مفصل الكوع (بين اللقيمتين)"},
foreprox:{c:[100,210,12],n:"2.5-5 سم تحت ثنية الكوع"},
foremid:{c:[100,246,13],n:"منتصف الساعد"},
wrist:{c:[100,294,11],n:"الرسغ"}}},
shoulder:{vb:"0 0 200 240",art:'<g fill="#f0d2b4" stroke="#b07a4a" stroke-width="2" stroke-linejoin="round"><path d="M151 6 L147 29 Q120 33 96 41 Q61 51 39 61 Q17 71 13 99 Q9 129 15 169 Q18 204 19 240 L61 240 Q63 201 67 169 Q70 141 77 125 Q87 128 95 139 Q99 179 101 240 L185 240 Q187 179 185 119 Q183 60 181 29 L177 6 Z"/></g><g fill="none" stroke="#c89a6b" stroke-width="1.3" stroke-linecap="round"><path d="M150 47 Q104 44 61 58"/><path d="M31 64 Q15 85 17 113"/><path d="M77 125 Q69 150 65 178"/><path d="M96 140 Q118 122 144 113"/></g>',zones:{
scj:{c:[152,45,11],n:"المفصل القصي الترقوي"},
clavmid:{c:[106,50,12],n:"منتصف الترقوة"},
acj:{c:[58,58,11],n:"المفصل ACJ"},
coracoid:{c:[72,80,11],n:"الناتئ الغرابي"},
humhead:{c:[38,94,14],n:"رأس العضد / المفصل الحقاني"},
axilla:{c:[74,120,12],n:"الإبط"},
scapmed:{c:[122,118,12],n:"الحد الإنسي للوح الكتف"}}},
foot:{vb:"0 0 200 300",art:'<g fill="#f0d2b4" stroke="#b07a4a" stroke-width="2" stroke-linejoin="round"><path d="M48 62 Q38 50 42 37 Q46 26 56 26 Q64 27 66 36 Q68 26 78 25 Q88 24 90 34 Q92 24 102 24 Q111 24 113 34 Q115 25 124 26 Q133 27 134 36 Q136 27 144 28 Q154 30 156 41 Q158 52 152 63 Q160 82 161 104 Q162 126 155 142 Q150 158 148 174 Q147 196 141 212 Q135 228 128 236 Q136 246 140 258 Q143 275 142 298 L58 298 Q57 275 60 258 Q64 246 72 236 Q65 228 59 212 Q53 196 52 174 Q50 158 45 142 Q38 126 39 104 Q40 82 48 62 Z"/></g><g fill="none" stroke="#c89a6b" stroke-width="1.3" stroke-linecap="round"><path d="M50 56 Q58 64 68 60 M75 55 Q82 63 92 60 M100 54 Q107 62 116 60 M122 56 Q130 63 139 61 M146 62 Q152 68 156 62"/><path d="M58 84 Q100 97 144 84"/><path d="M68 140 Q100 152 134 140"/><path d="M74 240 Q86 249 98 241 M102 241 Q114 249 126 240"/></g>',zones:{
mtp1:{c:[138,72,11],n:"مفصل MTPJ الأول"},
mtp3:{c:[97,70,11],n:"مفصل MTPJ الثالث"},
midfoot:{c:[105,125,13],n:"مفصل cuboid-navicular"},
subtalar:{c:[100,176,13],n:"مفصل subtalar / 2.5 سم تحت الكاحل"},
heel:{c:[100,222,14],n:"العقب"},
malmid:{c:[100,254,11],n:"منتصف ما بين الكعبين"},
malled:{c:[140,252,11],n:"الكعب الإنسي"},
mallat:{c:[60,252,11],n:"الكعب الوحشي"}}},
leg:{vb:"0 0 200 340",art:'<g fill="#f0d2b4" stroke="#b07a4a" stroke-width="2" stroke-linejoin="round"><path d="M72 8 Q100 0 128 8 Q138 62 139 110 Q140 152 137 172 Q142 184 140 197 Q139 210 134 216 Q141 235 138 260 Q134 290 124 312 Q122 324 117 331 Q109 337 100 337 Q91 337 83 331 Q78 324 76 312 Q66 290 62 260 Q59 235 66 216 Q61 210 60 197 Q58 184 63 172 Q60 152 61 110 Q62 62 72 8 Z"/></g><g fill="none" stroke="#c89a6b" stroke-width="1.3" stroke-linecap="round"><path d="M87 163 Q100 156 113 163 Q120 176 114 191 Q100 199 86 191 Q80 176 87 163 Z"/><path d="M64 208 Q100 219 136 208"/><path d="M127 226 Q136 232 134 243"/><path d="M84 331 L116 331"/></g>',zones:{
femmid:{c:[100,98,14],n:"منتصف عظمة الفخذ"},
patella:{c:[100,182,12],n:"الرضفة"},
kneeline:{c:[100,208,12],n:"خط مفصل الركبة (1 سم تحت الرضفة)"},
fibhead:{c:[132,230,11],n:"رأس الشظية"},
tibmid:{c:[100,276,13],n:"منتصف الظنبوب"}}},
pelvis:{vb:"0 0 220 280",art:'<g fill="#f0d2b4" stroke="#b07a4a" stroke-width="2" stroke-linejoin="round"><path d="M62 10 Q48 17 39 29 Q22 47 20 79 Q17 114 19 149 Q21 199 22 249 L23 280 L87 280 Q91 251 97 226 Q103 212 110 207 Q117 212 123 226 Q129 251 133 280 L197 280 L198 249 Q199 199 201 149 Q203 114 200 79 Q198 47 181 29 Q172 17 158 10 Z"/></g><g fill="none" stroke="#c89a6b" stroke-width="1.3" stroke-linecap="round"><path d="M35 55 Q70 29 110 33 Q150 29 185 55"/><circle cx="45" cy="70" r="2.6"/><circle cx="175" cy="70" r="2.6"/><path d="M58 148 Q74 172 95 183 M162 148 Q146 172 125 183"/><path d="M104 186 L116 186"/><path d="M110 108 L110 128"/></g>',zones:{
crest:{c:[110,32,12],n:"مستوى عرف الحرقفة"},
asisl:{c:[45,70,11],n:"الشوكة الحرقفية ASIS"},
asisr:{c:[175,70,11],n:"الشوكة الحرقفية ASIS"},
sacrum:{c:[110,106,12],n:"منتصف العجز (من الخلف)"},
midlow:{c:[110,142,12],n:"منتصف المسافة بين ASIS/السرة والعانة"},
symph:{c:[110,188,11],n:"ارتفاق العانة"},
coccyx:{c:[110,218,10],n:"العصعص"},
trochl:{c:[26,140,11],n:"المدور الكبير"},
trochr:{c:[194,140,11],n:"المدور الكبير"},
groinl:{c:[72,182,11],n:"نبض الفخذ / الأربية"},
groinr:{c:[148,182,11],n:"نبض الفخذ / الأربية"}}},
abdomen:{vb:"0 0 200 280",art:'<g fill="#f0d2b4" stroke="#b07a4a" stroke-width="2" stroke-linejoin="round"><path d="M40 12 L160 12 Q166 58 158 89 Q151 117 143 133 Q151 160 162 199 Q171 238 168 268 L32 268 Q29 238 38 199 Q49 160 57 133 Q49 117 42 89 Q34 58 40 12 Z"/></g><g fill="none" stroke="#c89a6b" stroke-width="1.3" stroke-linecap="round"><path d="M47 55 Q100 86 153 55"/><circle cx="100" cy="132" r="3.5"/><path d="M100 100 L100 118 M100 146 L100 165"/><path d="M50 182 Q76 197 97 190 M150 182 Q124 197 103 190"/><path d="M56 232 Q100 248 144 232"/></g>',zones:{
lcm:{q:[46,50,108,20],n:"الحافة الضلعية السفلية"},
ruq:{c:[66,92,13],n:"أعلى يمين البطن"},
luq:{c:[134,92,13],n:"أعلى يسار البطن"},
umbilicus:{c:[100,132,12],n:"السرة"},
crest:{c:[100,178,12],n:"مستوى أعرف الحرقفة"},
asis:{c:[100,202,12],n:"مستوى ASIS"},
suprapubic:{c:[100,240,12],n:"فوق ارتفاق العانة 2.5-5 سم"}}},
chest:{vb:"0 0 220 300",art:'<g fill="#f0d2b4" stroke="#b07a4a" stroke-width="2" stroke-linejoin="round"><path d="M95 10 L92 26 Q60 30 40 44 Q24 56 22 90 Q20 130 26 180 Q30 235 40 290 L180 290 Q190 235 194 180 Q200 130 198 90 Q196 56 180 44 Q160 30 128 26 L125 10 Z"/></g><g fill="none" stroke="#c89a6b" stroke-width="1.3" stroke-linecap="round"><path d="M92 27 Q60 32 42 46 M128 27 Q160 32 178 46"/><path d="M62 54 Q82 43 105 51 M115 51 Q138 43 158 54"/><path d="M101 56 L110 63 L119 56"/><path d="M110 66 L110 236"/><path d="M110 96 Q76 99 52 117 M110 96 Q144 99 168 117"/><path d="M110 141 Q77 144 54 161 M110 141 Q143 144 166 161"/><path d="M110 186 Q79 189 58 204 M110 186 Q141 189 162 204"/><path d="M101 95 L119 95"/><circle cx="110" cy="252" r="3"/></g>',zones:{
clavjl:{c:[80,48,11],n:"ثلث الترقوة الإنسي/الأوسط"},
clavjr:{c:[140,48,11],n:"ثلث الترقوة الإنسي/الأوسط"},
notch:{c:[110,55,11],n:"الثقبة القصية / بين الترقوات"},
sternalangle:{c:[110,95,12],n:"زاوية القص"},
latt5l:{c:[40,105,12],n:"7.5 سم وحشي عن القص (مستوى T5)"},
latt5r:{c:[180,105,12],n:"7.5 سم وحشي عن القص (مستوى T5)"},
midsternum:{c:[110,150,12],n:"منتصف القص"},
t7:{c:[110,205,12],n:"مستوى T7 (زاوية اللوح السفلية)"},
maxil:{c:[28,180,12],n:"الخط الإبطي الناصف"},
maxir:{c:[192,180,12],n:"الخط الإبطي الناصف"}}},
neck:{vb:"0 0 160 240",art:'<g fill="#f0d2b4" stroke="#b07a4a" stroke-width="2" stroke-linejoin="round"><path d="M10 240 L14 198 Q19 162 43 141 Q55 131 62 128 L63 80 Q45 74 41 52 Q37 26 57 11 Q80 -1 103 11 Q123 26 119 52 Q115 74 97 80 L98 128 Q105 131 117 141 Q141 162 146 198 L150 240 Z"/></g><g fill="none" stroke="#c89a6b" stroke-width="1.3" stroke-linecap="round"><path d="M71 44 Q80 50 89 44"/><path d="M63 128 Q44 148 30 176 M97 128 Q116 148 130 176"/><path d="M72 106 Q80 112 88 106"/><path d="M71 178 L80 188 L89 178"/></g>',zones:{
mouth:{c:[80,48,11],n:"الفم المفتوح"},
c4:{c:[80,110,12],n:"C4 / الغضروف الدرقي"},
notch:{c:[80,185,11],n:"الثقبة القصية"}}},
head:{vb:"0 0 220 260",art:'<g fill="#f0d2b4" stroke="#b07a4a" stroke-width="2" stroke-linejoin="round"><path d="M60 250 L57 224 Q54 208 50 199 Q46 191 49 183 Q44 176 41 170 Q37 163 40 157 Q33 150 31 145 Q25 137 24 129 Q21 122 26 116 Q28 108 30 102 Q29 92 33 84 Q37 68 46 56 Q62 36 89 27 Q114 19 140 25 Q175 33 190 62 Q201 89 197 117 Q194 141 184 157 Q173 179 162 197 Q156 222 154 250 Z"/></g><g fill="none" stroke="#c89a6b" stroke-width="1.3" stroke-linecap="round"><path d="M52 193 Q76 208 100 200 Q120 191 127 153"/><path d="M117 118 Q132 111 136 125 Q139 141 128 149 Q118 153 114 143"/><path d="M120 128 Q126 127 128 133"/><path d="M49 112 Q58 107 67 112"/></g>',zones:{
vertex:{c:[115,26,13],n:"قمة الجمجمة"},
forehead:{c:[54,48,12],n:"الجبهة (6 سم فوق ما بين الحاجبين)"},
glabella:{c:[34,86,10],n:"ما بين الحاجبين (glabella)"},
nasion:{c:[31,102,10],n:"النازيون"},
orbit:{c:[58,114,11],n:"الحجاج / الكانتس الوحشي"},
zygoma:{c:[74,132,10],n:"قوس الوجنة"},
nasal:{c:[27,124,10],n:"عظام الأنف"},
acanthion:{c:[32,146,10],n:"الأكانثيون (تحت الأنف)"},
mouth:{c:[48,164,10],n:"الفم"},
menti:{c:[58,196,10],n:"الذقن"},
mandangle:{c:[98,200,11],n:"زاوية الفك السفلي"},
eam:{c:[124,132,11],n:"صماخ السمع الخارجي EAM"},
sella:{c:[128,102,10],n:"2.5 سم فوق قاعدة الجمجمة من الصماخ"},
aboveeam:{c:[124,84,11],n:"5 سم فوق صماخ السمع"},
mastoid:{c:[154,158,11],n:"الناتئ الخشائي"}}}
};
window.CLZN={
"hand-pa":["hand","mc3head"],"hand-obl":["hand","mc3head"],"hand-lateral":["hand","mc2head"],"hand-dorsi-palmar-both-hands":["hand","thumbip"],"hand-antero-posterior-oblique-bot":["hand","mc5head"],
"fingers-pa":["hand","pip"],"fingers-lat":["hand","pip"],"fingers-obl":["hand","pip"],"fingers-lateral-ring-and-little-fing":["hand","pip"],
"thumb-lat":["hand","mcp1"],"thumb-ap":["hand","mcp1"],"thumb-postero-anterior-foreign-bod":["hand","mc1base"],
"wrist-sc-postero-anterior-ulnar-devia":["hand","stym"],"wrist-sc-anterior-oblique-ulnar-devia":["hand","stym"],"wrist-sc-posterior-oblique":["hand","styu"],"wrist-sc-lateral":["hand","styr"],"wrist-sc-postero-anterior-ulnar-devia2":["hand","carpr"],
"wrist-ct-axial-method-1":["hand","carpm"],"wrist-ct-axial-method-2":["hand","carpm"],
"wrist-pa":["hand","stym"],"wrist-lat":["hand","styr"],"wrist-lateral-method-2":["hand","styr"],"wrist-obl":["hand","stym"],
"forearm-ap":["arm","foremid"],"forearm-lat":["arm","foremid"],
"elbow-lat":["arm","epilat"],"elbow-lateral-head-of-radius":["arm","epilat"],"elbow-ulnar-groove-axial":["arm","epimed"],
"elbow-ap":["arm","elbowmid"],"elbow-obl-lat":["arm","elbowmid"],"elbow-antero-posterior-upper-arm-i":["arm","elbowmid"],"shoulder-hs-antero-posterior":["arm","elbowmid"],
"elbow-antero-posterior-forearm-in-":["arm","foreprox"],"elbow-proximal-radio-ulnar-joint-o":["arm","foreprox"],"elbow-axial-upper-arm-in-contact":["arm","foreprox"],
"elbow-axial-forearm-in-contact":["arm","armdist"],"shoulder-hs-lateral":["arm",["epilat","epimed"]],
"shoulder-hsh-antero-posterior-erect":["arm","hummid"],"shoulder-hsh-lateral-erect":["arm","hummid"],"shoulder-hsh-antero-posterior-supine":["arm","hummid"],"shoulder-hsh-lateral-supine":["arm","hummid"],
"shoulder-hg-axial":["arm","humhead"],"shoulder-hg-alternative-axial-projection":["arm","humhead"],"shoulder-hn-antero-posterior":["arm","humhead"],
"shoulder-hn-supero-inferior":["shoulder","acj"],"shoulder-hn-infero-superior":["shoulder","axilla"],"shoulder-hn-lateral-oblique":["shoulder","humhead"],
"shoulder-antero-posterior-erect":["shoulder","coracoid"],"shoulder-ap":["shoulder","coracoid"],"scapular-antero-posterior-erect":["shoulder","coracoid"],
"shoulder-supero-inferior":["shoulder","humhead"],"shoulder-supero-inferior-modified":["shoulder","humhead"],"shoulder-x-infero-superior-modified":["shoulder","humhead"],"shoulder-o-antero-posterior-25":["shoulder","humhead"],
"shoulder-infero-superior":["shoulder","axilla"],"shoulder-x-antero-posterior-modified":["shoulder","axilla"],"scapular-cp-antero-posterior-shoulder":["shoulder","axilla"],
"shoulder-o-lateral-oblique-15":["shoulder","acj"],
"clavicle-postero-anterior":["shoulder","clavmid"],"clavicle-modified-infero-superior":["shoulder","clavmid"],"clavicle-sc-lateral":["shoulder","scj"],
"scapular-anterior-oblique":["shoulder","scapmed"],"scapular-lateral":["shoulder","scapmed"],
"foot-dp":["foot","midfoot"],"foot-lat":["foot","midfoot"],"foot-dorsi-plantar-oblique":["foot","midfoot"],"foot-dorsi-plantar-erect":["foot","mtp3"],
"foot-toe-dorsi-plantar":["foot",["mtp1","mtp3"]],"foot-toe-lateral":["foot","mtp1"],"foot-ses-lateral":["foot","mtp1"],"foot-ses-axial":["foot","mtp1"],
"ankle-ap":["foot","malmid"],"ankle-antero-posterior":["foot","malmid"],"ankle-antero-posterior2":["foot","malmid"],"ankle-lat":["foot","malled"],"ankle-lateral":["foot","mallat"],
"foot-calc-lateral":["foot","subtalar"],"foot-calc-axial":["foot","heel"],"foot-st-dorsi-plantar-oblique":["foot","subtalar"],"foot-st-lateral-oblique":["foot","malled"],"foot-st-oblique-medial":["foot","subtalar"],"foot-st-oblique-lateral":["foot","subtalar"],
"knee-tf-antero-posterior":["leg","tibmid"],"knee-tf-lateral":["leg","tibmid"],
"knee-ptf-lateral-oblique":["leg","fibhead"],"knee-ptf-antero-posterior-oblique":["leg","fibhead"],
"knee-ap":["leg","kneeline"],"knee-antero-posterior-supine":["leg","kneeline"],"knee-lat":["leg","kneeline"],"knee-lateral-horizontal-beam":["leg","kneeline"],"knee-antero-posterior-stress":["leg","kneeline"],"knee-patella":["leg","kneeline"],"knee-postero-anterior-oblique":["leg","kneeline"],"knee-antero-posterior-oblique":["leg","kneeline"],"knee-intercondylar-notch-antero-p":["leg","kneeline"],"knee-intercondylar-notch-posterio":["leg","kneeline"],
"knee-supero-inferior":["leg","patella"],"knee-infero-superior":["leg","patella"],"knee-patella-infero-superior":["leg","patella"],
"hip-fem-antero-posterior":["leg","femmid"],"hip-fem-lateral":["leg","femmid"],"hip-fem-additional-projection-latera":["leg","femmid"],
"pelvis-ap":["pelvis","midlow"],"pelvis-antero-posterior-both-hips":["pelvis","midlow"],"pelvis-sac-antero-posterior-postero-ant":["pelvis","midlow"],"pelvis-si-antero-posterior":["pelvis","midlow"],
"pelvis-postero-anterior-erect":["pelvis","symph"],"pelvis-cx-antero-posterior":["pelvis","symph"],
"hip-ap":["pelvis",["groinl","groinr"]],"hip-posterior-oblique":["pelvis",["groinl","groinr"]],"hip-true-lateral-neck-of-femur":["pelvis",["groinl","groinr"]],"hip-lateral-air-gap-technique":["pelvis",["groinl","groinr"]],"hip-lateral-single-hip-modified":["pelvis",["groinl","groinr"]],"hip-ac-posterior-oblique":["pelvis",["groinl","groinr"]],
"hip-ac-anterior-oblique":["pelvis","coccyx"],"pelvis-cx-lateral":["pelvis","coccyx"],
"pelvis-posterior-oblique-basic-proj":["pelvis",["asisl","asisr"]],"pelvis-posterior-oblique":["pelvis",["asisl","asisr"]],"pelvis-si-antero-posterior-oblique":["pelvis",["asisl","asisr"]],
"pelvis-lateral":["pelvis",["trochl","trochr"]],
"pelvis-si-postero-anterior":["pelvis","sacrum"],"pelvis-sac-lateral":["pelvis","sacrum"],
"c-lat":["neck","c4"],"c-ap":["neck","c4"],"c-ph-antero-posterior":["neck","c4"],"c-ph-lateral":["neck","c4"],"c-right-and-left-posterior-obl":["neck","c4"],"c-right-and-left-posterior-obl2":["neck","c4"],
"c-open":["neck","mouth"],"c-axial-upper-cervical-vertebr":["neck","mouth"],
"c-tr-antero-posterior":["neck","notch"],"c-tr-lateral":["neck","notch"],
"t-ap":["chest","sternalangle"],"t-lat":["chest","sternalangle"],"chest-apices":["chest","sternalangle"],"ribs-u-right-and-left-posterior-obl":["chest","sternalangle"],
"chest-pa":["chest","t7"],"chest-h-postero-anterior":["chest","t7"],"chest-h-right-anterior-oblique":["chest","t7"],
"chest-antero-posterior-erect":["chest","midsternum"],"chest-antero-posterior-semi-erect":["chest","midsternum"],
"chest-lat":["chest",["maxil","maxir"]],"chest-h-left-lateral":["chest",["maxil","maxir"]],
"chest-upper-anterior-region-latera":["chest",["latt5l","latt5r"]],"sternum-anterior-oblique-tube-angled":["chest",["latt5l","latt5r"]],"sternum-rao":["chest",["latt5l","latt5r"]],
"apical-lordotic":["chest","notch"],"ribs-u-cervical-antero-posterior":["chest","notch"],
"ribs-u-first-and-second-antero-post":["chest",["clavjl","clavjr"]],
"ribs-l-right-and-left-posterior-obl":["abdomen","lcm"],
"l-ap":["abdomen","umbilicus"],"l-lat":["abdomen","lcm"],"l-lateral-horizontal-beam":["abdomen","lcm"],"l-lateral-flexion-and-extensio":["abdomen","lcm"],"l-right-or-left-posterior-obli":["abdomen","lcm"],
"l-ls-lateral":["abdomen","crest"],"l-ls-antero-posterior":["abdomen","asis"],
"abd-supine":["abdomen","crest"],"abd-erect":["abdomen","crest"],
"abd-bl-right-or-left-posterior-obli":["abdomen","suprapubic"],"abd-bl-antero-posterior-15-caudal":["abdomen","suprapubic"],
"abd-bil-left-anterior-oblique":["abdomen","ruq"],"abd-bil-right-posterior-oblique":["abdomen","ruq"],
"skull-lat":["head","aboveeam"],"skull-lateral-supine-with-horizont":["head","aboveeam"],
"skull-caldwell":["head","nasion"],"skull-sin-occipito-frontal-15-caudal":["head","nasion"],
"skull-fronto-occipital":["head","vertex"],"skull-occipito-frontal-30-cranial-":["head","vertex"],"skull-submento-vertical":["head","vertex"],
"towne":["head","forehead"],"skull-frontal-occipital-35-caudal":["head","forehead"],
"skull-sella-turcica-lateral":["head","sella"],"skull-optic-foramina-postero-anter":["head","orbit"],"skull-f-lateral":["head","orbit"],"skull-sin-lateral":["head","orbit"],
"skull-jugular-foramina-submento-ve":["head","mouth"],
"skull-mastoid-lateral-oblique-25-c":["head","mastoid"],"skull-mastoid-profile":["head","mastoid"],"skull-petrous-anterior-oblique":["head","mastoid"],
"waters":["head","acanthion"],"skull-f-orbits-occipito-mental":["head","acanthion"],"skull-sin-occipito-mental":["head","acanthion"],
"skull-f-occipito-mental-30-caudal":["head","menti"],"skull-f-modified-reverse-occipito-me":["head","menti"],
"skull-f-zygomatic-arches-infero-supe":["head","zygoma"],"skull-f-nasal-bones-lateral":["head","nasal"],
"skull-f-mandible-lateral-30-cranial":["head","mandangle"],"skull-f-mandible-postero-anterior":["head","mandangle"],"skull-f-mandible-postero-anterior-ob":["head","mandangle"],
"skull-f-temporo-mandibular-joints-la":["head","eam"]
};


/* ===== 3D engine ===== */
/* Real-time 3D body (PosLab body mesh, own small WebGL renderer). window.CL3D.create(host,opts) */
(function(){

function rotY(v,a){var c=Math.cos(a),s=Math.sin(a);return[v[0]*c+v[2]*s,v[1],-v[0]*s+v[2]*c]}
function create(host,o){var M=window.CLM;
 var cv=document.createElement("canvas");cv.className="c3d";cv.style.touchAction="pan-y";
 var gl=cv.getContext("webgl",{antialias:true,alpha:true,premultipliedAlpha:false})||cv.getContext("experimental-webgl");
 if(!gl||!M)return null;
 var raw=atob(M.b64||M.b),u8=new Uint8Array(raw.length);for(var i=0;i<raw.length;i++)u8[i]=raw.charCodeAt(i);
 var n=M.n,t=M.t,q=new Int16Array(u8.buffer,0,n*3),reg=u8.subarray(n*6,n*7),idx=new Uint16Array(u8.buffer.slice(n*7,n*7+t*6));
 var pos=new Float32Array(n*3),nor=new Float32Array(n*3),i3;
 for(i=0;i<n*3;i++)pos[i]=q[i]*M.s;
 for(i=0;i<t;i++){var a=idx[i*3]*3,b=idx[i*3+1]*3,c=idx[i*3+2]*3,
  ux=pos[b]-pos[a],uy=pos[b+1]-pos[a+1],uz=pos[b+2]-pos[a+2],vx=pos[c]-pos[a],vy=pos[c+1]-pos[a+1],vz=pos[c+2]-pos[a+2],
  nx=uy*vz-uz*vy,ny=uz*vx-ux*vz,nz=ux*vy-uy*vx;
  [a,b,c].forEach(function(k){nor[k]+=nx;nor[k+1]+=ny;nor[k+2]+=nz})}
 for(i=0;i<n;i++){var l=Math.hypot(nor[i*3],nor[i*3+1],nor[i*3+2])||1;nor[i*3]/=l;nor[i*3+1]/=l;nor[i*3+2]/=l}
 /* eyes: two spheres */
 var E=[[.2931,8.2164,1.3043],[-.2931,8.2164,1.3043]].map(function(e){return[e[0]*.1-M.c[0],e[1]*.1-M.c[1],e[2]*.1-M.c[2]-.001]});
 var ep=[],en=[],ei=[],R=.0118,SA=14,SB=10;
 E.forEach(function(ce){var base=ep.length/3;for(var y=0;y<=SB;y++){var ph=Math.PI*y/SB;for(var x=0;x<=SA;x++){var th=2*Math.PI*x/SA,nx=Math.sin(ph)*Math.sin(th),ny=Math.cos(ph),nz=Math.sin(ph)*Math.cos(th);ep.push(ce[0]+nx*R,ce[1]+ny*R,ce[2]+nz*R);en.push(nx,ny,nz)}}
  for(var y=0;y<SB;y++)for(var x=0;x<SA;x++){var a=base+y*(SA+1)+x,b=a+SA+1;ei.push(a,b,a+1,b,b+1,a+1)}});
 var nb=n;
 var P=new Float32Array(pos.length+ep.length);P.set(pos);P.set(ep,pos.length);
 var N=new Float32Array(nor.length+en.length);N.set(nor);N.set(en,nor.length);
 var tot=n+ep.length/3,A=new Float32Array(tot*2);
 for(i=0;i<n;i++){A[i*2]=reg[i]&15;A[i*2+1]=(reg[i]&16)?1:0}
 for(i=n;i<tot;i++){A[i*2]=-1;A[i*2+1]=2}
 var I=new Uint16Array(idx.length+ei.length);I.set(idx);for(i=0;i<ei.length;i++)I[idx.length+i]=ei[i]+n;
 var vs="attribute vec3 p;attribute vec3 nn;attribute vec2 ra;uniform mat4 uP;uniform float uA;uniform float uSel;uniform vec3 uF;uniform float uZ;uniform vec2 uPt;varying float vS;varying vec3 vN;varying vec2 vRA;varying vec3 vL;varying vec3 vM;"+
 "void main(){float c=cos(uA),s=sin(uA);vec3 pp=p-uF;vec3 q0=vec3(pp.x*c+pp.z*s,pp.y,-pp.x*s+pp.z*c);vec3 q=vec3(q0.x,q0.y*uPt.x-q0.z*uPt.y,q0.y*uPt.y+q0.z*uPt.x)*uZ;vec3 n0=vec3(nn.x*c+nn.z*s,nn.y,-nn.x*s+nn.z*c);vN=vec3(n0.x,n0.y*uPt.x-n0.z*uPt.y,n0.y*uPt.y+n0.z*uPt.x);vRA=ra;vS=(abs(ra.x-uSel)<.5)?1.:0.;vL=q;vM=p;gl_Position=uP*vec4(q.x,q.y,q.z-4.8,1.0);}";
 var fs="precision mediump float;varying vec3 vN;varying vec2 vRA;varying vec3 vL;varying vec3 vM;uniform vec3 uC;varying float vS;uniform float uT;uniform vec3 uHi;"+
 "void main(){vec3 n=normalize(vN);vec3 base=vec3(.835,.655,.545);"+
 "float yy=vM.y+uC.y;if(vRA.y>.5&&vRA.y<1.5&&yy<.205&&yy>-.215&&abs(vM.x+uC.x)<.33)base=vec3(.30,.26,.25);"+
 "if(vRA.y>1.5){float f=n.z;vec3 col=f>.90?vec3(.05,.04,.04):(f>.80?vec3(.25,.16,.10):vec3(.96,.94,.92));gl_FragColor=vec4(col*(.55+.55*max(n.z,0.)),1.);return;}"+
 "float k=max(dot(n,normalize(vec3(.45,.55,.75))),0.);float f2=max(dot(n,normalize(vec3(-.8,.15,.45))),0.);float wrap=clamp((dot(n,normalize(vec3(.45,.55,.75)))+.4)/1.4,0.,1.);"+
 "float hemi=.5+.5*n.y;vec3 col=base*(.30+.55*wrap+.22*f2+.10*hemi);"+
 "float nv=clamp(n.z,0.,1.);col+=vec3(.16,.05,.03)*pow(1.-nv,2.5)*.8;"+
 "vec3 h=normalize(normalize(vec3(.45,.55,.75))+vec3(0.,0.,1.));col+=vec3(.10)*pow(max(dot(n,h),0.),24.);"+
 "if(vS>.5){vec3 tc=uHi;float m=(.55+.08*sin(uT*3.))*smoothstep(.45,.55,vS);col=mix(col,tc*(.55+.5*wrap),m);}"+
 "gl_FragColor=vec4(col,1.);}";
 function sh(ty,src){var s=gl.createShader(ty);gl.shaderSource(s,src);gl.compileShader(s);if(!gl.getShaderParameter(s,gl.COMPILE_STATUS)){console.log(gl.getShaderInfoLog(s));return null}return s}
 var pr=gl.createProgram(),v=sh(gl.VERTEX_SHADER,vs),f=sh(gl.FRAGMENT_SHADER,fs);if(!v||!f)return null;
 gl.attachShader(pr,v);gl.attachShader(pr,f);gl.linkProgram(pr);if(!gl.getProgramParameter(pr,gl.LINK_STATUS))return null;gl.useProgram(pr);
 function buf(arr,name,sz){var b=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,b);gl.bufferData(gl.ARRAY_BUFFER,arr,gl.STATIC_DRAW);var l=gl.getAttribLocation(pr,name);gl.enableVertexAttribArray(l);gl.vertexAttribPointer(l,sz,gl.FLOAT,false,0,0)}
 buf(P,"p",3);buf(N,"nn",3);buf(A,"ra",2);
 var ib=gl.createBuffer();gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER,ib);gl.bufferData(gl.ELEMENT_ARRAY_BUFFER,I,gl.STATIC_DRAW);
 var uP=gl.getUniformLocation(pr,"uP"),uA=gl.getUniformLocation(pr,"uA"),uSel=gl.getUniformLocation(pr,"uSel"),uT=gl.getUniformLocation(pr,"uT"),uHi=gl.getUniformLocation(pr,"uHi"),uC=gl.getUniformLocation(pr,"uC"),uF=gl.getUniformLocation(pr,"uF"),uZ=gl.getUniformLocation(pr,"uZ"),uPt=gl.getUniformLocation(pr,"uPt");gl.uniform3fv(uC,new Float32Array(M.c));
 gl.enable(gl.DEPTH_TEST);gl.clearColor(0,0,0,0);
 var W=0,H=0,asp=1,fov=22*Math.PI/180,F=1/Math.tan(fov/2),D=4.8;
 function size(w,h){var dpr=Math.min(window.devicePixelRatio||1,2);W=w;H=h;asp=w/h;cv.style.width=w+"px";cv.style.height=h+"px";cv.width=Math.round(w*dpr);cv.height=Math.round(h*dpr);gl.viewport(0,0,cv.width,cv.height);
  var nr=.1,fr=20,m=new Float32Array([F/asp,0,0,0,0,F,0,0,0,0,-(fr+nr)/(fr-nr),-1,0,0,-2*fr*nr/(fr-nr),0]);gl.uniformMatrix4fv(uP,false,m)}
 var pit=0,foc=[0,0,0],zm=1,ang=0,sel=-1,drag=null,moved=false,idle=0,spin=true,tgt=null,hit=null,last=0,alive=true;
 var api={canvas:cv,set:function(a){ang=a;idle=60},size:size,spin:function(b){spin=b},select:function(k,c){sel=k;if(c)gl.uniform3fv(uHi,new Float32Array(c))},clear:function(){sel=-1;hit=null},angle:function(){return ang},
  turnBy:function(d){tgt=ang+d;idle=3},anchor:function(){if(!hit)return null;var r=rotY(hit.p,ang),nn=rotY(hit.n,ang),pz=r[2]-D;
   var x=(r[0]*F/asp)/(-pz),y=(r[1]*F)/(-pz);return{x:(x*.5+.5)*W,y:(1-(y*.5+.5))*H,front:nn[2]>.05}},focus:function(f,z,p){foc=f;zm=z;pit=p||0},view:function(v){this.set(v.a);foc=v.f;zm=v.zm;pit=v.p||0},
project:function(p){var r=rotY([p[0]-foc[0],p[1]-foc[1],p[2]-foc[2]],ang);var cp=Math.cos(pit),sp=Math.sin(pit);r=[r[0],r[1]*cp-r[2]*sp,r[1]*sp+r[2]*cp];r=[r[0]*zm,r[1]*zm,r[2]*zm];var pz=r[2]-D;var x=(r[0]*F/asp)/(-pz),y=(r[1]*F)/(-pz);return{x:(x*.5+.5)*W,y:(1-(y*.5+.5))*H}},
facing:function(n){var r=rotY(n,ang);var cp=Math.cos(pit),sp=Math.sin(pit);return r[1]*sp+r[2]*cp},
onframe:null,onpick:o.onpick};
 function ray(px,py){var nx=px/W*2-1,ny=1-py/H*2,th=Math.tan(fov/2),d=[nx*th*asp,ny*th,-1],l=Math.hypot(d[0],d[1],d[2]);d=[d[0]/l,d[1]/l,d[2]/l];
  var org=rotY([0,0,D],-ang),dir=rotY(d,-ang),best=1e9,bi=-1;
  for(var i=0;i<t;i++){var a=idx[i*3]*3,b=idx[i*3+1]*3,c=idx[i*3+2]*3,
   e1x=pos[b]-pos[a],e1y=pos[b+1]-pos[a+1],e1z=pos[b+2]-pos[a+2],e2x=pos[c]-pos[a],e2y=pos[c+1]-pos[a+1],e2z=pos[c+2]-pos[a+2],
   hx=dir[1]*e2z-dir[2]*e2y,hy=dir[2]*e2x-dir[0]*e2z,hz=dir[0]*e2y-dir[1]*e2x,det=e1x*hx+e1y*hy+e1z*hz;
   if(det>-1e-9&&det<1e-9)continue;var id=1/det,sx=org[0]-pos[a],sy=org[1]-pos[a+1],sz=org[2]-pos[a+2],uu=id*(sx*hx+sy*hy+sz*hz);if(uu<0||uu>1)continue;
   var qx=sy*e1z-sz*e1y,qy=sz*e1x-sx*e1z,qz=sx*e1y-sy*e1x,vv=id*(dir[0]*qx+dir[1]*qy+dir[2]*qz);if(vv<0||uu+vv>1)continue;
   var tt=id*(e2x*qx+e2y*qy+e2z*qz);if(tt>0&&tt<best){best=tt;bi=i}}
  if(bi<0)return null;var a=idx[bi*3];return{p:[org[0]+dir[0]*best,org[1]+dir[1]*best,org[2]+dir[2]*best],n:[nor[a*3],nor[a*3+1],nor[a*3+2]],r:reg[idx[bi*3]]&15,r2:reg[idx[bi*3+1]]&15,r3:reg[idx[bi*3+2]]&15}}
 function tap(px,py){return;var h=null,off=[[0,0],[9,0],[-9,0],[0,9],[0,-9],[16,0],[-16,0],[0,16],[0,-16]];for(var k=0;k<off.length&&!h;k++)h=ray(px+off[k][0],py+off[k][1]);
  if(h){var r=h.r;if(h.r2===h.r3)r=h.r2;hit=h;hit.reg=r;if(o.onpick)o.onpick(r)}else{hit=null;if(o.onpick)o.onpick(null)}}
 cv.addEventListener("pointerdown",function(e){drag={x:e.clientX,y:e.clientY,a:ang,id:e.pointerId};moved=false;try{cv.setPointerCapture(e.pointerId)}catch(_){}});
 cv.addEventListener("pointermove",function(e){if(!drag)return;var dx=e.clientX-drag.x;if(Math.abs(dx)>6)moved=true;if(moved){ang=drag.a+dx*.011;tgt=null;idle=2}});
 function up(e){if(!drag)return;var d=drag;drag=null;if(!moved&&e.type==="pointerup"){var r=cv.getBoundingClientRect();tap(e.clientX-r.left,e.clientY-r.top)}}
 cv.addEventListener("pointerup",up);cv.addEventListener("pointercancel",up);
 function frame(ts){if(!alive||!cv.isConnected&&last){if(!cv.isConnected&&last){alive=false;return}}
  requestAnimationFrame(frame);if(document.hidden){last=ts;return}
  var dt=Math.min((ts-(last||ts))/1000,.1);last=ts;
  if(tgt!=null){var d=tgt-ang;ang+=d*Math.min(1,dt*7);if(Math.abs(d)<.002){ang=tgt;tgt=null}}
  else if(idle>0&&!drag)idle-=dt;
  else if(spin&&sel<0&&!drag)ang+=dt*.7;
  gl.clear(gl.COLOR_BUFFER_BIT|gl.DEPTH_BUFFER_BIT);gl.uniform1f(uA,ang);gl.uniform3fv(uF,new Float32Array(foc));gl.uniform1f(uZ,zm);gl.uniform2f(uPt,Math.cos(pit),Math.sin(pit));gl.uniform1f(uSel,sel);gl.uniform1f(uT,ts/1000);
  gl.drawElements(gl.TRIANGLES,I.length,gl.UNSIGNED_SHORT,0);
  if(api.onframe)api.onframe()}
 cv.addEventListener("webglcontextlost",function(e){e.preventDefault()});
 requestAnimationFrame(frame);
 cv.__api=api;return api}
window.CL3Z={create:create};
})();


/* ===== 3D zone points ===== */
window.CLZ3={"chest":{"v":{"a":0,"p":0,"f":[0,0.4,0],"zm":2.7},"pt":{"clavjl":[-0.0649,0.5756,-0.0727,"F"],"clavjr":[0.0649,0.5756,-0.0727,"F"],"notch":[0,0.5622,-0.0566,"F"],"sternalangle":[0,0.4895,-0.0179,"F"],"latt5l":[-0.1468,0.455,-0.0274,"F"],"latt5r":[0.1468,0.455,-0.0274,"F"],"midsternum":[0,0.45,0,"F"],"t7":[0,0.4,0.0023,"F"],"maxil":[-0.1494,0.39,-0.0855,"F"],"maxir":[0.1494,0.39,-0.0855,"F"]}},"abdomen":{"v":{"a":0,"p":0,"f":[0,0.12,0],"zm":3.6},"pt":{"lcm":[0,0.2654,-0.0009,"F"],"ruq":[-0.0551,0.2192,-0.006,"F"],"luq":[0.0551,0.2192,-0.006,"F"],"umbilicus":[0.0095,0.1871,-0.0018,"F"],"crest":[0,0.1574,-0.1989,"F"],"asis":[0,0.1056,-0.0013,"F"],"suprapubic":[0,-0.015,-0.0105,"F"]}},"pelvis":{"v":{"a":0,"p":0,"f":[0,0.02,0],"zm":3.4},"pt":{"crest":[0,0.1676,-0.001,"F"],"asisl":[-0.1145,0.105,-0.03,"F"],"asisr":[0.1145,0.105,-0.03,"F"],"sacrum":[0,0.1,-0.009,"B"],"midlow":[0,0.05,-0.0191,"F"],"symph":[0.0198,-0.02,-0.083,"F"],"coccyx":[-0.0229,-0.0562,-0.1621,"B"],"trochl":[-0.1619,0,-0.0498,"F"],"trochr":[0.1619,0,-0.0498,"F"],"groinl":[-0.0609,0.02,-0.0365,"F"],"groinr":[0.0609,0.02,-0.0365,"F"]}},"neck":{"v":{"a":0,"p":0,"f":[0,0.65,0],"zm":6},"pt":{"mouth":[0,0.69,0.0274,"F"],"c4":[0,0.635,-0.0233,"F"],"notch":[0,0.5622,-0.0604,"F"]}},"head":{"v":{"a":-1.5707963267948966,"p":0,"f":[0,0.77,-0.03],"zm":4.4},"pt":{"vertex":[0.0241,0.8789,-0.0528,"L"],"forehead":[0.0454,0.8375,-0.0077,"L"],"glabella":[0.0121,0.7786,0.0115,"L"],"nasion":[0.0144,0.7451,0.0211,"L"],"orbit":[0.0562,0.7395,-0.0101,"L"],"zygoma":[0.0586,0.7273,-0.022,"L"],"nasal":[0.0177,0.7357,0.022,"L"],"acanthion":[0.0229,0.7077,0.0139,"L"],"mouth":[0.0365,0.6907,-0.0031,"L"],"menti":[0.0249,0.6632,-0.009,"L"],"mandangle":[0.0373,0.6661,-0.0408,"L"],"eam":[0.0694,0.7287,-0.0741,"L"],"sella":[0.0777,0.763,-0.0825,"L"],"aboveeam":[0.0763,0.7753,-0.0801,"L"],"mastoid":[0.0632,0.7021,-0.1041,"L"]}},"shoulder":{"v":{"a":0,"p":0,"f":[-0.12,0.53,0],"zm":5},"pt":{"scj":[-0.0224,0.5672,-0.0567,"F"],"clavmid":[-0.088,0.5885,-0.0916,"F"],"acj":[-0.18,0.5795,-0.0825,"F"],"coracoid":[-0.1557,0.5351,-0.0479,"F"],"humhead":[-0.2116,0.5419,-0.0613,"F"],"axilla":[-0.1433,0.4654,-0.0211,"F"],"scapmed":[-0.047,0.4972,-0.2171,"B"]}},"arm":{"v":{"a":0,"p":0,"f":[-0.36,0.36,0],"zm":2.6},"pt":{"humhead":[-0.2116,0.5419,-0.0613,"F"],"hummid":[-0.2755,0.4754,-0.0866,"F"],"armdist":[-0.3363,0.41,-0.0811,"F"],"epilat":[-0.372,0.3823,-0.0886,"F"],"epimed":[-0.3269,0.361,-0.0708,"F"],"elbowmid":[-0.368,0.3624,-0.0633,"F"],"foreprox":[-0.3987,0.3353,-0.0327,"F"],"foremid":[-0.4278,0.2839,0.015,"F"],"wrist":[-0.4861,0.2185,0.1226,"F"]}},"hand":{"v":{"a":0,"p":0,"f":[-0.53,0.13,0],"zm":6.5},"pt":{"pip":[-0.5543,0.0874,0.2239,"F"],"thumbip":[-0.5186,0.1177,0.2393,"F"],"mcp1":[-0.5159,0.1351,0.2227,"F"],"mc1base":[-0.4991,0.1689,0.1594,"F"],"mc2head":[-0.5235,0.1188,0.2437,"F"],"mc3head":[-0.5493,0.0887,0.222,"F"],"mc5head":[-0.5568,0.1103,0.2024,"F"],"carpr":[-0.5083,0.1703,0.1781,"F"],"carpm":[-0.5159,0.1682,0.1884,"F"],"carpu":[-0.5285,0.1767,0.1717,"F"],"styr":[-0.4739,0.1798,0.1792,"F"],"stym":[-0.5025,0.186,0.164,"F"],"styu":[-0.5212,0.1939,0.1407,"F"]}},"leg":{"v":{"a":0,"p":0,"f":[0.12,-0.43,0],"zm":2.7},"pt":{"femmid":[0.1103,-0.205,-0.0285,"F"],"patella":[0.1186,-0.375,-0.1185,"F"],"kneeline":[0.1177,-0.405,-0.1203,"F"],"fibhead":[0.1535,-0.425,-0.0886,"F"],"tibmid":[0.1585,-0.6066,-0.0951,"F"]}},"foot":{"v":{"a":2.2707963267948967,"p":0.5,"f":[-0.2,-0.8,-0.05],"zm":4.2},"pt":{"mtp1":[-0.1803,-0.8439,0.0196,"T"],"mtp3":[-0.2007,-0.8477,0.0209,"T"],"midfoot":[-0.1941,-0.8103,-0.0459,"T"],"subtalar":[-0.2381,-0.852,-0.1177,"R"],"heel":[-0.2009,-0.842,-0.1892,"B"],"malmid":[-0.2002,-0.7916,-0.0714,"F"],"malled":[-0.1672,-0.8205,-0.1086,"L"],"mallat":[-0.2386,-0.822,-0.1148,"R"]}}};

/* ===== 3D zone picker (Clark Pos body mesh, loaded from clark-pos mesh.js) ===== */
/* view from the projection name: F=front (AP), B=back (PA: beam enters the back), L=side, OF/OB=oblique from front/back */
window.CLVW=function(pid){var p=null,D=window.CLD||[];for(var i=0;i<D.length;i++)if(D[i].id===pid){p=D[i];break}
 var n=((p&&p.n)||"")+" "+pid,lo=n.toLowerCase(),ob=/oblique/.test(lo),lat=/(^|[^a-z])lat([^a-z]|$)|lateral/.test(lo);
 var ap=/antero-posterior|(^|[^a-z])ap([^a-z]|$)|posterior oblique|fronto-occipital|frontal-occipital|towne/.test(lo);
 var pa=/postero-anterior|posterior\W+anterior|(^|[^a-z])pa([^a-z]|$)|anterior oblique|(^|[^a-z])(rao|lao)([^a-z]|$)|occipito|waters|caldwell|dorsi-?palmar/.test(lo);
 if(pid==="chest-apices")pa=true;
 if(lo.indexOf("posterior oblique")>-1)pa=false;
 var k;if(lat)k="L";else if(pa&&!ap)k=ob?"OB":"B";else k=ob?"OF":"F";
 return k};
window.CLVN={F:"منظر من قدّام (AP)",B:"منظر من ورا (PA): الشعاع بيدخل من الضهر",L:"منظر جانبي",OF:"منظر مائل من قدّام",OB:"منظر مائل من ورا (الشعاع بيدخل من الضهر)"};
(function(){
var G=null;
function geo(){if(G)return G;var M=window.CLM,raw=atob(M.b64||M.b),u8=new Uint8Array(raw.length);for(var i=0;i<raw.length;i++)u8[i]=raw.charCodeAt(i);
 var n=M.n,t=M.t,q=new Int16Array(u8.buffer,0,n*3),idx=new Uint16Array(u8.buffer.slice(n*7,n*7+t*6)),pos=new Float32Array(n*3),nor=new Float32Array(n*3);
 for(i=0;i<n*3;i++)pos[i]=q[i]*M.s;
 for(i=0;i<t;i++){var a=idx[i*3]*3,b=idx[i*3+1]*3,c=idx[i*3+2]*3,ux=pos[b]-pos[a],uy=pos[b+1]-pos[a+1],uz=pos[b+2]-pos[a+2],vx=pos[c]-pos[a],vy=pos[c+1]-pos[a+1],vz=pos[c+2]-pos[a+2],nx=uy*vz-uz*vy,ny=uz*vx-ux*vz,nz=ux*vy-uy*vx;
  [a,b,c].forEach(function(k){nor[k]+=nx;nor[k+1]+=ny;nor[k+2]+=nz})}
 for(i=0;i<n;i++){var l=Math.hypot(nor[i*3],nor[i*3+1],nor[i*3+2])||1;nor[i*3]/=l;nor[i*3+1]/=l;nor[i*3+2]/=l}
 G={n:n,t:t,pos:pos,nor:nor,idx:idx};return G}
/* hits of a line parallel to axis o (0=x,1=y,2=z) through the other two coordinates u,v (in axis order); sorted high to low, merged */
function hits(o,u,v,lim){var g=geo(),P=g.pos,I=g.idx,A=(o+1)%3,B=(o+2)%3,out=[];
 for(var i=0;i<g.t;i++){var a=I[i*3]*3,b=I[i*3+1]*3,c=I[i*3+2]*3,ax=P[a+A],ay=P[a+B],bx=P[b+A],by=P[b+B],cx=P[c+A],cy=P[c+B];
  var d=(by-cy)*(ax-cx)+(cx-bx)*(ay-cy);if(Math.abs(d)<1e-12)continue;var l1=((by-cy)*(u-cx)+(cx-bx)*(v-cy))/d,l2=((cy-ay)*(u-cx)+(ax-cx)*(v-cy))/d,l3=1-l1-l2;
  if(l1<0||l2<0||l3<0)continue;out.push(l1*P[a+o]+l2*P[b+o]+l3*P[c+o])}
 out.sort(function(x,y){return y-x});var m=[];out.forEach(function(h){if(!m.length||m[m.length-1]-h>.006)m.push(h)});return m}
function zh(x,y){return hits(2,x,y)}
function nearN(p){var g=geo(),P=g.pos,best=1e9,bi=0;for(var i=0;i<g.n;i++){var dx=P[i*3]-p[0],dy=P[i*3+1]-p[1],dz=P[i*3+2]-p[2],d=dx*dx+dy*dy+dz*dz;if(d<best){best=d;bi=i}}
 return[g.nor[bi*3],g.nor[bi*3+1],g.nor[bi*3+2]]}
var TORSO_K={chest:1,abdomen:1,pelvis:1,neck:1,shoulder:1,leg:1};var TORSO={chest:1,abdomen:1,pelvis:1,neck:1},LIMB={shoulder:1,arm:1,leg:1};
/* anchors of one zone point: [{p:[x,y,z],n:[nx,ny,nz]}] */
function anchors(key,pt,kind){var x=pt[0],y=pt[1],z=pt[2],tag=pt[3],out=[];
 var NR={F:[0,0,1],B:[0,0,-1],T:[0,1,0],R:[-1,0,0],L:[1,0,0]};function add(p,n){out.push({p:p,n:n||NR[tag]||nearN(p)})}
 if(TORSO[key]||LIMB[key]){var h=zh(x,y);
  if(h.length){var fi=0,bd=9;h.forEach(function(v,i){if(Math.abs(v-z)<bd){bd=Math.abs(v-z);fi=i}});
   if(tag==="B"){add([x,y,h[h.length-1]],[0,0,-1]);}
   else if(tag==="F"){var f=TORSO[key]?h[0]:(bd<.06?h[fi]:z);var fj=TORSO[key]?0:fi;add([x,y,f],[0,0,1]);var bk=TORSO[key]?(h.length>1?h[h.length-1]:undefined):h[fj+1];if(bk!==undefined&&f-bk<.5&&f-bk>.02)add([x,y,bk],[0,0,-1])}
   else add([x,y,z])}
  else add([x,y,z]);
  if(kind==="L"){var zf=out[0].p[2],zb=out.length>1?out[1].p[2]:zf-(LIMB[key]?.08:.18),zm=(zf+zb)/2;
   [1,-1].forEach(function(s){var hx=hits(0,y,zm).filter(function(v){return v*s>(TORSO[key]?.02:Math.abs(x)-.1)&&(TORSO[key]?true:Math.abs(v-x)<.2)});if(!hx.length)return;
    var xv=TORSO[key]?hx[s>0?hx.length-1:0]:hx[s>0?0:hx.length-1];
    if(TORSO[key]){var cand=hx.filter(function(v){return v*s>.02});cand.sort(function(a,b){return Math.abs(a)-Math.abs(b)});xv=cand[0]}
    if(xv!==undefined)add([xv,y,zm],[s,0,0])});if(LIMB[key]&&out.length&&out[out.length-1].n[0]===0)add([x,y,zm],[x<0?-1:1,0,0])}
 }else if(key==="head"&&Math.abs(x)<.03&&tag!=="L"){add([x,y,z])}
 else{add([x,y,z]);
  if(key==="head"&&Math.abs(x)<.035){var h2=zh(0,y);if(h2.length>1){add([0,y,h2[0]],[0,0,1]);add([0,y,h2[h2.length-1]],[0,0,-1])}}}
 return out}
function rotY(v,a){var c=Math.cos(a),s=Math.sin(a);return[v[0]*c+v[2]*s,v[1],-v[0]*s+v[2]*c]}
window.Z3W=function(key,pid){
 var Z=window.CLZ3&&CLZ3[key],sch=window.CLZS&&CLZS[key];if(!Z||!sch||!window.CLM||!window.CL3Z)return null;
 var kind=window.CLVW?CLVW(pid):"F";
 var wrap=document.createElement("div");wrap.className="zwrap z3w";wrap.style.position="relative";
 var st=null;try{st=CL3Z.create(wrap,{})}catch(e){st=null}if(!st)return null;
 if(!document.getElementById("z3css")){var sy=document.createElement("style");sy.id="z3css";sy.textContent=".z3w .zz{fill:rgba(129,140,248,.25);stroke:#c7d2fe;stroke-width:2;stroke-dasharray:4 3}.z3w .zz.ok{fill:rgba(52,211,153,.4);stroke:#34d399;stroke-dasharray:0}.z3w .zz.no{fill:rgba(251,113,133,.4);stroke:#fb7185;stroke-dasharray:0}.z3w .zz.sel{fill:rgba(34,211,238,.45);stroke:#22d3ee;stroke-dasharray:0;stroke-width:2.5}.z3w .zz.dim{opacity:.25}.z3w .zlb{font-size:11px}.z3w .vtag{position:absolute;right:10px;top:8px;background:rgba(11,16,32,.8);color:#e0e7ff;border:1px solid rgba(255,255,255,.25);border-radius:9px;padding:3px 9px;font-size:12px;pointer-events:none}";document.head.appendChild(sy)}
 var NS="http://www.w3.org/2000/svg",cv=st.canvas;cv.style.display="block";cv.style.margin="0 auto";wrap.appendChild(cv);
 var ov=document.createElementNS(NS,"svg");ov.setAttribute("class","z3o");ov.style.cssText="position:absolute;left:0;top:0;pointer-events:none;overflow:visible";wrap.appendChild(ov);
 var cs={},lb={},W=300,Hh=400,AN={};
 /* view */
 var v0=Z.v,fp=v0.p||0,ang=v0.a,keys=Object.keys(Z.pt),xs=0;keys.forEach(function(k){xs+=Z.pt[k][0]});var side=(xs/keys.length)<0?1:-1;
 var firstTag=Z.pt[keys[0]][3],spec=(key==="foot"||key==="hand");
 if(key==="foot"){if(kind==="L"){ang=(firstTag==="L")?-Math.PI/2:Math.PI/2;fp=0}}
 else if(key==="hand"){if(kind==="L"){ang=side*Math.PI/2;fp=0;v0={a:ang,p:0,f:v0.f,zm:4}}}
 else{var base=key==="head"?(kind==="L"||kind==="OF"||kind==="OB"?-Math.PI/2:0):0;
  if(kind==="F"){ang=0;fp=v0.p||0}else if(kind==="B"){ang=Math.PI;fp=0}else if(kind==="L"){ang=key==="head"?-Math.PI/2:(key==="arm"||key==="shoulder"?(side>0?Math.PI/2:-Math.PI/2):-Math.PI/2);fp=0}
  else if(kind==="OF"){ang=side*Math.PI/4;fp=0}else if(kind==="OB"){ang=Math.PI-side*Math.PI/4;fp=0}}
 var ff=v0.f;if(kind==="L"&&(TORSO_K[key]))ff=[v0.f[0],v0.f[1],-0.1];v0={a:ang,p:fp,f:ff,zm:v0.zm};
 keys.forEach(function(k){AN[k]=anchors(key,Z.pt[k],kind);var c=document.createElementNS(NS,"circle");c.setAttribute("class","zz");c.setAttribute("data-z",k);c.setAttribute("r","13");c.style.pointerEvents="all";ov.appendChild(c);cs[k]=[c];
  for(var j=1;j<AN[k].length;j++){var c2=c.cloneNode(false);ov.appendChild(c2);cs[k].push(c2)}});
 var rb=document.createElement("button");rb.textContent="\u21bb";rb.setAttribute("aria-label","لف المجسم");rb.style.cssText="position:absolute;left:14px;bottom:14px;width:42px;height:42px;border-radius:50%;border:1px solid rgba(255,255,255,.35);background:rgba(11,16,32,.75);color:#fff;font-size:22px;line-height:1";
 rb.onclick=function(){st.turnBy(Math.PI)};wrap.appendChild(rb);
 var vt=document.createElement("div");vt.className="vtag";vt.setAttribute("dir","rtl");vt.textContent=window.CLVN?CLVN[kind]:"";wrap.appendChild(vt);
 st.spin(false);st.view(v0);
 function vis(a){var an=st.angle(),sp=Math.sin(fp),cp=Math.cos(fp),cam=rotY([0,sp,cp],-an);return a.n[0]*cam[0]+a.n[1]*cam[1]+a.n[2]*cam[2]}
 st.onframe=function(){var ox=cv.offsetLeft,oy=cv.offsetTop;keys.forEach(function(k){var best=-9;AN[k].forEach(function(a,j){var pr=st.project(a.p),d=vis(a),c=cs[k][j],f=d>.35;c.setAttribute("cx",pr.x+ox);c.setAttribute("cy",pr.y+oy);c.style.display=f?"":"none";if(d>best){best=d;AN[k].top=a}a.pr=pr;a.f=f});
  var t=lb[k];if(t){var s=null;AN[k].forEach(function(a){if(a.f&&!s)s=a});if(s){t.setAttribute("x",Math.max(60,Math.min(W-60,s.pr.x+ox)));t.setAttribute("y",s.pr.y+oy-17);t.style.display=""}else t.style.display="none"}})};
 wrap.__z3=true;wrap.__kind=kind;wrap.__AN=AN;wrap.__ang=ang;
 wrap.__go=function(){var tries=0;(function size(){var w=wrap.clientWidth;if(!w&&tries++<30){return setTimeout(size,50)}
  W=Math.max(240,w-16);Hh=Math.round(Math.min(470,Math.max(320,window.innerHeight*.58)));st.size(W,Hh);ov.setAttribute("width",W);ov.setAttribute("height",Hh);
  ov.style.left="0";ov.style.top="0";rb.style.bottom="14px"})()};
 wrap.__lab=function(zs){var first=null;zs.forEach(function(zx){var z=sch.zones[zx],p=Z.pt[zx];if(!z||!p)return;if(!first)first=zx;
   var t=document.createElementNS(NS,"text");t.setAttribute("class","zlb");t.style.fontSize="11px";t.textContent=z.n;ov.appendChild(t);lb[zx]=t});
  if(first){var any=AN[first].some(function(a){return vis(a)>.35});if(!any)st.turnBy(Math.PI)}};
 return wrap};
})();
