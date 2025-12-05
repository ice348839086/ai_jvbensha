# AI 绘画提示词 (ASSET_PROMPTS)

本项目缺失的美术资源生成提示词。推荐使用 Midjourney v6 或 Stable Diffusion XL。

**重要**：所有道具图标必须是**透明背景 PNG**！请在提示词中使用 `transparent background` 或生成后用 remove.bg 等工具去除白底。

---

## 0. 地图平面图 (Maps) - 【缺失】

### 一层平面图 - `map_1f.png`
> **Prompt**:
> Top-down floor plan of a Victorian mansion first floor, architectural blueprint style, dark parchment background, showing: entrance hall, music room, study room, garden access, labeled rooms in elegant font, vintage map aesthetic, sepia tones, detailed ornate borders, game asset style.
>
> **中文描述**:
> 维多利亚庄园一层俯视平面图，建筑蓝图风格，深色羊皮纸背景，显示：大厅、音乐室、书房、花园入口，房间标注使用优雅字体，复古地图美学，棕褐色调，精致装饰边框。

### 二层平面图 - `map_2f.png`
> **Prompt**:
> Top-down floor plan of a Victorian mansion second floor, architectural blueprint style, dark parchment background, showing: master bedroom, guest rooms, balcony, secret passage hints, labeled rooms in elegant font, vintage map aesthetic, sepia tones, detailed ornate borders, game asset style.
>
> **中文描述**:
> 维多利亚庄园二层俯视平面图，建筑蓝图风格，深色羊皮纸背景，显示：主卧、客房、阳台、暗示密道，房间标注使用优雅字体，复古地图美学，棕褐色调，精致装饰边框。

---

## 1. 场景背景 (Backgrounds)

### 花园 (Garden) - `garden_bg.png`
> **Prompt**:
> An eerie, abandoned Victorian garden at night, heavy fog, withered rose bushes, moonlight breaking through dark clouds, gothic atmosphere, mysterious and unsettling, visual novel background style, high resolution, detailed textures.
>
> **中文描述**:
> 夜晚的荒废维多利亚式花园，浓雾弥漫，枯萎的玫瑰丛，月光穿过乌云，哥特式氛围，神秘且令人不安，视觉小说背景风格。

### 音乐室 (Music Room) - `music_room_bg.png`
> **Prompt**:
> A dark and luxurious Victorian music room, grand piano in the center, spilled red wine on the carpet, scattered sheet music on the floor, dim candlelight, shadows, murder mystery scene, visual novel background style, detailed interior.
>
> **中文描述**:
> 昏暗奢华的维多利亚式音乐室，中央有一架三角钢琴，地毯上泼洒着红酒，地板上散落着乐谱，微弱的烛光，阴影，谋杀案现场，视觉小说背景风格。

### 庄园大厅 (Entrance Hall) - `entrance_bg.png` (优化版)
> **Prompt**:
> Grand entrance hall of a Victorian mansion, dusty and abandoned, large staircase, chandelier with cobwebs, atmospheric lighting, gloomy, visual novel background style.

### 私人书房 (Study) - `study_bg.png` (优化版)
> **Prompt**:
> A cluttered Victorian study room, bookshelves filled with old books, a messy wooden desk with an open diary, vintage lamp, secret atmosphere, visual novel background style.

---

## 2. 道具图标 (Items) - ⚠️ 必须透明背景

**生成要求**：
- 必须使用 `transparent background` 或 `isolated, no background`
- 如果生成后有白底，请使用 [remove.bg](https://www.remove.bg/) 去除
- 推荐尺寸：512x512 或 256x256

### 散落的乐谱 (Sheet Music) - `item_sheet_music.png`
> **Prompt**:
> Old vintage sheet music pages, scattered, handwritten notes in ink, slightly yellowed paper, game item icon, 2D art style, **transparent background, PNG, no background**

### 破碎酒杯 (Broken Wine Glass) - `item_wine_glass.png`
> **Prompt**:
> A broken crystal wine glass with shards, red wine residue stains, dramatic lighting, game item icon, **transparent background, PNG, isolated object, no background**

### 空药瓶 (Empty Poison Bottle) - `item_poison.png`
> **Prompt**:
> An antique small glass apothecary bottle, empty, label torn off, dark green glass, ominous vibe, game item icon, **transparent background, PNG, isolated object, no background**

### 日记本 (Diary) - `item_diary.png`
> **Prompt**:
> A worn leather-bound diary, closed, brass lock, vintage aged look, mysterious, game item icon, **transparent background, PNG, isolated object, no background**

### 旧报纸 (Old Newspaper) - `item_letter.png`
> **Prompt**:
> Folded old newspaper or letter, yellowed paper, vintage Victorian era, slightly crumpled, game item icon, **transparent background, PNG, isolated object, no background**

### 钥匙 (Key) - `item_key.png`
> **Prompt**:
> An ornate antique brass skeleton key, Victorian style, intricate design, aged patina, game item icon, **transparent background, PNG, isolated object, no background**

---

## 快速去白底工具

如果生成的图片有白色背景，可以使用以下工具快速去除：

1. **remove.bg** - https://www.remove.bg/ （免费在线工具）
2. **Photoshop** - 魔棒工具选中白色区域删除
3. **GIMP** - 颜色到Alpha功能
4. **Canva** - 背景移除功能
