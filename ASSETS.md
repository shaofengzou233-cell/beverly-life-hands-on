# 美术素材

沿用上一版 beverly-life-prologue 中于 2026-12-11 使用 image_gen 生成的美术。本版 assets/ 自带场景 JPEG，运行不依赖其他游戏目录。以下保留原始生成提示词；原始场景 PNG 保存在上一版项目。

## assets/mansion.png

Use case: illustration-story. Asset: polished illustrated background for a mobile narrative game about working for fictional Beverly Hills celebrities. Wide 1536x1024 composition. Inside a glamorous cream travertine mansion dressing salon with huge arched glass doors opening to turquoise swimming pool, palms and distant Los Angeles hills at golden hour. Emerald velvet armchair to right, foreground elegant manicure desk with small polish bottles left, champagne silk dress on mannequin mid-left, a small white fluffy dog sleeping on ottoman. No people. Sophisticated hand-painted editorial animation background, clean graphic shapes with rich soft lighting, warm coral and teal palette, playful wealthy California atmosphere, crisp attractive details but not cluttered. No text, no UI, no borders, not a collage. Game artwork filling whole image.

## assets/party.png

Use case: illustration-story. Asset: background for same glamorous mobile Beverly Hills narrative game. Wide 1536x1024. Luxurious hillside mansion pool terrace during blue-hour cocktail party, glowing peach villa arches on left, sparkling turquoise infinity pool center, distant LA city lights and palms, floral bar and elegant small groups of adult guests seen as beautiful soft silhouettes in formal clothes, foreground center empty for game overlay. Sophisticated hand-painted editorial animation background, rich teal navy shadows and gold pink lights, glamorous playful mood, stylish 2D animation film quality. No text, logos or UI. Single coherent scene not collage.

## assets/apartment.png

Use case: illustration-story. Asset: background for glamorous Beverly Hills mobile narrative game. Wide 1536x1024. A tiny charming rented Los Angeles studio apartment at morning: sun through window, palm silhouettes outside, modest coral couch, small vanity with nail polish kit, phone and thrifted glamorous fashion magazine on round table, crooked postcard of a huge modern white villa above desk, worn suitcase. No people. Sophisticated hand-painted editorial animation background with clean graphic shapes and soft rich lighting, warm coral, cream and teal accents, aspirational and humorous not sad. No readable text, no UI or collage.

## assets/celebrity.png

Use case: illustration-story. Asset: transparent character sprite for a glamorous Beverly Hills narrative mobile game. One fictional adult female celebrity in her 30s, warm brown skin, expressive dark eyes, glossy shoulder-length black bob, champagne silk one-shoulder evening dress, small emerald earrings. Waist-up portrait, body facing camera turned slightly left, amused warm confident smile, right hand resting naturally on waist, left arm relaxed, anatomically correct. Stylish hand-painted 2D editorial animation character, elegant linework and softly shaded forms, sophisticated not chibi, coral gold light, no resemblance to any real person. Full head and torso within frame with space at edges. No text, no background objects. Genuinely transparent background.


## 网页交付编码

本版复用三张场景 JPEG（原版转换质量 78）。当前主要使用 apartment.jpg 与 mansion.jpg；party.jpg 保留供后续场景衔接。人物原图保留在本地，本次网页不加载。

为降低公网首次载入时间，本版新增 apartment-lite.jpg 与 mansion-lite.jpg，等比缩小为 900×600、JPEG 质量 35，不改动场景内容。两张 900px 小图在后台加载。另提供 400px、质量 22 的 preview JPEG 内联到 HTML，首次即有场景显示，不等待清晰图。大图继续保留。
