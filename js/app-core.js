// ═══════════════════════════════════════════════════════════

// 题库：69题（问诊 60 + 望诊 4 + 闻诊 4 + 切诊 1）

// ═══════════════════════════════════════════════════════════

const Q_FULL = [

  // ════════════════════════════════════

  // 望诊（自评版 4题）

  // ════════════════════════════════════

  { m:'望诊', id:'WZ_TC_01', t:'您舌头的颜色接近哪种？', s:'对着镜子观察自然光下的舌色', rev:false, g:'望诊', o:[

    {v:1,l:'淡红（正常）'},{v:2,l:'淡白（偏白色）'},{v:3,l:'红（偏红色）'},{v:4,l:'绛红（深红色）'},{v:5,l:'紫暗（偏紫偏暗）'}

  ] },

  { m:'望诊', id:'WZ_TC_02', t:'您舌苔的厚薄程度？', s:'对着镜子伸出舌头观察苔层', rev:false, g:'望诊', o:[

    {v:1,l:'薄白苔（正常薄苔）'},{v:2,l:'白厚腻（厚而发白）'},{v:3,l:'黄腻（厚而发黄）'},{v:4,l:'少苔/无苔（光滑无苔）'},{v:5,l:'剥苔（有缺损区域）'}

  ] },

  { m:'望诊', id:'WZ_TS_01', t:'您舌体的大小和齿痕？', s:'伸出舌头看舌边缘是否有牙齿印', rev:false, g:'望诊', o:[

    {v:1,l:'大小适中、无齿痕'},{v:2,l:'偏胖大、有轻微齿痕'},{v:3,l:'胖大明显、齿痕深'},{v:4,l:'偏瘦小'},{v:5,l:'瘦小有裂纹'}

  ] },

  { m:'望诊', id:'WZ_FC_01', t:'您的面色（脸部肤色）？', s:'自然光下观察整个脸颊颜色', rev:false, g:'望诊', o:[

    {v:1,l:'红黄隐隐/明润（正常）'},{v:2,l:'萎黄/苍白'},{v:3,l:'潮红（两颧尤明显）'},{v:4,l:'晦暗/黧黑'},{v:5,l:'油光/满面通红'}

  ] },



  // ════════════════════════════════════

  // 闻诊（自评版 4题）

  // ════════════════════════════════════

  { m:'闻诊', id:'WM_OH_01', t:'您觉得自己的口气（口腔气味）怎么样？', s:'可呼口气到手掌闻一下', rev:false, g:'闻诊', o:[

    {v:1,l:'无明显气味（正常）'},{v:2,l:'轻微气味'},{v:3,l:'有口臭/异味'},{v:4,l:'有明显酸腐味'},{v:5,l:'腐臭味明显'}

  ] },

  { m:'闻诊', id:'WM_PH_01', t:'您感觉自己的呼吸声音？', s:'安静状态下感受', rev:false, g:'闻诊', o:[

    {v:1,l:'均匀调畅（正常）'},{v:2,l:'稍微气粗或气短'},{v:3,l:'呼吸急促/气粗有力'},{v:4,l:'呼吸微弱/气短声低'},{v:5,l:'喘促/气不得续'}

  ] },

  { m:'闻诊', id:'WM_SB_01', t:'您说话的声音？', s:'回忆自己日常说话音量', rev:false, g:'闻诊', o:[

    {v:1,l:'声音洪亮清晰（正常）'},{v:2,l:'声音偏低/中气不足'},{v:3,l:'声音低弱/说话费力'},{v:4,l:'声低断续/有气无力'},{v:5,l:'声音嘶哑/难出声'}

  ] },

  { m:'闻诊', id:'WM_BO_01', t:'您身体的气味（体味）？', s:'沐浴后或一天结束时感受', rev:false, g:'闻诊', o:[

    {v:1,l:'无明显体味（正常）'},{v:2,l:'有轻微体味'},{v:3,l:'体味偏重/有汗臭味'},{v:4,l:'有明显异味'},{v:5,l:'腥臭味/异味很重'}

  ] },



  // ════════════════════════════════════

  // 问诊（国标完整版60题 + 附加1题）

  // ════════════════════════════════════

  // — 平和质(8题, 6题*为平和质逆向计分) —

  { m:'问诊', id:'WQ_001', t:'您精力充沛吗？', s:'运动、进食、工作不易疲劳', rev:false, g:'问诊', o:[{v:1,l:'没有'},{v:2,l:'很少'},{v:3,l:'有时'},{v:4,l:'经常'},{v:5,l:'总是'}] },

  { m:'问诊', id:'WQ_002', t:'您容易疲乏吗？', s:'日常活动后感觉疲劳', rev:false, g:'问诊', o:[{v:1,l:'没有'},{v:2,l:'很少'},{v:3,l:'有时'},{v:4,l:'经常'},{v:5,l:'总是'}] },

  { m:'问诊', id:'WQ_003', t:'您说话时觉得气力不足、需要费力吗？', s:'不是问音量大小，而是说话是否吃力、懒得开口', rev:false, g:'问诊', o:[{v:1,l:'没有'},{v:2,l:'很少'},{v:3,l:'有时'},{v:4,l:'经常'},{v:5,l:'总是'}] },

  { m:'问诊', id:'WQ_004', t:'您感到闷闷不乐、情绪低沉吗？', s:'', rev:false, g:'问诊', o:[{v:1,l:'没有'},{v:2,l:'很少'},{v:3,l:'有时'},{v:4,l:'经常'},{v:5,l:'总是'}] },

  { m:'问诊', id:'WQ_005', t:'您比一般人耐受不了寒冷吗？', s:'冬天的寒冷、夏天的冷空调、电扇等', rev:false, g:'问诊', o:[{v:1,l:'没有'},{v:2,l:'很少'},{v:3,l:'有时'},{v:4,l:'经常'},{v:5,l:'总是'}] },

  { m:'问诊', id:'WQ_006', t:'您能适应外界自然和社会环境的变化吗？', s:'', rev:false, g:'问诊', o:[{v:1,l:'没有'},{v:2,l:'很少'},{v:3,l:'有时'},{v:4,l:'经常'},{v:5,l:'总是'}] },

  { m:'问诊', id:'WQ_007', t:'您容易失眠吗？', s:'入睡困难、易醒、多梦', rev:false, g:'问诊', o:[{v:1,l:'没有'},{v:2,l:'很少'},{v:3,l:'有时'},{v:4,l:'经常'},{v:5,l:'总是'}] },

  { m:'问诊', id:'WQ_008', t:'您容易忘事（健忘）吗？', s:'', rev:false, g:'问诊', o:[{v:1,l:'没有'},{v:2,l:'很少'},{v:3,l:'有时'},{v:4,l:'经常'},{v:5,l:'总是'}] },

  // — 气虚质(8题, 含疲乏WQ_002、声音WQ_003、感冒WQ_012、虚汗WQ_014) —

  { m:'问诊', id:'WQ_009', t:'您容易气短（呼吸短促，接不上气）吗？', s:'稍微活动就感觉气不够用', rev:false, g:'问诊', o:[{v:1,l:'没有'},{v:2,l:'很少'},{v:3,l:'有时'},{v:4,l:'经常'},{v:5,l:'总是'}] },

  { m:'问诊', id:'WQ_010', t:'您容易心慌吗？', s:'心跳不规律或感觉心跳很快', rev:false, g:'问诊', o:[{v:1,l:'没有'},{v:2,l:'很少'},{v:3,l:'有时'},{v:4,l:'经常'},{v:5,l:'总是'}] },

  { m:'问诊', id:'WQ_011', t:'您容易头晕或站起时眩晕吗？', s:'', rev:false, g:'问诊', o:[{v:1,l:'没有'},{v:2,l:'很少'},{v:3,l:'有时'},{v:4,l:'经常'},{v:5,l:'总是'}] },

  { m:'问诊', id:'WQ_012', t:'您比别人容易感冒吗？', s:'一年内反复感冒多次', rev:false, g:'问诊', o:[{v:1,l:'没有'},{v:2,l:'很少'},{v:3,l:'有时'},{v:4,l:'经常'},{v:5,l:'总是'}] },

  { m:'问诊', id:'WQ_013', t:'您喜欢安静、懒得说话吗？', s:'感觉说话费劲', rev:false, g:'问诊', o:[{v:1,l:'没有'},{v:2,l:'很少'},{v:3,l:'有时'},{v:4,l:'经常'},{v:5,l:'总是'}] },

  { m:'问诊', id:'WQ_014', t:'您活动量稍大就容易出虚汗吗？', s:'比常人出汗多，或不动也出汗', rev:false, g:'问诊', o:[{v:1,l:'没有'},{v:2,l:'很少'},{v:3,l:'有时'},{v:4,l:'经常'},{v:5,l:'总是'}] },

  // — 阳虚质(7题, 含怕冷WQ_005、感冒WQ_012) —

  { m:'问诊', id:'WQ_015', t:'您手脚发凉吗？', s:'', rev:false, g:'问诊', o:[{v:1,l:'没有'},{v:2,l:'很少'},{v:3,l:'有时'},{v:4,l:'经常'},{v:5,l:'总是'}] },

  { m:'问诊', id:'WQ_016', t:'您胃脘部、背部或腰膝部感觉怕冷吗？', s:'', rev:false, g:'问诊', o:[{v:1,l:'没有'},{v:2,l:'很少'},{v:3,l:'有时'},{v:4,l:'经常'},{v:5,l:'总是'}] },

  { m:'问诊', id:'WQ_017', t:'您感到怕冷、衣服比别人穿得多吗？', s:'', rev:false, g:'问诊', o:[{v:1,l:'没有'},{v:2,l:'很少'},{v:3,l:'有时'},{v:4,l:'经常'},{v:5,l:'总是'}] },

  { m:'问诊', id:'WQ_018', t:'您吃（喝）凉的东西会感到不舒服或者怕吃（喝）凉的吗？', s:'', rev:false, g:'问诊', o:[{v:1,l:'没有'},{v:2,l:'很少'},{v:3,l:'有时'},{v:4,l:'经常'},{v:5,l:'总是'}] },

  { m:'问诊', id:'WQ_019', t:'您受凉或吃（喝）凉的东西后，容易腹泻、拉肚子吗？', s:'', rev:false, g:'问诊', o:[{v:1,l:'没有'},{v:2,l:'很少'},{v:3,l:'有时'},{v:4,l:'经常'},{v:5,l:'总是'}] },

  // — 阴虚质(8题, 含虚汗WQ_014) —

  { m:'问诊', id:'WQ_020', t:'您感到手脚心发热吗？', s:'', rev:false, g:'问诊', o:[{v:1,l:'没有'},{v:2,l:'很少'},{v:3,l:'有时'},{v:4,l:'经常'},{v:5,l:'总是'}] },

  { m:'问诊', id:'WQ_021', t:'您感觉身体、脸上发热吗？', s:'', rev:false, g:'问诊', o:[{v:1,l:'没有'},{v:2,l:'很少'},{v:3,l:'有时'},{v:4,l:'经常'},{v:5,l:'总是'}] },

  { m:'问诊', id:'WQ_022', t:'您皮肤或口唇干吗？', s:'', rev:false, g:'问诊', o:[{v:1,l:'没有'},{v:2,l:'很少'},{v:3,l:'有时'},{v:4,l:'经常'},{v:5,l:'总是'}] },

  { m:'问诊', id:'WQ_023', t:'您口唇的颜色比一般人红吗？', s:'', rev:false, g:'问诊', o:[{v:1,l:'没有'},{v:2,l:'很少'},{v:3,l:'有时'},{v:4,l:'经常'},{v:5,l:'总是'}] },

  { m:'问诊', id:'WQ_024', t:'您容易便秘或大便干燥吗？', s:'羊屎状、排便费力', rev:false, g:'问诊', o:[{v:1,l:'没有'},{v:2,l:'很少'},{v:3,l:'有时'},{v:4,l:'经常'},{v:5,l:'总是'}] },

  { m:'问诊', id:'WQ_025', t:'您面部两颧潮红或偏红吗？', s:'', rev:false, g:'问诊', o:[{v:1,l:'没有'},{v:2,l:'很少'},{v:3,l:'有时'},{v:4,l:'经常'},{v:5,l:'总是'}] },

  { m:'问诊', id:'WQ_026', t:'您感到眼睛干涩吗？', s:'', rev:false, g:'问诊', o:[{v:1,l:'没有'},{v:2,l:'很少'},{v:3,l:'有时'},{v:4,l:'经常'},{v:5,l:'总是'}] },

  // — 痰湿质(8题) —

  { m:'问诊', id:'WQ_027', t:'您感到胸闷或腹部胀满吗？', s:'', rev:false, g:'问诊', o:[{v:1,l:'没有'},{v:2,l:'很少'},{v:3,l:'有时'},{v:4,l:'经常'},{v:5,l:'总是'}] },

  { m:'问诊', id:'WQ_028', t:'您感到身体沉重不轻松或不爽快吗？', s:'', rev:false, g:'问诊', o:[{v:1,l:'没有'},{v:2,l:'很少'},{v:3,l:'有时'},{v:4,l:'经常'},{v:5,l:'总是'}] },

  { m:'问诊', id:'WQ_029', t:'您腹部胀满松软吗？', s:'腹部脂肪厚、软塌', rev:false, g:'问诊', o:[{v:1,l:'没有'},{v:2,l:'很少'},{v:3,l:'有时'},{v:4,l:'经常'},{v:5,l:'总是'}] },

  { m:'问诊', id:'WQ_030', t:'您有额部油脂分泌多的现象吗？', s:'', rev:false, g:'问诊', o:[{v:1,l:'没有'},{v:2,l:'很少'},{v:3,l:'有时'},{v:4,l:'经常'},{v:5,l:'总是'}] },

  { m:'问诊', id:'WQ_031', t:'您上眼睑比别人肿吗？', s:'上眼睑有轻微隆起现象', rev:false, g:'问诊', o:[{v:1,l:'没有'},{v:2,l:'很少'},{v:3,l:'有时'},{v:4,l:'经常'},{v:5,l:'总是'}] },

  { m:'问诊', id:'WQ_032', t:'您嘴里有黏黏的感觉吗？', s:'', rev:false, g:'问诊', o:[{v:1,l:'没有'},{v:2,l:'很少'},{v:3,l:'有时'},{v:4,l:'经常'},{v:5,l:'总是'}] },

  { m:'问诊', id:'WQ_033', t:'您平时痰多，特别是感到咽喉部总有痰堵着吗？', s:'', rev:false, g:'问诊', o:[{v:1,l:'没有'},{v:2,l:'很少'},{v:3,l:'有时'},{v:4,l:'经常'},{v:5,l:'总是'}] },

  { m:'问诊', id:'WQ_034', t:'您舌苔有黏腻不爽的感觉吗？', s:'厚薄已由望诊判定，此处只问是否黏腻', rev:false, g:'问诊', o:[{v:1,l:'没有'},{v:2,l:'很少'},{v:3,l:'有时'},{v:4,l:'经常'},{v:5,l:'总是'}] },

  // — 湿热质(7题, 分性别) —

  { m:'问诊', id:'WQ_035', t:'您面部或鼻部有油腻感或者油光发亮吗？', s:'', rev:false, g:'问诊', o:[{v:1,l:'没有'},{v:2,l:'很少'},{v:3,l:'有时'},{v:4,l:'经常'},{v:5,l:'总是'}] },

  { m:'问诊', id:'WQ_036', t:'您脸上容易生痤疮或皮肤容易生疮疖吗？', s:'', rev:false, g:'问诊', o:[{v:1,l:'没有'},{v:2,l:'很少'},{v:3,l:'有时'},{v:4,l:'经常'},{v:5,l:'总是'}] },

  { m:'问诊', id:'WQ_037', t:'您感到口苦或嘴里有异味吗？', s:'', rev:false, g:'问诊', o:[{v:1,l:'没有'},{v:2,l:'很少'},{v:3,l:'有时'},{v:4,l:'经常'},{v:5,l:'总是'}] },

  { m:'问诊', id:'WQ_038', t:'您大便黏滞不爽、有解不尽的感觉吗？', s:'马桶冲不干净', rev:false, g:'问诊', o:[{v:1,l:'没有'},{v:2,l:'很少'},{v:3,l:'有时'},{v:4,l:'经常'},{v:5,l:'总是'}] },

  { m:'问诊', id:'WQ_039', t:'您小便时尿道有发热感、尿色浓（深）吗？', s:'', rev:false, g:'问诊', o:[{v:1,l:'没有'},{v:2,l:'很少'},{v:3,l:'有时'},{v:4,l:'经常'},{v:5,l:'总是'}] },

  { m:'问诊', id:'WQ_040', t:'您带下色黄（白带颜色发黄）吗？（限女性回答）', s:'', rev:false, g:'问诊', o:[{v:1,l:'没有'},{v:2,l:'很少'},{v:3,l:'有时'},{v:4,l:'经常'},{v:5,l:'总是'}] },

  { m:'问诊', id:'WQ_041', t:'您的阴囊潮湿吗？（限男性回答）', s:'', rev:false, g:'问诊', o:[{v:1,l:'没有'},{v:2,l:'很少'},{v:3,l:'有时'},{v:4,l:'经常'},{v:5,l:'总是'}] },

  // — 血瘀质(7题, 含健忘WQ_008) —

  { m:'问诊', id:'WQ_042', t:'您的皮肤在不知不觉中会出现青紫瘀斑（皮下出血）吗？', s:'无外伤情况下', rev:false, g:'问诊', o:[{v:1,l:'没有'},{v:2,l:'很少'},{v:3,l:'有时'},{v:4,l:'经常'},{v:5,l:'总是'}] },

  { m:'问诊', id:'WQ_043', t:'您的两颧部有细微红丝（毛细血管扩张）吗？', s:'', rev:false, g:'问诊', o:[{v:1,l:'没有'},{v:2,l:'很少'},{v:3,l:'有时'},{v:4,l:'经常'},{v:5,l:'总是'}] },

  { m:'问诊', id:'WQ_044', t:'您身体上有疼痛吗？', s:'刺痛或固定位置的疼痛', rev:false, g:'问诊', o:[{v:1,l:'没有'},{v:2,l:'很少'},{v:3,l:'有时'},{v:4,l:'经常'},{v:5,l:'总是'}] },

  { m:'问诊', id:'WQ_045', t:'您面部容易出现褐色斑点吗？', s:'整体肤色已由望诊判定，此处只问色斑', rev:false, g:'问诊', o:[{v:1,l:'没有'},{v:2,l:'很少'},{v:3,l:'有时'},{v:4,l:'经常'},{v:5,l:'总是'}] },

  { m:'问诊', id:'WQ_046', t:'您容易出现黑眼圈吗？', s:'', rev:false, g:'问诊', o:[{v:1,l:'没有'},{v:2,l:'很少'},{v:3,l:'有时'},{v:4,l:'经常'},{v:5,l:'总是'}] },

  { m:'问诊', id:'WQ_047', t:'您口唇颜色偏黯吗？', s:'', rev:false, g:'问诊', o:[{v:1,l:'没有'},{v:2,l:'很少'},{v:3,l:'有时'},{v:4,l:'经常'},{v:5,l:'总是'}] },

  // — 气郁质(7题, 含闷闷不乐WQ_004) —

  { m:'问诊', id:'WQ_048', t:'您精神紧张、焦虑不安吗？', s:'', rev:false, g:'问诊', o:[{v:1,l:'没有'},{v:2,l:'很少'},{v:3,l:'有时'},{v:4,l:'经常'},{v:5,l:'总是'}] },

  { m:'问诊', id:'WQ_049', t:'您多愁善感、感情脆弱吗？', s:'', rev:false, g:'问诊', o:[{v:1,l:'没有'},{v:2,l:'很少'},{v:3,l:'有时'},{v:4,l:'经常'},{v:5,l:'总是'}] },

  { m:'问诊', id:'WQ_050', t:'您容易感到害怕或受到惊吓吗？', s:'', rev:false, g:'问诊', o:[{v:1,l:'没有'},{v:2,l:'很少'},{v:3,l:'有时'},{v:4,l:'经常'},{v:5,l:'总是'}] },

  { m:'问诊', id:'WQ_051', t:'您胁肋部或乳房胀痛吗？', s:'', rev:false, g:'问诊', o:[{v:1,l:'没有'},{v:2,l:'很少'},{v:3,l:'有时'},{v:4,l:'经常'},{v:5,l:'总是'}] },

  { m:'问诊', id:'WQ_052', t:'您无缘无故叹气吗？', s:'', rev:false, g:'问诊', o:[{v:1,l:'没有'},{v:2,l:'很少'},{v:3,l:'有时'},{v:4,l:'经常'},{v:5,l:'总是'}] },

  { m:'问诊', id:'WQ_053', t:'您咽喉部有异物感，且吐之不出、咽之不下吗？', s:'梅核气', rev:false, g:'问诊', o:[{v:1,l:'没有'},{v:2,l:'很少'},{v:3,l:'有时'},{v:4,l:'经常'},{v:5,l:'总是'}] },

  // — 特禀质(7题+附加) —

  { m:'问诊', id:'WQ_054', t:'您没有感冒也会打喷嚏吗？', s:'', rev:false, g:'问诊', o:[{v:1,l:'没有'},{v:2,l:'很少'},{v:3,l:'有时'},{v:4,l:'经常'},{v:5,l:'总是'}] },

  { m:'问诊', id:'WQ_055', t:'您没有感冒也会鼻塞、流鼻涕吗？', s:'', rev:false, g:'问诊', o:[{v:1,l:'没有'},{v:2,l:'很少'},{v:3,l:'有时'},{v:4,l:'经常'},{v:5,l:'总是'}] },

  { m:'问诊', id:'WQ_056', t:'您有因季节变化、温度变化或异味等原因而咳喘的现象吗？', s:'', rev:false, g:'问诊', o:[{v:1,l:'没有'},{v:2,l:'很少'},{v:3,l:'有时'},{v:4,l:'经常'},{v:5,l:'总是'}] },

  { m:'问诊', id:'WQ_057', t:'您容易过敏吗？', s:'药物、食物、气味、花粉、季节交替时等', rev:false, g:'问诊', o:[{v:1,l:'没有'},{v:2,l:'很少'},{v:3,l:'有时'},{v:4,l:'经常'},{v:5,l:'总是'}] },

  { m:'问诊', id:'WQ_058', t:'您的皮肤起荨麻疹（风团、风疹块、风疙瘩）吗？', s:'', rev:false, g:'问诊', o:[{v:1,l:'没有'},{v:2,l:'很少'},{v:3,l:'有时'},{v:4,l:'经常'},{v:5,l:'总是'}] },

  { m:'问诊', id:'WQ_059', t:'您的皮肤因过敏出现过紫癜（紫红色瘀点、瘀斑）吗？', s:'', rev:false, g:'问诊', o:[{v:1,l:'没有'},{v:2,l:'很少'},{v:3,l:'有时'},{v:4,l:'经常'},{v:5,l:'总是'}] },

  { m:'问诊', id:'WQ_060', t:'您的皮肤一抓就红，并出现抓痕吗？', s:'', rev:false, g:'问诊', o:[{v:1,l:'没有'},{v:2,l:'很少'},{v:3,l:'有时'},{v:4,l:'经常'},{v:5,l:'总是'}] },

  { m:'问诊', id:'WQ_061', t:'您的家人（父母/兄弟姐妹）有过敏性疾病史吗？', s:'', rev:false, g:'问诊', o:[{v:1,l:'无'},{v:2,l:'有1人'},{v:3,l:'有2人'},{v:4,l:'有3人'},{v:5,l:'3人以上'}] },



  // ════════════════════════════════════

  // 切诊（自评版 1题）

  // ════════════════════════════════════

  { m:'切诊', id:'CX_PULSE', t:'请选择最符合您自身脉象的选项（如有不确定，请选\u201c跳过\u201d）', s:'若您无法自行判断脉象，建议跳过此模块，仅依靠前三大模块（问/望/闻）即可获得参考报告。', rev:false, g:'切诊', o:[

    {v:1, l:'浮脉', pulse:'WQ_P_01', desc:'轻触即得，跳动有力但位置偏浅，重按减弱'},

    {v:2, l:'沉脉', pulse:'WQ_P_02', desc:'需用力按压至骨节上方才能触及脉搏'},

    {v:3, l:'迟脉', pulse:'WQ_P_03', desc:'脉搏跳动缓慢，每分钟少于60次'},

    {v:4, l:'数脉', pulse:'WQ_P_04', desc:'脉搏跳动快速，每分钟超过90次'},

    {v:5, l:'细脉', pulse:'WQ_P_05', desc:'脉搏细如丝线，指下感觉细小虚弱'},

    {v:6, l:'滑脉', pulse:'WQ_P_06', desc:'脉搏如珠滚动，圆滑流利，节律均匀'},

    {v:7, l:'涩脉', pulse:'WQ_P_07', desc:'脉搏往来艰涩，不流利，时有一止'},

    {v:0, l:'不确定/跳过', pulse:'WQ_P_00', desc:'您没有脉诊基础，跳过此项'},

  ] }

];

// ═══ 快速版题库：25 题 MECE（每道题只归一个体质，体质归属零重叠）═══
// 来源：主工作区 03_项目/workspace/index.html（2026-07 MECE 重构产物）
const Q_LITE = [
// ── 望诊 4题 ──
  { m:'望诊', id:'WZ_TC_01', t:'您的舌体底色是？',s:'不看舌苔，只看舌头本身的颜色', rev:false, g:'望诊', o:[{v:1,l:'淡红润泽（正常）'},{v:2,l:'淡白'},{v:3,l:'红'},{v:4,l:'鲜红'},{v:5,l:'暗红/紫暗'}] },
  { m:'望诊', id:'WZ_TC_02', t:'您的舌苔特征是？',s:'舌苔的颜色与质地', rev:false, g:'望诊', o:[{v:1,l:'薄白苔（正常）'},{v:2,l:'白厚苔'},{v:3,l:'黄苔'},{v:4,l:'黄腻苔'},{v:5,l:'少苔/无苔'}] },
  { m:'望诊', id:'WZ_TS_01', t:'您的舌形是？',s:'舌体的轮廓形态', rev:false, g:'望诊', o:[{v:1,l:'大小厚薄适中（正常）'},{v:2,l:'舌体胖大/齿痕'},{v:3,l:'舌体瘦薄'},{v:4,l:'舌面裂纹'},{v:5,l:'瘀点/瘀斑'}] },
  { m:'望诊', id:'WZ_FC_01', t:'您的面色是？',s:'面部整体气色', rev:false, g:'望诊', o:[{v:1,l:'红润有光泽（正常）'},{v:2,l:'苍白/萎黄'},{v:3,l:'潮红/颧红'},{v:4,l:'晦暗/黧黑'},{v:5,l:'面垢（油腻暗沉）'}] },
  // ── 闻诊 4题 ──
  { m:'闻诊', id:'WM_OH_01', t:'您的口腔/口气特征是？','s':'', rev:false, g:'闻诊', o:[{v:1,l:'无明显异味'},{v:2,l:'轻微腐臭'},{v:3,l:'酸腐味'},{v:4,l:'腥臭味'},{v:5,l:'浓重秽臭'}] },
  { m:'闻诊', id:'WM_PH_01', t:'您的痰音/喉音特征是？','s':'', rev:false, g:'闻诊', o:[{v:1,l:'无异常'},{v:2,l:'偶尔清嗓'},{v:3,l:'痰多音重'},{v:4,l:'声音沙哑/嘶哑'},{v:5,l:'咽喉干燥刺痛'}] },
  { m:'闻诊', id:'WM_SB_01', t:'您说话时的气息状态是？','s':'', rev:false, g:'闻诊', o:[{v:1,l:'气息平稳清晰'},{v:2,l:'气短懒言'},{v:3,l:'声音低弱'},{v:4,l:'语速快急躁'},{v:5,l:'叹息/善太息'}] },
  { m:'闻诊', id:'WM_BO_01', t:'您的身体异常体味是？','s':'', rev:false, g:'闻诊', o:[{v:1,l:'无明显体味'},{v:2,l:'轻微汗味'},{v:3,l:'汗味重/黏腻'},{v:4,l:'特殊腥臊味'},{v:5,l:'浓重异味'}] },
  // ── 问诊 25题 ──
  // 平和质(4题): WQ_001反向, WQ_002~004正向
  { m:'问诊', id:'WQ_001', t:'您精力充沛吗？',   s:'（运动、进食、工作不易疲劳）', rev:true,  g:'平和质', o:[{v:1,l:'从不'},{v:2,l:'偶尔'},{v:3,l:'有时'},{v:4,l:'经常'},{v:5,l:'总是'}] },
  { m:'问诊', id:'WQ_002', t:'您容易疲乏或气短、心慌吗？','s':'', rev:false, g:'平和质', o:[{v:1,l:'从不'},{v:2,l:'偶尔'},{v:3,l:'有时'},{v:4,l:'经常'},{v:5,l:'总是'}] },
  { m:'问诊', id:'WQ_003', t:'您说话声音低弱无力吗？',   s:'', rev:false, g:'平和质', o:[{v:1,l:'从不'},{v:2,l:'偶尔'},{v:3,l:'有时'},{v:4,l:'经常'},{v:5,l:'总是'}] },
  { m:'问诊', id:'WQ_004', t:'您容易患感冒、发热、咳嗽等外感疾病吗？','s':'', rev:false, g:'平和质', o:[{v:1,l:'从不'},{v:2,l:'偶尔'},{v:3,l:'有时'},{v:4,l:'经常'},{v:5,l:'总是'}] },
  // 气虚质(3题)
  { m:'问诊', id:'WQ_005', t:'您容易疲乏、气短、心慌或呼吸短促吗？','s':'', rev:false, g:'气虚质', o:[{v:1,l:'从不'},{v:2,l:'偶尔'},{v:3,l:'有时'},{v:4,l:'经常'},{v:5,l:'总是'}] },
  { m:'问诊', id:'WQ_006', t:'您容易头晕或站起时眼前发黑吗？','s':'', rev:false, g:'气虚质', o:[{v:1,l:'从不'},{v:2,l:'偶尔'},{v:3,l:'有时'},{v:4,l:'经常'},{v:5,l:'总是'}] },
  { m:'问诊', id:'WQ_007', t:'您容易出虚汗吗？',s:'比常人汗多，或不动也出汗', rev:false, g:'气虚质', o:[{v:1,l:'从不'},{v:2,l:'偶尔'},{v:3,l:'有时'},{v:4,l:'经常'},{v:5,l:'总是'}] },
  // 阳虚质(3题)
  { m:'问诊', id:'WQ_008', t:'您手脚、腹部、背部或腰膝常年怕冷吗？','s':'', rev:false, g:'阳虚质', o:[{v:1,l:'从不'},{v:2,l:'偶尔'},{v:3,l:'有时'},{v:4,l:'经常'},{v:5,l:'总是'}] },
  { m:'问诊', id:'WQ_009', t:'您比常人更怕冷、喜暖吗？',s:'穿衣/室温偏好明显偏高', rev:false, g:'阳虚质', o:[{v:1,l:'从不'},{v:2,l:'偶尔'},{v:3,l:'有时'},{v:4,l:'经常'},{v:5,l:'总是'}] },
  { m:'问诊', id:'WQ_010', t:'您受凉或进食生冷时容易胃痛、腹泻吗？','s':'', rev:false, g:'阳虚质', o:[{v:1,l:'从不'},{v:2,l:'偶尔'},{v:3,l:'有时'},{v:4,l:'经常'},{v:5,l:'总是'}] },
  // 阴虚质(3题)
  { m:'问诊', id:'WQ_011', t:'您感到口干舌燥、咽干、想喝凉水吗？','s':'', rev:false, g:'阴虚质', o:[{v:1,l:'从不'},{v:2,l:'偶尔'},{v:3,l:'有时'},{v:4,l:'经常'},{v:5,l:'总是'}] },
  { m:'问诊', id:'WQ_012', t:'您感到手心、脚心或胸口发热吗？',s:'自己感觉到热，他人手触不热', rev:false, g:'阴虚质', o:[{v:1,l:'从不'},{v:2,l:'偶尔'},{v:3,l:'有时'},{v:4,l:'经常'},{v:5,l:'总是'}] },
  { m:'问诊', id:'WQ_013', t:'您大便干燥或容易失眠吗？',s:'羊屎状、排便费力', rev:false, g:'阴虚质', o:[{v:1,l:'从不'},{v:2,l:'偶尔'},{v:3,l:'有时'},{v:4,l:'经常'},{v:5,l:'总是'}] },
  // 痰湿质(3题)
  { m:'问诊', id:'WQ_014', t:'您感觉身体沉重、昏沉、容易疲倦、胸闷吗？','s':'', rev:false, g:'痰湿质', o:[{v:1,l:'从不'},{v:2,l:'偶尔'},{v:3,l:'有时'},{v:4,l:'经常'},{v:5,l:'总是'}] },
  { m:'问诊', id:'WQ_015', t:'您腹部肥满松软或体重超标吗？',s:'腹部脂肪厚、软塌', rev:false, g:'痰湿质', o:[{v:1,l:'从不'},{v:2,l:'偶尔'},{v:3,l:'有时'},{v:4,l:'经常'},{v:5,l:'总是'}] },
  { m:'问诊', id:'WQ_016', t:'您嘴里黏腻、痰多、舌苔厚腻吗？',s:'自己可观察到', rev:false, g:'痰湿质', o:[{v:1,l:'从不'},{v:2,l:'偶尔'},{v:3,l:'有时'},{v:4,l:'经常'},{v:5,l:'总是'}] },
  // 湿热质(3题)
  { m:'问诊', id:'WQ_017', t:'您面部或鼻尖容易出油、发亮吗？',s:'或皮肤容易长痘、疮疡', rev:false, g:'湿热质', o:[{v:1,l:'从不'},{v:2,l:'偶尔'},{v:3,l:'有时'},{v:4,l:'经常'},{v:5,l:'总是'}] },
  { m:'问诊', id:'WQ_018', t:'您口苦或口中有异味吗？',s:'苦味、黏腻感', rev:false, g:'湿热质', o:[{v:1,l:'从不'},{v:2,l:'偶尔'},{v:3,l:'有时'},{v:4,l:'经常'},{v:5,l:'总是'}] },
  { m:'问诊', id:'WQ_019', t:'您大便黏滞吗？',s:'马桶冲不干净，或有解不净感', rev:false, g:'湿热质', o:[{v:1,l:'从不'},{v:2,l:'偶尔'},{v:3,l:'有时'},{v:4,l:'经常'},{v:5,l:'总是'}] },
  // 血瘀质(2题)
  { m:'问诊', id:'WQ_020', t:'您的皮肤会出现青紫瘀斑或固定位置刺痛吗？',s:'无外伤情况下', rev:false, g:'血瘀质', o:[{v:1,l:'从不'},{v:2,l:'偶尔'},{v:3,l:'有时'},{v:4,l:'经常'},{v:5,l:'总是'}] },
  { m:'问诊', id:'WQ_021', t:'您面色晦暗、口唇颜色暗紫或舌下静脉曲张吗？','s':'', rev:false, g:'血瘀质', o:[{v:1,l:'从不'},{v:2,l:'偶尔'},{v:3,l:'有时'},{v:4,l:'经常'},{v:5,l:'总是'}] },
  // 气郁质(2题)
  { m:'问诊', id:'WQ_022', t:'您常感到情绪低落、焦虑、紧张、忧郁或容易生闷气吗？','s':'', rev:false, g:'气郁质', o:[{v:1,l:'从不'},{v:2,l:'偶尔'},{v:3,l:'有时'},{v:4,l:'经常'},{v:5,l:'总是'}] },
  { m:'问诊', id:'WQ_023', t:'您常感到胁肋部胀痛或不舒，或咽部有异物感吗？',s:'梅核气', rev:false, g:'气郁质', o:[{v:1,l:'从不'},{v:2,l:'偶尔'},{v:3,l:'有时'},{v:4,l:'经常'},{v:5,l:'总是'}] },
  // 特禀质(2题)
  { m:'问诊', id:'WQ_024', t:'您容易过敏吗？',s:'鼻炎、哮喘、皮疹、荨麻疹、药物/食物过敏等', rev:false, g:'特禀质', o:[{v:1,l:'从不'},{v:2,l:'偶尔'},{v:3,l:'有时'},{v:4,l:'经常'},{v:5,l:'总是'}] },
  { m:'问诊', id:'WQ_025', t:'您的家人（父母/兄弟姐妹）有过敏性疾病史吗？','s':'', rev:false, g:'特禀质', o:[{v:1,l:'无'},{v:2,l:'有1人'},{v:3,l:'有2人'},{v:4,l:'有3人'},{v:5,l:'3人以上'}] },
  // ── 切诊 1题(7脉+跳过) ──
  { m:'切诊', id:'CX_PULSE', t:'请选择最符合您自身脉象的选项（如有不确定，请选"跳过"）', s:'若您无法自行判断脉象，建议跳过此模块，仅依靠前三大模块（问/望/闻）即可获得参考报告。', rev:false, g:'切诊', o:[
    {v:1, l:'浮脉', pulse:'WQ_P_01', desc:'轻触即得，跳动有力但位置偏浅，重按减弱'},
    {v:2, l:'沉脉', pulse:'WQ_P_02', desc:'需用力按压至骨节上方才能触及脉搏'},
    {v:3, l:'迟脉', pulse:'WQ_P_03', desc:'脉搏跳动缓慢，每分钟少于60次'},
    {v:4, l:'数脉', pulse:'WQ_P_04', desc:'脉搏跳动快速，每分钟超过90次'},
    {v:5, l:'细脉', pulse:'WQ_P_05', desc:'脉搏细如丝线，指下感觉细小虚弱'},
    {v:6, l:'滑脉', pulse:'WQ_P_06', desc:'脉搏如珠滚动，圆滑流利，节律均匀'},
    {v:7, l:'涩脉', pulse:'WQ_P_07', desc:'脉搏往来艰涩，不流利，时有一止'},
    {v:0, l:'不确定/跳过', pulse:'WQ_P_00', desc:'您没有脉诊基础，跳过此项'},
  ] },
];



// ═══════════════════════════════════════════════════════════

// 配置

// ═══════════════════════════════════════════════════════════

const GC_FULL = { // Group Config

  '平和质':{ids:['WQ_001','WQ_002','WQ_003','WQ_004','WQ_005','WQ_006','WQ_007','WQ_008'],type:'ph',n:8,

    rev:['WQ_002','WQ_003','WQ_004','WQ_005','WQ_007','WQ_008']},

  '气虚质':{ids:['WQ_002','WQ_003','WQ_009','WQ_010','WQ_011','WQ_012','WQ_013','WQ_014'],type:'pp',n:8},

  '阳虚质':{ids:['WQ_005','WQ_012','WQ_015','WQ_016','WQ_017','WQ_018','WQ_019'],type:'pp',n:7},

  '阴虚质':{ids:['WQ_014','WQ_020','WQ_021','WQ_022','WQ_023','WQ_024','WQ_025','WQ_026'],type:'pp',n:8},

  '痰湿质':{ids:['WQ_027','WQ_028','WQ_029','WQ_030','WQ_031','WQ_032','WQ_033','WQ_034'],type:'pp',n:8},

  '湿热质':{ids:['WQ_035','WQ_036','WQ_037','WQ_038','WQ_039','WQ_040','WQ_041'],type:'pp',n:7},

  '血瘀质':{ids:['WQ_008','WQ_042','WQ_043','WQ_044','WQ_045','WQ_046','WQ_047'],type:'pp',n:7},

  '气郁质':{ids:['WQ_004','WQ_048','WQ_049','WQ_050','WQ_051','WQ_052','WQ_053'],type:'pp',n:7},

  '特禀质':{ids:['WQ_054','WQ_055','WQ_056','WQ_057','WQ_058','WQ_059','WQ_060','WQ_061'],type:'pp',n:8},

};

// ═══ 快速版计分配置：一题一体质，无跨体质复用 ═══
const GC_LITE = { // Group Config
  '平和质':{ids:['WQ_001','WQ_002','WQ_003','WQ_004'],type:'ph',n:4},
  '气虚质':{ids:['WQ_005','WQ_006','WQ_007'],type:'pp',n:3},
  '阳虚质':{ids:['WQ_008','WQ_009','WQ_010'],type:'pp',n:3},
  '阴虚质':{ids:['WQ_011','WQ_012','WQ_013'],type:'pp',n:3},
  '痰湿质':{ids:['WQ_014','WQ_015','WQ_016'],type:'pp',n:3},
  '湿热质':{ids:['WQ_017','WQ_018','WQ_019'],type:'pp',n:3},
  '血瘀质':{ids:['WQ_020','WQ_021'],type:'pp',n:2},
  '气郁质':{ids:['WQ_022','WQ_023'],type:'pp',n:2},
  '特禀质':{ids:['WQ_024','WQ_025'],type:'pp',n:2},
};



// 望闻切修正规则

const MOD_FULL = {

  'WZ_TC_01': {2:{'气虚质':2,'阳虚质':2}, 3:{'阴虚质':1}, 4:{'阴虚质':2}, 5:{'血瘀质':2}},

  'WZ_TC_02': {2:{'痰湿质':2}, 3:{'湿热质':2}, 4:{'湿热质':3,'痰湿质':1}, 5:{'阴虚质':2}},

  'WZ_TS_01': {2:{'气虚质':2,'痰湿质':1}, 3:{'阴虚质':2}, 4:{'阴虚质':1}, 5:{'血瘀质':2}},

  'WZ_FC_01': {2:{'气虚质':1}, 3:{'阴虚质':1}, 4:{'血瘀质':1}, 5:{'湿热质':2}},

  'WM_OH_01': {3:{'湿热质':1}, 4:{'痰湿质':1}, 5:{'湿热质':2}},

  'WM_PH_01': {3:{'痰湿质':1}, 4:{'阴虚质':1}, 5:{'阴虚质':1}},

  'WM_SB_01': {2:{'气虚质':1}, 3:{'气虚质':1,'阳虚质':1}, 5:{'气郁质':1}},

  'WM_BO_01': {3:{'痰湿质':1,'湿热质':1}, 4:{'湿热质':1}, 5:{'湿热质':2}},

  'WQ_P_01':  {1:{'气虚质':1}},

  'WQ_P_02':  {1:{'阳虚质':1}},

  'WQ_P_03':  {1:{'阳虚质':1,'气虚质':1}},

  'WQ_P_04':  {1:{'阴虚质':1,'湿热质':1}},

  'WQ_P_05':  {1:{'气虚质':1,'阴虚质':1}},

  'WQ_P_06':  {1:{'痰湿质':1}},

  'WQ_P_07':  {1:{'血瘀质':1,'气郁质':1}},

};

// ═══ 快速版望闻切修正规则 ═══
const MOD_LITE = {
  'WZ_TC_01': {2:{'气虚质':2,'阳虚质':2}, 3:{'阴虚质':1}, 4:{'阴虚质':2}, 5:{'血瘀质':2}},
  'WZ_TC_02': {2:{'痰湿质':2}, 3:{'湿热质':2}, 4:{'湿热质':3,'痰湿质':1}, 5:{'阴虚质':2}},
  'WZ_TS_01': {2:{'气虚质':2,'痰湿质':1}, 3:{'阴虚质':2}, 4:{'阴虚质':1}, 5:{'血瘀质':2}},
  'WZ_FC_01': {2:{'气虚质':1}, 3:{'阴虚质':1}, 4:{'血瘀质':1}, 5:{'湿热质':2}},
  'WM_OH_01': {3:{'湿热质':1}, 4:{'痰湿质':1}, 5:{'湿热质':2}},
  'WM_PH_01': {3:{'痰湿质':1}, 4:{'阴虚质':1}, 5:{'阴虚质':1}},
  'WM_SB_01': {2:{'气虚质':1}, 3:{'气虚质':1,'阳虚质':1}, 5:{'气郁质':1}},
  'WM_BO_01': {3:{'痰湿质':1,'湿热质':1}, 4:{'湿热质':1}, 5:{'湿热质':2}},
  'WQ_P_01':  {1:{'气虚质':1}},
  'WQ_P_02':  {1:{'阳虚质':1}},
  'WQ_P_03':  {1:{'阳虚质':1,'气虚质':1}},
  'WQ_P_04':  {1:{'阴虚质':1,'湿热质':1}},
  'WQ_P_05':  {1:{'气虚质':1,'阴虚质':1}},
  'WQ_P_06':  {1:{'痰湿质':1}},
  'WQ_P_07':  {1:{'血瘀质':1,'气郁质':1}},
};

// ═══ 题库模式：lite = 25题MECE快速版（默认） / full = 61题国标完整版 ═══
var TEST_MODE = 'lite';
var Q  = Q_LITE;
var GC = GC_LITE;
var MOD = MOD_LITE;

function useBank(mode){
  TEST_MODE = (mode === 'full') ? 'full' : 'lite';
  if (TEST_MODE === 'full') { Q = Q_FULL;  GC = GC_FULL;  MOD = MOD_FULL; }
  else                      { Q = Q_LITE;  GC = GC_LITE;  MOD = MOD_LITE; }
}

// ═══ 版本选择（快速版 / 国标完整版）═══
var TCM_VER_KEY = 'tcm_test_mode';

function _savedTestMode(){
  try { return localStorage.getItem(TCM_VER_KEY) === 'full' ? 'full' : 'lite'; } catch (e) { return 'lite'; }
}

function renderTestModeUI(){
  var lite = document.getElementById('ver-btn-lite');
  var full = document.getElementById('ver-btn-full');
  var hint = document.getElementById('ver-hint');
  var isFull = (TEST_MODE === 'full');
  if (lite) lite.classList.toggle('active', !isFull);
  if (full) full.classList.toggle('active', isFull);
  if (hint) {
    hint.textContent = isFull
      ? '国标完整版：61 题问诊（国标）+ 望 4 / 闻 4 / 切 1，共 70 题，约 10 分钟'
      : '快速版：25 题问诊（MECE 不重叠）+ 望 4 / 闻 4 / 切 1，共 34 题，约 3 分钟';
  }
}

function selectTestMode(mode){
  useBank(mode);
  try { localStorage.setItem(TCM_VER_KEY, TEST_MODE); } catch (e) {}
  renderTestModeUI();
}

function startSelectedMode(){
  start(TEST_MODE);
}

function initTestModeUI(){
  var saved = _savedTestMode();
  if (saved === 'full') useBank('full'); else useBank('lite');
  renderTestModeUI();
}



// 五脏映射

const ZF = {

  '气虚质':{organs:['脾','肺'],desc:'脾主运化偏弱（消化吸收差、腹胀、食少）；肺主卫外偏弱（易感冒、自汗）'},

  '阳虚质':{organs:['肾','脾'],desc:'肾阳温煦偏弱（畏寒、腰膝酸冷、夜尿多）；脾阳温煦偏弱（完谷不化、腹泻）'},

  '阴虚质':{organs:['肾','肺','心'],desc:'肾阴涵养偏弱（腰酸、耳鸣、失眠）；肺阴滋燥偏弱（干咳、咽干）；心阴涵养偏弱（心烦、盗汗）'},

  '痰湿质':{organs:['脾','肺'],desc:'脾失健运偏弱（水湿内停、肥胖、倦怠）；肺宣降失常偏弱（痰多、胸闷、咳嗽）'},

  '湿热质':{organs:['肝','胆','脾'],desc:'肝胆湿热偏盛（口苦、胁痛、烦躁）；脾胃湿热偏盛（腹胀、便黏、口臭）'},

  '血瘀质':{organs:['心','肝'],desc:'心脉瘀阻偏盛（心悸、胸痛）；肝血瘀阻偏盛（胁痛、面色晦暗、情志抑郁）'},

  '气郁质':{organs:['肝','脾'],desc:'肝气郁结偏盛（胁胀、情绪抑郁、梅核气）；肝脾不和偏盛（腹胀、纳差、叹息）'},

  '特禀质':{organs:['肺','脾','肾'],desc:'肺卫不固偏盛（过敏性鼻炎、哮喘、皮疹）；脾肾不固偏盛（先天禀赋不足、免疫低下）'},

  '平和质':{organs:[],desc:'脏腑功能协调，未见明显偏颇倾向。继续保持均衡生活方式。'},

};



const CD = {

  '气虚质':'元气不足，以疲乏、气短、自汗为主要特征。表现为体力不足、容易疲劳、说话声音低弱，容易感冒。',

  '阳虚质':'阳气不足，以畏寒怕冷、手足不温为主要特征。表现为怕冷喜暖、精神不振，容易腹泻，夜尿偏多。',

  '阴虚质':'阴液亏虚，以口燥咽干、手足心热为主要特征。表现为口干舌燥、喜冷饮、失眠多梦，大便偏干。',

  '痰湿质':'水湿内停，以体形肥胖、腹部肥满为主要特征。表现为身体沉重、痰多胸闷、舌苔厚腻，大便黏滞。',

  '湿热质':'湿热内蕴，以面垢长痘、口苦苔黄为主要特征。表现为面部油腻、口苦异味、大便黏滞、小便黄赤。',

  '血瘀质':'气血瘀滞，以肤色晦暗、固定位置刺痛为主要特征。表现为面色暗沉、身体固定位置刺痛、舌下静脉曲张。',

  '气郁质':'气机郁结，以情绪抑郁、胸胁胀闷为主要特征。表现为情绪低落、焦虑易怒、胁肋胀痛、咽部异物感。',

  '特禀质':'先天禀赋不足，以过敏易感为主要特征。容易患过敏性疾病，如鼻炎、哮喘、皮疹等。',

  '平和质':'气血阴阳平衡，脏腑功能协调，是健康理想的体质状态。继续保持良好的生活方式。',

};



const SG = { // 养生建议

  '气虚质':{icon:'🥗',di:'山药、黄芪、党参、红枣、鸡肉、牛肉',li:'早睡早起，避免过度劳累，午间小憩',ex:'太极拳、八段锦、散步等温和运动'},

  '阳虚质':{icon:'🔥',di:'羊肉、桂圆、生姜、红糖、核桃、板栗',li:'早睡晚起，避寒保暖，腰腹和足部保暖',ex:'上午运动，晒背驱寒，艾灸关元、命门穴'},

  '阴虚质':{icon:'💧',di:'银耳、百合、莲子、梨、蜂蜜、枸杞',li:'早睡早起，戒熬夜，午间养阴',ex:'太极拳、静坐冥想、游泳等舒缓运动'},

  '痰湿质':{icon:'🌊',di:'薏仁、赤小豆、冬瓜、白萝卜、芹菜、绿茶',li:'规律作息，适量运动出汗，忌久坐',ex:'快走、跑步、八段锦、爬山等有氧运动'},

  '湿热质':{icon:'☀️',di:'苦瓜、绿豆、莲子心、菊花茶、芹菜、冬瓜',li:'早睡早起，戒辛辣油腻，戒酒',ex:'快走、游泳、骑行，适度出汗排湿'},

  '血瘀质':{icon:'💜',di:'黑木耳、山楂、洋葱、玫瑰花茶、红葡萄酒',li:'规律作息，心情舒畅，避寒凉',ex:'太极拳、瑜伽、舞蹈，促进气血运行'},

  '气郁质':{icon:'🌸',di:'玫瑰花茶、陈皮、茉莉花茶、柑橘类、萝卜',li:'规律作息，睡前泡脚，听舒缓音乐',ex:'户外运动、太极拳、舞蹈，疏解肝气'},

  '特禀质':{icon:'🛡️',di:'避免已知过敏原，山药、薏仁、红枣',li:'保持环境清洁，规律作息，增强免疫力',ex:'适度运动，循序渐进，避免过度疲劳'},

  '平和质':{icon:'✨',di:'均衡饮食，五谷为主，多蔬果',li:'顺应自然，起居有常，饮食有节',ex:'坚持运动，保持身心愉悦'},

};



// ═══════════════════════════════════════════════════════════

// 状态

// ═══════════════════════════════════════════════════════════

let idx = 0;

let ans = {}; // id -> selected value



// ═══ 页面切换 ═══

function show(id){document.querySelectorAll('.page').forEach(function(p){p.classList.remove('active');p.style.display='';});var el=document.getElementById(id);if(el){el.classList.add('active');}}



function start(mode){ if(mode) useBank(mode); idx=0;ans={};show('p1');renderQ(); }

function showReport(){

  genReport();

  document.getElementById('cover-section').style.display='none';

  document.getElementById('report-section').style.display='block';

  document.getElementById('p0').classList.add('showing-report');

  show('p0');

  renderReportHistory();

  if (typeof window.renderHealthIntakeReport === 'function') window.renderHealthIntakeReport();

  window.scrollTo({top:0,behavior:'smooth'});

}

function restart(){

  if (currentUser) {

    ['uf-name','uf-age','uf-phone','uf-address'].forEach(id => {

      const el = document.getElementById(id);

      if (el) el.value = currentUser[id.replace('uf-','')] || '';

    });

    const sel = document.getElementById('uf-gender');

    if (sel && currentUser.gender && currentUser.gender !== '-') {

      sel.value = currentUser.gender;

    }

  }

  document.getElementById('cover-section').style.display='flex';

  document.getElementById('report-section').style.display='none';

  document.getElementById('p0').classList.remove('showing-report');

  show('p0');

  renderReportHistory();

  window.scrollTo({top:0,behavior:'smooth'});

}



// ═══ 渲染题目 ═══

function renderQ(){

  const q=Q[idx], total=Q.length;

  // 性别相关题目自动跳过：女性跳过阴囊潮湿，男性跳过带下

  const user=getUserInfo();

  if(q.id==='WQ_040'||q.id==='WQ_041'){

    const g=(user&&user.gender)?user.gender:(document.getElementById('uf-gender')?.value||'');

    if((q.id==='WQ_040'&&g!=='女')||(q.id==='WQ_041'&&g!=='男')){

      ans[q.id]=1; idx++; renderQ(); return;

    }

  }

  const mt=document.getElementById('mt');

  const mc={

    '问诊':'', '望诊':'wz', '闻诊':'wm', '切诊':'cx'

  };

  const modLabel=(LANG==='en')?(MODULE_EN[q.m]||q.m):q.m; mt.textContent=modLabel+(LANG==='en'?'':'模块');

  mt.className='mtag'+(mc[q.m]?' '+mc[q.m]:'');

  document.getElementById('pt').textContent=(idx+1)+' / '+total;

  document.getElementById('pf').style.width=((idx+1)/total*100)+'%';

  let qnExtra=''; if(q.g==='平和质') qnExtra=' · '+'平和质 · '+q.o[0].l+'→'+q.o[4].l; else if(q.g && q.g!=='切诊') qnExtra=' · '+q.g; document.getElementById('qn').innerHTML='<b>'+modLabel+'</b> '+(LANG==='en'?('Q '+(idx+1)):('第 '+(idx+1)+' 题'))+qnExtra;

  document.getElementById('qt').textContent=q.t;

  document.getElementById('qs').textContent=q.s||'';

  const el=document.getElementById('qo');el.innerHTML='';



  if(q.m==='切诊'){

    // 单题多选：7脉+跳过

    q.o.forEach(o=>{

      const sel=ans[q.id]===o.v;

      const d=document.createElement('div');

      d.className='opt'+(sel?' selected':'');

      d.onclick=()=>select(q.id,o.v);

      d.innerHTML=`<div class="oc"></div><div class="olbl"><div style="font-weight:600;color:var(--pd)">${o.l}</div><div style="font-size:11px;color:var(--tl);margin-top:2px">${o.desc||''}</div></div>`;

      el.appendChild(d);

    });

  }else{

    q.o.forEach(o=>{

      const sel=ans[q.id]===o.v;

      const d=document.createElement('div');

      d.className='opt'+(sel?' selected':'');

      d.onclick=()=>select(q.id,o.v);

      d.innerHTML=`<div class="oc"></div><div class="olbl">${o.l}</div>`;

      el.appendChild(d);

    });

  }



  document.getElementById('bp').disabled=idx===0;

  const isLast=idx===total-1;

  const bn=document.getElementById('bn');

  bn.textContent=isLast?(LANG==='en'?'View Result ->':'查看结果 →'):(LANG==='en'?'Next ->':'下一题 →');

  bn.disabled=ans[q.id]===undefined;

}



function select(id,v){ans[id]=v;renderQ();}

function prev(){if(idx>0){idx--;renderQ();}}

function next(){

  if(idx<Q.length-1){idx++;renderQ();}

  else {showReport();}

}



// ═══════════════════════════════════════════════════════════

// 评分算法

// ═══════════════════════════════════════════════════════════



// 阶段1：原始分

function rawScore(g){
  const c=GC[g]; if(!c) return 0;
  let sum=0;
  c.ids.forEach(id=>{
    const v=ans[id]; if(v===undefined) return;
    if(TEST_MODE==='full'){
      // 完整版：按 GC.rev 逆向计分（原始分为健康分，越高越好）
      if(c.rev && c.rev.includes(id)) sum+=(6-v);
      else sum+=v;
    } else {
      // 快速版：仅平和质 WQ_001 逆向（原始分为症状分，越低越好）
      if(g==='平和质' && id==='WQ_001') sum+=(6-v);
      else sum+=v;
    }
  });
  return sum;
}



// 阶段1：转化分（国标公式）

// 平和质: 转化分 = (逆向后原始分-8) / 32 * 100

// 偏颇体质: 转化分 = (原始分-条目数) / (条目数×4) * 100

function convScore(g){
  const c=GC[g]; if(!c) return 0;
  const raw=rawScore(g);
  if(TEST_MODE==='full'){
    return Math.round((raw-c.n)/(c.n*4)*100);
  }
  if(g==='平和质') return Math.round((20-raw)/16*100);
  return Math.round((raw-c.n)/(c.n*3)*100);
}



// 阶段2：修正分

function calcMod(){

  const mods={};

  Object.keys(GC).forEach(k=>mods[k]=0);



  // 望诊修正

  ['WZ_TC_01','WZ_TC_02','WZ_TS_01','WZ_FC_01'].forEach(qid=>{

    const v=ans[qid]; if(!v) return;

    const r=MOD[qid]; if(!r||!r[v]) return;

    Object.entries(r[v]).forEach(([g,d])=>{mods[g]=(mods[g]||0)+d;});

  });



  // 闻诊

  ['WM_OH_01','WM_PH_01','WM_SB_01','WM_BO_01'].forEach(qid=>{

    const v=ans[qid]; if(!v) return;

    const r=MOD[qid]; if(!r||!r[v]) return;

    Object.entries(r[v]).forEach(([g,d])=>{mods[g]=(mods[g]||0)+d;});

  });



  // 切诊（从选中的脉象中查找修正映射）

  if(ans['CX_PULSE']){

    const pulseQ=Q.find(qq=>qq.id==='CX_PULSE');

    const sel=pulseQ && pulseQ.o.find(o=>o.v===ans['CX_PULSE']);

    if(sel && sel.pulse && sel.pulse!=='WQ_P_00'){

      const r=MOD[sel.pulse]; if(r&&r[1]) Object.entries(r[1]).forEach(([g,d])=>{mods[g]=(mods[g]||0)+d;});

    }

  }



  // 上限±8

  Object.keys(mods).forEach(k=>{mods[k]=Math.max(-8,Math.min(8,mods[k]));});

  return mods;

}



// 最终得分

function finalScores(){

  const s={};

  Object.keys(GC).forEach(k=>s[k]=convScore(k));

  const mods=calcMod();

  Object.keys(s).forEach(k=>{

    s[k]=Math.max(0,Math.min(100,Math.round(s[k]+(mods[k]||0))));

  });

  return s;

}



// 阶段3：体质判定

function judge(s){

  const ph=s['平和质']||0;

  const pp={}; Object.keys(GC).forEach(k=>{if(k!=='平和质')pp[k]=s[k];});

  const maxPP=Math.max(...Object.values(pp));

  const topPP=Object.keys(pp).find(k=>pp[k]===maxPP);



  // === 国标判定 ===

  // 平和质判定

  let phJudge = '否';

  if(ph>=60 && Object.values(pp).every(v=>v<30)) phJudge = '是';

  else if(ph>=60 && Object.values(pp).every(v=>v<40)) phJudge = '基本是';



  // 偏颇质判定

  const ppJudges = {};

  Object.keys(pp).forEach(k=>{

    if(pp[k]>=40) ppJudges[k]='是';

    else if(pp[k]>=30) ppJudges[k]='倾向是';

    else ppJudges[k]='否';

  });



  // 最终体质结论

  const yesOnes = Object.keys(pp).filter(k=>ppJudges[k]==='是').sort((a,b)=>pp[b]-pp[a]);

  const倾向 = Object.keys(pp).filter(k=>ppJudges[k]==='倾向是');



  let name='平和质', type='平和体质', desc='';



  if(phJudge==='是' && yesOnes.length===0){

    name='平和质'; type='是'; desc='气血阴阳平衡，脏腑功能协调。继续保持良好生活方式。';

  }else if(phJudge==='基本是' && yesOnes.length===0){

    name='平和质（倾向偏颇）'; type='基本是'; desc='基本处于平衡状态，部分偏颇倾向，注意观察。';

  }else if(yesOnes.length>=2 && (pp[yesOnes[0]]-pp[yesOnes[1]])<15){

    name=yesOnes[0]+'+'+yesOnes[1]; type='复合体质'; desc=CD[yesOnes[0]]+' 同时伴有'+CD[yesOnes[1]];

  }else if(yesOnes.length>0){

    name=yesOnes[0]; type='偏颇体质'; desc=CD[yesOnes[0]];

  }else if(倾向.length>0){

    name=倾向[0]; type='倾向偏颇'; desc='转化分在30-39分之间，有'+倾向[0]+'倾向，建议适当调养。';

  }else{

    name='平和质'; type='否（偏颇转化分均<30）'; desc='虽未达平和质标准，但各偏颇体质倾向不明显。';

  }



  return {name,type,desc,ppJudges,phJudge,s,topPP};

}



// ═══ 生成报告 ═══

// 九宫格布局 + 修正后的五行归属（参考用户红色标注）

// 左列=气郁木／血瘀土 │ 上中=阳虚火 │ 右中=特禀金 │ 下中=阴虚水

const GRID=[

  {k:'气郁质', w:'木', icon:'🌧', tags:['神情抑郁','胸闷叹气','咽部异物','敏感多虑','优柔寡断']},

  {k:'阳虚质', w:'火', icon:'❄', tags:['手足不温','怕冷喜暖','喜热饮食','小便清长','大便溏薄']},

  {k:'湿热质', w:'土', icon:'🔥', tags:['面油生痤','口苦口干','小便短黄','大便黏滞','舌苔黄腻']},

  {k:'气虚质', w:'木', icon:'⛰', tags:['容易疲乏','声音低弱','易出汗','容易感冒','舌淡有齿痕']},

  {k:'平和质', w:'土', icon:'☯', tags:['体形匀称','面色润泽','精力充沛','耐受寒热','二便调畅']},

  {k:'特禀质', w:'金', icon:'🌸', tags:['过敏体质','易哮喘','易荨麻疹','易过敏','先天异常']},

  {k:'血瘀质', w:'土', icon:'🩸', tags:['面色晦暗','易生瘀斑','唇色紫暗','舌质紫暗','肤色暗沉']},

  {k:'阴虚质', w:'水', icon:'🌙', tags:['手足心热','口燥咽干','喜冷饮','大便干燥','舌红少津']},

  {k:'痰湿质', w:'金', icon:'💧', tags:['腹部肥满','口黏腻','痰多胸闷','面油多汗','舌苔白腻']},

];



async function genReport(){

  const S=finalScores();

  const j=judge(S);

  renderReportUI(S, j);

  

  // 保存到本地并同步到云端

  const record = saveRecord(j, S);

  // 报告标注：这条结果归到了谁的档案
  try {
    var _ra = document.getElementById('report-archive');
    if (_ra) _ra.textContent = record && record.user && record.user.name
      ? ('📁 已存入档案：' + record.user.name)
      : '';
  } catch (e) {}

  renderReportHistory();

  

  // 显示同步状态

  showSyncStatus('syncing');

  const syncResult = await syncToCloud(record);

  showSyncStatus(syncResult.success ? 'success' : 'offline');

}



// 显示同步状态

function showSyncStatus(status) {

  const statusEl = document.getElementById('sync-status');

  if (!statusEl) return;

  

  const icons = {

    syncing: '⏳',

    success: '✅',

    offline: '💾'

  };

  const texts = {

    syncing: i18nPick('sync_syncing'),

    success: i18nPick('sync_success'),

    offline: i18nPick('sync_offline')

  };

  

  statusEl.innerHTML = `${icons[status]} ${texts[status]}`;

  statusEl.style.opacity = '1';

  

  if (status === 'success' || status === 'offline') {

    setTimeout(() => {

      statusEl.style.opacity = '0.6';

    }, 2000);

  }

}



function renderReportUI(S, j){

  // 排序显示

  const sorted=Object.entries(S).sort((a,b)=>b[1]-a[1]);



  document.getElementById('rn').textContent=j.name;

  document.getElementById('rrt').textContent=j.type+' · 转化分最高：'+sorted[0][0]+'（'+sorted[0][1]+'分）';

  document.getElementById('rd').textContent=j.desc;



  const tbody=document.getElementById('stb'); tbody.innerHTML='';

  sorted.forEach(([name,score])=>{

    const isTop=name===j.name||(j.name.includes('+')&&j.name.includes(name));

    const tr=document.createElement('tr'); if(isTop)tr.className='hr';

    let judgeLabel='';

    if(name==='平和质') judgeLabel=j.phJudge;

    else judgeLabel=j.ppJudges[name]||'';

    const barColor=score>=60?'#4A7C59':score>=40?'#C49A6C':'#ccc';

    tr.innerHTML=`<td>${name}</td><td>${score}</td><td><div class="sbw"><div class="sb"><div class="sbf" style="width:${score}%;background:${barColor}"></div></div><span class="sv">${score}</span></div></td><td style="font-size:11px">${judgeLabel}</td>`;

    tbody.appendChild(tr);

  });



  let mainName=j.name;

  if(mainName.includes('+')) mainName=j.name.split('+')[0];

  const zfInfo=ZF[mainName]||ZF['平和质'];

  const tagsEl=document.getElementById('ztags');

  tagsEl.innerHTML=zfInfo.organs.length>0

    ? zfInfo.organs.map(o=>`<span class="ztag">🫁 ${o}</span>`).join('')

    : '<span class="ztag" style="background:#EFF7F1;border-color:#4A7C59;color:#4A7C59">✓ 脏腑协调</span>';

  document.getElementById('zd').textContent=zfInfo.desc;



  const sug=SG[mainName]||SG['平和质'];

  const grid=document.getElementById('sg');

  grid.innerHTML=[

    {icon:'🥗',title:'饮食·药膳',items:sug.di},

    {icon:'🌙',title:'作息·调摄',items:sug.li},

    {icon:'🏃',title:'运动·导引',items:sug.ex},

  ].map(c=>`<div class="sc"><div class="si">${c.icon}</div><div class="stl">${c.title}</div><ul class="sitems">${c.items.split('、').map(i=>`<li>${i.trim()}</li>`).join('')}</ul></div>`).join('');



  const matched=[];

  if(j.name && j.name!=='无') j.name.split('+').forEach(n=>{if(n.trim()) matched.push(n.trim());});

  Object.entries(S).forEach(([n,s])=>{if(n!=='平和质' && s>=40 && !matched.includes(n)) matched.push(n);});

  if(!matched.length) matched.push('平和质');



  const rankMap={};

  sorted.forEach(([n],i)=>{ rankMap[n]=i+1; });



  const ncgrid=document.getElementById('ncgrid');

  ncgrid.innerHTML=GRID.map(g=>{

    const isMatch=matched.includes(g.k);

    const rank=rankMap[g.k];

    const hasRank=rank<=3 && S[g.k]>=40;

    const cls=isMatch?'match':(S[g.k]<30?'weak':'');

    const wm=g.w==='木'?'rgba(76,175,80,0.18)':

              g.w==='火'?'rgba(244,67,54,0.14)':

              g.w==='土'?'rgba(255,193,7,0.16)':

              g.w==='金'?'rgba(210,210,210,0.35)':

              'rgba(0,0,0,0.10)';

    const wbd=g.w==='木'?'#4CAF50':

               g.w==='火'?'#F44336':

               g.w==='土'?'#FFC107':

               g.w==='金'?'#C0C0C0':

               '#333333';

    const wtx=g.w==='木'?'#2E7D32':

              g.w==='火'?'#C62828':

              g.w==='土'?'#E65100':

              g.w==='金'?'#424242':

              '#000000';

    const cardStyle=`background:${wm};border-color:${wbd};color:${wtx}`;

    return `<div class="nccard ${cls}" style="${cardStyle}">

      ${hasRank?`<span class="nc-rank">${rank}</span>`:''}

      <div class="nc-icon">${g.icon}</div>

      <div class="nc-name">${g.k}</div>

      <div class="nc-w">${g.w}行</div>

      ${isMatch?`<div class="nc-match">✔</div>`:''}

      <div class="nc-tags">${g.tags.map(t=>`<span class="nc-tag">${t}</span>`).join('')}</div>

    </div>`;

  }).join('');

}



function showReportFromRecord(record){

  const j={name:record.result,type:record.resultType,desc:record.description};

  // 重建平和质/偏颇体质判定标签

  j.phJudge='';

  j.ppJudges={};

  renderReportUI(record.scores, j);

  // 报告标注：记录归属的人
  try {
    var _ra2 = document.getElementById('report-archive');
    if (_ra2) _ra2.textContent = record && record.user && record.user.name
      ? ('📁 记录归属：' + record.user.name)
      : '';
  } catch (e) {}

  document.getElementById('cover-section').style.display='none';

  document.getElementById('report-section').style.display='block';

  document.getElementById('p0').classList.add('showing-report');

  show('p0');

  if (typeof window.renderHealthIntakeReport === 'function') window.renderHealthIntakeReport();

  window.scrollTo({top:0,behavior:'smooth'});

}



// ═══ 本地数据库功能 ═══

const DB_KEY = 'tcm_records';

let currentUser = null;

let currentUserId = null; // 当前用户唯一标识



// 生成用户唯一标识（基于姓名+电话的简单哈希）

function genUserId(user) {

  const str = (user.name || '') + (user.phone || '') + (user.gender || '');

  let hash = 0;

  for (let i = 0; i < str.length; i++) {

    const char = str.charCodeAt(i);

    hash = ((hash << 5) - hash) + char;

    hash = hash & hash;

  }

  return 'user_' + Math.abs(hash).toString(36);

}



function restoreLastUser() {

  const records = getRecords();

  if (records.length === 0) return;

  const last = records[0].user;

  const lastUserId = records[0].userId;

  currentUser = last;

  currentUserId = lastUserId;

  ['name','gender','age','phone','address'].forEach(f => {

    const el = document.getElementById('uf-' + f);

    if (!el) return;

    if (f === 'gender') {

      if (last[f] && last[f] !== '-') el.value = last[f];

    } else {

      el.value = last[f] && last[f] !== '-' ? last[f] : '';

    }

  });

}



function getUserInfo() {
  // 受测者信息全部来自「当前档案」（封面的受测者信息表单已移除）
  var p = (window.ARCH && typeof ARCH.current === 'function') ? ARCH.current() : null;
  var name = (p && p.name) ? p.name : '匿名';
  var gender = (p && p.gender) || '-';
  var age = '-';
  if (p && p.birth && p.birth.y) {
    var _age = new Date().getFullYear() - p.birth.y;
    if (_age > 0 && _age < 130) age = String(_age);
  }
  return {
    name: name,
    gender: gender,
    age: age,
    phone: (p && p.phone) || '-',
    address: (p && p.address) || '-'
  };
}

// ═══ 体质表单 ↔ 当前档案：进入「身体」时预填，避免重复输入 ═══
function syncConstitutionFormFromArchive(){
  if (!window.ARCH) return;
  var p = ARCH.current();
  if (!p) return;
  var n  = document.getElementById('uf-name');
  var g  = document.getElementById('uf-gender');
  var a  = document.getElementById('uf-age');
  // 以「当前档案」为准覆盖，避免上一次测试留下的旧姓名把这次结果带到别人名下
  if (n && p.name && p.name !== '未命名') n.value = p.name;
  if (g && p.gender) g.value = p.gender;
  if (a && p.birth && p.birth.y) {
    var age = new Date().getFullYear() - p.birth.y;
    if (age > 0 && age < 130) a.value = age;
  }
}

// 取“当前这个人”的姓名：命理表单 > 当前用户 > 体质表单 > 匿名
// 档案按姓名归并，所以 DISC 这类没有表单的测评也要能记到人头上
function getActivePersonName() {
  // 以当前档案为准（受测者信息表单已移除）
  try {
    if (window.ARCH && typeof ARCH.current === 'function') {
      var cp = ARCH.current();
      if (cp && cp.name) return cp.name;
    }
  } catch (e) {}
  try {
    var bz = document.getElementById('bz-name');
    if (bz && bz.value && bz.value.trim()) return bz.value.trim();
  } catch (e) {}
  try {
    if (typeof currentUser !== 'undefined' && currentUser && currentUser.name &&
        currentUser.name !== '匿名') return currentUser.name;
  } catch (e) {}
  return '匿名';
}



// ═══ 云端同步配置 ═══

const GAS_API_URL = 'https://script.google.com/macros/s/AKfycbzIFWFSSBsii5EfkzmV9U-niBwKAu8BmunDxDx9qOF6jRdKdubKTvsj_aoc0zGycTRjaw/exec';



async function syncToCloud(record) {

  try {

    const response = await fetch(GAS_API_URL, {

      method: 'POST',

      headers: { 'Content-Type': 'application/json' },

      body: JSON.stringify(record)

    });

    const result = await response.json();

    if (result.success) {

      console.log('✅ 云端同步成功');

      return { success: true };

    } else {

      console.warn('⚠️ 云端同步失败:', result.error);

      return { success: false, error: result.error };

    }

  } catch (err) {

    console.warn('⚠️ 网络错误，云端同步失败:', err.message);

    return { success: false, error: err.message };

  }

}



function saveRecord(judgeResult, scores) {

  const user = getUserInfo();

  currentUser = user;

  currentUserId = genUserId(user); // 更新当前用户标识

  

  const record = {

    id: Date.now(),

    date: new Date().toLocaleString('zh-CN'),

    userId: currentUserId, // 用户唯一标识

    user: user,

    result: judgeResult.name,

    resultType: judgeResult.type,

    description: judgeResult.desc,

    scores: scores

  };

  

  let records = JSON.parse(localStorage.getItem(DB_KEY) || '[]');

  records.unshift(record);

  // 最多保留100条

  if (records.length > 100) records = records.slice(0, 100);

  localStorage.setItem(DB_KEY, JSON.stringify(records));

  // 同步写入统一档案（以人归档），并把这个人设为当前档案
  try {
    if (window.ARCH) {
      var _uname = (record.user && record.user.name) || record.name || '未命名';
      var _person = ARCH.ensure(_uname, {
        gender: record.user && record.user.gender,
        phone: record.user && record.user.phone,
        address: record.user && record.user.address
      });
      ARCH.addTcm(_person.id, record);
      ARCH.setCurrent(_person.id);
      renderArchiveBar();
    }
  } catch (e) { console.warn('[ARCH] 体质写入失败', e); }

  // 返回 record 供调用者使用

  return record;

}



// DISC 记录

const DISC_DB_KEY = 'disc_records';

function saveDiscRecord(judge, scores, chameleonScore) {

  const mainType = DISC_TYPES[judge.typeIdx];

  const record = {

    id: Date.now(),

    date: new Date().toLocaleString('zh-CN'),

    kind: 'disc',

    name: getActivePersonName(),

    discType: mainType.short,

    discEmoji: mainType.name.split(' ')[0],

    discColor: mainType.color,

    discSubLabel: judge.subLabel,

    discDesc: mainType.desc,

    discScores: { D: scores[0], I: scores[1], S: scores[2], C: scores[3] },

    chameleonScore: chameleonScore,

    discRange: judge.range

  };

  let records = JSON.parse(localStorage.getItem(DISC_DB_KEY) || '[]');

  records.unshift(record);

  if (records.length > 50) records = records.slice(0, 50);

  localStorage.setItem(DISC_DB_KEY, JSON.stringify(records));

  // 同步写入统一档案，并把这个人设为当前档案
  try {
    if (window.ARCH) {
      var _dname = record.name || (typeof getActivePersonName === 'function' ? getActivePersonName() : '未命名');
      var _dperson = ARCH.ensure(_dname);
      ARCH.addDisc(_dperson.id, record);
      ARCH.setCurrent(_dperson.id);
      renderArchiveBar();
    }
  } catch (e) { console.warn('[ARCH] DISC 写入失败', e); }

  return record;

}

function getDiscRecords() {
  // 迁移完成后统一档案就是唯一数据源（即使为空也不回退，避免删掉的记录复活）
  if (window.ARCH && typeof ARCH.allDisc === 'function') {
    if (localStorage.getItem('archives_v2_migrated') === '1') return ARCH.allDisc();
    var a = ARCH.allDisc();
    if (a.length) return a;
  }
  return JSON.parse(localStorage.getItem(DISC_DB_KEY) || '[]');
}

function deleteDiscRecord(id) {
  if (window.ARCH && typeof ARCH.removeDisc === 'function') ARCH.removeDisc(id);
  let records = JSON.parse(localStorage.getItem(DISC_DB_KEY) || '[]').filter(r => r.id !== id);
  localStorage.setItem(DISC_DB_KEY, JSON.stringify(records));
  if (typeof renderHistoryPage === 'function') renderHistoryPage();
}



// 获取当前用户的记录（仅返回匹配 userId 的记录）

function getRecords() {
  // 迁移完成后统一档案就是唯一数据源（即使为空也不回退）
  if (window.ARCH && typeof ARCH.allTcm === 'function') {
    if (localStorage.getItem('archives_v2_migrated') === '1') return ARCH.allTcm();
    var a = ARCH.allTcm();
    if (a.length) return a;
  }
  const allRecords = JSON.parse(localStorage.getItem(DB_KEY) || '[]');
  if (currentUserId) {
    return allRecords.filter(r => r.userId === currentUserId);
  }
  return allRecords;
}



// 获取所有记录（用于管理功能）

function getAllRecords() {
  if (window.ARCH && typeof ARCH.allTcm === 'function') {
    if (localStorage.getItem('archives_v2_migrated') === '1') return ARCH.allTcm();
    var a = ARCH.allTcm();
    if (a.length) return a;
  }
  return JSON.parse(localStorage.getItem(DB_KEY) || '[]');
}



function deleteRecord(id) {
  if (window.ARCH && typeof ARCH.removeTcm === 'function') ARCH.removeTcm(id);
  let records = JSON.parse(localStorage.getItem(DB_KEY) || '[]').filter(r => r.id !== id);
  localStorage.setItem(DB_KEY, JSON.stringify(records));
  if (typeof renderHistoryPage === 'function') renderHistoryPage();
}



function clearAllRecords() {
  if (confirm('确定要清空所有历史记录吗？此操作不可恢复。')) {
    if (window.ARCH) { ARCH.clearTcm(); ARCH.clearDisc(); }
    localStorage.removeItem(DB_KEY);
    localStorage.removeItem(DISC_DB_KEY);
    if (typeof renderHistoryPage === 'function') renderHistoryPage();
  }
}



function _download(url, filename) {

  const a = document.createElement('a');

  a.style.display = 'none';

  document.body.appendChild(a);

  a.href = url;

  a.download = filename;

  a.dispatchEvent(new MouseEvent('click', { bubbles: true, cancelable: true }));

  document.body.removeChild(a);

}



function exportJSON() {

  const records = getRecords();

  if (records.length === 0) { alert('暂无记录可导出'); return; }

  const blob = new Blob([JSON.stringify(records, null, 2)], { type: 'application/json' });

  _download(URL.createObjectURL(blob), '体质记录_' + new Date().toISOString().slice(0,10) + '.json');

}



function exportCSV() {

  const records = getRecords();

  if (records.length === 0) { alert('暂无记录可导出'); return; }

  const headers = ['日期','姓名','性别','年龄','电话','地址','体质结果','结果类型','平和质','气虚质','阳虚质','阴虚质','痰湿质','湿热质','血瘀质','气郁质','特禀质'];

  const rows = records.map(r => [

    r.date, r.user.name, r.user.gender, r.user.age,

    r.user.phone, r.user.address, r.result, r.resultType,

    r.scores['平和质']||0, r.scores['气虚质']||0, r.scores['阳虚质']||0,

    r.scores['阴虚质']||0, r.scores['痰湿质']||0, r.scores['湿热质']||0,

    r.scores['血瘀质']||0, r.scores['气郁质']||0, r.scores['特禀质']||0

  ]);

  const csv = [headers.join(','), ...rows.map(r => r.map(v => '"'+v+'"').join(',')).join('')].join('\n');

  const blob = new Blob(["\uFEFF"+csv], { type: 'text/csv;charset=utf-8' });

  _download(URL.createObjectURL(blob), '体质记录_' + new Date().toISOString().slice(0,10) + '.csv');

}

function renderReportHistory() {

  const container = document.getElementById('rh-list');

  if (!container) return;

  const records = getRecords().slice(0, 10);

  if (records.length === 0) {

    container.innerHTML = '<div class="hist-empty-row">暂无历史记录</div>';

    return;

  }

  container.innerHTML = records.map((r, i) => `

    <div class="hist-row" onclick="showReportFromRecord(getRecords()[${i}])" style="cursor:pointer">

      <div>

        <div class="hr-name">${r.user.name}</div>

        <div class="hr-date">${r.date.split(' ')[0]}</div>

      </div>

      <div>

        <div class="hr-result">🌿 ${r.result}</div>

        <div class="hr-tip">${r.description || ''}</div>

      </div>

    </div>

  `).join('');

}



restoreLastUser();

renderReportHistory();



// Hash 路由：支持直接访问子页面

window.addEventListener('hashchange', handleHash);

function handleHash() {

  const h = location.hash;

  document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));

  if (h === '#p-history') {

    document.getElementById('p-history').classList.add('active');

    // Demo模式注入数据

    if (location.search.includes('seed=1')) {

      const DB_KEY = 'tcm_records';

      const records = JSON.parse(localStorage.getItem(DB_KEY) || '[]');

      const now = new Date().toISOString();

      if (!records.find(r => r.id && r.id.startsWith('demo_'))) {

        records.push({ id:'demo_d1', kind:'disc', discType:'老虎型 (D)', discSubLabel:'老虎型 (D)', discEmoji:'🐯', discColor:'#E8A020', discScores:{D:28,I:14,S:18,C:10}, chameleonScore:12, judge:'D', timestamp:now, description:'主导型人格，善于掌控全局，决策果断，勇于承担领导责任。' });

        records.push({ id:'demo_d2', kind:'disc', discType:'孔雀型 (I)', discSubLabel:'孔雀型 (I)', discEmoji:'🦚', discColor:'#27AE60', discScores:{D:10,I:26,S:16,C:8}, chameleonScore:10, judge:'I', timestamp:new Date(now.getTime()-86400000).toISOString(), description:'社交达人，热情洋溢，善于表达，乐于激励和鼓舞他人。' });

        records.push({ id:'demo_t1', kind:'tcm', type:'气虚质', emoji:'😮‍💨', timestamp:new Date(now.getTime()-172800000).toISOString(), description:'元气不足，易疲劳。' });

        localStorage.setItem(DB_KEY, JSON.stringify(records));

      }

    }

    renderHistoryPage();

  }

  else if (h === '#p-yiduan') { showModule('yd'); }

  else if (h === '#p-jinsuo') { showModule('jinsuo'); }
  else if (h === '#p-wuyun') { showModule('wuyun'); }

  else if (h === '#pDISC') { document.getElementById('pDISC').classList.add('active'); }

  else { showModule('home'); }

}


// ═══ 三生系统模块导航 ═══
var _currentModule='home';
function showModule(mod){
  _currentModule=mod;
  document.querySelectorAll('.page').forEach(function(p){p.classList.remove('active');p.style.display='none'});
  document.querySelectorAll('.nav-btn[data-navmod]').forEach(function(b){b.classList.remove('active')})
  var pageMap={th:'p0',di:'pDISC',bz:'p-bazi',zw:'p-ziwei',yd:'p-yiduan',jinsuo:'p-jinsuo',wuyun:'p-wuyun',jy:'p-jiaoyang',ar:'p-history'};
  var navMap={th:'nav-th',di:'nav-di',bz:'nav-bz',ar:'nav-ar',home:'nav-home'};
  if(mod==='home'){
    var hp=document.getElementById('home-page');
    if(hp){hp.classList.add('active');hp.style.display='block'}
  } else if(pageMap[mod]){
    var pg=document.getElementById(pageMap[mod]);
    if(pg){pg.classList.add('active');pg.style.display='flex'}
    // 进入性格模块时重置到封面子页，否则上次残留的内联 display 会让它白屏
    if(mod==='di' && typeof discShowCover==='function'){discShowCover()}
    // 档案页：进入即按人渲染
    if(mod==='ar' && typeof renderHistoryPage==='function'){renderHistoryPage()}
    // 体质：进入时把当前档案预填进表单 + 刷新版本选择器
    if(mod==='th' && typeof syncConstitutionFormFromArchive==='function'){syncConstitutionFormFromArchive()}
    if(mod==='th' && typeof renderTestModeUI==='function'){renderTestModeUI()}
    // 命理：进入时自动带出当前档案的八字（有命盘直接出盘；只有生辰则排盘；都没有则清空避免串人）
    if(mod==='bz' && typeof syncBaziFromArchive==='function'){syncBaziFromArchive(true)}
    // 紫微：进入时按当前档案的生辰自动排盘
    if(mod==='zw' && typeof syncZiweiFromArchive==='function'){syncZiweiFromArchive()}
    if(mod==='jy' && typeof window.jyShowOverview==='function'){window.jyShowOverview(false)}
    if(mod==='wuyun' && typeof window.wyRefreshFromStore==='function'){window.wyRefreshFromStore()}
    if(mod==='jinsuo' && typeof window.jsReloadCurrentPerson==='function'){window.jsReloadCurrentPerson()}
  }
  document.querySelectorAll('.nav-btn[data-navmod="' + mod + '"]').forEach(function(b){b.classList.add('active')});
  window.scrollTo({top:0,behavior:'smooth'});
}

// ═══ 命理独立模块：面诊 / 十二正经能量分布（子午流注） ═══
function showBaziSubpage(which){
  // 先走命理入口：带入当前档案的八字，并重新渲染两个参考模块
  showModule('bz');
  var _map = { mianzhen: 'p-mianzhen', jingluo: 'p-jingluo', children: 'p-children', wuxing: 'p-wuxing' };
  var id = _map[which] || '';
  if (!id) return;
  var el = document.getElementById(id);
  if (!el) return;
  document.querySelectorAll('.page').forEach(function(p){ p.classList.remove('active'); p.style.display = 'none'; });
  el.classList.add('active');
  el.style.display = 'flex';
  document.querySelectorAll('.nav-btn[data-navmod]').forEach(function(b){ b.classList.remove('active'); });
  document.querySelectorAll('.nav-btn[data-navmod="bz"]').forEach(function(b){ b.classList.add('active'); });
  try {
    if (which === 'mianzhen' && typeof renderMianZhen === 'function') renderMianZhen();
    if (which === 'jingluo' && typeof renderJingLuo === 'function') renderJingLuo();
    // 五行趋势 canvas 在隐藏页里宽高为 0，切到可见后再画一次
    if (which === 'wuxing' && typeof renderWuXingTrend === 'function') renderWuXingTrend();
  } catch (e) {}
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

try { initTestModeUI(); } catch (e) {}

refreshLang();

handleHash();
