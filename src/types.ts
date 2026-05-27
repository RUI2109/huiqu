/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface GameStats {
  moral: number;      // 道德感 (0 - 100)
  relationships: number; // 与朋友关系 (0 - 100)
  risk: number;       // 风险值 (0 - 100)
  stress: number;     // 心理压力 (0 - 100)
  violence: number;   // 暴力倾向 (0 - 100, custom stat shown in bad ending)
}

export interface ChoiceOption {
  text: string;
  nextNodeId: string;
  statChanges?: Partial<GameStats>;
  violenceAlert?: boolean;
}

export interface DialogueLine {
  speaker?: string;
  text: string;
}

export interface NarrativeNode {
  id: string;
  chapter: string;
  title: string;
  lines: DialogueLine[];
  choices?: ChoiceOption[];
  nextBtnText?: string;
  nextBotNodeId?: string; // Auto-transition with next button
  bgAtmosphere?: "rainy_heavy" | "rainy_light" | "indoor_dark" | "indoor_normal" | "night_alley" | "sunshine" | "iron_bar";
  rainIntensity?: "none" | "light" | "heavy";
  endingCode?: string;
}

export interface CompletedEnding {
  code: string;
  title: string;
  description: string;
  unlockedAt: string;
}

// Full game story structure keeping every word from the script verbatim.
export const NARRATIVE_TREE: Record<string, NarrativeNode> = {
  // STARTING SCENE
  start: {
    id: "start",
    chapter: "第一章",
    title: "放学之后",
    bgAtmosphere: "rainy_heavy",
    rainIntensity: "heavy",
    lines: [
      { text: "雨下得很大。教室里的灯已经关了一半。" },
      { text: "你坐在最后一排，盯着手机里那句：" },
      { speaker: "母亲", text: "“晚上自己解决吃饭。”" },
      { text: "肚子饿得发疼。" },
      { text: "这时候，教室门被推开。" },
      { speaker: "阿凯", text: "他走了进来。他把书包扔到你桌上：“缺钱吗？”" },
      { speaker: "你", text: "“关你什么事。”" },
      { speaker: "阿凯", text: "阿凯从口袋里掏出几张钱：“今晚跟我去一趟，十分钟的事。”" },
      { text: "你看着那几张钱，陷入了沉默。窗外黑沉沉的一片。" }
    ],
    choices: [
      {
        text: "【1. 跟他去】",
        nextNodeId: "node_go_with_him",
        statChanges: { moral: -5, relationships: +15, risk: +15, stress: +10 }
      },
      {
        text: "【3. 问他怎么弄到的钱】",
        nextNodeId: "node_ask_about_money",
        statChanges: { stress: +5 }
      }
    ]
  },

  // NODE: Ask about the money (Good Route setup)
  node_ask_about_money: {
    id: "node_ask_about_money",
    chapter: "第一章",
    title: "追问细节",
    bgAtmosphere: "rainy_light",
    rainIntensity: "heavy",
    lines: [
      { speaker: "阿凯", text: "阿凯笑了笑。“问这么多干什么。”" },
      { speaker: "你", text: "“偷的？”" },
      { speaker: "阿凯", text: "阿凯没否认。只是把钱重新塞回口袋。“你到底来不来。”" },
      { text: "窗外雷声响了一下。" },
      { text: "你低头看着自己磨损的鞋尖。" },
      { text: "你确实缺钱。但你忽然想起前几天学校广播里通报的那个被抓的学生。整个学校都在议论他。" },
      { text: "你沉默很久。" }
    ],
    choices: [
      {
        text: "【1. 跟他去】",
        nextNodeId: "node_go_with_him",
        statChanges: { moral: -5, relationships: +15, risk: +20, stress: +15 }
      },
      {
        text: "【2. 拒绝】",
        nextNodeId: "node_refuse_go",
        statChanges: { moral: +20, relationships: -10, risk: -10, stress: -10 }
      }
    ]
  },

  // NODE: Refused (Leads to Good Route, Chapter 2)
  node_refuse_go: {
    id: "node_refuse_go",
    chapter: "第一章",
    title: "拒绝",
    bgAtmosphere: "indoor_dark",
    rainIntensity: "heavy",
    lines: [
      { speaker: "阿凯", text: "阿凯脸上的笑淡了点。“行，你继续装。”" },
      { text: "他说完转身离开。教室重新安静下来。" },
      { text: "你一个人坐在那里。肚子还是很饿。" },
      { text: "但不知道为什么，胸口那种发闷的感觉反而轻了一点。" }
    ],
    nextBtnText: "进入第二章：通知单",
    nextBotNodeId: "node_ch2_notice"
  },

  // GOOD PATH: Chapter 2
  node_ch2_notice: {
    id: "node_ch2_notice",
    chapter: "第二章",
    title: "通知单",
    bgAtmosphere: "indoor_normal",
    rainIntensity: "none",
    lines: [
      { text: "第二天。学校办公室。" },
      { text: "班主任把你叫进办公室。她翻着你的成绩单，眉头皱得很紧。" },
      { speaker: "班主任", text: "“你最近状态很差。”" },
      { speaker: "你", text: "你低着头没有说话。" },
      { speaker: "班主任", text: "她叹了口气。“家里的事情，我多少知道一点。”" },
      { text: "你愣了一下。" },
      { speaker: "班主任", text: "她从抽屉里拿出一张纸。“学校有一个补助兼职，图书馆整理资料，放学后做。”" },
      { speaker: "班主任", text: "“工资不高，但至少正规。”" },
      { speaker: "你", text: "你下意识问：“为什么给我？”" },
      { speaker: "班主任", text: "主任沉默了几秒。“因为还有人希望你别走偏。”" },
      { text: "办公室忽然安静下来。你盯着那张报名表。纸边已经有点卷了，像是被放了很久。" }
    ],
    choices: [
      {
        text: "【2. 留在办公室】",
        nextNodeId: "node_ch2_stay_office",
        statChanges: { moral: +15, stress: -10, risk: -10 }
      },
      {
        text: "【1. 犹豫离开】",
        nextNodeId: "node_ch2_leave_office_warning",
        statChanges: { stress: +10 }
      }
    ]
  },

  // NODE: Left Office warning (guides player to stay or proceed)
  node_ch2_leave_office_warning: {
    id: "node_ch2_leave_office_warning",
    chapter: "第二章",
    title: "迟疑",
    bgAtmosphere: "indoor_normal",
    rainIntensity: "none",
    lines: [
      { text: "你脚下发硬，原本想转过头走出办公室。但班主任看着你，眼神里充满着无奈与坚守。" },
      { text: "你站定在门口。回想起冰冷而压抑的家以及口袋里少得可怜的生活费..." },
      { text: "最终你咬了咬牙，还是收回了迈出的脚步，决定留下来听听她的意见。" }
    ],
    nextBtnText: "回到留下的选择",
    nextBotNodeId: "node_ch2_stay_office"
  },

  node_ch2_stay_office: {
    id: "node_ch2_stay_office",
    chapter: "第二章",
    title: "接受补助",
    bgAtmosphere: "indoor_normal",
    rainIntensity: "none",
    lines: [
      { text: "你慢慢坐了回去。" },
      { speaker: "班主任", text: "班主任把报名表推到你面前。“考虑一下。”" },
      { text: "窗外阳光有些刺眼。你第一次发现，原来学校办公室的窗户其实很大。" }
    ],
    nextBtnText: "整理心情，开始工作",
    nextBotNodeId: "node_ch3_library"
  },

  // GOOD PATH: Chapter 3
  node_ch3_library: {
    id: "node_ch3_library",
    chapter: "第三章",
    title: "图书馆",
    bgAtmosphere: "indoor_normal",
    rainIntensity: "none",
    lines: [
      { text: "晚上六点。图书馆几乎没人。" },
      { text: "你坐在角落整理旧书。空气里有灰尘和纸张的味道。" },
      { speaker: "管理员阿姨", text: "管理员阿姨递给你一瓶水：“辛苦了。”" },
      { speaker: "你", text: "你有点不习惯别人这样对你。只能低声说：“谢谢。”" },
      { text: "就在这时，手机忽然震动。是阿凯发来的消息。" },
      { speaker: "阿凯", text: "【短信】“今晚有个活。来不来？比你那个破兼职赚得多。”" },
      { text: "你盯着屏幕。过了很久，你慢慢把手机关掉，继续把一本书塞回架子。" }
    ],
    nextBtnText: "坚持下去",
    nextBotNodeId: "node_ch4_rooftop"
  },

  // GOOD PATH: Chapter 4
  node_ch4_rooftop: {
    id: "node_ch4_rooftop",
    chapter: "第四章",
    title: "天台",
    bgAtmosphere: "indoor_dark",
    rainIntensity: "none",
    lines: [
      { text: "晚自习结束后。英语老师把你叫住。她递给你一张报名表。" },
      { speaker: "英语老师", text: "“市里的设计比赛。”" },
      { speaker: "你", text: "你皱眉：“我不会。”" },
      { speaker: "英语老师", text: "“你以前画过，不是吗？有时候人不是没有路，只是已经习惯觉得自己没资格。”" },
      { text: "风吹过天台。你低头看着那张报名表，纸被风吹得轻轻晃动。很久没有人认真和你说这些了。" }
    ],
    choices: [
      {
        text: "【2. 留在办公室】",
        nextNodeId: "node_ch4_stay_teacher",
        statChanges: { moral: +15, stress: -15, risk: -10 }
      },
      {
        text: "【1. 沉默地离开办公室】",
        nextNodeId: "node_ch4_leave_warning",
        statChanges: { stress: +5 }
      }
    ]
  },

  node_ch4_leave_warning: {
    id: "node_ch4_leave_warning",
    chapter: "第四章",
    title: "选择",
    bgAtmosphere: "indoor_dark",
    rainIntensity: "none",
    lines: [
      { text: "你正试图转身快步离去，然而老师宽厚温和的话语却让你收回了脚。" },
      { text: "你转回身来，站在高而宽阔的天台办公室里，面对着那张仿佛代表着一线光明的表格。" }
    ],
    nextBtnText: "留下来交谈",
    nextBotNodeId: "node_ch4_stay_teacher"
  },

  node_ch4_stay_teacher: {
    id: "node_ch4_stay_teacher",
    chapter: "第四章",
    title: "思考未来",
    bgAtmosphere: "indoor_dark",
    rainIntensity: "none",
    lines: [
      { text: "你没有离开。" },
      { speaker: "英语老师", text: "老师靠着栏杆，忽然问：“你以后想去哪？”" },
      { speaker: "你", text: "你下意识回答：“不知道。”" },
      { speaker: "英语老师", text: "老师笑了笑。“那就先别急着毁掉自己。”" },
      { text: "那天晚上，你第一次认真开始想未来。" }
    ],
    nextBtnText: "前进，几个月后",
    nextBotNodeId: "node_ch5_leave_here"
  },

  // GOOD PATH: Chapter 5
  node_ch5_leave_here: {
    id: "node_ch5_leave_here",
    chapter: "第五章",
    title: "离开这里",
    bgAtmosphere: "sunshine",
    rainIntensity: "none",
    lines: [
      { text: "几个月后。你拿到了比赛奖金。不算很多，但够你离开原来的环境。" },
      { text: "母亲第一次主动送你去车站。她站在人群里，看起来比以前苍老很多。" },
      { text: "车快开的时候。" },
      { speaker: "母亲", text: "她忽然低声说：“对不起。”" },
      { text: "你怔了一下，却不知道该怎么回答。广播开始催促检票。" },
      { text: "你拿着行李走进车站。阳光从玻璃顶落下来，有点刺眼。但很暖。" }
    ],
    nextBtnText: "登上客车",
    nextBotNodeId: "node_ending_6am"
  },

  node_ending_6am: {
    id: "node_ending_6am",
    chapter: "终局",
    title: "【凌晨六点】",
    bgAtmosphere: "sunshine",
    rainIntensity: "none",
    endingCode: "凌晨六点",
    lines: [
      { text: "【好结局：凌晨六点】" },
      { text: "公交车缓缓驶出旧城区。你坐在最后一排。耳机里放着很轻的音乐。" },
      { text: "窗外的天慢慢亮了。手机震动了一下，是妈妈发来的消息：" },
      { speaker: "母亲", text: "【短信】“到了记得告诉我。”" },
      { text: "你看着那行字。很久以后，轻轻回了一句：" },
      { speaker: "你", text: "“好。”" },
      { text: "公交车驶向城市另一边。而太阳正在升起。" },
      { text: "—— 画面结束 ——" }
    ]
  },


  // SHARED GO WITH HIM SCENE
  node_go_with_him: {
    id: "node_go_with_him",
    chapter: "第一章",
    title: "便利店门前",
    bgAtmosphere: "rainy_heavy",
    rainIntensity: "heavy",
    lines: [
      { speaker: "阿凯", text: "阿凯笑了。“我就知道你不会一直装清高。”" },
      { text: "你没回话，只是拿起书包。外面的雨更大了。" },
      { text: "你们穿过后街，走到一家便利店旁边。阿凯递给你一顶帽子。“进去以后帮我挡一下视线。”" },
      { text: "你心里忽然一沉。“你到底想干什么？”" },
      { speaker: "阿凯", text: "阿凯看了你一眼。“拿点东西而已。”" },
      { text: "便利店里只有一个收银员。四十多岁，正在低头看手机。" },
      { text: "阿凯先走了进去。你站在门口，手心开始冒汗。货架上的监控摄像头缓缓转动。你突然有点想走。" },
      { text: "这时候，阿凯已经把几盒烟塞进书包里。收银员似乎察觉到了什么。" },
      { speaker: "收银员", text: "他抬头：“喂！你们——”" },
      { text: "阿凯猛地冲向门口。与此同时，他冲你低吼：" },
      { speaker: "阿凯", text: "“愣着干什么！拦住他！”" }
    ],
    choices: [
      {
        text: "【1. 冲上去拦住收银员】",
        nextNodeId: "node_block_cashier",
        statChanges: { moral: -15, relationships: +15, risk: +20, stress: +25 }
      },
      {
        text: "【2. 转身逃跑】",
        nextNodeId: "node_run_away",
        statChanges: { moral: +10, relationships: -20, risk: -10, stress: +20 }
      }
    ]
  },


  // NORMAL PATH: RUN AWAY (转身逃跑)
  node_run_away: {
    id: "node_run_away",
    chapter: "第一章",
    title: "仓皇中",
    bgAtmosphere: "rainy_heavy",
    rainIntensity: "heavy",
    lines: [
      { text: "你什么都没想，直接冲进雨里。耳边全是收银员的喊声，还有阿凯骂你的声音。" },
      { text: "你拼命往前跑。鞋踩进积水里，冰冷的雨水灌进裤脚。" },
      { text: "直到跑进一条没人静止的暗巷，你才终于停下。" },
      { text: "呼吸乱得厉害。你扶着墙，脑子里空荡荡的，胃开始一阵阵抽痛。" },
      { text: "远处隐约传来警笛声。你忽然意识到，自己刚刚差一点就被卷进去。" }
    ],
    nextBtnText: "进入第二章：沉默",
    nextBotNodeId: "node_ch2_silence"
  },

  node_ch2_silence: {
    id: "node_ch2_silence",
    chapter: "第二章",
    title: "沉默中的学校",
    bgAtmosphere: "indoor_dark",
    rainIntensity: "light",
    lines: [
      { text: "第二天。学校里已经有人在传便利店偷窃的事情。" },
      { text: "有人说阿凯被带走了，也有人说只是跑了。没人知道真假。" },
      { text: "你坐在教室最后一排。感觉所有人都在偷偷看你。" },
      { text: "这时候，门口突然传来脚步声。阿凯站在那里，脸色很难看。他朝你走了过来，冷冷盯着你。" },
      { speaker: "阿凯", text: "“昨天跑挺快啊。”" },
      { text: "教室里瞬间安静下来。你看着他嘴角的淤青，心里忽然有点发堵。" },
      { speaker: "阿凯", text: "他慢慢走近，压低声音：“你是不是早就想丢下我？”" }
    ],
    choices: [
      {
        text: "【3. 问阿凯为什么没回来帮你】",
        nextNodeId: "node_ch2_ask_why",
        statChanges: { relationships: -15, stress: +10 }
      },
      {
        text: "【1. 保持沉默】",
        nextNodeId: "node_ch2_silence_keep",
        statChanges: { stress: +5, relationships: -10 }
      }
    ]
  },

  node_ch2_silence_keep: {
    id: "node_ch2_silence_keep",
    chapter: "第二章",
    title: "沉默以对",
    bgAtmosphere: "indoor_dark",
    rainIntensity: "none",
    lines: [
      { text: "你没有说话，低下了头。" },
      { speaker: "阿凯", text: "阿凯嗤笑了一声，眼底满是轻蔑。“懦夫。”" },
      { text: "他粗鲁地踹开桌角，大步离开教室。周围的窃窃私语声在一瞬间放到了最大，针一般扎着你。" }
    ],
    nextBtnText: "时间流逝...",
    nextBotNodeId: "node_ch3_blank_time"
  },

  node_ch2_ask_why: {
    id: "node_ch2_ask_why",
    chapter: "第二章",
    title: "反问",
    bgAtmosphere: "indoor_dark",
    rainIntensity: "light",
    lines: [
      { speaker: "你", text: "你看着他，握紧拳头反问他：“为什么那时候你没想到我？你也没回来帮我啊。”" },
      { speaker: "阿凯", text: "阿凯稍微愣了一下。随后冷笑：“帮你？你不会真觉得那种时候有人会管别人吧？”" },
      { text: "他说完后，教室安静了几秒。" },
      { text: "你忽然不知道该说什么。因为你发现，你们其实都一样。都只是想先保住自己。" },
      { text: "阿凯盯着你看了很久。最后什么也没说，直接转身离开。从那以后，他很少再来学校。" }
    ],
    nextBtnText: "进入第三章：空白时间",
    nextBotNodeId: "node_ch3_blank_time"
  },

  node_ch3_blank_time: {
    id: "node_ch3_blank_time",
    chapter: "第三章",
    title: "空白时间",
    bgAtmosphere: "indoor_dark",
    rainIntensity: "none",
    lines: [
      { text: "之后的几个月。你没有再参与那些事情。" },
      { text: "但你也没有真正做出改变。依然是过着沉重疲惫、日复一日的生活。照常上学，照常回家。" },
      { text: "母亲还是经常不在家，家里是空荡冷清的氛围。你的成绩也没有变好。" },
      { text: "有时候深夜路过那家便利店，你依然会想起那场倾盆大雨，以及独自在漆黑小巷狂奔的喘息声。" },
      { text: "你偶尔会收到陌生号码发来的消息。有的是兼职广告，有的是阿凯他们以前聚会的信息。" },
      { text: "但你一次都没有点开和回复。不是因为你突然改邪归正变高尚了。只是你开始觉得累了。" }
    ],
    nextBtnText: "进入第四章：毕业之前",
    nextBotNodeId: "node_ch4_before_graduation"
  },

  node_ch4_before_graduation: {
    id: "node_ch4_before_graduation",
    chapter: "第四章",
    title: "毕业之前",
    bgAtmosphere: "indoor_normal",
    rainIntensity: "none",
    lines: [
      { text: "高三的最后一天。教室里有些嘈杂。大家都在忙着互相填写同学录。" },
      { text: "你一个人靠在窗边。明亮刺眼的阳光照在布满划痕的课桌上。" },
      { text: "班主任缓缓走了过来，把代表高中结束的毕业证书轻轻放到你的桌角，看着你：" },
      { speaker: "班主任", text: "“以后少惹事。”" },
      { speaker: "你", text: "你沉默地盯着那张证书。很久，低声说了一句：“嗯。”" },
      { text: "班主任似乎还想说点什么，但看了看你空空荡荡、在喧闹边缘格格不入的座位，叹了口气离去。" },
      { text: "外面有欢快肆无忌惮的笑声，有人在明晃晃的楼道里拍照合影。" },
      { text: "而你坐在阴影里，看着喧嚣的青春完结。三年结束了。你不知道自己以后到底能去哪里。" }
    ],
    nextBtnText: "走向未来的余晖",
    nextBotNodeId: "node_ending_no_news"
  },

  node_ending_no_news: {
    id: "node_ending_no_news",
    chapter: "终局",
    title: "【没有消息的人】",
    bgAtmosphere: "night_alley",
    rainIntensity: "light",
    endingCode: "没有消息的人",
    lines: [
      { text: "【一般结局：没有消息的人】" },
      { text: "几年过去。高中时代的疯狂与矛盾，都被稀释在平淡无奇的日子中。" },
      { text: "阿凯后来彻底退了学，听其他同学闲聊说他去了外地闯荡，也有人咬定他进了看守所。没人知晓真相。" },
      { text: "而现在的你，在一所街边普通的便利店里面做夜班收银员。拿着微薄的酬劳，重复着一样的人生步骤。" },
      { text: "凌晨两点。便利店感应电动门叮咚打开，外界连绵的微弱雨声倒灌进干燥的超市过道。" },
      { text: "你抬起头，习惯性地扫视，脑海忽然回溯到了许多年前便利店那个雷雨的黄昏。" },
      { text: "当时，如果你在阿凯吼声中再往前挡一步，或是扭头逃跑的步子更决绝一点..." },
      { text: "人生的坐标，不知会不会有分毫改变。可是，现在已经永远没有求证的机会了。" },
      { text: "—— 画面结束 ——" }
    ]
  },


  // BAD PATH: CH1 BLOCK CASHIER (阻拦收银员)
  node_block_cashier: {
    id: "node_block_cashier",
    chapter: "第一章",
    title: "阻断",
    bgAtmosphere: "rainy_heavy",
    rainIntensity: "heavy",
    lines: [
      { text: "你脑子一热，直接冲了过去。撞上了想要追上去的收银员。" },
      { text: "收银员被你迎面撞倒，向后连连倒退了好几步。" },
      { text: "下一秒。阿凯已经推开转门，极其灵敏地消失在朦胧的暴雨街角。" },
      { text: "外面狂风大作，暴雨倾注。还没等你跟上，被激怒的收银员猛地拽住了你的衣角：”你别想跑！“" },
      { text: "你拼了命地试图挣脱。在一阵凶狠的胡乱撕扯扭打声中，听到布料裂开的刺耳响动。" },
      { text: "紧接着。凄厉的警笛声混在沉闷的打雷声中，骤然于店外嘶吼响起，几乎近在咫尺。" },
      { text: "阿凯早已无影无踪，剩下你整个人被沉重而无情地死死按在便利店毫无温度的冰冷地板上。" },
      { text: "脸颊狠狠挤压在坚硬的白色瓷砖之上。耳鸣中只断断续续能辨别两句话：" },
      { speaker: "警员A", text: "“未成年？”" },
      { speaker: "警员B", text: "“先强行带回去。”" },
      { text: "你绝望地合上双眼。心乱如麻，脑中唯剩一个冰冷彻骨的念头：【完了。】" }
    ],
    nextBtnText: "进入第二章：记录",
    nextBotNodeId: "node_ch2_record"
  },

  node_ch2_record: {
    id: "node_ch2_record",
    chapter: "第二章",
    title: "记录与传唤",
    bgAtmosphere: "indoor_dark",
    rainIntensity: "none",
    lines: [
      { text: "第二天。沉闷压抑的学校主任办公室。" },
      { text: "班主任沉着脸，极度艰难落寞地递过来一份猩红的处分决定通知单，停顿良久道：" },
      { speaker: "班主任", text: "“你知道你在法律和学校底线上这意味着什么吗？”" },
      { speaker: "你", text: "你哑口无言，缩着手。望向窗外，体育场上的同龄人还在踢着球，他们的单纯欢笑极其遥远。" },
      { speaker: "班主任", text: "班主任眼角流露失望。“鉴于这的确属于你的第一宗初犯，学校不忍彻底放弃你，再保留学籍一次。”" },
      { speaker: "班主任", text: "“但是警告你，若有第二次记过，你将立即被做退学极其严重的处理。”" },
      { text: "桌面上白纸黑字的通告像巨石死拽着你，几乎让你无法呼吸。" },
      { text: "正在此时，原本安静的门外伴着一阵调笑挪蹭的脚步声——是阿凯。" },
      { text: "他双手抄兜，极其悠然随性地靠在木门框处，冲你扬了扬下巴轻笑：" },
      { speaker: "阿凯", text: "“嘿，出来吗？”" },
      { speaker: "班主任", text: "老师语气猛地拉低沉冰冷：“他已经完了。警告你，以后彻底离这种人远一点！”" },
      { text: "而阿凯仿佛根本没有听到质询，眼神只充满挑衅与玩味地死盯着你：“怎么，走不走？”" }
    ],
    choices: [
      {
        text: "【1. 跟阿凯离开】",
        nextNodeId: "node_leave_with_kai",
        statChanges: { moral: -15, relationships: +20, risk: +20, stress: +10 }
      },
      {
        text: "【2. 选择听从老师】",
        nextNodeId: "node_record_stay_warning",
        statChanges: { stress: +5 }
      }
    ]
  },

  node_record_stay_warning: {
    id: "node_record_stay_warning",
    chapter: "第二章",
    title: "纠结的呼唤",
    bgAtmosphere: "indoor_dark",
    rainIntensity: "none",
    lines: [
      { text: "你脑子有些混乱，想尝试坐在办公室不理他。但阿凯眼神变得极其冷嘲热讽：" },
      { speaker: "阿凯", text: "“哦，好同学，原来是条软狗啊。那你就听老师的话一辈子做个没人要的废物吧。”" },
      { text: "听到“没人要的废物”，你瞬间被戳痛了内心的最脆弱处。压抑已久的不甘、缺钱的急迫和对被孤立的恐惧决了堤。" },
      { text: "最终你咬紧牙关，在老师惊讶乃至愤怒的目光中，一把推开座椅跌跌撞撞地跟上了阿凯。" }
    ],
    nextBtnText: "走出行政楼",
    nextBotNodeId: "node_leave_with_kai"
  },

  node_leave_with_kai: {
    id: "node_leave_with_kai",
    chapter: "第二章",
    title: "泥沼",
    bgAtmosphere: "indoor_dark",
    rainIntensity: "none",
    lines: [
      { text: "你头也不回地跨出办公室，紧跟阿凯的步伐下到一楼大厅。" },
      { speaker: "班主任", text: "背后只留下老师不寒而栗的愤怒高呼：“你想清楚，别后悔！”" },
      { text: "教学楼外的绵延骤雨已经在不知不觉中收敛干净。阿凯靠在廊柱旁掏出烟，漫不经心地递了一根过来。" },
      { speaker: "阿凯", text: "“安了，今晚上有个高收益、非常轻松赚钱的脏活，算上你一个。”" },
      { speaker: "你", text: "你接过烟，嘴唇有些不易察觉的轻颤：“具体要干什么？”" },
      { speaker: "阿凯", text: "阿凯嘴角一斜，极其神秘嘲弄：“很简单，远比昨晚在破店里偷几包烟来得省心轻松。”" }
    ],
    nextBtnText: "进入第三章：第一次动手",
    nextBotNodeId: "node_ch3_first_violent"
  },

  // BAD PATH: CH3 FIRST VIOLENT (第一次动手)
  node_ch3_first_violent: {
    id: "node_ch3_first_violent",
    chapter: "第三章",
    title: "第一次动手",
    bgAtmosphere: "night_alley",
    rainIntensity: "none",
    lines: [
      { text: "凌晨一点。老旧破落的居民安置片区后巷。" },
      { text: "发黄昏暗的路灯忽明忽暗，垃圾箱里传来令人不悦的腥膻味。" },
      { text: "阿凯拉着你走到三个凶神恶煞的街头男人面前。其中一个剔着显眼黄色短发的魁梧混混不屑地审视你：" },
      { speaker: "黄发男人", text: "“小凯，新带来的就是这个弱书生？”" },
      { text: "阿凯讨好地笑了笑连连哈腰：“是他哥，这小子昨天刚为了我跟两个便利店的干过架，足够机灵。”" },
      { text: "黄毛听后嗤笑一声，毫无征兆地从背后丢下一根沉重的冰冷实心铁棍，发出金属撞地咣当刺耳巨响：" },
      { speaker: "你", text: "你被吓得心里登时一紧，不知所措地问：“这是要...干嘛？”" },
      { speaker: "黄发男人", text: "黄毛嘴角咧得更开：“有个老不死的家伙欠了老板几个利息不肯归账。给他骨头松松清醒清醒。”" },
      { text: "你朝昏暗里望去，墙角蜷缩瘫软着一个早被打得满脸是血、拼命在污水滩蠕动哀求的中年汉子：" },
      { speaker: "受害者", text: "“求、求你们，我后天一定拿钱补足！再稍微缓和两天吧，求求你们...”" },
      { text: "黄毛男人冷酷无情地用粗大的肥脚踹住求饶者肩膀。然后眼光锐利，转头锁死在你身上：”由你接手。下手见红。“" },
      { text: "你的脑部血管开始剧烈跳动，手心湿成一片，几乎要把锈迹斑斑的长棍搓脱手。" },
      { text: "所有人目光无形中像嗜血的蚂蟥，静待看你的反应。阿凯凑来拍你的耳根：" },
      { speaker: "阿凯", text: "“给我使劲。关键时刻，可别总像一个任人踩的软蛋和无能废物。”" }
    ],
    choices: [
      {
        text: "【1. 动手】",
        nextNodeId: "node_attack_man",
        statChanges: { moral: -25, relationships: +15, risk: +30, stress: +25 },
        violenceAlert: true
      },
      {
        text: "【2. 犹豫着下不去手】",
        nextNodeId: "node_ch3_hesitate_warning",
        statChanges: { stress: +15 }
      }
    ]
  },

  node_ch3_hesitate_warning: {
    id: "node_ch3_hesitate_warning",
    chapter: "第三章",
    title: "逼迫",
    bgAtmosphere: "night_alley",
    rainIntensity: "none",
    lines: [
      { text: "你哆嗦着连连后退，铁棍几乎要把手烫伤地拿捏不稳：“我...我下不去这个手，这会闹大...”" },
      { speaker: "黄发男人", text: "黄毛脸色顿时垮了下来，一把揪起你的衣领，啪地给了你一个极度响亮的耳光。" },
      { speaker: "黄发男人", text: "“特么的废柴。装什么善男信女，跟我们领了预付款跑便利店犯事的时候你怎么没装白璧？今天不砸，我就废了你！”" },
      { text: "你被一嘴巴抽得两眼直冒金光，嘴角充盈了浓厚得铁锈一般的咸味血腥气。" },
      { text: "阿凯在一旁眼神焦虑，甚至带有恳求，近乎推搡般地把金属棍重新卡在你的指缝里：" },
      { speaker: "阿凯", text: "“听他的！否则我们两个今晚谁也离不开这儿！砸啊！”" },
      { text: "恐惧、窒息、和同伴的催命呼喊在压倒性的恶意下摧毁了你最后的理智防线——" }
    ],
    nextBtnText: "暴虐砸下",
    nextBotNodeId: "node_attack_man"
  },

  node_attack_man: {
    id: "node_attack_man",
    chapter: "第三章",
    title: "见血",
    bgAtmosphere: "night_alley",
    rainIntensity: "none",
    lines: [
      { text: "浑身冰凉的那把重铁棍带着划破黑夜的凄厉重啸，不由自主、狠狠地朝着地上的血影砸了下去。" },
      { text: "直到凄厉刺耳的瘆人惨叫声回荡不绝，你整个人才仿佛如大梦初醒。" },
      { text: "那根本已经麻木、令人不寒而栗的中空喀嚓断裂响，刺激得你直欲剧烈干呕，双腿瘫软地狂退了数步。" },
      { text: "你呆滞空洞地盯着地上彻底不动弹、不断抽搐口吐血沫的男人，大汗淋漓呼吸剧烈紊乱。" },
      { text: "然而，原本冷笑的黄发混混却在此时满意见财地揽过你的身板拍了拍你：" },
      { speaker: "黄发男人", text: "“哈哈哈可以，够种！这回算是真入伙自己人了。”" },
      { text: "阿凯也在一旁擦了擦冷汗，眼神充满前所未有的认可和怪异的崇敬。" },
      { text: "第一回，你竟然在这群黑色的边缘人身上，体会到了被‘认可’、被‘需要’和极度扭曲的‘安全感’。" },
      { text: "你的脑子疯狂轰鸣，仿佛已经认命。此时——" },
      { text: "【系统提示：你的“暴力倾向”正在疯狂上升】" }
    ],
    nextBtnText: "进入第四章：真正的麻烦",
    nextBotNodeId: "node_ch4_real_trouble"
  },

  // BAD PATH: CH4 REAL TROUBLE (真正的麻烦)
  node_ch4_real_trouble: {
    id: "node_ch4_real_trouble",
    chapter: "第四章",
    title: "真正的麻烦",
    bgAtmosphere: "iron_bar",
    rainIntensity: "none",
    lines: [
      { text: "几周后。你已经变成彻底的小混混。十天有八天无故旷课。" },
      { text: "学校打爆了你母亲的电话，但她依旧在牌场流连或与相好喝酒争执，根本没工夫搭理任何人。" },
      { text: "你彻底和阿凯、以及那帮高利贷以及贩烟的歹之徒浸淫在一起。" },
      { text: "直到那个月黑风高、命盘被摔得稀烂的死寂黑夜。交易出现了大漏洞。" },
      { text: "无人的废弃工厂停车场上。对伙拿货后竟反咬一通。两边在一瞬间都亮出了惨白反光的寒冰折叠短钢刀。" },
      { text: "难以掌控的撕裂惨叫与杀戮疯狂引爆。不知是谁歇斯底里狂嚎一声：”跑啊！要死人了！“" },
      { text: "阿凯怒吼着与一名浑身刺青的肌肉男疯狂滚打在一起。血渍溅到四周。" },
      { text: "由于慌乱，倒退的你正好踩到一柄沾带着污泥血迹的弹簧刀。不远处另一个面露杀气的人拎着棍子已经朝你猛扑了过来。" }
    ],
    choices: [
      {
        text: "【1. 拿刀反击】",
        nextNodeId: "node_stab_back",
        statChanges: { moral: -30, relationships: +5, risk: +50, stress: +50 }
      },
      {
        text: "【2. 退让躲避】",
        nextNodeId: "node_ch4_avoid_warning",
        statChanges: { stress: +25 }
      }
    ]
  },

  node_ch4_avoid_warning: {
    id: "node_ch4_avoid_warning",
    chapter: "第四章",
    title: "绝境选择",
    bgAtmosphere: "iron_bar",
    rainIntensity: "none",
    lines: [
      { text: "你本能地打算抱住头往破车底滚去，然而那个歹徒动作极其狠辣，重棍已经呼啸砸来！" },
      { text: "你险险躲过去，半个肩膀骨摩擦得几乎碎裂。他双眼血红，怒吼着要把钢刀往你肚子上扎。" },
      { text: "阿凯在一边正被另一人卡着喉咙，面唇黑红，指缝也满是伤痕，无法拯救你何其绝望。" },
      { text: "在这电光石火的生死关头，唯有你脚底那柄在血泊中烁着冷光的折叠刀——" }
    ],
    nextBtnText: "抓起刀做殊死抵抗！",
    nextBotNodeId: "node_stab_back"
  },

  node_stab_back: {
    id: "node_stab_back",
    chapter: "第四章",
    title: "越界",
    bgAtmosphere: "iron_bar",
    rainIntensity: "none",
    lines: [
      { text: "那一秒你再没有人类正常的思考能力。只是本能般的、把冰冷的刀柄在指骨嵌死，疯魔般往前狠命捅去——" },
      { text: "一下。" },
      { text: "两下。" },
      { text: "刺穿骨肉仿佛气球漏气般细碎的噗噗声...直到第三下、你的整只右手早已黏带饱胀温热的血浆，对方的动作才猛然静止。" },
      { text: "世界似乎在这一瞬间完全失聪了。" },
      { text: "你整张脸溅满密集的浓密血迹。那个人痛苦恐惧地张大口，直勾勾跪倒在地，血液疯狂涌灌在发黄的泥沙之中。" },
      { text: "阿凯在一旁看得目瞪口呆，声音都在极度变调：“你...你杀了他...完蛋了...”" },
      { text: "极近的地方，无数高亢连绵、令人心肺俱裂的漫天警笛尖叫声将夜空划得支离破碎。" },
      { text: "你瘫坐在猩红血塘之中，凝视着自己血肉横糊、不带任何生机的剧烈颤动双手，你终于明白：" },
      { text: "你这一辈子，都已经没有回头路，可以踏入了。" }
    ],
    nextBtnText: "迎来审批与囚禁",
    nextBotNodeId: "node_ending_1724"
  },

  node_ending_1724: {
    id: "node_ending_1724",
    chapter: "终局",
    title: "【编号1724】",
    bgAtmosphere: "iron_bar",
    rainIntensity: "none",
    endingCode: "1724",
    lines: [
      { text: "【最终结局：编号1724】" },
      { text: "重若千钧的铁铸格子大门卡崩咔嚓、死死锁闭合上，那沉痛声音像是敲响你的棺木葬礼。" },
      { text: "寂静的铁笼。你呆坐在不见光亮的昏沉水泥狭室内。四周除了发灰发霉坚硬的暗墙，便是纵横密布的铁格焊栏。" },
      { text: "不苟言笑的管理官头也不抬、极度冰冷公事公办地将一块冰冷的劣质号码牌推到你的胸部卡死：" },
      { speaker: "管理官", text: "“从今天起，别答言你曾有什么父母大名，听好你的代号——编号1724。”" },
      { text: "从那天开始。你的人生和名字彻底从世界上被悄无声息地剪除去。没有亲友，没有来处。" },
      { text: "学校里面关于你的骇人犯罪新闻在惊涛骇浪后，很快化作大家课后索然无味的消遣，不留一丝涟漪。" },
      { text: "阿凯在落得半个残废后也因同案判决，送入了别的管教场所，这辈子再无干涉。" },
      { text: "你呆滞地坐在没有任何棉絮厚度的冰凉铁架床边。任凭悔恨与虚无一点点撕扯灵魂。" },
      { text: "眼神放空向天窗。你突然发疯般想起很多年前那个放学傍晚。冰冷连天、砸得人心慌乱的暴雷豪雨。" },
      { text: "要是那时，你没有在听到缺钱的一刻点头跟阿凯走入雨中，没有越过那道该死的便利店窄门..." },
      { text: "你是否，还可以在明朗干净的夏日阳光里，过着微不足道却坦荡温暖、堂堂正正的少年人生呢？" },
      { text: "—— 画面结束 ——" }
    ]
  }
};
