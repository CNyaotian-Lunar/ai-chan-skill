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

非官方同人项目。初版合照由文字生成。第一组合照基于初版重绘，烘焙图采用第一组，封面与湖畔图采用两组合照。角色名仅用于识别。开发检查可用 Node.js 运行。

Unofficial fan project. The initial lineup was generated from text. The first lineup revises that image and informed the bakery scene. The cover and lakeside scene use both lineups. Names identify the characters. Node.js is optional for development checks.

```sh
node tests/check.mjs
```

## 许可与素材 / License and artwork

本项目原创的 Skill 提示词、脚本和文档文字采用 [MIT 许可证](LICENSE)。分发副本或实质性部分时，请保留版权声明和许可声明。

The [MIT License](LICENSE) covers the project's original Skill prompts, scripts and documentation text. Keep the copyright and permission notices in copies or substantial portions.

**图片素材**　仓库中的 AI 生成图片（包括设定页、合照、封面和示例，即使嵌入文档）均不在 MIT 许可范围内。在维护者有权授权的范围内，你可以下载、保存并随 Skill 使用这些图片作为绘图参考。若要另行发布、打包分发（包括随项目副本分发）或将这些图片本身用于商业用途，请先取得相关权利人的许可，除非法律另有允许。这些条件仅针对仓库中的图片，不规定新生成作品的许可。

**Artwork**　The MIT License excludes all AI-generated images in this repository, including character sheets, lineups, the cover and examples, even when embedded in documentation. To the extent the maintainer can grant permission, you may download, store and use these images as drawing references with the Skill. Obtain permission from the relevant rights holders before republishing, bundling (including with a copy of the project) or commercially using the images themselves, unless otherwise permitted by law. These terms cover the bundled images only and do not set the license for new outputs.

**非官方同人项目**　各 AI 产品名称、商标和标识归各自权利人所有，仅用于识别。本项目与相关品牌无隶属关系，未获其赞助或背书，也不授予商标使用权。

**Unofficial fan project**　AI product names, trademarks and logos belong to their respective owners and appear for identification only. This project is unaffiliated with the brands and is neither sponsored nor endorsed by them. No trademark rights are granted.

## 致谢 / Credits

造型参考中文社区的 AI 拟人创作，包括上善无形与 ZipZipPipe 的作品。可查阅 [AI 萌化百科](https://selinlee.github.io/ai-moe-atlas/zh/models/) 和 [角色设定档案](https://xn--pssy23gqgbz2d718b.com/topics/zipzippipe)。图片由 AI 生成，未收录档案站原图。本项目与模型厂商及上述作者无官方关联。

Designs draw on Chinese fan art, including work by 上善无形 and ZipZipPipe. See the [AI character atlas](https://selinlee.github.io/ai-moe-atlas/zh/models/) and [design archive](https://xn--pssy23gqgbz2d718b.com/topics/zipzippipe). Images are AI-generated. No original archive images are bundled. This project is unaffiliated with the model providers and artists.

## 设定页 / Character sheets

每页含正面、背面和表情。八位角色共 24 张设定页。默认使用常规穿鞋版，明确指定成年角色裸足时才选裸足版。Q 版保持穿鞋。Q 版设定页身形较长，出图目标约三头身，明确要求时可改为两头身。

Each sheet shows front and back views plus expressions. There are 24 sheets for eight characters. Standard footwear is the default. Use the barefoot variant only on explicit request for an adult character. Chibi characters keep their shoes on. The chibi sheets have longer bodies. Target roughly three heads for chibi output, or two on request.

|角色 / Character|常规穿鞋 / Default|成年裸足 / Barefoot|Q 版 / Chibi|
|---|---|---|---|
|GPT|[穿鞋 / Shod](skills/ai-chan/assets/gpt-shod.png)|[裸足 / Barefoot](skills/ai-chan/assets/gpt-adult.png)|[Chibi](skills/ai-chan/assets/gpt-chibi.png)|
|DeepSeek|[穿鞋 / Shod](skills/ai-chan/assets/deepseek-shod.png)|[裸足 / Barefoot](skills/ai-chan/assets/deepseek-adult.png)|[Chibi](skills/ai-chan/assets/deepseek-chibi.png)|
|Gemini|[穿鞋 / Shod](skills/ai-chan/assets/gemini-shod.png)|[裸足 / Barefoot](skills/ai-chan/assets/gemini-adult.png)|[Chibi](skills/ai-chan/assets/gemini-chibi.png)|
|Claude|[穿鞋 / Shod](skills/ai-chan/assets/claude-shod.png)|[裸足 / Barefoot](skills/ai-chan/assets/claude-adult.png)|[Chibi](skills/ai-chan/assets/claude-chibi.png)|
|Llama|[穿鞋 / Shod](skills/ai-chan/assets/llama-shod.png)|[裸足 / Barefoot](skills/ai-chan/assets/llama-adult.png)|[Chibi](skills/ai-chan/assets/llama-chibi.png)|
|Qwen|[穿鞋 / Shod](skills/ai-chan/assets/qwen-shod.png)|[裸足 / Barefoot](skills/ai-chan/assets/qwen-adult.png)|[Chibi](skills/ai-chan/assets/qwen-chibi.png)|
|Kimi|[穿鞋 / Shod](skills/ai-chan/assets/kimi-shod.png)|[裸足 / Barefoot](skills/ai-chan/assets/kimi-adult.png)|[Chibi](skills/ai-chan/assets/kimi-chibi.png)|
|Grok|[穿鞋 / Shod](skills/ai-chan/assets/grok-shod.png)|[裸足 / Barefoot](skills/ai-chan/assets/grok-adult.png)|[Chibi](skills/ai-chan/assets/grok-chibi.png)|

每人只有一套基础造型。第二组合照参考第一组画风。原有的裸足和 Q 版设定页参考各自的分组合照。新增的八张穿鞋页同时参考同角色的裸足页和所属组的合照。

Each character has one design. The second lineup uses the first for style. The original barefoot and chibi sheets use their respective lineups. The eight new standard sheets use both the individual barefoot sheet and the corresponding lineup.
