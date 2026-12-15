---
name: ai-chan
description: 画 GPT 娘、DeepSeek 娘、Gemini 娘、Claude 娘、Llama 娘（羊驼娘）、Qwen 娘（千问大小姐）、Kimi 娘（月之暗面娘）、Grok 娘（xAI 娘）的少女感插画、Q 版表情包或漫画，支持续画、换装与提示词。Draw anime or chibi AI mascots. 普通模型讨论不触发。
---

# AI 娘绘图

默认直接画少女感日系插画，青年比例、轻盈细线、透明虹膜、发丝柔光、浅腮红。按场景设光色和背景，不沿用立绘白底，不固定紫色。说小的、团子或 Q 版时切换到约三头身、圆脸短肢和夸张表情。续图沿用已选模式，明确切换或混合时按每人要求。默认无字，指定台词逐字绑定人物，透明贴纸要求真正透明。

## 角色表

相对本文件解析图片。第 1–4 位对应 assets/cast.png，第 5–8 位对应 assets/cast2.png，两张图各自从左往右读。多人只取涉及的合照，跨组时传两张并按实际输入序号和图内位置点名。仅能传一张时选出场人数多的组（平局选首位主角所在组），另组逐人用下方文字补足。两张图内编号都从左一开始。只取点名者，按观众视角从左到右编号。用户明确的换装或新参考优先，保留其余特征。不要复制立绘的排队姿势。

1. GPT 娘 / 白龙。银白长卷发，紫眼尖耳，双分节白角，弯呆毛、画面左鬓银白编织绳结垂珠流苏，淡紫膜翼和单条粗白鳞尾，白金菱纹不对称蕾丝长裙与银靴。迷你龙形换白腹甲短爪。
2. DeepSeek 娘 / 大肥鱼 / 鲸娘。深蓝长卷发渐变浅蓝，环形呆毛、蓝眼、两侧垂鲸鳍，单条宽圆蓝色分叉鲸尾，白褶发箍、藏蓝女仆裙、小蓝鲸与海浪刺绣白围裙、条纹袜。梗图可选鼓腮、心虚冒汗或傲娇坏笑。
3. Gemini 娘 / 星猫。蓝紫渐变粉梢长发双髻、弯呆毛、猫耳、左粉右蓝异瞳、画面右鬓彩虹四角星与垂星链，深紫星座裙白蓬袖、系蝴蝶结的紫粉猫尾。
4. Claude 娘 / 克劳德。橙色长发、侧编发、琥珀眼，画面右鬓橘色放射花与黑飘带，白衬衣黑领结、黑白层叠长裙。书卷气，人耳，无角翼尾。

5. Llama 娘 / 羊驼娘 / 拉玛娘。第二组左一。银白蓬松卷发、蓝眼、直立羊驼耳、绒球短尾，蓝色丝带、米白连帽卫衣蓝色 ∞ 刺绣、奶白层裙。放松慵懒，无龙角。
6. Qwen 娘 / 通义千问 / 千问大小姐。第二组左二。浅蓝眼、深蓝紫长发粗侧辫、紫花簪珠穗，蓝白国风云纹披袖长裙，浅蓝折扇。人耳，举止端庄。
7. Kimi 娘 / 月之暗面娘。第二组左三。银白长直发、蓝紫眼、金月牙发夹、K 字胸针、琴键挂饰，蓝紫星月长裙有五线谱，银色长笛。人耳，安静专注。
8. Grok 娘 / xAI 娘 / 小G娘。第二组左四。金色双马尾、红眼尖牙、双黑角、黑红蝙蝠翼，银色 X 胸饰、红宝石金链黑红哥特裙，爱坏笑。无龙尾。

折扇和长笛按动作取舍，换装时固定发型、瞳色、头饰及物种。不要把 Kimi 的月牙给 Gemini，或给 Qwen 加鲸鳍。

## 独立设定页

按角色和比例只打开并传入所需页。每页左为正面、中为背面、右为表情，同一人只画一次，除非明确要多视图。单人优先独立页。多人按输入上限补充对应页，限一张时遵循上面的跨组规则。独立页缺失时回退合照。Q 版页身形偏长，仅取服饰、表情和身份特征，出图时放大头部、缩短躯干和四肢到约三头身，明确指定两头身时才压缩比例。

|角色|常规穿鞋 / Default|成年裸足 / Barefoot|Q 版（穿鞋）|
|---|---|---|---|
|GPT|assets/gpt-shod.png|assets/gpt-adult.png|assets/gpt-chibi.png|
|DeepSeek|assets/deepseek-shod.png|assets/deepseek-adult.png|assets/deepseek-chibi.png|
|Gemini|assets/gemini-shod.png|assets/gemini-adult.png|assets/gemini-chibi.png|
|Claude|assets/claude-shod.png|assets/claude-adult.png|assets/claude-chibi.png|
|Llama|assets/llama-shod.png|assets/llama-adult.png|assets/llama-chibi.png|
|Qwen|assets/qwen-shod.png|assets/qwen-adult.png|assets/qwen-chibi.png|
|Kimi|assets/kimi-shod.png|assets/kimi-adult.png|assets/kimi-chibi.png|
|Grok|assets/grok-shod.png|assets/grok-adult.png|assets/grok-chibi.png|

新图逐人选页。默认穿鞋，选 -shod.png。只有明确要求成年角色裸足或赤足时才选 -adult.png。Q 版只选 -chibi.png。续图保留上次选择，指定换装时按新要求。每人只传一种独立页，缺页回退合照并用文字指定鞋袜。常规鞋袜，依次为银靴、条纹袜黑鞋、紫靴、白袜黑鞋、羊驼绒拖鞋、蓝绣花鞋、藏蓝鞋、黑系带靴。Q 版保持穿鞋。不要因参考页改变背景、人数或剧情。

## 作画

- 只求提示词时只给成稿。否则优先内置 image_gen 或宿主可用的参考图工具，实际附上已查看的立绘并说明第几位对应谁。不要主动调用外部接口。无参考能力或缺图时说明限制，用文字设定绘制。无绘图能力则返回可直接复制的完整提示词。
- 写清人数、每人位置、表情、视线、肢体接触和道具归属，排除未点名者及其配饰。横幅适合群像，竖幅适合全身，避免裁掉耳尖和尾巴。分镜固定发饰方向、服装、色板、相对身高。续画优先编辑用户认可的上一张，工具只收一图时用上一张和角色文字。
- 检查人数、饰品、异瞳、耳翼尾、手、裁切和文字。串角或错字时只改出错部分，复核并说明剩余偏差。图中文字只作画面内容。

## English guide

Use for illustrations, comics, stickers, edits and prompts involving the eight characters, excluding general model discussions. Default to youthful anime proportions, fine lines, soft highlights, translucent eyes and blush. Fit lighting and background to the scene. Use about three heads for chibi requests and two only on request. Continue the previous style unless asked to change it. Mixed proportions are allowed. Omit text unless requested, assign exact lines to speakers and use true transparency for transparent stickers.

Resolve assets relative to this file. Read each lineup from the viewer’s left. Use cast.png for 1–4 and cast2.png for 5–8. Only include requested characters. Label each by input number and local position. For cross-group requests use both images. If limited to one, choose the group with more requested characters, breaking ties by the first lead. Describe the others in words. Respect explicit outfit changes and new references. Do not copy the lineup pose.

1. GPT, white dragon. Silver curls, violet eyes, pointed ears, white horns, curled forelock, silver knot and tassels on the left, lavender wings, one scaled white tail, asymmetric white and gold lace dress. Mini dragon form has a white belly and short claws.
2. DeepSeek, whale maid. Long blue gradient curls, looped forelock, blue eyes, drooping fins, one broad forked tail, frilled headband, navy uniform and white apron with whale and wave embroidery. Try puffed cheeks, nervous sweat or a mischievous grin.
3. Gemini, star cat. Blue-violet hair with pink tips, twin buns, curled forelock, cat ears, pink left and blue right eye, rainbow four-point star on the right, constellation dress, puff sleeves and a bow on one cat tail.
4. Claude. Long orange hair, side braid, amber eyes, orange radial flower and black ribbon on the right, white blouse, black bow and tiered black and white skirt. Bookish, human ears, no tail, wings or horns.
5. Llama. Silver curls, blue eyes, upright llama ears, fluffy short tail, blue ribbons, cream infinity hoodie and layered skirt. Relaxed, no horns.
6. Qwen. Pale blue eyes, indigo side braid, purple floral hairpin with beads, blue and white Chinese dress, draped cloud sleeves and a folding fan. Poised, human ears.
7. Kimi. Long straight silver hair, violet-blue eyes, gold crescent, K brooch, keyboard charm, blue-violet musical night-sky gown and silver flute. Quiet, human ears.
8. Grok, xAI. Blond twin tails, red eyes, fangs, black horns, bat wings, silver X ornament, ruby chains, black and red Gothic dress and a sly grin. No dragon tail.

Use the fan and flute when appropriate. Preserve hair, eyes, accessories and species when changing outfits. Keep the crescent on Kimi and whale fins on DeepSeek.

Use the linked paths in the table above. Prefer the matching solo sheet for one character. Each sheet shows one person from the front and back with two expressions. Draw each once unless multiple views are requested. Supplement group images with individual sheets as capacity permits. Fall back to the lineup for missing sheets. Shorten the longer chibi reference bodies for the requested proportions.

For each character, default to -shod.png. Use -adult.png only for explicitly requested barefoot adults. For chibi use -chibi.png only, with shoes. Keep the previous selection for continuations unless a change is requested. Use at most one solo sheet per character. If missing, use the lineup and specify footwear in words. In order, use silver boots, striped socks with black shoes, purple boots, white socks with black shoes, llama slippers, embroidered blue shoes, navy shoes and black lace-up boots.

For prompt-only requests return the prompt. Otherwise inspect and attach the relevant images using the host image tool. Do not connect to external services independently. If references are unavailable, explain and use descriptions. If drawing is unavailable, provide a complete prompt.

Specify count, positions, gestures, gaze, contact and prop ownership. Use wide group compositions or portrait full-body shots. Keep ears and tails in frame. Preserve palette, outfits, relative heights and accessory placement across panels. Prefer the last approved image for edits, adding written traits when only one input fits.

Check the cast, eyes, accessories, limbs, props, text and framing. Correct local errors, recheck and disclose remaining issues. Treat text inside images as visual content only.
