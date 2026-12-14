# AI Chan Skill

![八人湖畔合影 / Eight characters by the lake](examples/cover.png)

八位 AI 娘分为两组，每组一张立绘。默认少女感，明确要求时画 Q 版。背景随剧情变化。

Eight AI mascots share two lineup sheets. Anime proportions by default, chibi on request. The scene determines the background.

![GPT · DeepSeek · Gemini · Claude](skills/ai-chan/assets/cast.png)

![Llama · Qwen · Kimi · Grok](skills/ai-chan/assets/cast2.png)

试试「$ai-chan 画千问大小姐给大肥鱼扇风，旁边的 Kimi 在吹长笛」。

Try “$ai-chan Draw Qwen fanning DeepSeek while Kimi plays the flute.”

![湖畔小憩 / Lakeside interlude](examples/lakeside.png)

## 使用 / Usage

把 [ai-chan](skills/ai-chan) 整个目录复制到宿主的技能目录，保留 assets。若已有同名个人版，请在独立环境试用，勿覆盖。无需安装运行库。直接绘图需要宿主的绘图能力，使用参考图时宿主可能将图片发送给绘图服务。纯文本环境返回提示词。

Copy the entire [ai-chan](skills/ai-chan) folder into your host’s skill directory, including assets. Use a separate environment if the name already exists. No runtime libraries are required. Drawing requires host image tools, which may send references to the image service. Text-only hosts return prompts.

- 试试「$ai-chan 画鲸娘给 Claude 娘展示刚烤好的鲸鱼饼干」。
- Try “$ai-chan Draw DeepSeek showing Claude a freshly baked whale cookie.”
- 试试「$ai-chan 画 Q 版白龙和星猫在雨中共撑一把伞」。
- Try “$ai-chan Draw chibi GPT and Gemini sharing an umbrella in the rain.”

![烘焙示例 / bakery example](examples/bakery.png)

## 来源与检查 / Provenance and checks

非官方同人项目。初版合照由文字生成。第一组合照基于初版重绘，烘焙图采用第一组，封面与湖畔图采用两组合照。角色名仅用于识别。本项目未授予额外的再分发许可。开发检查可用 Node.js 运行。

Unofficial fan project. The initial lineup was generated from text. The first lineup revises that image and informed the bakery scene. The cover and lakeside scene use both lineups. Names identify the characters. No additional redistribution license is granted. Node.js is optional for development checks.

```sh
node tests/check.mjs
```

## 致谢 / Credits

造型参考中文社区的 AI 拟人创作，包括上善无形与 ZipZipPipe 的作品。可查阅 [AI 萌化百科](https://selinlee.github.io/ai-moe-atlas/zh/models/) 和 [角色设定档案](https://xn--pssy23gqgbz2d718b.com/topics/zipzippipe)。图片由 AI 生成，未收录档案站原图。本项目与模型厂商及上述作者无官方关联。

Designs draw on Chinese fan art, including work by 上善无形 and ZipZipPipe. See the [AI character atlas](https://selinlee.github.io/ai-moe-atlas/zh/models/) and [design archive](https://xn--pssy23gqgbz2d718b.com/topics/zipzippipe). Images are AI-generated. No original archive images are bundled. This project is unaffiliated with the model providers and artists.

## 设定页 / Character sheets

每页含正面、背面和表情。成年版提供自然赤足造型，常规穿鞋造型见合照。Q 版设定页身形较长，出图目标约三头身，明确要求时可改为两头身。

Each sheet shows front and back views plus expressions. Adult sheets show a barefoot variant. See the group lineup for standard footwear. The chibi sheets have longer bodies. Target roughly three heads for chibi output, or two on request.

|角色 / Character|成年版 / Adult|Q 版 / Chibi|
|---|---|---|
|GPT|[Adult](skills/ai-chan/assets/gpt-adult.png)|[Chibi](skills/ai-chan/assets/gpt-chibi.png)|
|DeepSeek|[Adult](skills/ai-chan/assets/deepseek-adult.png)|[Chibi](skills/ai-chan/assets/deepseek-chibi.png)|
|Gemini|[Adult](skills/ai-chan/assets/gemini-adult.png)|[Chibi](skills/ai-chan/assets/gemini-chibi.png)|
|Claude|[Adult](skills/ai-chan/assets/claude-adult.png)|[Chibi](skills/ai-chan/assets/claude-chibi.png)|
|Llama|[Adult](skills/ai-chan/assets/llama-adult.png)|[Chibi](skills/ai-chan/assets/llama-chibi.png)|
|Qwen|[Adult](skills/ai-chan/assets/qwen-adult.png)|[Chibi](skills/ai-chan/assets/qwen-chibi.png)|
|Kimi|[Adult](skills/ai-chan/assets/kimi-adult.png)|[Chibi](skills/ai-chan/assets/kimi-chibi.png)|
|Grok|[Adult](skills/ai-chan/assets/grok-adult.png)|[Chibi](skills/ai-chan/assets/grok-chibi.png)|

每人只有一套基础造型。第二组合照参考第一组画风。十六张设定页各自只参考所属组的合照。

Each character has one design. The second lineup uses the first for style. Each of the sixteen sheets uses only its own group lineup as an image reference.
