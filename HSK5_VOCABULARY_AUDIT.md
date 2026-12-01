# HSK 5 Vocabulary Audit

_Generated 2026-12-01T14:14:14+00:00 · read-only audit · dataset SHA-256 `0e2d14886c749162…` (unchanged)_

> **No changes have been applied to the HSK 5 dataset.** Everything below is a finding or a proposal awaiting your approval.

## Summary

| Metric | Value |
|---|---:|
| Current HSK 5 vocabulary (unique headwords) | 2,163 |
| Band 5 reference rows / unique headwords | 1,071 / 1,067 |
| Cumulative Bands 1–5 reference rows / unique headwords | 4,316 / 4,223 |
| **A · Band 5** exact headword matches | 1,066 |
| **A · Band 5** matches only after normalisation | 1 |
| **A · Band 5** missing from HSK 5 | 0 |
| **A · Band 5** additional in HSK 5 (not in Band 5) | 1,096 |
| **A · Band 5** coverage of the reference | 100.0% |
| **B · Bands 1–5** exact headword matches | 1,844 |
| **B · Bands 1–5** matches only after normalisation | 1 |
| **B · Bands 1–5** missing from HSK 5 | 2,378 |
| **B · Bands 1–5** additional in HSK 5 (not in Bands 1–5) | 318 |
| **B · Bands 1–5** coverage of the reference | 43.7% |
| Duplicate headwords inside the HSK 5 dataset | 0 |
| Pronunciation differences on matched rows (all types) | 50 |
| Reference readings not present in HSK 5 entries | 9 |
| Meaning mismatches | not verifiable (reference CSVs have no meanings) |
| HSK 5 entries without part of speech | 0 |
| Proposed POS entries needing manual review | 145 |

**Verdict:** the current HSK 5 dataset **matches neither list exactly**.

### Where the current HSK 5 words sit in HSK 3.0

| Lowest HSK 3.0 band | Existing entries |
|---|---:|
| 1 | 5 |
| 2 | 60 |
| 3 | 346 |
| 4 | 377 |
| 5 | 1,057 |
| not in 1–5 | 318 |

| Existing source(s) | Band | Entries |
|---|---|---:|
| BAND5 + HSK5 | 2 | 1 |
| BAND5 + HSK5 | 5 | 203 |
| BAND5 | 1 | 2 |
| BAND5 | 2 | 2 |
| BAND5 | 3 | 1 |
| BAND5 | 4 | 4 |
| BAND5 | 5 | 854 |
| HSK5 | 1 | 3 |
| HSK5 | 2 | 57 |
| HSK5 | 3 | 345 |
| HSK5 | 4 | 373 |
| HSK5 | not in 1–5 | 318 |

Interpretation: the dataset is the union of the old **HSK 2.0 Level 5** list (1,300 words) and the **HSK 3.0 Band 5** list (1,067 unique headwords). Every Band 5 headword is present, which is why comparison A has no missing words but many additional ones (the HSK 2.0 words). Against the cumulative 3.0 list, most Band 1–4 vocabulary is absent because the dataset never contained the lower bands.

## Reference data issues

- All five CSVs have the expected row counts (500 / 772 / 973 / 1,000 / 1,071), contiguous ids and no empty cells.
- Headwords repeated inside one band file (distinct readings or senses, kept separate): band 1: 地 (de/dì), 干 (gān/gàn), 还 (hái/huán); band 2: 长 (cháng/zhǎng), 倒 (dǎo/dào), 得 (dé/de), 老 (lǎo/lǎo), 面 (miàn/miàn), 省 (shěng/shěng), 实在 (shízài/shízai), 头 (tóu/tou); band 3: 把 (bǎ/bǎ), 背 (bēi/bèi), 初 (chū/chū), 调 (diào/tiáo), 精神 (jīngshén/jīngshen), 任 (rèn/rèn), 为 (wéi/wéi); band 4: 倒车 (dǎochē/dàochē), 划 (huá/huà), 卷 (juǎn/juàn), 批 (pī/pī), 挑 (tiāo/tiǎo); band 5: 编辑 (biānjí/biānji/biānjí/biānji), 品 (pǐn/pǐn/pǐn/pǐn), 扇 (shān/shàn/shān/shàn), 吐 (tǔ/tù/tǔ/tù).
- 63 headwords appear in more than one band (e.g. a basic sense in Band 1 and another function later); the lowest band is used for placement.
- Homograph numbers (称1/称2, 面1/面2) and annotations like 家（科学家）, 有（一）些, 爸爸|爸, 谁 shéi/shuí, …极了 are preserved in the raw columns and normalised only for comparison.
- The CSV drops the part-of-speech annotations printed in `vocabulary_band5.pdf` (e.g. 称²（动）, 打（介）); those annotations were used as hints in the POS proposal.
- The CSV gives 差点儿 as **chàdiǎnr** (the PDF had chā(yì)diǎnr); the existing dataset already uses chàdiǎnr via a manual override.

## Missing vocabulary

### Missing from Band 5 itself (comparison A) (0)

_None._

### Missing from cumulative Bands 1–5 only (comparison B) (2,378)

| Chinese | Pinyin | Thai meaning | Original band | Missing from |
|---|---|---|---|---|
| 爱 | ài | รัก | 1 | Bands 1–5 (cumulative) |
| 爱好 | àihào | งานอดิเรก | 1 | Bands 1–5 (cumulative) |
| 八 | bā | แปด (8) | 1 | Bands 1–5 (cumulative) |
| 爸爸 | bàba | พ่อ | 1 | Bands 1–5 (cumulative) |
| 吧 | ba | คำลงท้าย ชวน/เดา | 1 | Bands 1–5 (cumulative) |
| 白 | bái | สีขาว / เปล่า ๆ / สูญเปล่า | 1, 3 | Bands 1–5 (cumulative) |
| 白天 | báitiān | กลางวัน | 1 | Bands 1–5 (cumulative) |
| 百 | bǎi | ร้อย (100) | 1 | Bands 1–5 (cumulative) |
| 班 | bān | ห้อง / ชั้นเรียน | 1 | Bands 1–5 (cumulative) |
| 半 | bàn | ครึ่ง | 1 | Bands 1–5 (cumulative) |
| 半年 | bàn nián | ครึ่งปี | 1 | Bands 1–5 (cumulative) |
| 半天 | bàntiān | ครึ่งวัน / นานมาก | 1 | Bands 1–5 (cumulative) |
| 帮 | bāng | ช่วย | 1 | Bands 1–5 (cumulative) |
| 帮忙 | bāngmáng | ช่วยทำ (ให้ความช่วยเหลือ) | 1 | Bands 1–5 (cumulative) |
| 包 | bāo | กระเป๋า / ห่อ | 1 | Bands 1–5 (cumulative) |
| 包子 | bāozi | ซาลาเปา | 1 | Bands 1–5 (cumulative) |
| 杯 | bēi | ลักษณนาม: แก้ว | 1 | Bands 1–5 (cumulative) |
| 杯子 | bēizi | แก้วน้ำ | 1 | Bands 1–5 (cumulative) |
| 北 | běi | ทิศเหนือ | 1 | Bands 1–5 (cumulative) |
| 北边 | běibian | ด้านเหนือ | 1 | Bands 1–5 (cumulative) |
| 北京 | Běijīng | ปักกิ่ง | 1 | Bands 1–5 (cumulative) |
| 本 | běn | ลักษณนาม: เล่ม | 1 | Bands 1–5 (cumulative) |
| 本子 | běnzi | สมุดจด | 1 | Bands 1–5 (cumulative) |
| 比 | bǐ | กว่า / เทียบกับ | 1 | Bands 1–5 (cumulative) |
| 别 | bié | อย่า (ห้าม) / จากลา / แยก | 1, 4 | Bands 1–5 (cumulative) |
| 别的 | biéde | อย่างอื่น | 1 | Bands 1–5 (cumulative) |
| 别人 | biérén | คนอื่น | 1 | Bands 1–5 (cumulative) |
| 病 | bìng | ป่วย / โรค | 1 | Bands 1–5 (cumulative) |
| 病人 | bìngrén | ผู้ป่วย | 1 | Bands 1–5 (cumulative) |
| 不大 | bù dà | ไม่ค่อย… | 1 | Bands 1–5 (cumulative) |
| 不对 | bùduì | ไม่ถูก / ผิด | 1 | Bands 1–5 (cumulative) |
| 不客气 | bù kèqì | ไม่เป็นไร / ยินดี | 1 | Bands 1–5 (cumulative) |
| 不用 | bùyòng | ไม่ต้อง | 1 | Bands 1–5 (cumulative) |
| 不 | bù | ไม่ | 1 | Bands 1–5 (cumulative) |
| 菜 | cài | กับข้าว / ผัก | 1 | Bands 1–5 (cumulative) |
| 茶 | chá | ชา | 1 | Bands 1–5 (cumulative) |
| 差 | chà | ขาด / แย่ | 1 | Bands 1–5 (cumulative) |
| 常 | cháng | บ่อย ๆ | 1 | Bands 1–5 (cumulative) |
| 常常 | chángcháng | บ่อย ๆ | 1 | Bands 1–5 (cumulative) |
| 唱 | chàng | ร้อง | 1 | Bands 1–5 (cumulative) |
| 唱歌 | chànggē | ร้องเพลง | 1 | Bands 1–5 (cumulative) |
| 车 | chē | รถ | 1 | Bands 1–5 (cumulative) |
| 车票 | chēpiào | ตั๋วรถ | 1 | Bands 1–5 (cumulative) |
| 车上 | chē shang | บนรถ | 1 | Bands 1–5 (cumulative) |
| 车站 | chēzhàn | สถานีรถ | 1 | Bands 1–5 (cumulative) |
| 吃 | chī | กิน | 1 | Bands 1–5 (cumulative) |
| 吃饭 | chīfàn | กินข้าว | 1 | Bands 1–5 (cumulative) |
| 出 | chū | ออก | 1 | Bands 1–5 (cumulative) |
| 出来 | chūlái | ออกมา | 1 | Bands 1–5 (cumulative) |
| 出去 | chūqù | ออกไป | 1 | Bands 1–5 (cumulative) |
| 穿 | chuān | ใส่ (เสื้อผ้า) | 1 | Bands 1–5 (cumulative) |
| 床 | chuáng | เตียง | 1 | Bands 1–5 (cumulative) |
| 次 | cì | ครั้ง / รอง / ด้อยกว่า | 1, 4 | Bands 1–5 (cumulative) |
| 从 | cóng | จาก / ตั้งแต่ | 1 | Bands 1–5 (cumulative) |
| 错 | cuò | ผิด | 1 | Bands 1–5 (cumulative) |
| 打车 | dǎchē | เรียกแท็กซี่ | 1 | Bands 1–5 (cumulative) |
| 打电话 | dǎ diànhuà | โทรศัพท์ | 1 | Bands 1–5 (cumulative) |
| 打开 | dǎkāi | เปิด | 1 | Bands 1–5 (cumulative) |
| 打球 | dǎ qiú | เล่นลูกบอล | 1 | Bands 1–5 (cumulative) |
| 大 | dà | ใหญ่ | 1 | Bands 1–5 (cumulative) |
| 大学 | dàxué | มหาวิทยาลัย | 1 | Bands 1–5 (cumulative) |
| 大学生 | dàxuéshēng | นักศึกษา | 1 | Bands 1–5 (cumulative) |
| 到 | dào | ถึง | 1 | Bands 1–5 (cumulative) |
| 得到 | dédào | ได้รับ | 1 | Bands 1–5 (cumulative) |
| 地 | de / dì | ตัวช่วยขยายกริยา 地 / พื้นดิน / แผ่นดิน | 1 | Bands 1–5 (cumulative) |
| 的 | de | ของ / 的 | 1 | Bands 1–5 (cumulative) |
| 等 | děng | รอ / และอื่น ๆ (etc.) | 1, 2 | Bands 1–5 (cumulative) |
| 地点 | dìdiǎn | สถานที่ | 1 | Bands 1–5 (cumulative) |
| 地方 | dìfang / dìfāng | สถานที่ / ท้องถิ่น | 1, 4 | Bands 1–5 (cumulative) |
| 地上 | dìshang | บนพื้น | 1 | Bands 1–5 (cumulative) |
| 地图 | dìtú | แผนที่ | 1 | Bands 1–5 (cumulative) |
| 弟弟 | dìdi | น้องชาย | 1 | Bands 1–5 (cumulative) |
| 第 | dì | ที่… (ลำดับ) | 1 | Bands 1–5 (cumulative) |
| 点 | diǎn | โมง / จุด | 1 | Bands 1–5 (cumulative) |
| 电 | diàn | ไฟฟ้า | 1 | Bands 1–5 (cumulative) |
| 电话 | diànhuà | โทรศัพท์ | 1 | Bands 1–5 (cumulative) |
| 电脑 | diànnǎo | คอมพิวเตอร์ | 1 | Bands 1–5 (cumulative) |
| 电视 | diànshì | โทรทัศน์ | 1 | Bands 1–5 (cumulative) |
| 电视机 | diànshìjī | เครื่องทีวี | 1 | Bands 1–5 (cumulative) |
| 电影 | diànyǐng | ภาพยนตร์ | 1 | Bands 1–5 (cumulative) |
| 电影院 | diànyǐngyuàn | โรงหนัง | 1 | Bands 1–5 (cumulative) |
| 东 | dōng | ทิศตะวันออก | 1 | Bands 1–5 (cumulative) |
| 东边 | dōngbian | ด้านตะวันออก | 1 | Bands 1–5 (cumulative) |
| 东西 | dōngxi | สิ่งของ | 1 | Bands 1–5 (cumulative) |
| 动 | dòng | ขยับ / เคลื่อนไหว | 1 | Bands 1–5 (cumulative) |
| 动作 | dòngzuò | ท่าทาง / การเคลื่อนไหว | 1 | Bands 1–5 (cumulative) |
| 都 | dōu | ทั้งหมด | 1 | Bands 1–5 (cumulative) |
| 读 | dú | อ่าน | 1 | Bands 1–5 (cumulative) |
| 读书 | dúshū | อ่านหนังสือ / เรียน | 1 | Bands 1–5 (cumulative) |
| 对 | duì | ถูก / ใช่ / ต่อ / กับ (ผู้รับ) | 1, 2 | Bands 1–5 (cumulative) |
| 对不起 | duìbuqǐ | ขอโทษ | 1 | Bands 1–5 (cumulative) |
| 多 | duō | มาก / เยอะ / …เท่าไร (多+adj.) | 1, 2 | Bands 1–5 (cumulative) |
| 多少 | duōshao | เท่าไร | 1 | Bands 1–5 (cumulative) |
| 饿 | è | หิว | 1 | Bands 1–5 (cumulative) |
| 儿子 | érzi | ลูกชาย | 1 | Bands 1–5 (cumulative) |
| 二 | èr | สอง (2) | 1 | Bands 1–5 (cumulative) |
| 饭 | fàn | ข้าว / มื้ออาหาร | 1 | Bands 1–5 (cumulative) |
| 饭店 | fàndiàn | ร้านอาหาร / โรงแรม | 1 | Bands 1–5 (cumulative) |
| 房间 | fángjiān | ห้อง | 1 | Bands 1–5 (cumulative) |
| 房子 | fángzi | บ้าน | 1 | Bands 1–5 (cumulative) |
| 放 | fàng | วาง / ใส่ | 1 | Bands 1–5 (cumulative) |
| 放假 | fàngjià | หยุด / ปิดเทอม | 1 | Bands 1–5 (cumulative) |
| 放学 | fàngxué | เลิกเรียน | 1 | Bands 1–5 (cumulative) |
| 飞 | fēi | บิน | 1 | Bands 1–5 (cumulative) |
| 飞机 | fēijī | เครื่องบิน | 1 | Bands 1–5 (cumulative) |
| 非常 | fēicháng | มาก ๆ | 1 | Bands 1–5 (cumulative) |
| 分 | fēn | นาที / แบ่ง / คะแนน | 1, 2 | Bands 1–5 (cumulative) |
| 风 | fēng | ลม | 1 | Bands 1–5 (cumulative) |
| 干 | gān / gàn | แห้ง / ทำ (干活) | 1 | Bands 1–5 (cumulative) |
| 干净 | gānjìng | สะอาด | 1 | Bands 1–5 (cumulative) |
| 干什么 | gàn shénme | ทำอะไร / จะทำอะไร | 1 | Bands 1–5 (cumulative) |
| 高 | gāo | สูง | 1 | Bands 1–5 (cumulative) |
| 高兴 | gāoxìng | ดีใจ | 1 | Bands 1–5 (cumulative) |
| 告诉 | gàosu | บอก | 1 | Bands 1–5 (cumulative) |
| 哥哥 | gēge | พี่ชาย | 1 | Bands 1–5 (cumulative) |
| 歌 | gē | เพลง | 1 | Bands 1–5 (cumulative) |
| 个 | gè | ลักษณนามทั่วไป | 1 | Bands 1–5 (cumulative) |
| 给 | gěi | ให้ / แก่ | 1 | Bands 1–5 (cumulative) |
| 跟 | gēn | กับ / ตาม | 1 | Bands 1–5 (cumulative) |
| 工作 | gōngzuò | งาน / ทำงาน | 1 | Bands 1–5 (cumulative) |
| 关 | guān | ปิด / ด่าน / เกี่ยวข้อง | 1, 4 | Bands 1–5 (cumulative) |
| 关上 | guānshang | ปิดให้สนิท | 1 | Bands 1–5 (cumulative) |
| 贵 | guì | แพง | 1 | Bands 1–5 (cumulative) |
| 国 | guó | ประเทศ | 1 | Bands 1–5 (cumulative) |
| 国家 | guójiā | ประเทศ / รัฐ | 1 | Bands 1–5 (cumulative) |
| 国外 | guó wài | ต่างประเทศ | 1 | Bands 1–5 (cumulative) |
| 过 | guò / guo | ผ่าน / ใช้ชีวิต / ฉลอง / เคย… มาแล้ว | 1, 2 | Bands 1–5 (cumulative) |
| 还 | hái / huán | ยัง / ยังคง / คืน | 1 | Bands 1–5 (cumulative) |
| 还是 | háishi | หรือ / ยังคง | 1 | Bands 1–5 (cumulative) |
| 还有 | hái yǒu | ยังมี / และยัง | 1 | Bands 1–5 (cumulative) |
| 孩子 | háizi | เด็ก / ลูก | 1 | Bands 1–5 (cumulative) |
| 汉语 | Hànyǔ | ภาษาจีน | 1 | Bands 1–5 (cumulative) |
| 汉字 | Hànzì | ตัวอักษรจีน | 1 | Bands 1–5 (cumulative) |
| 好 | hǎo / hào | ดี / เรียบร้อย / ตกลง / ชอบ / ติด (นิสัย) | 1, 2, 4 | Bands 1–5 (cumulative) |
| 好吃 | hǎochī | อร่อย | 1 | Bands 1–5 (cumulative) |
| 好看 | hǎokàn | สวย / น่าดู | 1 | Bands 1–5 (cumulative) |
| 好听 | hǎotīng | ไพเราะ | 1 | Bands 1–5 (cumulative) |
| 好玩儿 | hǎowánr | สนุก | 1 | Bands 1–5 (cumulative) |
| 号 | hào | วันที่ / เบอร์ | 1 | Bands 1–5 (cumulative) |
| 喝 | hē | ดื่ม | 1 | Bands 1–5 (cumulative) |
| 和 | hé | และ / กับ | 1 | Bands 1–5 (cumulative) |
| 很 | hěn | มาก | 1 | Bands 1–5 (cumulative) |
| 后 | hòu | หลัง | 1 | Bands 1–5 (cumulative) |
| 后边 | hòubian | ข้างหลัง | 1 | Bands 1–5 (cumulative) |
| 后天 | hòutiān | มะรืนนี้ | 1 | Bands 1–5 (cumulative) |
| 花 | huā | ดอกไม้ / ใช้จ่าย / ใช้เวลา / ลาย / ตาลาย | 1, 2, 4 | Bands 1–5 (cumulative) |
| 话 | huà | คำพูด | 1 | Bands 1–5 (cumulative) |
| 坏 | huài | เสีย / ไม่ดี | 1 | Bands 1–5 (cumulative) |
| 回 | huí | กลับ / ครั้ง / เรื่อง | 1, 2 | Bands 1–5 (cumulative) |
| 回答 | huídá | ตอบ | 1 | Bands 1–5 (cumulative) |
| 回到 | huídào | กลับถึง | 1 | Bands 1–5 (cumulative) |
| 回家 | huí jiā | กลับบ้าน | 1 | Bands 1–5 (cumulative) |
| 回来 | huílái | กลับมา | 1 | Bands 1–5 (cumulative) |
| 回去 | huíqù | กลับไป | 1 | Bands 1–5 (cumulative) |
| 会 | huì | เป็น / ทำได้ / จะ / คงจะ | 1, 2 | Bands 1–5 (cumulative) |
| 火车 | huǒchē | รถไฟ | 1 | Bands 1–5 (cumulative) |
| 机场 | jīchǎng | สนามบิน | 1 | Bands 1–5 (cumulative) |
| 机票 | jīpiào | ตั๋วเครื่องบิน | 1 | Bands 1–5 (cumulative) |
| 鸡蛋 | jīdàn | ไข่ไก่ | 1 | Bands 1–5 (cumulative) |
| 几 | jǐ | กี่ (ถามจำนวน) | 1 | Bands 1–5 (cumulative) |
| 记 | jì | จำ / จด | 1 | Bands 1–5 (cumulative) |
| 记得 | jìde | จำได้ | 1 | Bands 1–5 (cumulative) |
| 记住 | jìzhù | จำไว้ให้ดี | 1 | Bands 1–5 (cumulative) |
| 家 | jiā | บ้าน / ครอบครัว / -นัก / ผู้เชี่ยวชาญ | 1, 2 | Bands 1–5 (cumulative) |
| 家里 | jiā li | ที่บ้าน | 1 | Bands 1–5 (cumulative) |
| 家人 | jiārén | คนในครอบครัว | 1 | Bands 1–5 (cumulative) |
| 间 | jiān | ลักษณนาม: ห้อง | 1 | Bands 1–5 (cumulative) |
| 见 | jiàn | พบ / เจอ | 1 | Bands 1–5 (cumulative) |
| 见面 | jiànmiàn | เจอกัน | 1 | Bands 1–5 (cumulative) |
| 教 | jiāo | สอน | 1 | Bands 1–5 (cumulative) |
| 叫 | jiào | ชื่อ / เรียก / ให้ / ถูก (ผู้กระทำ) | 1, 3 | Bands 1–5 (cumulative) |
| 教学楼 | jiàoxuélóu | อาคารเรียน | 1 | Bands 1–5 (cumulative) |
| 姐姐 | jiějie | พี่สาว | 1 | Bands 1–5 (cumulative) |
| 介绍 | jièshào | แนะนำ | 1 | Bands 1–5 (cumulative) |
| 今年 | jīnnián | ปีนี้ | 1 | Bands 1–5 (cumulative) |
| 今天 | jīntiān | วันนี้ | 1 | Bands 1–5 (cumulative) |
| 进 | jìn | เข้า | 1 | Bands 1–5 (cumulative) |
| 进来 | jìnlái | เข้ามา | 1 | Bands 1–5 (cumulative) |
| 进去 | jìnqù | เข้าไป | 1 | Bands 1–5 (cumulative) |
| 九 | jiǔ | เก้า (9) | 1 | Bands 1–5 (cumulative) |
| 就 | jiù | ก็ / ทันที / แค่ | 1 | Bands 1–5 (cumulative) |
| 觉得 | juéde | รู้สึกว่า / คิดว่า | 1 | Bands 1–5 (cumulative) |
| 开 | kāi | เปิด / ขับ | 1 | Bands 1–5 (cumulative) |
| 开车 | kāichē | ขับรถ | 1 | Bands 1–5 (cumulative) |
| 开会 | kāihuì | ประชุม | 1 | Bands 1–5 (cumulative) |
| 开玩笑 | kāi wánxiào | พูดเล่น | 1 | Bands 1–5 (cumulative) |
| 看 | kàn | ดู / มอง | 1 | Bands 1–5 (cumulative) |
| 看病 | kànbìng | ไปหาหมอ | 1 | Bands 1–5 (cumulative) |
| 看到 | kàndào | เห็น | 1 | Bands 1–5 (cumulative) |
| 看见 | kànjiàn | เห็น (มองเห็น) | 1 | Bands 1–5 (cumulative) |
| 考 | kǎo | สอบ | 1 | Bands 1–5 (cumulative) |
| 考试 | kǎoshì | สอบ / การสอบ | 1 | Bands 1–5 (cumulative) |
| 渴 | kě | กระหายน้ำ | 1 | Bands 1–5 (cumulative) |
| 课 | kè | คาบเรียน / บทเรียน | 1 | Bands 1–5 (cumulative) |
| 课本 | kèběn | หนังสือเรียน | 1 | Bands 1–5 (cumulative) |
| 课文 | kèwén | บทอ่านในบทเรียน | 1 | Bands 1–5 (cumulative) |
| 口 | kǒu | ปาก | 1 | Bands 1–5 (cumulative) |
| 块 | kuài | ก้อน/ชิ้น/หยวน | 1 | Bands 1–5 (cumulative) |
| 快 | kuài | เร็ว | 1 | Bands 1–5 (cumulative) |
| 来 | lái | มา | 1 | Bands 1–5 (cumulative) |
| 来到 | láidào | มาถึง | 1 | Bands 1–5 (cumulative) |
| 老 | lǎo | แก่ / เก่า / เสมอ / บ่อย ๆ / เหล่า- นำหน้านามสกุล | 1, 2 | Bands 1–5 (cumulative) |
| 老人 | lǎorén | ผู้สูงอายุ | 1 | Bands 1–5 (cumulative) |
| 老师 | lǎoshī | ครู / อาจารย์ | 1 | Bands 1–5 (cumulative) |
| 了 | le / liǎo | อนุภาค 了 (เสร็จ/เปลี่ยน) / 了 liǎo (ไหว/จบ) | 1, 3 | Bands 1–5 (cumulative) |
| 累 | lèi | เหนื่อย | 1 | Bands 1–5 (cumulative) |
| 冷 | lěng | หนาว | 1 | Bands 1–5 (cumulative) |
| 里 | lǐ | ข้างใน | 1 | Bands 1–5 (cumulative) |
| 里边 | lǐbian | ข้างใน | 1 | Bands 1–5 (cumulative) |
| 两 | liǎng | สอง (นำหน้าลักษณนาม) / เหลียง (หน่วยน้ำหนัก) | 1, 2 | Bands 1–5 (cumulative) |
| 零 | líng | ศูนย์ | 1 | Bands 1–5 (cumulative) |
| 六 | liù | หก | 1 | Bands 1–5 (cumulative) |
| 楼 | lóu | ตึก / ชั้น | 1 | Bands 1–5 (cumulative) |
| 楼上 | lóu shàng | ชั้นบน | 1 | Bands 1–5 (cumulative) |
| 楼下 | lóu xià | ชั้นล่าง | 1 | Bands 1–5 (cumulative) |
| 路 | lù | ถนน / ทาง | 1 | Bands 1–5 (cumulative) |
| 路口 | lùkǒu | สี่แยก / ทางแยก | 1 | Bands 1–5 (cumulative) |
| 路上 | lùshang | ระหว่างทาง | 1 | Bands 1–5 (cumulative) |
| 妈妈 | māma | แม่ | 1 | Bands 1–5 (cumulative) |
| 马路 | mǎlù | ถนนใหญ่ | 1 | Bands 1–5 (cumulative) |
| 马上 | mǎshàng | ทันที / เดี๋ยวนี้ | 1 | Bands 1–5 (cumulative) |
| 吗 | ma | อนุภาคคำถาม 吗 | 1 | Bands 1–5 (cumulative) |
| 买 | mǎi | ซื้อ | 1 | Bands 1–5 (cumulative) |
| 慢 | màn | ช้า | 1 | Bands 1–5 (cumulative) |
| 忙 | máng | ยุ่ง | 1 | Bands 1–5 (cumulative) |
| 毛 | máo | เหมา (เงินจีน) / ขน (สัตว์) | 1, 3 | Bands 1–5 (cumulative) |
| 没 | méi | ไม่มี / ไม่ได้ | 1 | Bands 1–5 (cumulative) |
| 没关系 | méi guānxi | ไม่เป็นไร | 1 | Bands 1–5 (cumulative) |
| 没什么 | méi shénme | ไม่มีอะไร | 1 | Bands 1–5 (cumulative) |
| 没事儿 | méishìr | ไม่เป็นไร / ไม่มีธุระ | 1 | Bands 1–5 (cumulative) |
| 没有 | méiyǒu | ไม่มี / ยังไม่ | 1 | Bands 1–5 (cumulative) |
| 妹妹 | mèimei | น้องสาว | 1 | Bands 1–5 (cumulative) |
| 门 | mén | ประตู | 1 | Bands 1–5 (cumulative) |
| 门口 | ménkǒu | หน้าประตู | 1 | Bands 1–5 (cumulative) |
| 门票 | ménpiào | บัตรเข้าชม | 1 | Bands 1–5 (cumulative) |
| 们 | men | พวก- (พหูพจน์) | 1 | Bands 1–5 (cumulative) |
| 米饭 | mǐfàn | ข้าวสวย | 1 | Bands 1–5 (cumulative) |
| 面包 | miànbāo | ขนมปัง | 1 | Bands 1–5 (cumulative) |
| 面条儿 | miàntiáor | บะหมี่ (เส้น) | 1 | Bands 1–5 (cumulative) |
| 名字 | míngzi | ชื่อ | 1 | Bands 1–5 (cumulative) |
| 明白 | míngbai | เข้าใจ | 1 | Bands 1–5 (cumulative) |
| 明年 | míngnián | ปีหน้า | 1 | Bands 1–5 (cumulative) |
| 明天 | míngtiān | พรุ่งนี้ | 1 | Bands 1–5 (cumulative) |
| 拿 | ná | ถือ / หยิบ | 1 | Bands 1–5 (cumulative) |
| 哪 | nǎ / na | ไหน / อนุภาค 哪 (na) | 1, 4 | Bands 1–5 (cumulative) |
| 哪里 | nǎlǐ | ที่ไหน | 1 | Bands 1–5 (cumulative) |
| 哪儿 | nǎr | ที่ไหน (พูด) | 1 | Bands 1–5 (cumulative) |
| 哪些 | nǎxiē | อะไรบ้าง (หลายอย่าง) | 1 | Bands 1–5 (cumulative) |
| 那 | nà | นั่น / นั้น / งั้น (เชื่อมประโยค) | 1, 2 | Bands 1–5 (cumulative) |
| 那边 | nàbiān | ทางโน้น | 1 | Bands 1–5 (cumulative) |
| 那里 | nàlǐ | ที่นั่น | 1 | Bands 1–5 (cumulative) |
| 那儿 | nàr | ที่นั่น (พูด) | 1 | Bands 1–5 (cumulative) |
| 那些 | nàxiē | พวกนั้น | 1 | Bands 1–5 (cumulative) |
| 奶 | nǎi | นม | 1 | Bands 1–5 (cumulative) |
| 奶奶 | nǎinai | คุณย่า (แม่ของพ่อ) | 1 | Bands 1–5 (cumulative) |
| 男 | nán | ชาย | 1 | Bands 1–5 (cumulative) |
| 男孩儿 | nánháir | เด็กชาย | 1 | Bands 1–5 (cumulative) |
| 男朋友 | nánpéngyou | แฟนหนุ่ม | 1 | Bands 1–5 (cumulative) |
| 男人 | nánrén | ผู้ชาย | 1 | Bands 1–5 (cumulative) |
| 男生 | nánshēng | นักเรียนชาย | 1 | Bands 1–5 (cumulative) |
| 南 | nán | ทิศใต้ | 1 | Bands 1–5 (cumulative) |
| 南边 | nánbian | ทางใต้ | 1 | Bands 1–5 (cumulative) |
| 难 | nán | ยาก | 1 | Bands 1–5 (cumulative) |
| 呢 | ne | อนุภาค 呢 | 1 | Bands 1–5 (cumulative) |
| 能 | néng | สามารถ / ได้ | 1 | Bands 1–5 (cumulative) |
| 你 | nǐ | คุณ / เธอ | 1 | Bands 1–5 (cumulative) |
| 你们 | nǐmen | พวกคุณ | 1 | Bands 1–5 (cumulative) |
| 年 | nián | ปี | 1 | Bands 1–5 (cumulative) |
| 您 | nín | ท่าน (สุภาพ) | 1 | Bands 1–5 (cumulative) |
| 牛奶 | niúnǎi | นมวัว | 1 | Bands 1–5 (cumulative) |
| 女 | nǚ | หญิง | 1 | Bands 1–5 (cumulative) |
| 女儿 | nǚ'ér | ลูกสาว | 1 | Bands 1–5 (cumulative) |
| 女孩儿 | nǚháir | เด็กหญิง | 1 | Bands 1–5 (cumulative) |
| 女朋友 | nǚpéngyou | แฟนสาว | 1 | Bands 1–5 (cumulative) |
| 女人 | nǚrén | ผู้หญิง | 1 | Bands 1–5 (cumulative) |
| 女生 | nǚshēng | นักเรียนหญิง | 1 | Bands 1–5 (cumulative) |
| 旁边 | pángbiān | ข้าง ๆ | 1 | Bands 1–5 (cumulative) |
| 跑 | pǎo | วิ่ง | 1 | Bands 1–5 (cumulative) |
| 朋友 | péngyou | เพื่อน | 1 | Bands 1–5 (cumulative) |
| 票 | piào | ตั๋ว | 1 | Bands 1–5 (cumulative) |
| 七 | qī | เจ็ด | 1 | Bands 1–5 (cumulative) |
| 起 | qǐ | ลุก / ขึ้น | 1 | Bands 1–5 (cumulative) |
| 起床 | qǐchuáng | ตื่นนอน | 1 | Bands 1–5 (cumulative) |
| 起来 | qǐlái | ลุกขึ้น / เริ่ม...ขึ้น | 1 | Bands 1–5 (cumulative) |
| 汽车 | qìchē | รถยนต์ | 1 | Bands 1–5 (cumulative) |
| 前 | qián | ข้างหน้า / ก่อน | 1 | Bands 1–5 (cumulative) |
| 前边 | qiánbian | ข้างหน้า | 1 | Bands 1–5 (cumulative) |
| 前天 | qiántiān | เมื่อวานซืน | 1 | Bands 1–5 (cumulative) |
| 钱 | qián | เงิน | 1 | Bands 1–5 (cumulative) |
| 钱包 | qiánbāo | กระเป๋าสตางค์ | 1 | Bands 1–5 (cumulative) |
| 请 | qǐng | กรุณา / เชิญ | 1 | Bands 1–5 (cumulative) |
| 请假 | qǐngjià | ลา (หยุดงาน/เรียน) | 1 | Bands 1–5 (cumulative) |
| 请进 | qǐng jìn | เชิญเข้ามา | 1 | Bands 1–5 (cumulative) |
| 请问 | qǐngwèn | ขอถามหน่อย | 1 | Bands 1–5 (cumulative) |
| 请坐 | qǐng zuò | เชิญนั่ง | 1 | Bands 1–5 (cumulative) |
| 球 | qiú | ลูกบอล | 1 | Bands 1–5 (cumulative) |
| 去 | qù | ไป | 1 | Bands 1–5 (cumulative) |
| 去年 | qùnián | ปีที่แล้ว | 1 | Bands 1–5 (cumulative) |
| 热 | rè | ร้อน | 1 | Bands 1–5 (cumulative) |
| 人 | rén | คน | 1 | Bands 1–5 (cumulative) |
| 认识 | rènshi | รู้จัก | 1 | Bands 1–5 (cumulative) |
| 认真 | rènzhēn | จริงจัง / ตั้งใจ | 1 | Bands 1–5 (cumulative) |
| 日 | rì | วัน / วันที่ | 1 | Bands 1–5 (cumulative) |
| 肉 | ròu | เนื้อ | 1 | Bands 1–5 (cumulative) |
| 三 | sān | สาม | 1 | Bands 1–5 (cumulative) |
| 山 | shān | ภูเขา | 1 | Bands 1–5 (cumulative) |
| 商场 | shāngchǎng | ห้างสรรพสินค้า | 1 | Bands 1–5 (cumulative) |
| 商店 | shāngdiàn | ร้านค้า | 1 | Bands 1–5 (cumulative) |
| 上 | shàng | บน / ขึ้น | 1 | Bands 1–5 (cumulative) |
| 上班 | shàngbān | ไปทำงาน | 1 | Bands 1–5 (cumulative) |
| 上边 | shàngbian | ข้างบน | 1 | Bands 1–5 (cumulative) |
| 上车 | shàng chē | ขึ้นรถ | 1 | Bands 1–5 (cumulative) |
| 上次 | shàng cì | ครั้งที่แล้ว | 1 | Bands 1–5 (cumulative) |
| 上课 | shàngkè | เข้าเรียน | 1 | Bands 1–5 (cumulative) |
| 上网 | shàngwǎng | ใช้อินเทอร์เน็ต | 1 | Bands 1–5 (cumulative) |
| 上午 | shàngwǔ | ช่วงเช้า | 1 | Bands 1–5 (cumulative) |
| 上学 | shàngxué | ไปโรงเรียน | 1 | Bands 1–5 (cumulative) |
| 少 | shǎo | น้อย | 1 | Bands 1–5 (cumulative) |
| 谁 | shéi/shuí | ใคร | 1 | Bands 1–5 (cumulative) |
| 身上 | shēnshang | บนตัว | 1 | Bands 1–5 (cumulative) |
| 身体 | shēntǐ | ร่างกาย / สุขภาพ | 1 | Bands 1–5 (cumulative) |
| 什么 | shénme | อะไร | 1 | Bands 1–5 (cumulative) |
| 生病 | shēngbìng | ป่วย | 1 | Bands 1–5 (cumulative) |
| 生气 | shēngqì | โกรธ | 1 | Bands 1–5 (cumulative) |
| 生日 | shēngrì | วันเกิด | 1 | Bands 1–5 (cumulative) |
| 十 | shí | สิบ | 1 | Bands 1–5 (cumulative) |
| 时候 | shíhou | เวลา / ตอน | 1 | Bands 1–5 (cumulative) |
| 时间 | shíjiān | เวลา | 1 | Bands 1–5 (cumulative) |
| 事 | shì | เรื่อง / ธุระ | 1 | Bands 1–5 (cumulative) |
| 试 | shì | ลอง | 1 | Bands 1–5 (cumulative) |
| 是 | shì | เป็น / คือ / ใช่ | 1 | Bands 1–5 (cumulative) |
| 是不是 | shì bu shì | ใช่ไหม | 1 | Bands 1–5 (cumulative) |
| 手 | shǒu | มือ | 1 | Bands 1–5 (cumulative) |
| 手机 | shǒujī | มือถือ | 1 | Bands 1–5 (cumulative) |
| 书 | shū | หนังสือ | 1 | Bands 1–5 (cumulative) |
| 书包 | shūbāo | กระเป๋านักเรียน | 1 | Bands 1–5 (cumulative) |
| 书店 | shūdiàn | ร้านหนังสือ | 1 | Bands 1–5 (cumulative) |
| 树 | shù | ต้นไม้ | 1 | Bands 1–5 (cumulative) |
| 水 | shuǐ | น้ำ | 1 | Bands 1–5 (cumulative) |
| 水果 | shuǐguǒ | ผลไม้ | 1 | Bands 1–5 (cumulative) |
| 睡 | shuì | นอน / หลับ | 1 | Bands 1–5 (cumulative) |
| 睡觉 | shuìjiào | นอน (หลับ) | 1 | Bands 1–5 (cumulative) |
| 说 | shuō | พูด | 1 | Bands 1–5 (cumulative) |
| 说话 | shuōhuà | พูด (คุย) | 1 | Bands 1–5 (cumulative) |
| 四 | sì | สี่ | 1 | Bands 1–5 (cumulative) |
| 送 | sòng | ส่ง / ให้ | 1 | Bands 1–5 (cumulative) |
| 岁 | suì | ขวบ / อายุ | 1 | Bands 1–5 (cumulative) |
| 他 | tā | เขา (ชาย) | 1 | Bands 1–5 (cumulative) |
| 他们 | tāmen | พวกเขา | 1 | Bands 1–5 (cumulative) |
| 她 | tā | เธอ (หญิง) | 1 | Bands 1–5 (cumulative) |
| 她们 | tāmen | พวกเธอ (หญิง) | 1 | Bands 1–5 (cumulative) |
| 太 | tài | เกินไป / มาก | 1 | Bands 1–5 (cumulative) |
| 天 | tiān | วัน / ท้องฟ้า | 1 | Bands 1–5 (cumulative) |
| 天气 | tiānqì | อากาศ | 1 | Bands 1–5 (cumulative) |
| 听 | tīng | ฟัง | 1 | Bands 1–5 (cumulative) |
| 听到 | tīngdào | ได้ยิน | 1 | Bands 1–5 (cumulative) |
| 听见 | tīngjiàn | ได้ยิน | 1 | Bands 1–5 (cumulative) |
| 听写 | tīngxiě | เขียนตามคำบอก | 1 | Bands 1–5 (cumulative) |
| 同学 | tóngxué | เพื่อนร่วมชั้น | 1 | Bands 1–5 (cumulative) |
| 图书馆 | túshūguǎn | ห้องสมุด | 1 | Bands 1–5 (cumulative) |
| 外 | wài | ข้างนอก | 1 | Bands 1–5 (cumulative) |
| 外边 | wàibian | ข้างนอก | 1 | Bands 1–5 (cumulative) |
| 外国 | wàiguó | ต่างประเทศ | 1 | Bands 1–5 (cumulative) |
| 外语 | wàiyǔ | ภาษาต่างประเทศ | 1 | Bands 1–5 (cumulative) |
| 玩儿 | wánr | เล่น / เที่ยว | 1 | Bands 1–5 (cumulative) |
| 晚 | wǎn | ดึก / สาย | 1 | Bands 1–5 (cumulative) |
| 晚饭 | wǎnfàn | อาหารเย็น | 1 | Bands 1–5 (cumulative) |
| 晚上 | wǎnshang | ตอนเย็น / กลางคืน | 1 | Bands 1–5 (cumulative) |
| 网上 | wǎng shang | บนอินเทอร์เน็ต | 1 | Bands 1–5 (cumulative) |
| 网友 | wǎngyǒu | เพื่อนออนไลน์ | 1 | Bands 1–5 (cumulative) |
| 忘 | wàng | ลืม | 1 | Bands 1–5 (cumulative) |
| 忘记 | wàngjì | ลืม | 1 | Bands 1–5 (cumulative) |
| 问 | wèn | ถาม | 1 | Bands 1–5 (cumulative) |
| 我 | wǒ | ฉัน / ผม | 1 | Bands 1–5 (cumulative) |
| 我们 | wǒmen | พวกเรา | 1 | Bands 1–5 (cumulative) |
| 五 | wǔ | ห้า | 1 | Bands 1–5 (cumulative) |
| 午饭 | wǔfàn | อาหารกลางวัน | 1 | Bands 1–5 (cumulative) |
| 西 | xī | ทิศตะวันตก | 1 | Bands 1–5 (cumulative) |
| 西边 | xībian | ทางตะวันตก | 1 | Bands 1–5 (cumulative) |
| 洗 | xǐ | ล้าง / ซัก | 1 | Bands 1–5 (cumulative) |
| 洗手间 | xǐshǒujiān | ห้องน้ำ | 1 | Bands 1–5 (cumulative) |
| 喜欢 | xǐhuan | ชอบ | 1 | Bands 1–5 (cumulative) |
| 下 | xià | ล่าง / ลง / ถัดไป / ครั้ง / หน่อย (นับการกระทำ) | 1, 2 | Bands 1–5 (cumulative) |
| 下班 | xiàbān | เลิกงาน | 1 | Bands 1–5 (cumulative) |
| 下边 | xiàbian | ข้างล่าง | 1 | Bands 1–5 (cumulative) |
| 下车 | xià chē | ลงรถ | 1 | Bands 1–5 (cumulative) |
| 下次 | xià cì | ครั้งหน้า | 1 | Bands 1–5 (cumulative) |
| 下课 | xiàkè | เลิกเรียน | 1 | Bands 1–5 (cumulative) |
| 下午 | xiàwǔ | ช่วงบ่าย | 1 | Bands 1–5 (cumulative) |
| 下雨 | xià yǔ | ฝนตก | 1 | Bands 1–5 (cumulative) |
| 先 | xiān | ก่อน | 1 | Bands 1–5 (cumulative) |
| 先生 | xiānsheng | คุณ (ผู้ชาย) / นาย | 1 | Bands 1–5 (cumulative) |
| 现在 | xiànzài | ตอนนี้ | 1 | Bands 1–5 (cumulative) |
| 想 | xiǎng | คิด / อยาก / คิดถึง | 1 | Bands 1–5 (cumulative) |
| 小 | xiǎo | เล็ก / เสี่ยว- (นำหน้านามสกุล) | 1, 2 | Bands 1–5 (cumulative) |
| 小孩儿 | xiǎoháir | เด็กเล็ก | 1 | Bands 1–5 (cumulative) |
| 小姐 | xiǎojiě | คุณผู้หญิง / นางสาว | 1 | Bands 1–5 (cumulative) |
| 小朋友 | xiǎopéngyǒu | เด็ก ๆ (คำเรียกเด็ก) | 1 | Bands 1–5 (cumulative) |
| 小时 | xiǎoshí | ชั่วโมง | 1 | Bands 1–5 (cumulative) |
| 小学 | xiǎoxué | โรงเรียนประถม | 1 | Bands 1–5 (cumulative) |
| 小学生 | xiǎoxuéshēng | นักเรียนประถม | 1 | Bands 1–5 (cumulative) |
| 笑 | xiào | หัวเราะ / ยิ้ม | 1 | Bands 1–5 (cumulative) |
| 写 | xiě | เขียน | 1 | Bands 1–5 (cumulative) |
| 谢谢 | xièxie | ขอบคุณ | 1 | Bands 1–5 (cumulative) |
| 新 | xīn | ใหม่ | 1 | Bands 1–5 (cumulative) |
| 新年 | xīnnián | ปีใหม่ | 1 | Bands 1–5 (cumulative) |
| 星期 | xīngqī | สัปดาห์ / วัน | 1 | Bands 1–5 (cumulative) |
| 星期日 | xīngqīrì | วันอาทิตย์ | 1 | Bands 1–5 (cumulative) |
| 星期天 | xīngqītiān | วันอาทิตย์ | 1 | Bands 1–5 (cumulative) |
| 行 | xíng / háng | ได้ / โอเค / แถว / ธนาคาร (háng) | 1, 3 | Bands 1–5 (cumulative) |
| 休息 | xiūxi | พักผ่อน | 1 | Bands 1–5 (cumulative) |
| 学 | xué | เรียน | 1 | Bands 1–5 (cumulative) |
| 学生 | xuéshēng | นักเรียน | 1 | Bands 1–5 (cumulative) |
| 学习 | xuéxí | เรียน / ศึกษา | 1 | Bands 1–5 (cumulative) |
| 学校 | xuéxiào | โรงเรียน | 1 | Bands 1–5 (cumulative) |
| 学院 | xuéyuàn | วิทยาลัย / คณะ | 1 | Bands 1–5 (cumulative) |
| 要 | yào | ต้องการ / จะ / ต้อง / ถ้า... | 1, 4 | Bands 1–5 (cumulative) |
| 爷爷 | yéye | ปู่ (พ่อของพ่อ) | 1 | Bands 1–5 (cumulative) |
| 也 | yě | ก็ / ด้วย | 1 | Bands 1–5 (cumulative) |
| 页 | yè | หน้า (หนังสือ) | 1 | Bands 1–5 (cumulative) |
| 一 | yī | หนึ่ง (1) | 1 | Bands 1–5 (cumulative) |
| 衣服 | yīfu | เสื้อผ้า | 1 | Bands 1–5 (cumulative) |
| 医生 | yīshēng | หมอ | 1 | Bands 1–5 (cumulative) |
| 医院 | yīyuàn | โรงพยาบาล | 1 | Bands 1–5 (cumulative) |
| 一半 | yībàn | ครึ่งหนึ่ง | 1 | Bands 1–5 (cumulative) |
| 一会儿 | yīhuìr | สักครู่ (ระยะเวลา) / 一会儿…一会儿… (สลับกัน) | 1, 2 | Bands 1–5 (cumulative) |
| 一块儿 | yīkuàir | ด้วยกัน | 1 | Bands 1–5 (cumulative) |
| 一样 | yīyàng | เหมือนกัน | 1 | Bands 1–5 (cumulative) |
| 一边 | yībiān | …พลาง… / ไปด้วย | 1 | Bands 1–5 (cumulative) |
| 一点儿 | yīdiǎnr | นิดหน่อย | 1 | Bands 1–5 (cumulative) |
| 一起 | yīqǐ | ด้วยกัน | 1 | Bands 1–5 (cumulative) |
| 一些 | yīxiē | บ้าง / หลาย ๆ | 1 | Bands 1–5 (cumulative) |
| 用 | yòng | ใช้ | 1 | Bands 1–5 (cumulative) |
| 有 | yǒu | มี | 1 | Bands 1–5 (cumulative) |
| 有的 | yǒude | บาง (คน/อัน) | 1 | Bands 1–5 (cumulative) |
| 有名 | yǒumíng | มีชื่อเสียง | 1 | Bands 1–5 (cumulative) |
| 有时候 | yǒushíhou | บางครั้ง | 1 | Bands 1–5 (cumulative) |
| 有些 | yǒuxiē | บาง / ค่อนข้าง | 1 | Bands 1–5 (cumulative) |
| 有用 | yǒuyòng | มีประโยชน์ | 1 | Bands 1–5 (cumulative) |
| 右 | yòu | ขวา | 1 | Bands 1–5 (cumulative) |
| 右边 | yòubian | ด้านขวา | 1 | Bands 1–5 (cumulative) |
| 雨 | yǔ | ฝน | 1 | Bands 1–5 (cumulative) |
| 元 | yuán | หยวน | 1 | Bands 1–5 (cumulative) |
| 远 | yuǎn | ไกล | 1 | Bands 1–5 (cumulative) |
| 月 | yuè | เดือน | 1 | Bands 1–5 (cumulative) |
| 再 | zài | อีก / อีกครั้ง | 1 | Bands 1–5 (cumulative) |
| 再见 | zàijiàn | ลาก่อน | 1 | Bands 1–5 (cumulative) |
| 在 | zài | อยู่ / ที่ / กำลัง | 1 | Bands 1–5 (cumulative) |
| 在家 | zàijiā | อยู่บ้าน | 1 | Bands 1–5 (cumulative) |
| 早 | zǎo | เช้า / เร็ว | 1 | Bands 1–5 (cumulative) |
| 早饭 | zǎofàn | อาหารเช้า | 1 | Bands 1–5 (cumulative) |
| 早上 | zǎoshang | ตอนเช้า | 1 | Bands 1–5 (cumulative) |
| 怎么 | zěnme | อย่างไร / ทำไม | 1 | Bands 1–5 (cumulative) |
| 站 | zhàn | ยืน / สถานี / ป้ายรถ | 1, 2 | Bands 1–5 (cumulative) |
| 找 | zhǎo | หา | 1 | Bands 1–5 (cumulative) |
| 找到 | zhǎodào | หาเจอ | 1 | Bands 1–5 (cumulative) |
| 这 | zhè | นี่ / นี้ | 1 | Bands 1–5 (cumulative) |
| 这边 | zhèbiān | ทางนี้ | 1 | Bands 1–5 (cumulative) |
| 这里 | zhèlǐ | ที่นี่ | 1 | Bands 1–5 (cumulative) |
| 这儿 | zhèr | ที่นี่ (ภาษาพูด) | 1 | Bands 1–5 (cumulative) |
| 这些 | zhèxiē | เหล่านี้ | 1 | Bands 1–5 (cumulative) |
| 着 | zhe / zháo | …อยู่ (สภาพต่อเนื่อง) / …ติด / …ถึง (zháo) | 1, 4 | Bands 1–5 (cumulative) |
| 真 | zhēn | จริง / จริง ๆ | 1 | Bands 1–5 (cumulative) |
| 真的 | zhēn de | จริง ๆ / จริงหรือ | 1 | Bands 1–5 (cumulative) |
| 正在 | zhèngzài | กำลัง…อยู่ | 1 | Bands 1–5 (cumulative) |
| 知道 | zhīdào | รู้ | 1 | Bands 1–5 (cumulative) |
| 知识 | zhīshi | ความรู้ | 1 | Bands 1–5 (cumulative) |
| 中 | zhōng | ใน / กลาง | 1 | Bands 1–5 (cumulative) |
| 中国 | Zhōngguó | ประเทศจีน | 1 | Bands 1–5 (cumulative) |
| 中间 | zhōngjiān | ตรงกลาง | 1 | Bands 1–5 (cumulative) |
| 中文 | Zhōngwén | ภาษาจีน | 1 | Bands 1–5 (cumulative) |
| 中午 | zhōngwǔ | ตอนเที่ยง | 1 | Bands 1–5 (cumulative) |
| 中学 | zhōngxué | โรงเรียนมัธยม | 1 | Bands 1–5 (cumulative) |
| 中学生 | zhōngxuéshēng | นักเรียนมัธยม | 1 | Bands 1–5 (cumulative) |
| 重 | zhòng / chóng | หนัก (zhòng) / ซ้ำ / ใหม่ (chóng) | 1, 3 | Bands 1–5 (cumulative) |
| 重要 | zhòngyào | สำคัญ | 1 | Bands 1–5 (cumulative) |
| 住 | zhù | อาศัยอยู่ / พัก | 1 | Bands 1–5 (cumulative) |
| 准备 | zhǔnbèi | เตรียม / จะ… | 1 | Bands 1–5 (cumulative) |
| 桌子 | zhuōzi | โต๊ะ | 1 | Bands 1–5 (cumulative) |
| 字 | zì | ตัวอักษร | 1 | Bands 1–5 (cumulative) |
| 子 | zi | -子 (ปัจจัยท้ายคำนาม) | 1 | Bands 1–5 (cumulative) |
| 走 | zǒu | เดิน / ไป | 1 | Bands 1–5 (cumulative) |
| 走路 | zǒulù | เดินทางด้วยเท้า | 1 | Bands 1–5 (cumulative) |
| 最 | zuì | ที่สุด | 1 | Bands 1–5 (cumulative) |
| 最好 | zuìhǎo | ดีที่สุด / ควร… | 1 | Bands 1–5 (cumulative) |
| 最后 | zuìhòu | สุดท้าย | 1 | Bands 1–5 (cumulative) |
| 昨天 | zuótiān | เมื่อวาน | 1 | Bands 1–5 (cumulative) |
| 左 | zuǒ | ซ้าย | 1 | Bands 1–5 (cumulative) |
| 左边 | zuǒbian | ด้านซ้าย | 1 | Bands 1–5 (cumulative) |
| 坐 | zuò | นั่ง / โดยสาร | 1 | Bands 1–5 (cumulative) |
| 坐下 | zuò xia | นั่งลง | 1 | Bands 1–5 (cumulative) |
| 做 | zuò | ทำ | 1 | Bands 1–5 (cumulative) |
| 啊 | a / ā | คำลงท้าย (a) / อุทาน (ā) | 2, 4 | Bands 1–5 (cumulative) |
| 爱情 | àiqíng | ความรัก (คู่รัก) | 2 | Bands 1–5 (cumulative) |
| 爱人 | àiren | คู่สมรส | 2 | Bands 1–5 (cumulative) |
| 安静 | ānjìng | เงียบสงบ | 2 | Bands 1–5 (cumulative) |
| 安全 | ānquán | ปลอดภัย | 2 | Bands 1–5 (cumulative) |
| 白色 | báisè | สีขาว | 2 | Bands 1–5 (cumulative) |
| 班长 | bānzhǎng | หัวหน้าห้อง | 2 | Bands 1–5 (cumulative) |
| 办 | bàn | ดำเนินการ / จัดการ | 2 | Bands 1–5 (cumulative) |
| 办法 | bànfǎ | วิธีการ | 2 | Bands 1–5 (cumulative) |
| 办公室 | bàngōngshì | ห้องทำงาน | 2 | Bands 1–5 (cumulative) |
| 半夜 | bànyè | ดึกดื่น / เที่ยงคืน | 2 | Bands 1–5 (cumulative) |
| 帮助 | bāngzhù | ช่วยเหลือ | 2 | Bands 1–5 (cumulative) |
| 饱 | bǎo | อิ่ม | 2 | Bands 1–5 (cumulative) |
| 报名 | bàomíng | สมัคร / ลงทะเบียน | 2 | Bands 1–5 (cumulative) |
| 报纸 | bàozhǐ | หนังสือพิมพ์ | 2 | Bands 1–5 (cumulative) |
| 北方 | běifāng | ภาคเหนือ | 2 | Bands 1–5 (cumulative) |
| 比如 | bǐrú | ตัวอย่างเช่น | 2 | Bands 1–5 (cumulative) |
| 比如说 | bǐrú shuō | ยกตัวอย่างเช่น | 2 | Bands 1–5 (cumulative) |
| 笔 | bǐ | ปากกา / เครื่องเขียน | 2 | Bands 1–5 (cumulative) |
| 笔记 | bǐjì | โน้ตที่จด | 2 | Bands 1–5 (cumulative) |
| 笔记本 | bǐjìběn | สมุดจด / โน้ตบุ๊ก | 2 | Bands 1–5 (cumulative) |
| 必须 | bìxū | ต้อง (จำเป็น) | 2 | Bands 1–5 (cumulative) |
| 边 | biān | ข้าง / ด้าน | 2 | Bands 1–5 (cumulative) |
| 变 | biàn | เปลี่ยน | 2 | Bands 1–5 (cumulative) |
| 变成 | biànchéng | กลายเป็น | 2 | Bands 1–5 (cumulative) |
| 遍 | biàn | ครั้ง / รอบ | 2 | Bands 1–5 (cumulative) |
| 表 | biǎo | ตาราง / นาฬิกา | 2 | Bands 1–5 (cumulative) |
| 表示 | biǎoshì | แสดงออก / หมายถึง | 2 | Bands 1–5 (cumulative) |
| 不错 | bùcuò | ดีทีเดียว | 2 | Bands 1–5 (cumulative) |
| 不但 | bùdàn | ไม่เพียงแต่… | 2 | Bands 1–5 (cumulative) |
| 不够 | bùgòu | ไม่พอ | 2 | Bands 1–5 (cumulative) |
| 不过 | bùguò | แต่ว่า | 2 | Bands 1–5 (cumulative) |
| 不太 | bù tài | ไม่ค่อย | 2 | Bands 1–5 (cumulative) |
| 不要 | bùyào | อย่า / ไม่เอา | 2 | Bands 1–5 (cumulative) |
| 不好意思 | bù hǎoyìsi | ขอโทษ / เกรงใจ | 2 | Bands 1–5 (cumulative) |
| 不久 | bùjiǔ | ไม่นาน | 2 | Bands 1–5 (cumulative) |
| 不满 | bùmǎn | ไม่พอใจ | 2 | Bands 1–5 (cumulative) |
| 不少 | bù shǎo | ไม่น้อย / เยอะ | 2 | Bands 1–5 (cumulative) |
| 不同 | bù tóng | ต่างกัน | 2 | Bands 1–5 (cumulative) |
| 不行 | bùxíng | ไม่ได้ / ไม่ไหว | 2 | Bands 1–5 (cumulative) |
| 不一定 | bùyīdìng | ไม่แน่เสมอไป | 2 | Bands 1–5 (cumulative) |
| 不一会儿 | bù yīhuìr | ประเดี๋ยวเดียว | 2 | Bands 1–5 (cumulative) |
| 部分 | bùfen | ส่วนหนึ่ง | 2 | Bands 1–5 (cumulative) |
| 才 | cái | เพิ่ง (เมื่อครู่) / ถึงจะ… (ช้า/ยาก) | 2, 4 | Bands 1–5 (cumulative) |
| 菜单 | càidān | เมนูอาหาร | 2 | Bands 1–5 (cumulative) |
| 参观 | cānguān | เยี่ยมชม | 2 | Bands 1–5 (cumulative) |
| 参加 | cānjiā | เข้าร่วม | 2 | Bands 1–5 (cumulative) |
| 草 | cǎo | หญ้า | 2 | Bands 1–5 (cumulative) |
| 草地 | cǎodì | สนามหญ้า | 2 | Bands 1–5 (cumulative) |
| 层 | céng | ชั้น (ตึก) | 2 | Bands 1–5 (cumulative) |
| 查 | chá | ตรวจ / ค้นหา | 2 | Bands 1–5 (cumulative) |
| 差不多 | chàbuduō | เกือบ / ใกล้เคียง | 2 | Bands 1–5 (cumulative) |
| 长 | cháng / zhǎng | ยาว (cháng) / เติบโต (zhǎng) | 2 | Bands 1–5 (cumulative) |
| 常见 | cháng jiàn | พบเห็นบ่อย | 2 | Bands 1–5 (cumulative) |
| 常用 | cháng yòng | ใช้บ่อย | 2 | Bands 1–5 (cumulative) |
| 场 | chǎng | รอบ / ครั้ง (ลักษณนาม) | 2 | Bands 1–5 (cumulative) |
| 超过 | chāoguò | เกิน / แซง | 2 | Bands 1–5 (cumulative) |
| 超市 | chāoshì | ซูเปอร์มาร์เก็ต | 2 | Bands 1–5 (cumulative) |
| 车辆 | chēliàng | ยานพาหนะ | 2 | Bands 1–5 (cumulative) |
| 成 | chéng | สำเร็จ / กลายเป็น | 2 | Bands 1–5 (cumulative) |
| 成绩 | chéngjì | ผลการเรียน | 2 | Bands 1–5 (cumulative) |
| 成为 | chéngwéi | กลายเป็น | 2 | Bands 1–5 (cumulative) |
| 重新 | chóngxīn | ใหม่ / เริ่มใหม่ | 2 | Bands 1–5 (cumulative) |
| 出发 | chūfā | ออกเดินทาง | 2 | Bands 1–5 (cumulative) |
| 出国 | chūguó | ไปต่างประเทศ | 2 | Bands 1–5 (cumulative) |
| 出门 | chūmén | ออกจากบ้าน | 2 | Bands 1–5 (cumulative) |
| 出生 | chūshēng | เกิด | 2 | Bands 1–5 (cumulative) |
| 出现 | chūxiàn | ปรากฏขึ้น | 2 | Bands 1–5 (cumulative) |
| 出院 | chūyuàn | ออกจากโรงพยาบาล | 2 | Bands 1–5 (cumulative) |
| 出租 | chūzū | ให้เช่า | 2 | Bands 1–5 (cumulative) |
| 出租车 | chūzūchē | แท็กซี่ | 2 | Bands 1–5 (cumulative) |
| 船 | chuán | เรือ | 2 | Bands 1–5 (cumulative) |
| 春节 | Chūnjié | ตรุษจีน | 2 | Bands 1–5 (cumulative) |
| 春天 | chūntiān | ฤดูใบไม้ผลิ | 2 | Bands 1–5 (cumulative) |
| 词 | cí | คำ / คำศัพท์ | 2 | Bands 1–5 (cumulative) |
| 词典 | cídiǎn | พจนานุกรม | 2 | Bands 1–5 (cumulative) |
| 词语 | cíyǔ | คำและวลี | 2 | Bands 1–5 (cumulative) |
| 从小 | cóngxiǎo | ตั้งแต่เด็ก | 2 | Bands 1–5 (cumulative) |
| 打算 | dǎsuàn | ตั้งใจ / วางแผน | 2 | Bands 1–5 (cumulative) |
| 打印 | dǎyìn | พิมพ์เอกสาร (ปริ้นต์) | 2 | Bands 1–5 (cumulative) |
| 大部分 | dàbùfen | ส่วนใหญ่ | 2 | Bands 1–5 (cumulative) |
| 大大 | dàdà | อย่างมาก | 2 | Bands 1–5 (cumulative) |
| 大多数 | dàduōshù | ส่วนใหญ่ (เกือบทั้งหมด) | 2 | Bands 1–5 (cumulative) |
| 大海 | dàhǎi | ทะเลกว้าง | 2 | Bands 1–5 (cumulative) |
| 大家 | dàjiā | ทุกคน | 2 | Bands 1–5 (cumulative) |
| 大量 | dàliàng | ปริมาณมาก | 2 | Bands 1–5 (cumulative) |
| 大门 | dàmén | ประตูใหญ่ | 2 | Bands 1–5 (cumulative) |
| 大人 | dàren | ผู้ใหญ่ | 2 | Bands 1–5 (cumulative) |
| 大声 | dà shēng | เสียงดัง | 2 | Bands 1–5 (cumulative) |
| 大小 | dàxiǎo | ขนาด | 2 | Bands 1–5 (cumulative) |
| 大衣 | dàyī | เสื้อโค้ท | 2 | Bands 1–5 (cumulative) |
| 大自然 | dàzìrán | ธรรมชาติ | 2 | Bands 1–5 (cumulative) |
| 带 | dài | พา/ถือติดตัว | 2 | Bands 1–5 (cumulative) |
| 带来 | dàilái | นำมาให้/ก่อให้เกิด | 2 | Bands 1–5 (cumulative) |
| 但 | dàn | แต่ | 2 | Bands 1–5 (cumulative) |
| 但是 | dànshì | แต่ว่า | 2 | Bands 1–5 (cumulative) |
| 蛋 | dàn | ไข่ | 2 | Bands 1–5 (cumulative) |
| 当 | dāng | เป็น/ตอนที่ | 2 | Bands 1–5 (cumulative) |
| 当时 | dāngshí | ตอนนั้น | 2 | Bands 1–5 (cumulative) |
| 倒 | dǎo / dào | ล้ม / เท/ริน | 2 | Bands 1–5 (cumulative) |
| 到处 | dàochù | ทุกที่/ทั่วไป | 2 | Bands 1–5 (cumulative) |
| 道 | dào | ทาง/ลักษณนามข้อ | 2 | Bands 1–5 (cumulative) |
| 道路 | dàolù | ถนน/เส้นทาง | 2 | Bands 1–5 (cumulative) |
| 得 | dé / de / děi | ได้รับ / เชื่อมส่วนขยายกริยา / ต้อง | 2, 4 | Bands 1–5 (cumulative) |
| 得出 | déchū | ได้ข้อสรุป | 2 | Bands 1–5 (cumulative) |
| 的话 | dehuà | …ถ้า… | 2 | Bands 1–5 (cumulative) |
| 灯 | dēng | ไฟ/โคมไฟ | 2 | Bands 1–5 (cumulative) |
| 等到 | děngdào | พอถึงตอนที่ | 2 | Bands 1–5 (cumulative) |
| 低 | dī | ต่ำ | 2 | Bands 1–5 (cumulative) |
| 地球 | dìqiú | โลก | 2 | Bands 1–5 (cumulative) |
| 地铁 | dìtiě | รถไฟใต้ดิน | 2 | Bands 1–5 (cumulative) |
| 地铁站 | dìtiězhàn | สถานีรถไฟใต้ดิน | 2 | Bands 1–5 (cumulative) |
| 点头 | diǎntóu | พยักหน้า | 2 | Bands 1–5 (cumulative) |
| 店 | diàn | ร้าน | 2 | Bands 1–5 (cumulative) |
| 掉 | diào | ตก/หล่น | 2 | Bands 1–5 (cumulative) |
| 东北 | dōngběi | ตะวันออกเฉียงเหนือ | 2 | Bands 1–5 (cumulative) |
| 东方 | dōngfāng | ทิศตะวันออก/ตะวันออก | 2 | Bands 1–5 (cumulative) |
| 东南 | dōngnán | ตะวันออกเฉียงใต้ | 2 | Bands 1–5 (cumulative) |
| 冬天 | dōngtiān | ฤดูหนาว | 2 | Bands 1–5 (cumulative) |
| 懂 | dǒng | เข้าใจ | 2 | Bands 1–5 (cumulative) |
| 懂得 | dǒngde | รู้จัก/เข้าใจ | 2 | Bands 1–5 (cumulative) |
| 动物 | dòngwù | สัตว์ | 2 | Bands 1–5 (cumulative) |
| 动物园 | dòngwùyuán | สวนสัตว์ | 2 | Bands 1–5 (cumulative) |
| 读音 | dúyīn | เสียงอ่าน | 2 | Bands 1–5 (cumulative) |
| 度 | dù | องศา/ครั้ง | 2 | Bands 1–5 (cumulative) |
| 短 | duǎn | สั้น | 2 | Bands 1–5 (cumulative) |
| 短信 | duǎnxìn | ข้อความ SMS | 2 | Bands 1–5 (cumulative) |
| 段 | duàn | ช่วง/ตอน | 2 | Bands 1–5 (cumulative) |
| 队 | duì | ทีม/กลุ่ม | 2 | Bands 1–5 (cumulative) |
| 队长 | duìzhǎng | หัวหน้าทีม | 2 | Bands 1–5 (cumulative) |
| 对话 | duìhuà | บทสนทนา | 2 | Bands 1–5 (cumulative) |
| 对面 | duìmiàn | ตรงข้าม | 2 | Bands 1–5 (cumulative) |
| 多久 | duōjiǔ | นานแค่ไหน | 2 | Bands 1–5 (cumulative) |
| 多么 | duōme | ช่าง...เหลือเกิน | 2 | Bands 1–5 (cumulative) |
| 多数 | duōshù | ส่วนใหญ่ | 2 | Bands 1–5 (cumulative) |
| 多云 | duōyún | เมฆมาก | 2 | Bands 1–5 (cumulative) |
| 而且 | érqiě | และยัง | 2 | Bands 1–5 (cumulative) |
| 发 | fā | ส่ง/แจก | 2 | Bands 1–5 (cumulative) |
| 发现 | fāxiàn | ค้นพบ/สังเกตเห็น | 2 | Bands 1–5 (cumulative) |
| 饭馆 | fànguǎn | ร้านอาหาร | 2 | Bands 1–5 (cumulative) |
| 方便 | fāngbiàn | สะดวก | 2 | Bands 1–5 (cumulative) |
| 方便面 | fāngbiànmiàn | บะหมี่กึ่งสำเร็จรูป | 2 | Bands 1–5 (cumulative) |
| 方法 | fāngfǎ | วิธี | 2 | Bands 1–5 (cumulative) |
| 方面 | fāngmiàn | ด้าน/ฝ่าย | 2 | Bands 1–5 (cumulative) |
| 方向 | fāngxiàng | ทิศทาง | 2 | Bands 1–5 (cumulative) |
| 放下 | fàngxia | วางลง | 2 | Bands 1–5 (cumulative) |
| 放心 | fàngxīn | วางใจ | 2 | Bands 1–5 (cumulative) |
| 分开 | fēnkāi | แยกกัน | 2 | Bands 1–5 (cumulative) |
| 分数 | fēnshù | คะแนน | 2 | Bands 1–5 (cumulative) |
| 分钟 | fēnzhōng | นาที | 2 | Bands 1–5 (cumulative) |
| 份 | fèn | ชุด/ที่/ฉบับ | 2 | Bands 1–5 (cumulative) |
| 服务 | fúwù | บริการ | 2 | Bands 1–5 (cumulative) |
| 复习 | fùxí | ทบทวน | 2 | Bands 1–5 (cumulative) |
| 该 | gāi | ควร/ต้อง | 2 | Bands 1–5 (cumulative) |
| 改 | gǎi | แก้ไข | 2 | Bands 1–5 (cumulative) |
| 改变 | gǎibiàn | เปลี่ยนแปลง | 2 | Bands 1–5 (cumulative) |
| 干杯 | gānbēi | ชนแก้ว | 2 | Bands 1–5 (cumulative) |
| 感到 | gǎndào | รู้สึก | 2 | Bands 1–5 (cumulative) |
| 感动 | gǎndòng | ซาบซึ้งใจ | 2 | Bands 1–5 (cumulative) |
| 感觉 | gǎnjué | รู้สึก/ความรู้สึก | 2 | Bands 1–5 (cumulative) |
| 感谢 | gǎnxiè | ขอบคุณ | 2 | Bands 1–5 (cumulative) |
| 刚 | gāng | เพิ่งจะ | 2 | Bands 1–5 (cumulative) |
| 刚才 | gāngcái | เมื่อกี้ | 2 | Bands 1–5 (cumulative) |
| 刚刚 | gānggāng | เพิ่งจะ | 2 | Bands 1–5 (cumulative) |
| 高中 | gāozhōng | มัธยมปลาย | 2 | Bands 1–5 (cumulative) |
| 个子 | gèzi | ส่วนสูง/รูปร่าง | 2 | Bands 1–5 (cumulative) |
| 更 | gèng | ยิ่ง/กว่า | 2 | Bands 1–5 (cumulative) |
| 公共汽车 | gōnggòng qìchē | รถเมล์ | 2 | Bands 1–5 (cumulative) |
| 公交车 | gōngjiāochē | รถเมล์ | 2 | Bands 1–5 (cumulative) |
| 公斤 | gōngjīn | กิโลกรัม | 2 | Bands 1–5 (cumulative) |
| 公里 | gōnglǐ | กิโลเมตร | 2 | Bands 1–5 (cumulative) |
| 公路 | gōnglù | ทางหลวง | 2 | Bands 1–5 (cumulative) |
| 公司 | gōngsī | บริษัท | 2 | Bands 1–5 (cumulative) |
| 公园 | gōngyuán | สวนสาธารณะ | 2 | Bands 1–5 (cumulative) |
| 狗 | gǒu | หมา/สุนัข | 2 | Bands 1–5 (cumulative) |
| 够 | gòu | พอ/เพียงพอ | 2 | Bands 1–5 (cumulative) |
| 故事 | gùshi | เรื่องเล่า | 2 | Bands 1–5 (cumulative) |
| 故意 | gùyì | จงใจ | 2 | Bands 1–5 (cumulative) |
| 顾客 | gùkè | ลูกค้า | 2 | Bands 1–5 (cumulative) |
| 关机 | guānjī | ปิดเครื่อง | 2 | Bands 1–5 (cumulative) |
| 关心 | guānxīn | ห่วงใย/ใส่ใจ | 2 | Bands 1–5 (cumulative) |
| 广告 | guǎnggào | โฆษณา | 2 | Bands 1–5 (cumulative) |
| 国际 | guójì | ระหว่างประเทศ | 2 | Bands 1–5 (cumulative) |
| 过来 | guòlái | มา(ทางผู้พูด) | 2 | Bands 1–5 (cumulative) |
| 过年 | guònián | ฉลองตรุษจีน | 2 | Bands 1–5 (cumulative) |
| 过去 | guòqù | อดีต / ไปทางโน้น/ข้ามไป | 2, 3 | Bands 1–5 (cumulative) |
| 海 | hǎi | ทะเล | 2 | Bands 1–5 (cumulative) |
| 海边 | hǎi biān | ชายทะเล | 2 | Bands 1–5 (cumulative) |
| 好处 | hǎochù | ข้อดี/ประโยชน์ | 2 | Bands 1–5 (cumulative) |
| 好多 | hǎoduō | มากมาย | 2 | Bands 1–5 (cumulative) |
| 好久 | hǎojiǔ | นานมาก | 2 | Bands 1–5 (cumulative) |
| 好人 | hǎorén | คนดี | 2 | Bands 1–5 (cumulative) |
| 好事 | hǎoshì | เรื่องดี | 2 | Bands 1–5 (cumulative) |
| 好像 | hǎoxiàng | ดูเหมือน/คล้าย | 2 | Bands 1–5 (cumulative) |
| 合适 | héshì | เหมาะสม/พอดี | 2 | Bands 1–5 (cumulative) |
| 河 | hé | แม่น้ำ | 2 | Bands 1–5 (cumulative) |
| 黑 | hēi | สีดำ/มืด | 2 | Bands 1–5 (cumulative) |
| 黑板 | hēibǎn | กระดานดำ | 2 | Bands 1–5 (cumulative) |
| 黑色 | hēisè | สีดำ | 2 | Bands 1–5 (cumulative) |
| 红 | hóng | สีแดง | 2 | Bands 1–5 (cumulative) |
| 红色 | hóngsè | สีแดง | 2 | Bands 1–5 (cumulative) |
| 后来 | hòulái | ต่อมา | 2 | Bands 1–5 (cumulative) |
| 湖 | hú | ทะเลสาบ | 2 | Bands 1–5 (cumulative) |
| 护照 | hùzhào | พาสปอร์ต | 2 | Bands 1–5 (cumulative) |
| 花园 | huāyuán | สวน | 2 | Bands 1–5 (cumulative) |
| 画 | huà | วาดภาพ/ภาพวาด | 2 | Bands 1–5 (cumulative) |
| 画家 | huàjiā | จิตรกร | 2 | Bands 1–5 (cumulative) |
| 画儿 | huàr | ภาพวาด | 2 | Bands 1–5 (cumulative) |
| 坏处 | huàichù | ข้อเสีย/โทษ | 2 | Bands 1–5 (cumulative) |
| 坏人 | huàirén | คนเลว | 2 | Bands 1–5 (cumulative) |
| 欢迎 | huānyíng | ต้อนรับ | 2 | Bands 1–5 (cumulative) |
| 换 | huàn | เปลี่ยน/แลก | 2 | Bands 1–5 (cumulative) |
| 黄 | huáng | สีเหลือง | 2 | Bands 1–5 (cumulative) |
| 黄色 | huángsè | สีเหลือง | 2 | Bands 1–5 (cumulative) |
| 回国 | huí guó | กลับประเทศ | 2 | Bands 1–5 (cumulative) |
| 活动 | huódòng | กิจกรรม | 2 | Bands 1–5 (cumulative) |
| 或 | huò | หรือ | 2 | Bands 1–5 (cumulative) |
| 或者 | huòzhě | หรือ/ไม่ก็ | 2 | Bands 1–5 (cumulative) |
| 机会 | jīhuì | โอกาส | 2 | Bands 1–5 (cumulative) |
| 鸡 | jī | ไก่ | 2 | Bands 1–5 (cumulative) |
| 级 | jí | ระดับ/ชั้น | 2 | Bands 1–5 (cumulative) |
| 急 | jí | ร้อนใจ/รีบ | 2 | Bands 1–5 (cumulative) |
| 计划 | jìhuà | แผน/วางแผน | 2 | Bands 1–5 (cumulative) |
| 计算机 | jìsuànjī | คอมพิวเตอร์ | 2 | Bands 1–5 (cumulative) |
| 加 | jiā | บวก/เพิ่ม | 2 | Bands 1–5 (cumulative) |
| 加油 | jiāyóu | สู้ๆ/เติมน้ำมัน | 2 | Bands 1–5 (cumulative) |
| 家长 | jiāzhǎng | ผู้ปกครอง | 2 | Bands 1–5 (cumulative) |
| 假 | jiǎ | ปลอม | 2 | Bands 1–5 (cumulative) |
| 假期 | jiàqī | วันหยุดพัก | 2 | Bands 1–5 (cumulative) |
| 检查 | jiǎnchá | ตรวจสอบ | 2 | Bands 1–5 (cumulative) |
| 见到 | jiàndào | พบเห็น | 2 | Bands 1–5 (cumulative) |
| 见过 | jiànguo | เคยพบ/เคยเห็น | 2 | Bands 1–5 (cumulative) |
| 件 | jiàn | ตัว/ชิ้น | 2 | Bands 1–5 (cumulative) |
| 健康 | jiànkāng | สุขภาพ/แข็งแรง | 2 | Bands 1–5 (cumulative) |
| 讲 | jiǎng | พูด/เล่า | 2 | Bands 1–5 (cumulative) |
| 讲话 | jiǎnghuà | พูด/กล่าวปราศรัย | 2 | Bands 1–5 (cumulative) |
| 交 | jiāo | ส่ง/ยื่น | 2 | Bands 1–5 (cumulative) |
| 交给 | jiāo gěi | มอบให้ | 2 | Bands 1–5 (cumulative) |
| 交朋友 | jiāo péngyou | ผูกมิตร/หาเพื่อน | 2 | Bands 1–5 (cumulative) |
| 交通 | jiāotōng | การจราจร/คมนาคม | 2 | Bands 1–5 (cumulative) |
| 角 | jiǎo | มุม/เจี่ยว | 2 | Bands 1–5 (cumulative) |
| 饺子 | jiǎozi | เกี๊ยว | 2 | Bands 1–5 (cumulative) |
| 脚 | jiǎo | เท้า | 2 | Bands 1–5 (cumulative) |
| 叫作 | jiàozuò | เรียกว่า | 2 | Bands 1–5 (cumulative) |
| 教师 | jiàoshī | ครู | 2 | Bands 1–5 (cumulative) |
| 教室 | jiàoshì | ห้องเรียน | 2 | Bands 1–5 (cumulative) |
| 教学 | jiàoxué | การเรียนการสอน | 2 | Bands 1–5 (cumulative) |
| 教育 | jiàoyù | การศึกษา | 2 | Bands 1–5 (cumulative) |
| 接 | jiē | รับ/ไปรับ | 2 | Bands 1–5 (cumulative) |
| 接到 | jiēdào | ได้รับ | 2 | Bands 1–5 (cumulative) |
| 接受 | jiēshòu | ยอมรับ | 2 | Bands 1–5 (cumulative) |
| 接下来 | jiē xiàlái | ต่อไป | 2 | Bands 1–5 (cumulative) |
| 接着 | jiēzhe | ต่อจากนั้น | 2 | Bands 1–5 (cumulative) |
| 街 | jiē | ถนน/ย่านการค้า | 2 | Bands 1–5 (cumulative) |
| 节 | jié | คาบเรียน/ท่อน | 2 | Bands 1–5 (cumulative) |
| 节目 | jiémù | รายการ | 2 | Bands 1–5 (cumulative) |
| 节日 | jiérì | เทศกาล | 2 | Bands 1–5 (cumulative) |
| 结果 | jiéguǒ | ผลลัพธ์/ผลก็คือ | 2 | Bands 1–5 (cumulative) |
| 借 | jiè | ยืม/ให้ยืม | 2 | Bands 1–5 (cumulative) |
| 斤 | jīn | จิน(ครึ่งกก.) | 2 | Bands 1–5 (cumulative) |
| 今后 | jīnhòu | ต่อไปนี้ | 2 | Bands 1–5 (cumulative) |
| 进入 | jìnrù | เข้าสู่/เข้าไป | 2 | Bands 1–5 (cumulative) |
| 进行 | jìnxíng | ดำเนินการ | 2 | Bands 1–5 (cumulative) |
| 近 | jìn | ใกล้ | 2 | Bands 1–5 (cumulative) |
| 经常 | jīngcháng | บ่อยๆ | 2 | Bands 1–5 (cumulative) |
| 经过 | jīngguò | ผ่าน/ผ่านการ | 2 | Bands 1–5 (cumulative) |
| 经理 | jīnglǐ | ผู้จัดการ | 2 | Bands 1–5 (cumulative) |
| 酒 | jiǔ | เหล้า/สุรา | 2 | Bands 1–5 (cumulative) |
| 酒店 | jiǔdiàn | โรงแรม | 2 | Bands 1–5 (cumulative) |
| 就要 | jiùyào | กำลังจะ | 2 | Bands 1–5 (cumulative) |
| 举 | jǔ | ยก/ชู | 2 | Bands 1–5 (cumulative) |
| 举手 | jǔshǒu | ยกมือ | 2 | Bands 1–5 (cumulative) |
| 举行 | jǔxíng | จัด(งาน) | 2 | Bands 1–5 (cumulative) |
| 句 | jù | ประโยค | 2 | Bands 1–5 (cumulative) |
| 句子 | jùzi | ประโยค | 2 | Bands 1–5 (cumulative) |
| 卡 | kǎ | บัตร, การ์ด | 2 | Bands 1–5 (cumulative) |
| 开机 | kāijī | เปิดเครื่อง | 2 | Bands 1–5 (cumulative) |
| 开心 | kāixīn | สนุก, มีความสุข | 2 | Bands 1–5 (cumulative) |
| 开学 | kāixué | เปิดเทอม | 2 | Bands 1–5 (cumulative) |
| 看法 | kànfǎ | ความคิดเห็น | 2 | Bands 1–5 (cumulative) |
| 考生 | kǎoshēng | ผู้เข้าสอบ | 2 | Bands 1–5 (cumulative) |
| 科 | kē | แผนก, สาขาวิชา | 2 | Bands 1–5 (cumulative) |
| 科学 | kēxué | วิทยาศาสตร์ | 2 | Bands 1–5 (cumulative) |
| 可爱 | kě'ài | น่ารัก | 2 | Bands 1–5 (cumulative) |
| 可能 | kěnéng | อาจจะ, เป็นไปได้ | 2 | Bands 1–5 (cumulative) |
| 可是 | kěshì | แต่, แต่ว่า | 2 | Bands 1–5 (cumulative) |
| 可以 | kěyǐ | ได้, อนุญาต | 2 | Bands 1–5 (cumulative) |
| 客人 | kèrén | แขก | 2 | Bands 1–5 (cumulative) |
| 课堂 | kètáng | ในห้องเรียน | 2 | Bands 1–5 (cumulative) |
| 空气 | kōngqì | อากาศ | 2 | Bands 1–5 (cumulative) |
| 哭 | kū | ร้องไห้ | 2 | Bands 1–5 (cumulative) |
| 快餐 | kuàicān | อาหารจานด่วน | 2 | Bands 1–5 (cumulative) |
| 快点儿 | kuài diǎnr | เร็วหน่อย | 2 | Bands 1–5 (cumulative) |
| 快乐 | kuàilè | มีความสุข | 2 | Bands 1–5 (cumulative) |
| 快要 | kuàiyào | ใกล้จะ, กำลังจะ | 2 | Bands 1–5 (cumulative) |
| 筷子 | kuàizi | ตะเกียบ | 2 | Bands 1–5 (cumulative) |
| 拉 | lā | ดึง, ลาก | 2 | Bands 1–5 (cumulative) |
| 来自 | láizì | มาจาก | 2 | Bands 1–5 (cumulative) |
| 蓝 | lán | สีน้ำเงิน, ฟ้า | 2 | Bands 1–5 (cumulative) |
| 蓝色 | lánsè | สีน้ำเงิน | 2 | Bands 1–5 (cumulative) |
| 篮球 | lánqiú | บาสเกตบอล | 2 | Bands 1–5 (cumulative) |
| 老年 | lǎonián | วัยชรา | 2 | Bands 1–5 (cumulative) |
| 老朋友 | lǎo péngyou | เพื่อนเก่า | 2 | Bands 1–5 (cumulative) |
| 老是 | lǎoshì | ...อยู่เรื่อย | 2 | Bands 1–5 (cumulative) |
| 离 | lí | ห่างจาก | 2 | Bands 1–5 (cumulative) |
| 离开 | líkāi | ออกจาก, จากไป | 2 | Bands 1–5 (cumulative) |
| 礼物 | lǐwù | ของขวัญ | 2 | Bands 1–5 (cumulative) |
| 里头 | lǐtou | ข้างใน | 2 | Bands 1–5 (cumulative) |
| 理想 | lǐxiǎng | ความใฝ่ฝัน, อุดมคติ | 2 | Bands 1–5 (cumulative) |
| 例如 | lìrú | เช่น | 2 | Bands 1–5 (cumulative) |
| 例子 | lìzi | ตัวอย่าง | 2 | Bands 1–5 (cumulative) |
| 脸 | liǎn | ใบหน้า | 2 | Bands 1–5 (cumulative) |
| 练 | liàn | ฝึก, ฝึกซ้อม | 2 | Bands 1–5 (cumulative) |
| 练习 | liànxí | ฝึกฝน, แบบฝึกหัด | 2 | Bands 1–5 (cumulative) |
| 凉 | liáng | เย็น (อากาศ/ของ) | 2 | Bands 1–5 (cumulative) |
| 凉快 | liángkuai | เย็นสบาย | 2 | Bands 1–5 (cumulative) |
| 辆 | liàng | คัน (รถ) | 2 | Bands 1–5 (cumulative) |
| 零下 | líng xià | ติดลบ, ต่ำกว่าศูนย์ | 2 | Bands 1–5 (cumulative) |
| 留 | liú | อยู่ต่อ, เก็บไว้ | 2 | Bands 1–5 (cumulative) |
| 留下 | liúxia | ทิ้งไว้, อยู่ต่อ | 2 | Bands 1–5 (cumulative) |
| 留学生 | liúxuéshēng | นักเรียนต่างชาติ | 2 | Bands 1–5 (cumulative) |
| 流 | liú | ไหล | 2 | Bands 1–5 (cumulative) |
| 流利 | liúlì | คล่องแคล่ว | 2 | Bands 1–5 (cumulative) |
| 流行 | liúxíng | เป็นที่นิยม | 2 | Bands 1–5 (cumulative) |
| 路边 | lù biān | ข้างทาง | 2 | Bands 1–5 (cumulative) |
| 旅客 | lǚkè | ผู้โดยสาร | 2 | Bands 1–5 (cumulative) |
| 旅行 | lǚxíng | ท่องเที่ยว | 2 | Bands 1–5 (cumulative) |
| 旅游 | lǚyóu | ท่องเที่ยว | 2 | Bands 1–5 (cumulative) |
| 绿 | lǜ | สีเขียว | 2 | Bands 1–5 (cumulative) |
| 绿色 | lǜsè | สีเขียว | 2 | Bands 1–5 (cumulative) |
| 卖 | mài | ขาย | 2 | Bands 1–5 (cumulative) |
| 满 | mǎn | เต็ม | 2 | Bands 1–5 (cumulative) |
| 满意 | mǎnyì | พอใจ | 2 | Bands 1–5 (cumulative) |
| 猫 | māo | แมว | 2 | Bands 1–5 (cumulative) |
| 米 | mǐ | ข้าวสาร / เมตร | 2, 3 | Bands 1–5 (cumulative) |
| 面 | miàn | ด้าน, พื้นผิว / บะหมี่, เส้น | 2 | Bands 1–5 (cumulative) |
| 面前 | miànqián | ตรงหน้า, ต่อหน้า | 2 | Bands 1–5 (cumulative) |
| 名 | míng | ชื่อ, คน (ลักษณนาม) | 2 | Bands 1–5 (cumulative) |
| 名称 | míngchēng | ชื่อเรียก | 2 | Bands 1–5 (cumulative) |
| 名单 | míngdān | รายชื่อ | 2 | Bands 1–5 (cumulative) |
| 目的 | mùdì | จุดประสงค์ | 2 | Bands 1–5 (cumulative) |
| 拿出 | náchū | หยิบออกมา | 2 | Bands 1–5 (cumulative) |
| 拿到 | nádào | ได้รับ, ได้มา | 2 | Bands 1–5 (cumulative) |
| 那会儿 | nàhuìr | ตอนนั้น | 2 | Bands 1–5 (cumulative) |
| 那么 | nàme | ขนาดนั้น, อย่างนั้น | 2 | Bands 1–5 (cumulative) |
| 那时候 | nà shíhou | ตอนนั้น | 2 | Bands 1–5 (cumulative) |
| 那样 | nàyàng | แบบนั้น | 2 | Bands 1–5 (cumulative) |
| 南方 | nánfāng | ทางใต้ | 2 | Bands 1–5 (cumulative) |
| 难过 | nánguò | เสียใจ, เศร้า | 2 | Bands 1–5 (cumulative) |
| 难看 | nánkàn | น่าเกลียด | 2 | Bands 1–5 (cumulative) |
| 难受 | nánshòu | ไม่สบายตัว, ทรมาน | 2 | Bands 1–5 (cumulative) |
| 难题 | nántí | ปัญหายาก | 2 | Bands 1–5 (cumulative) |
| 难听 | nántīng | ฟังไม่เพราะ | 2 | Bands 1–5 (cumulative) |
| 能够 | nénggòu | สามารถ | 2 | Bands 1–5 (cumulative) |
| 年级 | niánjí | ชั้นปี | 2 | Bands 1–5 (cumulative) |
| 年轻 | niánqīng | อายุน้อย | 2 | Bands 1–5 (cumulative) |
| 鸟 | niǎo | นก | 2 | Bands 1–5 (cumulative) |
| 弄 | nòng | ทำ, จัดการ | 2 | Bands 1–5 (cumulative) |
| 努力 | nǔlì | พยายาม | 2 | Bands 1–5 (cumulative) |
| 爬 | pá | ปีน, คลาน | 2 | Bands 1–5 (cumulative) |
| 爬山 | pá shān | ปีนเขา | 2 | Bands 1–5 (cumulative) |
| 怕 | pà | กลัว / เกรงว่า, กลัวว่า | 2, 3 | Bands 1–5 (cumulative) |
| 排 | pái | เรียงแถว, จัดเรียง / แถว (ลักษณนาม) | 2, 3 | Bands 1–5 (cumulative) |
| 排队 | páiduì | เข้าแถว, ต่อคิว | 2 | Bands 1–5 (cumulative) |
| 排球 | páiqiú | วอลเลย์บอล | 2 | Bands 1–5 (cumulative) |
| 碰到 | pèngdào | เจอ, บังเอิญพบ | 2 | Bands 1–5 (cumulative) |
| 碰见 | pèngjiàn | บังเอิญเจอ | 2 | Bands 1–5 (cumulative) |
| 篇 | piān | ชิ้น (บทความ) | 2 | Bands 1–5 (cumulative) |
| 便宜 | piányi | ราคาถูก | 2 | Bands 1–5 (cumulative) |
| 漂亮 | piàoliang | สวย | 2 | Bands 1–5 (cumulative) |
| 平时 | píngshí | ยามปกติ, ปกติ | 2 | Bands 1–5 (cumulative) |
| 瓶 | píng | ขวด | 2 | Bands 1–5 (cumulative) |
| 瓶子 | píngzi | ขวด | 2 | Bands 1–5 (cumulative) |
| 普通 | pǔtōng | ธรรมดา, ทั่วไป | 2 | Bands 1–5 (cumulative) |
| 普通话 | pǔtōnghuà | ภาษาจีนกลาง | 2 | Bands 1–5 (cumulative) |
| 其他 | qítā | อื่น ๆ | 2 | Bands 1–5 (cumulative) |
| 其中 | qízhōng | ในจำนวนนี้ | 2 | Bands 1–5 (cumulative) |
| 骑 | qí | ขี่, ปั่น | 2 | Bands 1–5 (cumulative) |
| 骑车 | qí chē | ขี่จักรยาน/รถ | 2 | Bands 1–5 (cumulative) |
| 起飞 | qǐfēi | (เครื่องบิน) ขึ้น | 2 | Bands 1–5 (cumulative) |
| 气 | qì | อากาศ, ลมหายใจ | 2 | Bands 1–5 (cumulative) |
| 气温 | qìwēn | อุณหภูมิอากาศ | 2 | Bands 1–5 (cumulative) |
| 千 | qiān | หนึ่งพัน | 2 | Bands 1–5 (cumulative) |
| 千克 | qiānkè | กิโลกรัม | 2 | Bands 1–5 (cumulative) |
| 前年 | qiánnián | สองปีก่อน | 2 | Bands 1–5 (cumulative) |
| 青年 | qīngnián | หนุ่มสาว | 2 | Bands 1–5 (cumulative) |
| 轻 | qīng | เบา | 2 | Bands 1–5 (cumulative) |
| 清楚 | qīngchu | ชัดเจน | 2 | Bands 1–5 (cumulative) |
| 晴 | qíng | ฟ้าโปร่ง | 2 | Bands 1–5 (cumulative) |
| 晴天 | qíngtiān | วันฟ้าโปร่ง | 2 | Bands 1–5 (cumulative) |
| 请客 | qǐngkè | เลี้ยง (ข้าว) | 2 | Bands 1–5 (cumulative) |
| 秋天 | qiūtiān | ฤดูใบไม้ร่วง | 2 | Bands 1–5 (cumulative) |
| 求 | qiú | ขอร้อง, ขอ | 2 | Bands 1–5 (cumulative) |
| 球场 | qiúchǎng | สนามแข่งบอล | 2 | Bands 1–5 (cumulative) |
| 球队 | qiúduì | ทีมบอล | 2 | Bands 1–5 (cumulative) |
| 球鞋 | qiúxié | รองเท้ากีฬา | 2 | Bands 1–5 (cumulative) |
| 取 | qǔ | รับ, เอามา, ถอน | 2 | Bands 1–5 (cumulative) |
| 取得 | qǔdé | ได้รับ, บรรลุ | 2 | Bands 1–5 (cumulative) |
| 全 | quán | ทั้งหมด, ครบ | 2 | Bands 1–5 (cumulative) |
| 全部 | quánbù | ทั้งหมด | 2 | Bands 1–5 (cumulative) |
| 全国 | quánguó | ทั่วประเทศ | 2 | Bands 1–5 (cumulative) |
| 全家 | quánjiā | ทั้งครอบครัว | 2 | Bands 1–5 (cumulative) |
| 全年 | quánnián | ตลอดทั้งปี | 2 | Bands 1–5 (cumulative) |
| 全身 | quánshēn | ทั้งตัว | 2 | Bands 1–5 (cumulative) |
| 全体 | quántǐ | ทุกคน, ทั้งหมด | 2 | Bands 1–5 (cumulative) |
| 然后 | ránhòu | หลังจากนั้น, แล้วก็ | 2 | Bands 1–5 (cumulative) |
| 让 | ràng | ให้, ทำให้ | 2 | Bands 1–5 (cumulative) |
| 热情 | rèqíng | เป็นมิตร, กระตือรือร้น | 2 | Bands 1–5 (cumulative) |
| 人们 | rénmen | ผู้คน | 2 | Bands 1–5 (cumulative) |
| 人数 | rénshù | จำนวนคน | 2 | Bands 1–5 (cumulative) |
| 认为 | rènwéi | คิดว่า, เห็นว่า | 2 | Bands 1–5 (cumulative) |
| 日报 | rìbào | หนังสือพิมพ์รายวัน | 2 | Bands 1–5 (cumulative) |
| 如果 | rúguǒ | ถ้า, หากว่า | 2 | Bands 1–5 (cumulative) |
| 入口 | rùkǒu | ทางเข้า | 2 | Bands 1–5 (cumulative) |
| 商量 | shāngliang | ปรึกษา, หารือ | 2 | Bands 1–5 (cumulative) |
| 商人 | shāngrén | พ่อค้า | 2 | Bands 1–5 (cumulative) |
| 上周 | shàng zhōu | สัปดาห์ที่แล้ว | 2 | Bands 1–5 (cumulative) |
| 少数 | shǎoshù | ส่วนน้อย | 2 | Bands 1–5 (cumulative) |
| 少年 | shàonián | เด็กหนุ่ม, วัยเยาว์ | 2 | Bands 1–5 (cumulative) |
| 身边 | shēnbiān | ข้างตัว | 2 | Bands 1–5 (cumulative) |
| 什么样 | shénmeyàng | แบบไหน | 2 | Bands 1–5 (cumulative) |
| 生 | shēng | เกิด, คลอด / ดิบ, ไม่สุก | 2, 3 | Bands 1–5 (cumulative) |
| 生词 | shēngcí | คำศัพท์ใหม่ | 2 | Bands 1–5 (cumulative) |
| 生活 | shēnghuó | ชีวิต, ใช้ชีวิต | 2 | Bands 1–5 (cumulative) |
| 声音 | shēngyīn | เสียง | 2 | Bands 1–5 (cumulative) |
| 省 | shěng | มณฑล / ประหยัด, ตัดออก | 2 | Bands 1–5 (cumulative) |
| 十分 | shífēn | มาก, อย่างยิ่ง | 2 | Bands 1–5 (cumulative) |
| 实际 | shíjì | ความเป็นจริง, ตามจริง | 2 | Bands 1–5 (cumulative) |
| 实在 | shízài / shízai | จริง ๆ, แท้จริง / ซื่อตรง, จริงใจ | 2 | Bands 1–5 (cumulative) |
| 使用 | shǐyòng | ใช้, การใช้ | 2 | Bands 1–5 (cumulative) |
| 市 | shì | เมือง | 2 | Bands 1–5 (cumulative) |
| 市长 | shìzhǎng | นายกเทศมนตรี | 2 | Bands 1–5 (cumulative) |
| 事情 | shìqing | เรื่อง, ธุระ | 2 | Bands 1–5 (cumulative) |
| 收 | shōu | เก็บ, รับ | 2 | Bands 1–5 (cumulative) |
| 收到 | shōudào | ได้รับ | 2 | Bands 1–5 (cumulative) |
| 收入 | shōurù | รายได้ | 2 | Bands 1–5 (cumulative) |
| 手表 | shǒubiǎo | นาฬิกาข้อมือ | 2 | Bands 1–5 (cumulative) |
| 受到 | shòudào | ได้รับ, ถูก | 2 | Bands 1–5 (cumulative) |
| 舒服 | shūfu | สบาย | 2 | Bands 1–5 (cumulative) |
| 熟 | shú/shóu | สุก, คุ้นเคย | 2 | Bands 1–5 (cumulative) |
| 数字 | shùzì | ตัวเลข | 2 | Bands 1–5 (cumulative) |
| 水平 | shuǐpíng | ระดับ, มาตรฐาน | 2 | Bands 1–5 (cumulative) |
| 顺利 | shùnlì | ราบรื่น | 2 | Bands 1–5 (cumulative) |
| 说明 | shuōmíng | อธิบาย, คำอธิบาย | 2 | Bands 1–5 (cumulative) |
| 司机 | sījī | คนขับรถ | 2 | Bands 1–5 (cumulative) |
| 送到 | sòngdào | ส่งถึง | 2 | Bands 1–5 (cumulative) |
| 送给 | sòng gěi | มอบให้ | 2 | Bands 1–5 (cumulative) |
| 算 | suàn | คำนวณ, นับว่า | 2 | Bands 1–5 (cumulative) |
| 虽然 | suīrán | แม้ว่า | 2 | Bands 1–5 (cumulative) |
| 随便 | suíbiàn | ตามสบาย, ตามใจ | 2 | Bands 1–5 (cumulative) |
| 所以 | suǒyǐ | ดังนั้น | 2 | Bands 1–5 (cumulative) |
| 所有 | suǒyǒu | ทั้งหมด, ทุก ๆ | 2 | Bands 1–5 (cumulative) |
| 它 | tā | มัน (สัตว์/สิ่งของ) | 2 | Bands 1–5 (cumulative) |
| 它们 | tāmen | พวกมัน | 2 | Bands 1–5 (cumulative) |
| 太阳 | tàiyáng | ดวงอาทิตย์ | 2 | Bands 1–5 (cumulative) |
| 态度 | tàidù | ทัศนคติ, ท่าที | 2 | Bands 1–5 (cumulative) |
| 讨论 | tǎolùn | อภิปราย, ถกกัน | 2 | Bands 1–5 (cumulative) |
| 特别 | tèbié | พิเศษ, โดยเฉพาะ, มาก | 2 | Bands 1–5 (cumulative) |
| 特点 | tèdiǎn | ลักษณะเด่น, จุดเด่น | 2 | Bands 1–5 (cumulative) |
| 疼 | téng | เจ็บ, ปวด | 2 | Bands 1–5 (cumulative) |
| 提 | tí | ถือ, ยกขึ้น, เอ่ยถึง | 2 | Bands 1–5 (cumulative) |
| 提出 | tíchū | เสนอ, ยกขึ้นมาพูด | 2 | Bands 1–5 (cumulative) |
| 提到 | tídào | กล่าวถึง, เอ่ยถึง | 2 | Bands 1–5 (cumulative) |
| 提高 | tígāo | ยกระดับ, พัฒนาให้สูงขึ้น | 2 | Bands 1–5 (cumulative) |
| 题 | tí | โจทย์, ข้อสอบ | 2 | Bands 1–5 (cumulative) |
| 体育 | tǐyù | พลศึกษา, กีฬา | 2 | Bands 1–5 (cumulative) |
| 体育场 | tǐyùchǎng | สนามกีฬา | 2 | Bands 1–5 (cumulative) |
| 体育馆 | tǐyùguǎn | โรงยิม, ยิมเนเซียม | 2 | Bands 1–5 (cumulative) |
| 天上 | tiānshàng | บนท้องฟ้า | 2 | Bands 1–5 (cumulative) |
| 条 | tiáo | ลักษณนาม: เส้น/สาย/ตัว | 2 | Bands 1–5 (cumulative) |
| 条件 | tiáojiàn | เงื่อนไข, สภาพ | 2 | Bands 1–5 (cumulative) |
| 听讲 | tīngjiǎng | ฟังบรรยาย, ตั้งใจฟังครู | 2 | Bands 1–5 (cumulative) |
| 听说 | tīngshuō | ได้ยินมาว่า | 2 | Bands 1–5 (cumulative) |
| 停 | tíng | หยุด, จอด | 2 | Bands 1–5 (cumulative) |
| 停车 | tíngchē | จอดรถ | 2 | Bands 1–5 (cumulative) |
| 停车场 | tíngchēchǎng | ลานจอดรถ | 2 | Bands 1–5 (cumulative) |
| 挺 | tǐng | ค่อนข้าง, ก็...ทีเดียว / ยืด (อก/หลัง), ฝืนทน | 2, 4 | Bands 1–5 (cumulative) |
| 挺好 | tǐng hǎo | ดีทีเดียว | 2 | Bands 1–5 (cumulative) |
| 通 | tōng | ผ่านได้, ทะลุ, ถึงกัน | 2 | Bands 1–5 (cumulative) |
| 通过 | tōngguò | ผ่าน, ผ่านทาง, ผ่านการอนุมัติ | 2 | Bands 1–5 (cumulative) |
| 通知 | tōngzhī | แจ้ง, ประกาศ | 2 | Bands 1–5 (cumulative) |
| 同时 | tóngshí | พร้อมกัน, ในเวลาเดียวกัน | 2 | Bands 1–5 (cumulative) |
| 同事 | tóngshì | เพื่อนร่วมงาน | 2 | Bands 1–5 (cumulative) |
| 同样 | tóngyàng | เหมือนกัน, เช่นเดียวกัน | 2 | Bands 1–5 (cumulative) |
| 头 | tóu / tou | ศีรษะ, หัว / ปัจจัยท้ายคำบอกตำแหน่ง (里头) / ลักษณนาม: ตัว (วัว/หมู) | 2, 3 | Bands 1–5 (cumulative) |
| 头发 | tóufa | ผม (บนศีรษะ) | 2 | Bands 1–5 (cumulative) |
| 图片 | túpiàn | รูปภาพ | 2 | Bands 1–5 (cumulative) |
| 推 | tuī | ผลัก, ดัน | 2 | Bands 1–5 (cumulative) |
| 腿 | tuǐ | ขา | 2 | Bands 1–5 (cumulative) |
| 外地 | wàidì | ต่างถิ่น, ต่างเมือง | 2 | Bands 1–5 (cumulative) |
| 外卖 | wàimài | อาหารเดลิเวอรี, สั่งกลับ | 2 | Bands 1–5 (cumulative) |
| 完 | wán | เสร็จ, หมด, จบ | 2 | Bands 1–5 (cumulative) |
| 完成 | wánchéng | ทำให้เสร็จสมบูรณ์ | 2 | Bands 1–5 (cumulative) |
| 完全 | wánquán | สิ้นเชิง, โดยสิ้นเชิง | 2 | Bands 1–5 (cumulative) |
| 晚安 | wǎn'ān | ราตรีสวัสดิ์ | 2 | Bands 1–5 (cumulative) |
| 晚报 | wǎnbào | หนังสือพิมพ์ภาคเย็น | 2 | Bands 1–5 (cumulative) |
| 晚餐 | wǎncān | อาหารเย็น | 2 | Bands 1–5 (cumulative) |
| 晚会 | wǎnhuì | งานเลี้ยง/งานแสดงภาคค่ำ | 2 | Bands 1–5 (cumulative) |
| 碗 | wǎn | ชาม; ลักษณนาม: ชาม | 2 | Bands 1–5 (cumulative) |
| 万 | wàn | หมื่น | 2 | Bands 1–5 (cumulative) |
| 网 | wǎng | เน็ต, อินเทอร์เน็ต, ตาข่าย | 2 | Bands 1–5 (cumulative) |
| 网球 | wǎngqiú | เทนนิส | 2 | Bands 1–5 (cumulative) |
| 网站 | wǎngzhàn | เว็บไซต์ | 2 | Bands 1–5 (cumulative) |
| 往 | wǎng | ไปทาง, มุ่งไปที่ | 2 | Bands 1–5 (cumulative) |
| 为 | wèi / wéi | เพื่อ, ให้ (ทำเพื่อใคร) / เป็น (ในฐานะ), ทำหน้าที่ / คือ, เท่ากับ (ทางการ) | 2, 3 | Bands 1–5 (cumulative) |
| 为什么 | wèi shénme | ทำไม | 2 | Bands 1–5 (cumulative) |
| 位 | wèi | ลักษณนาม: ท่าน/คน (สุภาพ) | 2 | Bands 1–5 (cumulative) |
| 味道 | wèidào | รสชาติ, กลิ่น | 2 | Bands 1–5 (cumulative) |
| 喂 | wèi | ฮัลโหล, นี่ (ทักทาย) / ป้อน, เลี้ยงอาหาร | 2, 4 | Bands 1–5 (cumulative) |
| 温度 | wēndù | อุณหภูมิ | 2 | Bands 1–5 (cumulative) |
| 问路 | wènlù | ถามทาง | 2 | Bands 1–5 (cumulative) |
| 问题 | wèntí | คำถาม, ปัญหา | 2 | Bands 1–5 (cumulative) |
| 午餐 | wǔcān | อาหารกลางวัน | 2 | Bands 1–5 (cumulative) |
| 午睡 | wǔshuì | งีบตอนกลางวัน | 2 | Bands 1–5 (cumulative) |
| 西北 | xīběi | ทิศตะวันตกเฉียงเหนือ | 2 | Bands 1–5 (cumulative) |
| 西餐 | xīcān | อาหารตะวันตก | 2 | Bands 1–5 (cumulative) |
| 西方 | xīfāng | ทิศตะวันตก, ชาติตะวันตก | 2 | Bands 1–5 (cumulative) |
| 西南 | xīnán | ทิศตะวันตกเฉียงใต้ | 2 | Bands 1–5 (cumulative) |
| 西医 | xīyī | แพทย์แผนตะวันตก | 2 | Bands 1–5 (cumulative) |
| 习惯 | xíguàn | เคยชิน; นิสัย, ความเคยชิน | 2 | Bands 1–5 (cumulative) |
| 洗衣机 | xǐyījī | เครื่องซักผ้า | 2 | Bands 1–5 (cumulative) |
| 洗澡 | xǐzǎo | อาบน้ำ | 2 | Bands 1–5 (cumulative) |
| 下雪 | xià xuě | หิมะตก | 2 | Bands 1–5 (cumulative) |
| 下周 | xià zhōu | สัปดาห์หน้า | 2 | Bands 1–5 (cumulative) |
| 夏天 | xiàtiān | ฤดูร้อน | 2 | Bands 1–5 (cumulative) |
| 相同 | xiāngtóng | เหมือนกัน | 2 | Bands 1–5 (cumulative) |
| 相信 | xiāngxìn | เชื่อ, เชื่อมั่น | 2 | Bands 1–5 (cumulative) |
| 响 | xiǎng | ดัง, ส่งเสียง | 2 | Bands 1–5 (cumulative) |
| 想到 | xiǎngdào | นึกถึง, คิดได้ | 2 | Bands 1–5 (cumulative) |
| 想法 | xiǎngfǎ | ความคิด, ความเห็น | 2 | Bands 1–5 (cumulative) |
| 想起 | xiǎngqǐ | นึกขึ้นได้, นึกออก | 2 | Bands 1–5 (cumulative) |
| 向 | xiàng | ไปทาง, ต่อ/ไปหา (ใคร) | 2 | Bands 1–5 (cumulative) |
| 相机 | xiàngjī | กล้องถ่ายรูป | 2 | Bands 1–5 (cumulative) |
| 像 | xiàng | เหมือน, คล้าย | 2 | Bands 1–5 (cumulative) |
| 小声 | xiǎo shēng | เสียงเบา, พูดเบา ๆ | 2 | Bands 1–5 (cumulative) |
| 小时候 | xiǎoshíhou | ตอนเด็ก ๆ | 2 | Bands 1–5 (cumulative) |
| 小说 | xiǎoshuō | นิยาย, นวนิยาย | 2 | Bands 1–5 (cumulative) |
| 小心 | xiǎoxīn | ระวัง | 2 | Bands 1–5 (cumulative) |
| 小组 | xiǎozǔ | กลุ่มย่อย | 2 | Bands 1–5 (cumulative) |
| 校园 | xiàoyuán | บริเวณโรงเรียน/มหาวิทยาลัย | 2 | Bands 1–5 (cumulative) |
| 校长 | xiàozhǎng | ผู้อำนวยการโรงเรียน, อธิการบดี | 2 | Bands 1–5 (cumulative) |
| 笑话 | xiàohua | เรื่องตลก, หัวเราะเยาะ | 2 | Bands 1–5 (cumulative) |
| 笑话儿 | xiàohuar | เรื่องตลก (แบบมี 儿) | 2 | Bands 1–5 (cumulative) |
| 鞋 | xié | รองเท้า | 2 | Bands 1–5 (cumulative) |
| 心里 | xīnlǐ | ในใจ | 2 | Bands 1–5 (cumulative) |
| 心情 | xīnqíng | อารมณ์, ความรู้สึก | 2 | Bands 1–5 (cumulative) |
| 心中 | xīnzhōng | ในใจ (ภาษาเขียน) | 2 | Bands 1–5 (cumulative) |
| 新闻 | xīnwén | ข่าว | 2 | Bands 1–5 (cumulative) |
| 信 | xìn | จดหมาย / เชื่อ, ไว้ใจ | 2, 3 | Bands 1–5 (cumulative) |
| 信息 | xìnxī | ข้อมูลข่าวสาร | 2 | Bands 1–5 (cumulative) |
| 信心 | xìnxīn | ความมั่นใจ | 2 | Bands 1–5 (cumulative) |
| 信用卡 | xìnyòngkǎ | บัตรเครดิต | 2 | Bands 1–5 (cumulative) |
| 星星 | xīngxing | ดวงดาว | 2 | Bands 1–5 (cumulative) |
| 姓 | xìng | นามสกุล, แซ่ | 2 | Bands 1–5 (cumulative) |
| 姓名 | xìngmíng | ชื่อ-นามสกุล | 2 | Bands 1–5 (cumulative) |
| 休假 | xiūjià | ลาพักร้อน, หยุดงาน | 2 | Bands 1–5 (cumulative) |
| 许多 | xǔduō | มากมาย | 2 | Bands 1–5 (cumulative) |
| 选 | xuǎn | เลือก | 2 | Bands 1–5 (cumulative) |
| 学期 | xuéqī | ภาคเรียน, เทอม | 2 | Bands 1–5 (cumulative) |
| 雪 | xuě | หิมะ | 2 | Bands 1–5 (cumulative) |
| 颜色 | yánsè | สี | 2 | Bands 1–5 (cumulative) |
| 眼 | yǎn | ตา (ภาษาเขียน/ในคำประสม) | 2 | Bands 1–5 (cumulative) |
| 眼睛 | yǎnjing | ตา | 2 | Bands 1–5 (cumulative) |
| 养 | yǎng | เลี้ยง (สัตว์/คน) | 2 | Bands 1–5 (cumulative) |
| 样子 | yàngzi | รูปร่าง, ลักษณะท่าทาง | 2 | Bands 1–5 (cumulative) |
| 要求 | yāoqiú | เรียกร้อง, ข้อกำหนด | 2 | Bands 1–5 (cumulative) |
| 药 | yào | ยา | 2 | Bands 1–5 (cumulative) |
| 药店 | yàodiàn | ร้านขายยา | 2 | Bands 1–5 (cumulative) |
| 药片 | yàopiàn | ยาเม็ด | 2 | Bands 1–5 (cumulative) |
| 药水 | yàoshuǐ | ยาน้ำ | 2 | Bands 1–5 (cumulative) |
| 也许 | yěxǔ | บางที, อาจจะ | 2 | Bands 1–5 (cumulative) |
| 夜里 | yèlǐ | ตอนกลางคืน | 2 | Bands 1–5 (cumulative) |
| 一部分 | yī bùfen | ส่วนหนึ่ง, บางส่วน | 2 | Bands 1–5 (cumulative) |
| 一定 | yīdìng | แน่นอน, ต้อง...แน่ ๆ | 2 | Bands 1–5 (cumulative) |
| 一共 | yīgòng | รวมทั้งหมด | 2 | Bands 1–5 (cumulative) |
| 一路平安 | yīlù-píng'ān | ขอให้เดินทางปลอดภัย | 2 | Bands 1–5 (cumulative) |
| 一路顺风 | yīlù-shùnfēng | ขอให้เดินทางราบรื่น | 2 | Bands 1–5 (cumulative) |
| 已经 | yǐjīng | ...แล้ว | 2 | Bands 1–5 (cumulative) |
| 以后 | yǐhòu | หลังจาก, ต่อไป | 2 | Bands 1–5 (cumulative) |
| 以前 | yǐqián | เมื่อก่อน, ก่อน | 2 | Bands 1–5 (cumulative) |
| 以上 | yǐshàng | ขึ้นไป, ข้างต้น | 2 | Bands 1–5 (cumulative) |
| 以外 | yǐwài | นอกเหนือจาก, ข้างนอก | 2 | Bands 1–5 (cumulative) |
| 以为 | yǐwéi | นึกว่า (แต่ผิด) | 2 | Bands 1–5 (cumulative) |
| 以下 | yǐxià | ต่อไปนี้, ต่ำกว่า | 2 | Bands 1–5 (cumulative) |
| 椅子 | yǐzi | เก้าอี้ | 2 | Bands 1–5 (cumulative) |
| 一般 | yībān | ธรรมดา, โดยทั่วไป | 2 | Bands 1–5 (cumulative) |
| 一点点 | yī diǎndiǎn | นิดเดียว | 2 | Bands 1–5 (cumulative) |
| 一生 | yīshēng | ตลอดชีวิต | 2 | Bands 1–5 (cumulative) |
| 一直 | yīzhí | ตลอด, ตรงไปเรื่อย ๆ | 2 | Bands 1–5 (cumulative) |
| 意见 | yìjiàn | ความเห็น, ข้อเสนอแนะ | 2 | Bands 1–5 (cumulative) |
| 意思 | yìsi | ความหมาย, เจตนา | 2 | Bands 1–5 (cumulative) |
| 因为 | yīnwèi | เพราะ, เพราะว่า | 2 | Bands 1–5 (cumulative) |
| 阴 | yīn | ครึ้ม, มีเมฆมาก | 2 | Bands 1–5 (cumulative) |
| 阴天 | yīntiān | วันฟ้าครึ้ม | 2 | Bands 1–5 (cumulative) |
| 音节 | yīnjié | พยางค์ | 2 | Bands 1–5 (cumulative) |
| 音乐 | yīnyuè | ดนตรี | 2 | Bands 1–5 (cumulative) |
| 音乐会 | yīnyuèhuì | คอนเสิร์ต | 2 | Bands 1–5 (cumulative) |
| 银行 | yínháng | ธนาคาร | 2 | Bands 1–5 (cumulative) |
| 银行卡 | yínhángkǎ | บัตรธนาคาร (เอทีเอ็ม/เดบิต) | 2 | Bands 1–5 (cumulative) |
| 应该 | yīnggāi | ควรจะ, น่าจะ | 2 | Bands 1–5 (cumulative) |
| 英文 | Yīngwén | ภาษาอังกฤษ | 2 | Bands 1–5 (cumulative) |
| 英语 | Yīngyǔ | ภาษาอังกฤษ | 2 | Bands 1–5 (cumulative) |
| 影片 | yǐngpiàn | ภาพยนตร์, คลิปวิดีโอ | 2 | Bands 1–5 (cumulative) |
| 影响 | yǐngxiǎng | ผลกระทบ, ส่งผลต่อ | 2 | Bands 1–5 (cumulative) |
| 永远 | yǒngyuǎn | ตลอดไป | 2 | Bands 1–5 (cumulative) |
| 油 | yóu | น้ำมัน | 2 | Bands 1–5 (cumulative) |
| 游客 | yóukè | นักท่องเที่ยว | 2 | Bands 1–5 (cumulative) |
| 友好 | yǒuhǎo | เป็นมิตร, ฉันมิตร | 2 | Bands 1–5 (cumulative) |
| 有空儿 | yǒukòngr | ว่าง, มีเวลาว่าง | 2 | Bands 1–5 (cumulative) |
| 有人 | yǒu rén | มีคน, มีบางคน | 2 | Bands 1–5 (cumulative) |
| 有点儿 | yǒudiǎnr | ค่อนข้าง, นิด ๆ (ไม่ค่อยดี) | 2 | Bands 1–5 (cumulative) |
| 有意思 | yǒu yìsi | น่าสนใจ, สนุก | 2 | Bands 1–5 (cumulative) |
| 又 | yòu | อีก (ซ้ำแล้ว), ทั้ง...ทั้ง | 2 | Bands 1–5 (cumulative) |
| 鱼 | yú | ปลา | 2 | Bands 1–5 (cumulative) |
| 语言 | yǔyán | ภาษา | 2 | Bands 1–5 (cumulative) |
| 原来 | yuánlái | ที่แท้ก็, เดิมที | 2 | Bands 1–5 (cumulative) |
| 原因 | yuányīn | สาเหตุ | 2 | Bands 1–5 (cumulative) |
| 院 | yuàn | ลานบ้าน; สถาบัน/คณะ | 2 | Bands 1–5 (cumulative) |
| 院长 | yuànzhǎng | คณบดี, ผู้อำนวยการสถาบัน | 2 | Bands 1–5 (cumulative) |
| 院子 | yuànzi | ลานบ้าน, บริเวณบ้าน | 2 | Bands 1–5 (cumulative) |
| 愿意 | yuànyì | เต็มใจ, ยินดี | 2 | Bands 1–5 (cumulative) |
| 月份 | yuèfèn | เดือน (เดือนที่...) | 2 | Bands 1–5 (cumulative) |
| 月亮 | yuèliang | ดวงจันทร์ | 2 | Bands 1–5 (cumulative) |
| 越 | yuè | ยิ่ง (…ยิ่ง…) | 2 | Bands 1–5 (cumulative) |
| 越来越 | yuè lái yuè | ...ขึ้นเรื่อย ๆ | 2 | Bands 1–5 (cumulative) |
| 云 | yún | เมฆ | 2 | Bands 1–5 (cumulative) |
| 运动 | yùndòng | ออกกำลังกาย, กีฬา | 2 | Bands 1–5 (cumulative) |
| 咱 | zán | เรา (รวมผู้ฟัง) | 2 | Bands 1–5 (cumulative) |
| 咱们 | zánmen | พวกเรา (รวมผู้ฟัง) | 2 | Bands 1–5 (cumulative) |
| 脏 | zāng | สกปรก | 2 | Bands 1–5 (cumulative) |
| 早餐 | zǎocān | อาหารเช้า | 2 | Bands 1–5 (cumulative) |
| 早晨 | zǎochen | ตอนเช้า | 2 | Bands 1–5 (cumulative) |
| 早就 | zǎo jiù | ...มานานแล้ว, ตั้งนานแล้ว | 2 | Bands 1–5 (cumulative) |
| 怎么办 | zěnme bàn | ทำอย่างไรดี | 2 | Bands 1–5 (cumulative) |
| 怎么样 | zěnmeyàng | เป็นอย่างไร, เป็นไงบ้าง | 2 | Bands 1–5 (cumulative) |
| 怎样 | zěnyàng | อย่างไร, แบบไหน | 2 | Bands 1–5 (cumulative) |
| 站住 | zhànzhù | หยุด!, ยืนอยู่กับที่ | 2 | Bands 1–5 (cumulative) |
| 长大 | zhǎngdà | โตขึ้น, เติบโต | 2 | Bands 1–5 (cumulative) |
| 找出 | zhǎochū | หาออก/ค้นหาจนเจอ | 2 | Bands 1–5 (cumulative) |
| 照顾 | zhàogù | ดูแล | 2 | Bands 1–5 (cumulative) |
| 照片 | zhàopiàn | รูปถ่าย | 2 | Bands 1–5 (cumulative) |
| 照相 | zhàoxiàng | ถ่ายรูป | 2 | Bands 1–5 (cumulative) |
| 这么 | zhème | อย่างนี้/ขนาดนี้ | 2 | Bands 1–5 (cumulative) |
| 这时候 | zhè shíhou | ตอนนี้/ตอนนั้น | 2 | Bands 1–5 (cumulative) |
| 这样 | zhèyàng | แบบนี้/อย่างนี้ | 2 | Bands 1–5 (cumulative) |
| 真正 | zhēnzhèng | ที่แท้จริง | 2 | Bands 1–5 (cumulative) |
| 正常 | zhèngcháng | ปกติ | 2 | Bands 1–5 (cumulative) |
| 正好 | zhènghǎo | พอดี | 2 | Bands 1–5 (cumulative) |
| 正确 | zhèngquè | ถูกต้อง | 2 | Bands 1–5 (cumulative) |
| 正是 | zhèngshì | ก็คือ/นั่นเองคือ | 2 | Bands 1–5 (cumulative) |
| 直接 | zhíjiē | โดยตรง | 2 | Bands 1–5 (cumulative) |
| 只 | zhǐ / zhī | แค่/เพียง / ลักษณนาม ตัว (สัตว์) | 2, 3 | Bands 1–5 (cumulative) |
| 只能 | zhǐ néng | ได้แต่/ทำได้แค่ | 2 | Bands 1–5 (cumulative) |
| 只要 | zhǐyào | ขอเพียง...(ก็) | 2 | Bands 1–5 (cumulative) |
| 纸 | zhǐ | กระดาษ | 2 | Bands 1–5 (cumulative) |
| 中餐 | zhōngcān | อาหารจีน | 2 | Bands 1–5 (cumulative) |
| 中级 | zhōngjí | ระดับกลาง | 2 | Bands 1–5 (cumulative) |
| 中年 | zhōngnián | วัยกลางคน | 2 | Bands 1–5 (cumulative) |
| 中小学 | zhōng-xiǎoxué | ประถมและมัธยม | 2 | Bands 1–5 (cumulative) |
| 中医 | zhōngyī | แพทย์แผนจีน | 2 | Bands 1–5 (cumulative) |
| 重点 | zhòngdiǎn | ประเด็นสำคัญ | 2 | Bands 1–5 (cumulative) |
| 重视 | zhòngshì | ให้ความสำคัญ | 2 | Bands 1–5 (cumulative) |
| 周 | zhōu | สัปดาห์ | 2 | Bands 1–5 (cumulative) |
| 周末 | zhōumò | สุดสัปดาห์ | 2 | Bands 1–5 (cumulative) |
| 周年 | zhōunián | ครบรอบ (ปี) | 2 | Bands 1–5 (cumulative) |
| 主要 | zhǔyào | หลัก/สำคัญ | 2 | Bands 1–5 (cumulative) |
| 住房 | zhùfáng | ที่อยู่อาศัย | 2 | Bands 1–5 (cumulative) |
| 住院 | zhùyuàn | นอนโรงพยาบาล | 2 | Bands 1–5 (cumulative) |
| 准确 | zhǔnquè | แม่นยำ | 2 | Bands 1–5 (cumulative) |
| 自己 | zìjǐ | ตัวเอง | 2 | Bands 1–5 (cumulative) |
| 自行车 | zìxíngchē | จักรยาน | 2 | Bands 1–5 (cumulative) |
| 字典 | zìdiǎn | พจนานุกรม | 2 | Bands 1–5 (cumulative) |
| 走过 | zǒuguò | เดินผ่าน | 2 | Bands 1–5 (cumulative) |
| 走进 | zǒujìn | เดินเข้าไป | 2 | Bands 1–5 (cumulative) |
| 走开 | zǒukāi | ไปให้พ้น/เดินหลีก | 2 | Bands 1–5 (cumulative) |
| 租 | zū | เช่า | 2 | Bands 1–5 (cumulative) |
| 组长 | zǔzhǎng | หัวหน้ากลุ่ม | 2 | Bands 1–5 (cumulative) |
| 嘴 | zuǐ | ปาก | 2 | Bands 1–5 (cumulative) |
| 最近 | zuìjìn | ช่วงนี้/เมื่อเร็ว ๆ นี้ | 2 | Bands 1–5 (cumulative) |
| 作家 | zuòjiā | นักเขียน | 2 | Bands 1–5 (cumulative) |
| 作业 | zuòyè | การบ้าน | 2 | Bands 1–5 (cumulative) |
| 作用 | zuòyòng | บทบาท/ผล | 2 | Bands 1–5 (cumulative) |
| 座 | zuò | ลักษณนาม (ภูเขา/อาคาร) | 2 | Bands 1–5 (cumulative) |
| 座位 | zuòwèi | ที่นั่ง | 2 | Bands 1–5 (cumulative) |
| 做到 | zuòdào | ทำได้สำเร็จ | 2 | Bands 1–5 (cumulative) |
| 做法 | zuòfǎ | วิธีทำ | 2 | Bands 1–5 (cumulative) |
| 做饭 | zuòfàn | ทำอาหาร | 2 | Bands 1–5 (cumulative) |
| 安排 | ānpái | จัดแจง/จัดการ | 3 | Bands 1–5 (cumulative) |
| 按 | àn | กด | 3 | Bands 1–5 (cumulative) |
| 按照 | ànzhào | ตาม | 3 | Bands 1–5 (cumulative) |
| 把 | bǎ | คำเชื่อม 把 (เอา…) / ลักษณนาม (ร่ม/เก้าอี้/มีด) | 3 | Bands 1–5 (cumulative) |
| 白菜 | báicài | ผักกาดขาว | 3 | Bands 1–5 (cumulative) |
| 班级 | bānjí | ชั้นเรียน | 3 | Bands 1–5 (cumulative) |
| 搬 | bān | ยก/ย้าย | 3 | Bands 1–5 (cumulative) |
| 搬家 | bānjiā | ย้ายบ้าน | 3 | Bands 1–5 (cumulative) |
| 板 | bǎn | แผ่นกระดาน | 3 | Bands 1–5 (cumulative) |
| 保 | bǎo | ปกป้อง/รับรอง | 3 | Bands 1–5 (cumulative) |
| 保安 | bǎo'ān | รปภ./ยาม | 3 | Bands 1–5 (cumulative) |
| 保护 | bǎohù | ปกป้อง/คุ้มครอง | 3 | Bands 1–5 (cumulative) |
| 保证 | bǎozhèng | รับรอง/สัญญา | 3 | Bands 1–5 (cumulative) |
| 报 | bào | หนังสือพิมพ์/แจ้ง | 3 | Bands 1–5 (cumulative) |
| 北部 | běibù | ภาคเหนือ | 3 | Bands 1–5 (cumulative) |
| 背后 | bèihòu | ข้างหลัง/ลับหลัง | 3 | Bands 1–5 (cumulative) |
| 被 | bèi | ถูก/โดน | 3 | Bands 1–5 (cumulative) |
| 本来 | běnlái | แต่เดิม/ตอนแรก | 3 | Bands 1–5 (cumulative) |
| 本事 | běnshi | ความสามารถ | 3 | Bands 1–5 (cumulative) |
| 比较 | bǐjiào | ค่อนข้าง/เปรียบเทียบ | 3 | Bands 1–5 (cumulative) |
| 比赛 | bǐsài | แข่งขัน | 3 | Bands 1–5 (cumulative) |
| 变化 | biànhuà | เปลี่ยนแปลง | 3 | Bands 1–5 (cumulative) |
| 变为 | biànwéi | กลายเป็น | 3 | Bands 1–5 (cumulative) |
| 标题 | biāotí | หัวข้อ/พาดหัว | 3 | Bands 1–5 (cumulative) |
| 标准 | biāozhǔn | มาตรฐาน | 3 | Bands 1–5 (cumulative) |
| 表格 | biǎogé | แบบฟอร์ม/ตาราง | 3 | Bands 1–5 (cumulative) |
| 表演 | biǎoyǎn | แสดง/การแสดง | 3 | Bands 1–5 (cumulative) |
| 并 | bìng | ไม่ได้…เลย (เน้นปฏิเสธ) / และ/ทั้งยัง | 3, 4 | Bands 1–5 (cumulative) |
| 并且 | bìngqiě | และ/อีกทั้ง | 3 | Bands 1–5 (cumulative) |
| 播出 | bōchū | ออกอากาศ | 3 | Bands 1–5 (cumulative) |
| 不必 | bùbì | ไม่ต้อง | 3 | Bands 1–5 (cumulative) |
| 不论 | bùlùn | ไม่ว่า…ก็ตาม | 3 | Bands 1–5 (cumulative) |
| 补 | bǔ | ปะ/เสริม/ชดเชย | 3 | Bands 1–5 (cumulative) |
| 不得不 | bùdébù | จำเป็นต้อง | 3 | Bands 1–5 (cumulative) |
| 不光 | bùguāng | ไม่เพียงแต่ | 3 | Bands 1–5 (cumulative) |
| 不仅 | bùjǐn | ไม่เพียงแต่ | 3 | Bands 1–5 (cumulative) |
| 步 | bù | ก้าว/ขั้นตอน | 3 | Bands 1–5 (cumulative) |
| 部 | bù | ส่วน/กระทรวง/ลักษณนามหนัง | 3 | Bands 1–5 (cumulative) |
| 部长 | bùzhǎng | รัฐมนตรี/หัวหน้าฝ่าย | 3 | Bands 1–5 (cumulative) |
| 才能 | cáinéng | ความสามารถ/พรสวรรค์ | 3 | Bands 1–5 (cumulative) |
| 采用 | cǎiyòng | นำมาใช้ | 3 | Bands 1–5 (cumulative) |
| 彩色 | cǎisè | สี/หลากสี | 3 | Bands 1–5 (cumulative) |
| 长城 | Chángchéng | กำแพงเมืองจีน | 3 | Bands 1–5 (cumulative) |
| 长处 | chángchù | จุดแข็ง | 3 | Bands 1–5 (cumulative) |
| 长期 | chángqī | ระยะยาว | 3 | Bands 1–5 (cumulative) |
| 厂 | chǎng | โรงงาน | 3 | Bands 1–5 (cumulative) |
| 场合 | chǎnghé | โอกาส/สถานการณ์ | 3 | Bands 1–5 (cumulative) |
| 场所 | chǎngsuǒ | สถานที่ | 3 | Bands 1–5 (cumulative) |
| 衬衫 | chènshān | เสื้อเชิ้ต | 3 | Bands 1–5 (cumulative) |
| 衬衣 | chènyī | เสื้อเชิ้ต | 3 | Bands 1–5 (cumulative) |
| 称为 | chēngwéi | เรียกว่า | 3 | Bands 1–5 (cumulative) |
| 成功 | chénggōng | สำเร็จ | 3 | Bands 1–5 (cumulative) |
| 成员 | chéngyuán | สมาชิก | 3 | Bands 1–5 (cumulative) |
| 城 | chéng | เมือง/กำแพงเมือง | 3 | Bands 1–5 (cumulative) |
| 城市 | chéngshì | เมือง | 3 | Bands 1–5 (cumulative) |
| 初 | chū | ตอนต้น/แรกเริ่ม / วันที่ 1–10 (初一) | 3 | Bands 1–5 (cumulative) |
| 初步 | chūbù | เบื้องต้น | 3 | Bands 1–5 (cumulative) |
| 初中 | chūzhōng | มัธยมต้น | 3 | Bands 1–5 (cumulative) |
| 除了 | chúle | ยกเว้น/นอกจาก | 3 | Bands 1–5 (cumulative) |
| 传 | chuán | ส่งต่อ/แพร่ | 3 | Bands 1–5 (cumulative) |
| 传来 | chuánlái | แว่วมา/ส่งมา | 3 | Bands 1–5 (cumulative) |
| 创新 | chuàngxīn | นวัตกรรม/สร้างสิ่งใหม่ | 3 | Bands 1–5 (cumulative) |
| 创业 | chuàngyè | เริ่มธุรกิจ | 3 | Bands 1–5 (cumulative) |
| 创作 | chuàngzuò | ประพันธ์/สร้างผลงาน | 3 | Bands 1–5 (cumulative) |
| 从来 | cónglái | ไม่เคย/มาตลอด | 3 | Bands 1–5 (cumulative) |
| 村 | cūn | หมู่บ้าน | 3 | Bands 1–5 (cumulative) |
| 存 | cún | ฝาก/เก็บไว้ | 3 | Bands 1–5 (cumulative) |
| 错误 | cuòwù | ผิดพลาด/ข้อผิดพลาด | 3 | Bands 1–5 (cumulative) |
| 打破 | dǎpò | ทำลาย/ทำแตก | 3 | Bands 1–5 (cumulative) |
| 大概 | dàgài | ประมาณ/คงจะ | 3 | Bands 1–5 (cumulative) |
| 大使馆 | dàshǐguǎn | สถานทูต | 3 | Bands 1–5 (cumulative) |
| 大约 | dàyuē | ประมาณ | 3 | Bands 1–5 (cumulative) |
| 大夫 | dàifu | หมอ | 3 | Bands 1–5 (cumulative) |
| 代 | dài | รุ่น/ยุค | 3 | Bands 1–5 (cumulative) |
| 代表团 | dàibiǎotuán | คณะผู้แทน | 3 | Bands 1–5 (cumulative) |
| 带动 | dàidòng | ขับเคลื่อน/กระตุ้น | 3 | Bands 1–5 (cumulative) |
| 带领 | dàilǐng | นำ/พาไป | 3 | Bands 1–5 (cumulative) |
| 当初 | dāngchū | ตอนแรก/สมัยนั้น | 3 | Bands 1–5 (cumulative) |
| 当然 | dāngrán | แน่นอน | 3 | Bands 1–5 (cumulative) |
| 当中 | dāngzhōng | ในหมู่/ท่ามกลาง | 3 | Bands 1–5 (cumulative) |
| 刀 | dāo | มีด | 3 | Bands 1–5 (cumulative) |
| 到底 | dàodǐ | กันแน่/ในที่สุด | 3 | Bands 1–5 (cumulative) |
| 得分 | défēn | ได้คะแนน | 3 | Bands 1–5 (cumulative) |
| 底下 | dǐxia | ข้างใต้ | 3 | Bands 1–5 (cumulative) |
| 电视剧 | diànshìjù | ละครทีวี / ซีรีส์ | 3 | Bands 1–5 (cumulative) |
| 电视台 | diànshìtái | สถานีโทรทัศน์ | 3 | Bands 1–5 (cumulative) |
| 电子邮件 | diànzǐ yóujiàn | อีเมล | 3 | Bands 1–5 (cumulative) |
| 调 | diào / tiáo | ย้าย / โอน / เกณฑ์ / ปรับ / ผสม (tiáo) | 3 | Bands 1–5 (cumulative) |
| 调查 | diàochá | สำรวจ / ตรวจสอบ | 3 | Bands 1–5 (cumulative) |
| 订 | dìng | จอง / สั่ง | 3 | Bands 1–5 (cumulative) |
| 定期 | dìngqī | เป็นประจำตามกำหนด | 3 | Bands 1–5 (cumulative) |
| 东部 | dōngbù | ภาคตะวันออก | 3 | Bands 1–5 (cumulative) |
| 动力 | dònglì | พลังขับเคลื่อน | 3 | Bands 1–5 (cumulative) |
| 动人 | dòngrén | จับใจ / ซาบซึ้ง | 3 | Bands 1–5 (cumulative) |
| 读者 | dúzhě | ผู้อ่าน | 3 | Bands 1–5 (cumulative) |
| 短处 | duǎnchù | ข้อด้อย / จุดอ่อน | 3 | Bands 1–5 (cumulative) |
| 短裤 | duǎnkù | กางเกงขาสั้น | 3 | Bands 1–5 (cumulative) |
| 短期 | duǎnqī | ระยะสั้น | 3 | Bands 1–5 (cumulative) |
| 队员 | duìyuán | สมาชิกทีม | 3 | Bands 1–5 (cumulative) |
| 发出 | fāchū | ส่ง / ปล่อยออกมา | 3 | Bands 1–5 (cumulative) |
| 发动 | fādòng | สตาร์ท / ริเริ่ม / ระดม | 3 | Bands 1–5 (cumulative) |
| 发生 | fāshēng | เกิดขึ้น (เหตุการณ์) | 3 | Bands 1–5 (cumulative) |
| 发送 | fāsòng | ส่ง (ข้อมูล/อีเมล) | 3 | Bands 1–5 (cumulative) |
| 发展 | fāzhǎn | พัฒนา / การพัฒนา | 3 | Bands 1–5 (cumulative) |
| 反对 | fǎnduì | คัดค้าน | 3 | Bands 1–5 (cumulative) |
| 防 | fáng | ป้องกัน / ระวัง | 3 | Bands 1–5 (cumulative) |
| 防止 | fángzhǐ | ป้องกันไม่ให้เกิด | 3 | Bands 1–5 (cumulative) |
| 房东 | fángdōng | เจ้าของบ้านเช่า | 3 | Bands 1–5 (cumulative) |
| 房屋 | fángwū | บ้านเรือน / อาคาร | 3 | Bands 1–5 (cumulative) |
| 房租 | fángzū | ค่าเช่าบ้าน/ห้อง | 3 | Bands 1–5 (cumulative) |
| 访问 | fǎngwèn | เยือน / สัมภาษณ์ / เข้าเว็บ | 3 | Bands 1–5 (cumulative) |
| 放到 | fàngdào | วางลงที่... | 3 | Bands 1–5 (cumulative) |
| 飞行 | fēixíng | บิน / การบิน | 3 | Bands 1–5 (cumulative) |
| 费 | fèi | ค่า... / สิ้นเปลือง | 3 | Bands 1–5 (cumulative) |
| 费用 | fèiyong | ค่าใช้จ่าย | 3 | Bands 1–5 (cumulative) |
| 分组 | fēn zǔ | แบ่งกลุ่ม | 3 | Bands 1–5 (cumulative) |
| 丰富 | fēngfù | หลากหลาย / อุดมสมบูรณ์ | 3 | Bands 1–5 (cumulative) |
| 福 | fú | โชคลาภ / สิริมงคล | 3 | Bands 1–5 (cumulative) |
| 父母 | fùmǔ | พ่อแม่ | 3 | Bands 1–5 (cumulative) |
| 父亲 | fùqīn | คุณพ่อ (ทางการ) | 3 | Bands 1–5 (cumulative) |
| 付 | fù | จ่ายเงิน | 3 | Bands 1–5 (cumulative) |
| 负责 | fùzé | รับผิดชอบ | 3 | Bands 1–5 (cumulative) |
| 复印 | fùyìn | ถ่ายเอกสาร | 3 | Bands 1–5 (cumulative) |
| 复杂 | fùzá | ซับซ้อน | 3 | Bands 1–5 (cumulative) |
| 富 | fù | รวย / มั่งคั่ง | 3 | Bands 1–5 (cumulative) |
| 改造 | gǎizào | ปรับปรุงใหม่ / ดัดแปลง | 3 | Bands 1–5 (cumulative) |
| 赶 | gǎn | รีบ / ไล่ตาม / ไล่ | 3 | Bands 1–5 (cumulative) |
| 赶到 | gǎndào | รีบไปให้ถึง | 3 | Bands 1–5 (cumulative) |
| 敢 | gǎn | กล้า | 3 | Bands 1–5 (cumulative) |
| 感冒 | gǎnmào | เป็นหวัด / ไข้หวัด | 3 | Bands 1–5 (cumulative) |
| 感情 | gǎnqíng | ความรู้สึก / ความผูกพัน | 3 | Bands 1–5 (cumulative) |
| 干吗 | gànmá | ทำอะไร / ทำไม | 3 | Bands 1–5 (cumulative) |
| 高速 | gāosù | ความเร็วสูง | 3 | Bands 1–5 (cumulative) |
| 高速公路 | gāosù gōnglù | ทางหลวงพิเศษ / มอเตอร์เวย์ | 3 | Bands 1–5 (cumulative) |
| 歌迷 | gēmí | แฟนเพลง | 3 | Bands 1–5 (cumulative) |
| 歌声 | gēshēng | เสียงเพลง / เสียงร้อง | 3 | Bands 1–5 (cumulative) |
| 歌手 | gēshǒu | นักร้อง | 3 | Bands 1–5 (cumulative) |
| 各 | gè | แต่ละ / ต่าง ๆ | 3 | Bands 1–5 (cumulative) |
| 各地 | gèdì | ทั่วทุกแห่ง | 3 | Bands 1–5 (cumulative) |
| 各位 | gèwèi | ทุกท่าน | 3 | Bands 1–5 (cumulative) |
| 各种 | gèzhǒng | หลายชนิด / ต่าง ๆ | 3 | Bands 1–5 (cumulative) |
| 更加 | gèngjiā | ยิ่ง ... ขึ้น | 3 | Bands 1–5 (cumulative) |
| 工夫 | gōngfu | เวลา / เวลาว่าง | 3 | Bands 1–5 (cumulative) |
| 工资 | gōngzī | เงินเดือน / ค่าจ้าง | 3 | Bands 1–5 (cumulative) |
| 公共 | gōnggòng | สาธารณะ | 3 | Bands 1–5 (cumulative) |
| 公民 | gōngmín | พลเมือง | 3 | Bands 1–5 (cumulative) |
| 公务员 | gōngwùyuán | ข้าราชการ | 3 | Bands 1–5 (cumulative) |
| 功夫 | gōngfu | กังฟู / ฝีมือ | 3 | Bands 1–5 (cumulative) |
| 功课 | gōngkè | การบ้าน / วิชาเรียน | 3 | Bands 1–5 (cumulative) |
| 共同 | gòngtóng | ร่วมกัน | 3 | Bands 1–5 (cumulative) |
| 共有 | gòngyǒu | มีทั้งหมด | 3 | Bands 1–5 (cumulative) |
| 古 | gǔ | โบราณ / เก่าแก่ | 3 | Bands 1–5 (cumulative) |
| 故乡 | gùxiāng | บ้านเกิด | 3 | Bands 1–5 (cumulative) |
| 挂 | guà | แขวน / วางสาย | 3 | Bands 1–5 (cumulative) |
| 关系 | guānxì | ความสัมพันธ์ / เกี่ยวข้อง | 3 | Bands 1–5 (cumulative) |
| 关注 | guānzhù | ใส่ใจ / ติดตาม | 3 | Bands 1–5 (cumulative) |
| 观看 | guānkàn | ชม / รับชม | 3 | Bands 1–5 (cumulative) |
| 观众 | guānzhòng | ผู้ชม | 3 | Bands 1–5 (cumulative) |
| 管 | guǎn | ดูแล / ยุ่งเรื่อง | 3 | Bands 1–5 (cumulative) |
| 管理 | guǎnlǐ | จัดการ / บริหาร | 3 | Bands 1–5 (cumulative) |
| 光 | guāng | แสง / หมดเกลี้ยง | 3 | Bands 1–5 (cumulative) |
| 广播 | guǎngbō | ประกาศ / กระจายเสียง / วิทยุ | 3 | Bands 1–5 (cumulative) |
| 规定 | guīdìng | กฎ / กำหนด | 3 | Bands 1–5 (cumulative) |
| 规范 | guīfàn | มาตรฐาน / ถูกต้องตามหลัก | 3 | Bands 1–5 (cumulative) |
| 国内 | guó nèi | ภายในประเทศ | 3 | Bands 1–5 (cumulative) |
| 国庆 | guóqìng | วันชาติ | 3 | Bands 1–5 (cumulative) |
| 果汁 | guǒzhī | น้ำผลไม้ | 3 | Bands 1–5 (cumulative) |
| 过程 | guòchéng | กระบวนการ / ช่วงเวลา | 3 | Bands 1–5 (cumulative) |
| 哈哈 | hāhā | ฮ่า ๆ (หัวเราะ) | 3 | Bands 1–5 (cumulative) |
| 害怕 | hàipà | กลัว | 3 | Bands 1–5 (cumulative) |
| 好好 | hǎohǎo | อย่างดี / ตั้งใจ | 3 | Bands 1–5 (cumulative) |
| 合 | hé | รวม / ปิด / เหมาะกัน | 3 | Bands 1–5 (cumulative) |
| 合格 | hégé | ผ่านเกณฑ์ / ได้มาตรฐาน | 3 | Bands 1–5 (cumulative) |
| 红茶 | hóngchá | ชาดำ / ชาแดง | 3 | Bands 1–5 (cumulative) |
| 红酒 | hóngjiǔ | ไวน์แดง | 3 | Bands 1–5 (cumulative) |
| 后面 | hòumiàn | ข้างหลัง | 3 | Bands 1–5 (cumulative) |
| 后年 | hòunián | ปีหลังจากปีหน้า | 3 | Bands 1–5 (cumulative) |
| 互联网 | hùliánwǎng | อินเทอร์เน็ต | 3 | Bands 1–5 (cumulative) |
| 互相 | hùxiāng | ซึ่งกันและกัน | 3 | Bands 1–5 (cumulative) |
| 划船 | huáchuán | พายเรือ | 3 | Bands 1–5 (cumulative) |
| 华人 | huárén | คนเชื้อสายจีน | 3 | Bands 1–5 (cumulative) |
| 化 | huà | -ไนซ์ / -ซัน (คำต่อท้าย) | 3 | Bands 1–5 (cumulative) |
| 话剧 | huàjù | ละครเวที | 3 | Bands 1–5 (cumulative) |
| 欢乐 | huānlè | สนุกสนาน / ความรื่นเริง | 3 | Bands 1–5 (cumulative) |
| 环 | huán | วง / ห่วง / ล้อมรอบ | 3 | Bands 1–5 (cumulative) |
| 环保 | huánbǎo | รักษาสิ่งแวดล้อม | 3 | Bands 1–5 (cumulative) |
| 环境 | huánjìng | สิ่งแวดล้อม | 3 | Bands 1–5 (cumulative) |
| 会议 | huìyì | การประชุม | 3 | Bands 1–5 (cumulative) |
| 会员 | huìyuán | สมาชิก | 3 | Bands 1–5 (cumulative) |
| 活 | huó | มีชีวิต / ยืดหยุ่น | 3 | Bands 1–5 (cumulative) |
| 火 | huǒ | ไฟ / โมโห / ฮิตดัง | 3, 4 | Bands 1–5 (cumulative) |
| 积极 | jījí | กระตือรือร้น / เชิงบวก | 3 | Bands 1–5 (cumulative) |
| 基本上 | jīběnshàng | โดยทั่วไป / ส่วนใหญ่ | 3 | Bands 1–5 (cumulative) |
| 基础 | jīchǔ | พื้นฐาน / รากฐาน | 3 | Bands 1–5 (cumulative) |
| 及时 | jíshí | ทันเวลา / ทันท่วงที | 3 | Bands 1–5 (cumulative) |
| 极了 | …jí le | … มากที่สุด / สุด ๆ | 3 | Bands 1–5 (cumulative) |
| 记者 | jìzhě | นักข่าว | 3 | Bands 1–5 (cumulative) |
| 技术 | jìshù | เทคนิค / เทคโนโลยี | 3 | Bands 1–5 (cumulative) |
| 继续 | jìxù | ทำต่อไป | 3 | Bands 1–5 (cumulative) |
| 加工 | jiāgōng | แปรรูป / ผลิต | 3 | Bands 1–5 (cumulative) |
| 加快 | jiākuài | เร่งให้เร็วขึ้น | 3 | Bands 1–5 (cumulative) |
| 加强 | jiāqiáng | เสริมให้แข็งแรง | 3 | Bands 1–5 (cumulative) |
| 家具 | jiājù | เฟอร์นิเจอร์ | 3 | Bands 1–5 (cumulative) |
| 家属 | jiāshǔ | ญาติ / ครอบครัวผู้เกี่ยวข้อง | 3 | Bands 1–5 (cumulative) |
| 价格 | jiàgé | ราคา | 3 | Bands 1–5 (cumulative) |
| 价钱 | jiàqián | ราคา (ภาษาพูด) | 3 | Bands 1–5 (cumulative) |
| 架 | jià | ลักษณนามเครื่องบิน/เปียโน | 3 | Bands 1–5 (cumulative) |
| 坚持 | jiānchí | ยืนหยัด / ทำต่อเนื่อง | 3 | Bands 1–5 (cumulative) |
| 简单 | jiǎndān | ง่าย / เรียบง่าย | 3 | Bands 1–5 (cumulative) |
| 建 | jiàn | สร้าง / ก่อตั้ง | 3 | Bands 1–5 (cumulative) |
| 建成 | jiànchéng | สร้างเสร็จ | 3 | Bands 1–5 (cumulative) |
| 建议 | jiànyì | เสนอแนะ / คำแนะนำ | 3 | Bands 1–5 (cumulative) |
| 将近 | jiāngjìn | เกือบ (ถึง) | 3 | Bands 1–5 (cumulative) |
| 将来 | jiānglái | อนาคต | 3 | Bands 1–5 (cumulative) |
| 交费 | jiāofèi | จ่ายค่าธรรมเนียม | 3 | Bands 1–5 (cumulative) |
| 交警 | jiāojǐng | ตำรวจจราจร | 3 | Bands 1–5 (cumulative) |
| 交流 | jiāoliú | แลกเปลี่ยน (ความคิด) | 3 | Bands 1–5 (cumulative) |
| 交易 | jiāoyì | ซื้อขาย/การทำธุรกรรม | 3 | Bands 1–5 (cumulative) |
| 较 | jiào | ค่อนข้าง | 3 | Bands 1–5 (cumulative) |
| 节约 | jiéyuē | ประหยัด | 3 | Bands 1–5 (cumulative) |
| 结婚 | jiéhūn | แต่งงาน | 3 | Bands 1–5 (cumulative) |
| 结束 | jiéshù | สิ้นสุด | 3 | Bands 1–5 (cumulative) |
| 解决 | jiějué | แก้ปัญหา | 3 | Bands 1–5 (cumulative) |
| 解开 | jiěkāi | แก้ (เงื่อน) | 3 | Bands 1–5 (cumulative) |
| 金 | jīn | ทอง | 3 | Bands 1–5 (cumulative) |
| 金牌 | jīnpái | เหรียญทอง | 3 | Bands 1–5 (cumulative) |
| 仅 | jǐn | เพียง/แค่ | 3 | Bands 1–5 (cumulative) |
| 仅仅 | jǐnjǐn | เพียงแค่ (เน้น) | 3 | Bands 1–5 (cumulative) |
| 紧 | jǐn | แน่น/รัด | 3 | Bands 1–5 (cumulative) |
| 紧张 | jǐnzhāng | ตื่นเต้น/ตึงเครียด | 3 | Bands 1–5 (cumulative) |
| 进一步 | jìnyībù | ยิ่งขึ้นอีกขั้น | 3 | Bands 1–5 (cumulative) |
| 进展 | jìnzhǎn | ความคืบหน้า | 3 | Bands 1–5 (cumulative) |
| 近期 | jìnqī | ช่วงนี้ | 3 | Bands 1–5 (cumulative) |
| 京剧 | jīngjù | งิ้วปักกิ่ง | 3 | Bands 1–5 (cumulative) |
| 经济 | jīngjì | เศรษฐกิจ | 3 | Bands 1–5 (cumulative) |
| 经历 | jīnglì | ประสบการณ์ชีวิต | 3 | Bands 1–5 (cumulative) |
| 经验 | jīngyàn | ประสบการณ์ (ทักษะ) | 3 | Bands 1–5 (cumulative) |
| 精彩 | jīngcǎi | ยอดเยี่ยมน่าติดตาม | 3 | Bands 1–5 (cumulative) |
| 景色 | jǐngsè | ทิวทัศน์ | 3 | Bands 1–5 (cumulative) |
| 警察 | jǐngchá | ตำรวจ | 3 | Bands 1–5 (cumulative) |
| 静 | jìng | เงียบสงบ | 3 | Bands 1–5 (cumulative) |
| 久 | jiǔ | นาน | 3 | Bands 1–5 (cumulative) |
| 旧 | jiù | เก่า | 3 | Bands 1–5 (cumulative) |
| 就是 | jiùshì | ก็คือ/ก็เป็น | 3 | Bands 1–5 (cumulative) |
| 就业 | jiùyè | มีงานทำ | 3 | Bands 1–5 (cumulative) |
| 举办 | jǔbàn | จัดงาน | 3 | Bands 1–5 (cumulative) |
| 具有 | jùyǒu | มี (คุณสมบัติ) | 3 | Bands 1–5 (cumulative) |
| 剧场 | jùchǎng | โรงละคร | 3 | Bands 1–5 (cumulative) |
| 决定 | juédìng | ตัดสินใจ | 3 | Bands 1–5 (cumulative) |
| 咖啡 | kāfēi | กาแฟ | 3 | Bands 1–5 (cumulative) |
| 开始 | kāishǐ | เริ่ม | 3 | Bands 1–5 (cumulative) |
| 开业 | kāiyè | เปิดกิจการ | 3 | Bands 1–5 (cumulative) |
| 开展 | kāizhǎn | ดำเนินการ (กิจกรรม) | 3 | Bands 1–5 (cumulative) |
| 看起来 | kàn qǐlái | ดูเหมือนว่า | 3 | Bands 1–5 (cumulative) |
| 看上去 | kàn shàngqù | ดูท่าทาง/ดูแล้ว | 3 | Bands 1–5 (cumulative) |
| 考验 | kǎoyàn | บททดสอบ | 3 | Bands 1–5 (cumulative) |
| 科技 | kējì | เทคโนโลยี | 3 | Bands 1–5 (cumulative) |
| 可乐 | kělè | โคล่า | 3 | Bands 1–5 (cumulative) |
| 空 | kōng / kòng | ว่างเปล่า/ฟ้า / ว่าง (เวลา) | 3, 4 | Bands 1–5 (cumulative) |
| 空调 | kōngtiáo | แอร์ | 3 | Bands 1–5 (cumulative) |
| 恐怕 | kǒngpà | เกรงว่า/คงจะ | 3 | Bands 1–5 (cumulative) |
| 空儿 | kòngr | เวลาว่าง | 3 | Bands 1–5 (cumulative) |
| 裤子 | kùzi | กางเกง | 3 | Bands 1–5 (cumulative) |
| 快速 | kuàisù | รวดเร็ว | 3 | Bands 1–5 (cumulative) |
| 困 | kùn | ง่วงนอน | 3 | Bands 1–5 (cumulative) |
| 困难 | kùnnan | ความยากลำบาก | 3 | Bands 1–5 (cumulative) |
| 浪费 | làngfèi | สิ้นเปลือง | 3 | Bands 1–5 (cumulative) |
| 老太太 | lǎotàitai | คุณยาย/หญิงชรา | 3 | Bands 1–5 (cumulative) |
| 老头儿 | lǎotóur | ตาแก่/ชายชรา | 3 | Bands 1–5 (cumulative) |
| 乐 | lè | สนุก/ยินดี | 3 | Bands 1–5 (cumulative) |
| 类 | lèi | ประเภท | 3 | Bands 1–5 (cumulative) |
| 类似 | lèisì | คล้ายกัน | 3 | Bands 1–5 (cumulative) |
| 里面 | lǐmiàn | ข้างใน | 3 | Bands 1–5 (cumulative) |
| 理发 | lǐfà | ตัดผม | 3 | Bands 1–5 (cumulative) |
| 理解 | lǐjiě | เข้าใจ (ความรู้สึก) | 3 | Bands 1–5 (cumulative) |
| 力 | lì | แรง/กำลัง | 3 | Bands 1–5 (cumulative) |
| 连 | lián | แม้แต่ (连…都) | 3 | Bands 1–5 (cumulative) |
| 连续剧 | liánxùjù | ละครชุด/ซีรีส์ | 3 | Bands 1–5 (cumulative) |
| 联合国 | Liánhéguó | สหประชาชาติ | 3 | Bands 1–5 (cumulative) |
| 联系 | liánxì | ติดต่อ | 3 | Bands 1–5 (cumulative) |
| 凉水 | liángshuǐ | น้ำเย็น | 3 | Bands 1–5 (cumulative) |
| 领 | lǐng | รับ/นำ | 3 | Bands 1–5 (cumulative) |
| 领先 | lǐngxiān | นำอยู่ | 3 | Bands 1–5 (cumulative) |
| 另外 | lìngwài | นอกจากนี้/อีกอย่าง | 3 | Bands 1–5 (cumulative) |
| 另一方面 | lìng yīfāngmiàn | ในอีกด้านหนึ่ง | 3 | Bands 1–5 (cumulative) |
| 留学 | liúxué | เรียนต่อต่างประเทศ | 3 | Bands 1–5 (cumulative) |
| 录 | lù | บันทึก (เสียง/ภาพ) | 3 | Bands 1–5 (cumulative) |
| 路线 | lùxiàn | เส้นทาง | 3 | Bands 1–5 (cumulative) |
| 旅馆 | lǚguǎn | โรงแรม/ที่พัก | 3 | Bands 1–5 (cumulative) |
| 旅行社 | lǚxíngshè | บริษัททัวร์ | 3 | Bands 1–5 (cumulative) |
| 绿茶 | lǜchá | ชาเขียว | 3 | Bands 1–5 (cumulative) |
| 乱 | luàn | รก/วุ่นวาย | 3 | Bands 1–5 (cumulative) |
| 麻烦 | máfan | ยุ่งยาก/รบกวน | 3 | Bands 1–5 (cumulative) |
| 马 | mǎ | ม้า | 3 | Bands 1–5 (cumulative) |
| 慢慢 | mànmàn | ค่อยๆ | 3 | Bands 1–5 (cumulative) |
| 没用 | méiyòng | ไม่มีประโยชน์ | 3 | Bands 1–5 (cumulative) |
| 每 | měi | ทุกๆ | 3 | Bands 1–5 (cumulative) |
| 美 | měi | สวยงาม | 3 | Bands 1–5 (cumulative) |
| 美好 | měihǎo | ดีงาม | 3 | Bands 1–5 (cumulative) |
| 美丽 | měilì | งดงาม | 3 | Bands 1–5 (cumulative) |
| 美食 | měishí | อาหารอร่อย | 3 | Bands 1–5 (cumulative) |
| 美元 | měiyuán | ดอลลาร์สหรัฐ | 3 | Bands 1–5 (cumulative) |
| 迷 | mí | คลั่งไคล้/หลงใหล | 3 | Bands 1–5 (cumulative) |
| 民间 | mínjiān | พื้นบ้าน/ชาวบ้าน | 3 | Bands 1–5 (cumulative) |
| 民族 | mínzú | ชนชาติ/ชาติพันธุ์ | 3 | Bands 1–5 (cumulative) |
| 母亲 | mǔqīn | มารดา (ทางการ) | 3 | Bands 1–5 (cumulative) |
| 奶茶 | nǎichá | ชานม | 3 | Bands 1–5 (cumulative) |
| 男子 | nánzǐ | ผู้ชาย/บุรุษ | 3 | Bands 1–5 (cumulative) |
| 南部 | nánbù | ภาคใต้ | 3 | Bands 1–5 (cumulative) |
| 难道 | nándào | หรือว่า… | 3 | Bands 1–5 (cumulative) |
| 难度 | nándù | ระดับความยาก | 3 | Bands 1–5 (cumulative) |
| 内 | nèi | ภายใน | 3 | Bands 1–5 (cumulative) |
| 内容 | nèiróng | เนื้อหา | 3 | Bands 1–5 (cumulative) |
| 内心 | nèixīn | ส่วนลึกในใจ | 3 | Bands 1–5 (cumulative) |
| 能不能 | néng bu néng | ได้ไหม | 3 | Bands 1–5 (cumulative) |
| 能力 | nénglì | ความสามารถ | 3 | Bands 1–5 (cumulative) |
| 年初 | niánchū | ต้นปี | 3 | Bands 1–5 (cumulative) |
| 年底 | niándǐ | ปลายปี | 3 | Bands 1–5 (cumulative) |
| 女子 | nǚzǐ | ผู้หญิง/สตรี | 3 | Bands 1–5 (cumulative) |
| 暖和 | nuǎnhuo | อบอุ่น | 3 | Bands 1–5 (cumulative) |
| 排名 | páimíng | อันดับ | 3 | Bands 1–5 (cumulative) |
| 牌子 | páizi | ยี่ห้อ/ป้าย | 3 | Bands 1–5 (cumulative) |
| 判断 | pànduàn | ตัดสิน/วินิจฉัย | 3 | Bands 1–5 (cumulative) |
| 胖 | pàng | อ้วน | 3 | Bands 1–5 (cumulative) |
| 跑步 | pǎobù | วิ่ง | 3 | Bands 1–5 (cumulative) |
| 配 | pèi | เข้ากับ/จับคู่ | 3 | Bands 1–5 (cumulative) |
| 批评 | pīpíng | ตำหนิ/วิจารณ์ | 3 | Bands 1–5 (cumulative) |
| 皮 | pí | หนัง/ผิว/เปลือก | 3 | Bands 1–5 (cumulative) |
| 皮包 | píbāo | กระเป๋าหนัง | 3 | Bands 1–5 (cumulative) |
| 啤酒 | píjiǔ | เบียร์ | 3 | Bands 1–5 (cumulative) |
| 票价 | piàojià | ราคาตั๋ว | 3 | Bands 1–5 (cumulative) |
| 苹果 | píngguǒ | แอปเปิล | 3 | Bands 1–5 (cumulative) |
| 破 | pò | แตก/ขาด | 3 | Bands 1–5 (cumulative) |
| 普遍 | pǔbiàn | แพร่หลาย | 3 | Bands 1–5 (cumulative) |
| 普及 | pǔjí | แพร่หลาย/ทั่วถึง | 3 | Bands 1–5 (cumulative) |
| 期 | qī | งวด/ฉบับ/ช่วง | 3 | Bands 1–5 (cumulative) |
| 齐 | qí | ครบ/พร้อม | 3 | Bands 1–5 (cumulative) |
| 其次 | qícì | ประการที่สอง | 3 | Bands 1–5 (cumulative) |
| 其实 | qíshí | ที่จริงแล้ว | 3 | Bands 1–5 (cumulative) |
| 奇怪 | qíguài | แปลก | 3 | Bands 1–5 (cumulative) |
| 气候 | qìhòu | ภูมิอากาศ | 3 | Bands 1–5 (cumulative) |
| 千万 | qiānwàn | ต้อง...ให้ได้/อย่า...เด็ดขาด | 3 | Bands 1–5 (cumulative) |
| 前后 | qiánhòu | ช่วงก่อนหลัง/หน้าหลัง | 3 | Bands 1–5 (cumulative) |
| 前进 | qiánjìn | เดินหน้า | 3 | Bands 1–5 (cumulative) |
| 前面 | qiánmiàn | ข้างหน้า | 3 | Bands 1–5 (cumulative) |
| 前往 | qiánwǎng | ไปยัง (สถานที่) | 3 | Bands 1–5 (cumulative) |
| 强 | qiáng | แข็งแรง/เก่ง/เหนือกว่า | 3 | Bands 1–5 (cumulative) |
| 强大 | qiángdà | เข้มแข็งยิ่งใหญ่ | 3 | Bands 1–5 (cumulative) |
| 桥 | qiáo | สะพาน | 3 | Bands 1–5 (cumulative) |
| 巧 | qiǎo | บังเอิญพอดี | 3 | Bands 1–5 (cumulative) |
| 亲 | qīn | ญาติ/ใกล้ชิด/จูบ | 3 | Bands 1–5 (cumulative) |
| 亲人 | qīnrén | คนในครอบครัว | 3 | Bands 1–5 (cumulative) |
| 情感 | qínggǎn | ความรู้สึก/อารมณ์ | 3 | Bands 1–5 (cumulative) |
| 情况 | qíngkuàng | สถานการณ์ | 3 | Bands 1–5 (cumulative) |
| 请教 | qǐngjiào | ขอคำแนะนำ | 3 | Bands 1–5 (cumulative) |
| 区 | qū | เขต/พื้นที่ | 3 | Bands 1–5 (cumulative) |
| 区别 | qūbié | ความแตกต่าง/แยกแยะ | 3 | Bands 1–5 (cumulative) |
| 全场 | quánchǎng | ทั้งสนาม/ทั้งงาน | 3 | Bands 1–5 (cumulative) |
| 全球 | quánqiú | ทั่วโลก | 3 | Bands 1–5 (cumulative) |
| 缺 | quē | ขาด/ไม่ครบ | 3 | Bands 1–5 (cumulative) |
| 缺点 | quēdiǎn | ข้อเสีย/จุดอ่อน | 3 | Bands 1–5 (cumulative) |
| 缺少 | quēshǎo | ขาด/ขาดแคลน | 3 | Bands 1–5 (cumulative) |
| 确保 | quèbǎo | ทำให้แน่ใจ | 3 | Bands 1–5 (cumulative) |
| 确实 | quèshí | จริง ๆ/ไม่ผิดแน่ | 3 | Bands 1–5 (cumulative) |
| 裙子 | qúnzi | กระโปรง | 3 | Bands 1–5 (cumulative) |
| 人工 | réngōng | เทียม/ด้วยแรงคน | 3 | Bands 1–5 (cumulative) |
| 人民 | rénmín | ประชาชน | 3 | Bands 1–5 (cumulative) |
| 人群 | rénqún | ฝูงชน | 3 | Bands 1–5 (cumulative) |
| 认出 | rènchū | จำได้ (จากการเห็น) | 3 | Bands 1–5 (cumulative) |
| 认得 | rènde | รู้จัก/จำได้ | 3 | Bands 1–5 (cumulative) |
| 认可 | rènkě | ยอมรับ/เห็นชอบ | 3 | Bands 1–5 (cumulative) |
| 任 | rèn | ดำรงตำแหน่ง / วาระ (ลักษณนาม) | 3 | Bands 1–5 (cumulative) |
| 任何 | rènhé | ใด ๆ/ทุก... | 3 | Bands 1–5 (cumulative) |
| 任务 | rènwu | ภารกิจ | 3 | Bands 1–5 (cumulative) |
| 仍 | réng | ยังคง | 3 | Bands 1–5 (cumulative) |
| 仍然 | réngrán | ยังคง | 3 | Bands 1–5 (cumulative) |
| 容易 | róngyì | ง่าย/มักจะ | 3 | Bands 1–5 (cumulative) |
| 散步 | sànbù | เดินเล่น | 3 | Bands 1–5 (cumulative) |
| 沙发 | shāfā | โซฟา | 3 | Bands 1–5 (cumulative) |
| 沙子 | shāzi | ทราย | 3 | Bands 1–5 (cumulative) |
| 伤 | shāng | บาดแผล/บาดเจ็บ | 3 | Bands 1–5 (cumulative) |
| 伤心 | shāngxīn | เสียใจ | 3 | Bands 1–5 (cumulative) |
| 上来 | shànglái | ขึ้นมา (หาผู้พูด) | 3 | Bands 1–5 (cumulative) |
| 上面 | shàngmiàn | ข้างบน | 3 | Bands 1–5 (cumulative) |
| 上去 | shàngqù | ขึ้นไป (ห่างผู้พูด) | 3 | Bands 1–5 (cumulative) |
| 上升 | shàngshēng | สูงขึ้น/เพิ่มขึ้น | 3 | Bands 1–5 (cumulative) |
| 上衣 | shàngyī | เสื้อท่อนบน | 3 | Bands 1–5 (cumulative) |
| 设立 | shèlì | ก่อตั้ง/จัดตั้ง | 3 | Bands 1–5 (cumulative) |
| 社会 | shèhuì | สังคม | 3 | Bands 1–5 (cumulative) |
| 身份证 | shēnfènzhèng | บัตรประชาชน | 3 | Bands 1–5 (cumulative) |
| 深 | shēn | ลึก | 3 | Bands 1–5 (cumulative) |
| 深入 | shēnrù | ลงลึก/เจาะลึก | 3 | Bands 1–5 (cumulative) |
| 生存 | shēngcún | อยู่รอด | 3 | Bands 1–5 (cumulative) |
| 生命 | shēngmìng | ชีวิต (การมีชีวิต) | 3 | Bands 1–5 (cumulative) |
| 生意 | shēngyi | ธุรกิจ/การค้าขาย | 3 | Bands 1–5 (cumulative) |
| 声明 | shēngmíng | แถลงการณ์/ประกาศ | 3 | Bands 1–5 (cumulative) |
| 胜 | shèng | ชนะ | 3 | Bands 1–5 (cumulative) |
| 石油 | shíyóu | น้ำมันดิบ/ปิโตรเลียม | 3 | Bands 1–5 (cumulative) |
| 时 | shí | ตอนที่/เมื่อ... | 3 | Bands 1–5 (cumulative) |
| 实际上 | shíjìshàng | ที่จริงแล้ว | 3 | Bands 1–5 (cumulative) |
| 实力 | shílì | ศักยภาพ/ฝีมือจริง | 3 | Bands 1–5 (cumulative) |
| 实行 | shíxíng | นำไปปฏิบัติ | 3 | Bands 1–5 (cumulative) |
| 实验室 | shíyànshì | ห้องทดลอง | 3 | Bands 1–5 (cumulative) |
| 食品 | shípǐn | อาหาร/ผลิตภัณฑ์อาหาร | 3 | Bands 1–5 (cumulative) |
| 使 | shǐ | ทำให้ (ให้เกิดผล) | 3 | Bands 1–5 (cumulative) |
| 世纪 | shìjì | ศตวรรษ | 3 | Bands 1–5 (cumulative) |
| 世界 | shìjiè | โลก | 3 | Bands 1–5 (cumulative) |
| 世界杯 | shìjièbēi | ฟุตบอลโลก/ชิงถ้วยโลก | 3 | Bands 1–5 (cumulative) |
| 事故 | shìgù | อุบัติเหตุ | 3 | Bands 1–5 (cumulative) |
| 事件 | shìjiàn | เหตุการณ์ | 3 | Bands 1–5 (cumulative) |
| 事实上 | shìshíshang | ที่จริงแล้ว | 3 | Bands 1–5 (cumulative) |
| 事业 | shìyè | กิจการ/อาชีพการงาน | 3 | Bands 1–5 (cumulative) |
| 试题 | shìtí | ข้อสอบ | 3 | Bands 1–5 (cumulative) |
| 试验 | shìyàn | ทดลอง/ทดสอบ | 3 | Bands 1–5 (cumulative) |
| 适合 | shìhé | เหมาะกับ | 3 | Bands 1–5 (cumulative) |
| 适应 | shìyìng | ปรับตัว | 3 | Bands 1–5 (cumulative) |
| 适用 | shìyòng | ใช้ได้กับ | 3 | Bands 1–5 (cumulative) |
| 室 | shì | ห้อง (ส่วนต่อท้าย) | 3 | Bands 1–5 (cumulative) |
| 收费 | shōufèi | เก็บเงิน | 3 | Bands 1–5 (cumulative) |
| 收看 | shōukàn | ชมรายการทีวี | 3 | Bands 1–5 (cumulative) |
| 收听 | shōutīng | ฟังรายการวิทยุ | 3 | Bands 1–5 (cumulative) |
| 收音机 | shōuyīnjī | วิทยุ (เครื่อง) | 3 | Bands 1–5 (cumulative) |
| 首都 | shǒudū | เมืองหลวง | 3 | Bands 1–5 (cumulative) |
| 首先 | shǒuxiān | ก่อนอื่น | 3 | Bands 1–5 (cumulative) |
| 受 | shòu | ได้รับ/ถูก | 3 | Bands 1–5 (cumulative) |
| 输 | shū | แพ้ | 3 | Bands 1–5 (cumulative) |
| 熟人 | shúrén | คนรู้จัก | 3 | Bands 1–5 (cumulative) |
| 属 | shǔ | เป็นของ/ปีนักษัตร | 3 | Bands 1–5 (cumulative) |
| 束 | shù | ช่อ/มัด (ลักษณนาม) | 3 | Bands 1–5 (cumulative) |
| 数量 | shùliàng | จำนวน | 3 | Bands 1–5 (cumulative) |
| 双 | shuāng | คู่ (ลักษณนาม) | 3 | Bands 1–5 (cumulative) |
| 死 | sǐ | ตาย/…แทบตาย | 3 | Bands 1–5 (cumulative) |
| 速度 | sùdù | ความเร็ว | 3 | Bands 1–5 (cumulative) |
| 随 | suí | ตาม/แล้วแต่ | 3 | Bands 1–5 (cumulative) |
| 所长 | suǒzhǎng | หัวหน้าสถาบัน/สถานี | 3 | Bands 1–5 (cumulative) |
| 台 | tái | เครื่อง (ลักษณนาม)/เวที | 3 | Bands 1–5 (cumulative) |
| 谈 | tán | คุย/สนทนา | 3 | Bands 1–5 (cumulative) |
| 谈话 | tánhuà | สนทนา | 3 | Bands 1–5 (cumulative) |
| 汤 | tāng | ซุป/น้ำแกง | 3 | Bands 1–5 (cumulative) |
| 糖 | táng | น้ำตาล/ลูกอม | 3 | Bands 1–5 (cumulative) |
| 提前 | tíqián | ล่วงหน้า | 3 | Bands 1–5 (cumulative) |
| 甜 | tián | หวาน | 3 | Bands 1–5 (cumulative) |
| 跳 | tiào | กระโดด | 3 | Bands 1–5 (cumulative) |
| 跳高 | tiàogāo | กระโดดสูง | 3 | Bands 1–5 (cumulative) |
| 跳舞 | tiàowǔ | เต้นรำ | 3 | Bands 1–5 (cumulative) |
| 跳远 | tiàoyuǎn | กระโดดไกล | 3 | Bands 1–5 (cumulative) |
| 铁 | tiě | เหล็ก | 3 | Bands 1–5 (cumulative) |
| 铁路 | tiělù | ทางรถไฟ | 3 | Bands 1–5 (cumulative) |
| 听力 | tīnglì | ทักษะการฟัง | 3 | Bands 1–5 (cumulative) |
| 听众 | tīngzhòng | ผู้ฟัง | 3 | Bands 1–5 (cumulative) |
| 停止 | tíngzhǐ | หยุด/เลิก | 3 | Bands 1–5 (cumulative) |
| 通信 | tōngxìn | การสื่อสาร/ติดต่อ | 3 | Bands 1–5 (cumulative) |
| 同意 | tóngyì | เห็นด้วย | 3 | Bands 1–5 (cumulative) |
| 痛 | tòng | เจ็บ/ปวด | 3 | Bands 1–5 (cumulative) |
| 头脑 | tóunǎo | สมอง/ความคิด | 3 | Bands 1–5 (cumulative) |
| 突然 | tūrán | กะทันหัน/ทันใดนั้น | 3 | Bands 1–5 (cumulative) |
| 图 | tú | รูปภาพ/แผนภาพ | 3 | Bands 1–5 (cumulative) |
| 图画 | túhuà | ภาพวาด | 3 | Bands 1–5 (cumulative) |
| 土 | tǔ | ดิน/เชย | 3 | Bands 1–5 (cumulative) |
| 团结 | tuánjié | สามัคคี | 3 | Bands 1–5 (cumulative) |
| 团体 | tuántǐ | กลุ่ม/องค์กร | 3 | Bands 1–5 (cumulative) |
| 推动 | tuīdòng | ผลักดัน | 3 | Bands 1–5 (cumulative) |
| 推进 | tuījìn | เดินหน้า/ผลักดัน | 3 | Bands 1–5 (cumulative) |
| 推开 | tuīkāi | ผลักให้เปิด/ผลักออก | 3 | Bands 1–5 (cumulative) |
| 退出 | tuìchū | ถอนตัว/ออกจาก | 3 | Bands 1–5 (cumulative) |
| 外面 | wàimiàn | ข้างนอก | 3 | Bands 1–5 (cumulative) |
| 外文 | wàiwén | ภาษาต่างประเทศ (ตัวหนังสือ) | 3 | Bands 1–5 (cumulative) |
| 往往 | wǎngwǎng | มักจะ | 3 | Bands 1–5 (cumulative) |
| 危险 | wēixiǎn | อันตราย | 3 | Bands 1–5 (cumulative) |
| 围 | wéi | ล้อม/รายล้อม | 3 | Bands 1–5 (cumulative) |
| 卫生 | wèishēng | สุขอนามัย | 3 | Bands 1–5 (cumulative) |
| 卫生间 | wèishēngjiān | ห้องน้ำ | 3 | Bands 1–5 (cumulative) |
| 为了 | wèile | เพื่อ (จุดประสงค์) | 3 | Bands 1–5 (cumulative) |
| 文化 | wénhuà | วัฒนธรรม | 3 | Bands 1–5 (cumulative) |
| 文章 | wénzhāng | บทความ | 3 | Bands 1–5 (cumulative) |
| 武器 | wǔqì | อาวุธ | 3 | Bands 1–5 (cumulative) |
| 舞台 | wǔtái | เวที | 3 | Bands 1–5 (cumulative) |
| 西部 | xībù | ภาคตะวันตก | 3 | Bands 1–5 (cumulative) |
| 希望 | xīwàng | หวัง/ความหวัง | 3 | Bands 1–5 (cumulative) |
| 下来 | xiàlái | ลงมา/...ลงมา | 3 | Bands 1–5 (cumulative) |
| 下面 | xiàmiàn | ข้างล่าง/ต่อไปนี้ | 3 | Bands 1–5 (cumulative) |
| 下去 | xiàqù | ลงไป/...ต่อไป | 3 | Bands 1–5 (cumulative) |
| 先进 | xiānjìn | ก้าวหน้า/ทันสมัย | 3 | Bands 1–5 (cumulative) |
| 现场 | xiànchǎng | ที่เกิดเหตุ/ณ สถานที่จริง | 3 | Bands 1–5 (cumulative) |
| 现金 | xiànjīn | เงินสด | 3 | Bands 1–5 (cumulative) |
| 线 | xiàn | เส้น/สาย | 3 | Bands 1–5 (cumulative) |
| 相比 | xiāngbǐ | เมื่อเทียบกับ | 3 | Bands 1–5 (cumulative) |
| 相互 | xiānghù | ซึ่งกันและกัน | 3 | Bands 1–5 (cumulative) |
| 香 | xiāng | หอม | 3 | Bands 1–5 (cumulative) |
| 香蕉 | xiāngjiāo | กล้วย | 3 | Bands 1–5 (cumulative) |
| 消息 | xiāoxi | ข่าว/ข้อมูลข่าวสาร | 3 | Bands 1–5 (cumulative) |
| 效果 | xiàoguǒ | ผลลัพธ์ | 3 | Bands 1–5 (cumulative) |
| 心 | xīn | หัวใจ/จิตใจ | 3 | Bands 1–5 (cumulative) |
| 信封 | xìnfēng | ซองจดหมาย | 3 | Bands 1–5 (cumulative) |
| 行李 | xíngli | สัมภาระ | 3 | Bands 1–5 (cumulative) |
| 幸福 | xìngfú | สุขสมบูรณ์/ความสุข | 3 | Bands 1–5 (cumulative) |
| 性 | xìng | ปัจจัย -ภาพ/-ลักษณะ | 3 | Bands 1–5 (cumulative) |
| 性别 | xìngbié | เพศ (ชาย/หญิง) | 3 | Bands 1–5 (cumulative) |
| 性格 | xìnggé | นิสัยใจคอ | 3 | Bands 1–5 (cumulative) |
| 修 | xiū | ซ่อม | 3 | Bands 1–5 (cumulative) |
| 需求 | xūqiú | ความต้องการ | 3 | Bands 1–5 (cumulative) |
| 需要 | xūyào | ต้องการ/จำเป็น | 3 | Bands 1–5 (cumulative) |
| 选手 | xuǎnshǒu | นักกีฬา/ผู้แข่งขัน | 3 | Bands 1–5 (cumulative) |
| 学费 | xuéfèi | ค่าเล่าเรียน | 3 | Bands 1–5 (cumulative) |
| 压 | yā | กด/ทับ | 3 | Bands 1–5 (cumulative) |
| 压力 | yālì | ความกดดัน | 3 | Bands 1–5 (cumulative) |
| 烟 | yān | ควัน/บุหรี่ | 3 | Bands 1–5 (cumulative) |
| 眼前 | yǎnqián | ตรงหน้า/ตอนนี้ | 3 | Bands 1–5 (cumulative) |
| 演 | yǎn | แสดง/เล่น | 3 | Bands 1–5 (cumulative) |
| 演唱 | yǎnchàng | ร้องเพลงแสดง | 3 | Bands 1–5 (cumulative) |
| 演唱会 | yǎnchànghuì | คอนเสิร์ต | 3 | Bands 1–5 (cumulative) |
| 演出 | yǎnchū | แสดง/การแสดง | 3 | Bands 1–5 (cumulative) |
| 演员 | yǎnyuán | นักแสดง | 3 | Bands 1–5 (cumulative) |
| 羊 | yáng | แกะ/แพะ | 3 | Bands 1–5 (cumulative) |
| 阳光 | yángguāng | แสงแดด | 3 | Bands 1–5 (cumulative) |
| 要是 | yàoshi | ถ้า/หากว่า | 3 | Bands 1–5 (cumulative) |
| 衣架 | yījià | ไม้แขวนเสื้อ | 3 | Bands 1–5 (cumulative) |
| 一切 | yīqiè | ทุกสิ่งทุกอย่าง | 3 | Bands 1–5 (cumulative) |
| 已 | yǐ | แล้ว (ภาษาเขียน) | 3 | Bands 1–5 (cumulative) |
| 一方面 | yīfāngmiàn | ในด้านหนึ่ง | 3 | Bands 1–5 (cumulative) |
| 艺术 | yìshù | ศิลปะ | 3 | Bands 1–5 (cumulative) |
| 因此 | yīncǐ | ดังนั้น/ด้วยเหตุนี้ | 3 | Bands 1–5 (cumulative) |
| 银牌 | yínpái | เหรียญเงิน | 3 | Bands 1–5 (cumulative) |
| 印象 | yìnxiàng | ความประทับใจ | 3 | Bands 1–5 (cumulative) |
| 应当 | yīngdāng | ควรจะ | 3 | Bands 1–5 (cumulative) |
| 赢 | yíng | ชนะ | 3 | Bands 1–5 (cumulative) |
| 影视 | yǐngshì | วงการหนัง-ทีวี | 3 | Bands 1–5 (cumulative) |
| 优点 | yōudiǎn | ข้อดี | 3 | Bands 1–5 (cumulative) |
| 由 | yóu | โดย/จาก | 3 | Bands 1–5 (cumulative) |
| 由于 | yóuyú | เนื่องจาก | 3 | Bands 1–5 (cumulative) |
| 邮件 | yóujiàn | อีเมล/จดหมาย | 3 | Bands 1–5 (cumulative) |
| 邮票 | yóupiào | แสตมป์ | 3 | Bands 1–5 (cumulative) |
| 邮箱 | yóuxiāng | กล่องอีเมล | 3 | Bands 1–5 (cumulative) |
| 游 | yóu | เที่ยว/ว่าย | 3 | Bands 1–5 (cumulative) |
| 游戏 | yóuxì | เกม | 3 | Bands 1–5 (cumulative) |
| 游泳 | yóuyǒng | ว่ายน้ำ | 3 | Bands 1–5 (cumulative) |
| 有的是 | yǒudeshì | มีเยอะแยะ | 3 | Bands 1–5 (cumulative) |
| 有效 | yǒuxiào | มีประสิทธิภาพ/ใช้ได้ | 3 | Bands 1–5 (cumulative) |
| 预计 | yùjì | คาดการณ์ | 3 | Bands 1–5 (cumulative) |
| 预习 | yùxí | อ่านล่วงหน้า | 3 | Bands 1–5 (cumulative) |
| 员 | yuán | ปัจจัย -พนักงาน/ผู้ | 3 | Bands 1–5 (cumulative) |
| 约 | yuē | นัด/ประมาณ | 3 | Bands 1–5 (cumulative) |
| 乐队 | yuèduì | วงดนตรี | 3 | Bands 1–5 (cumulative) |
| 杂志 | zázhì | นิตยสาร | 3 | Bands 1–5 (cumulative) |
| 早已 | zǎoyǐ | นานมาแล้ว | 3 | Bands 1–5 (cumulative) |
| 造 | zào | สร้าง/ผลิต | 3 | Bands 1–5 (cumulative) |
| 责任 | zérèn | ความรับผิดชอบ | 3 | Bands 1–5 (cumulative) |
| 增加 | zēngjiā | เพิ่มขึ้น | 3 | Bands 1–5 (cumulative) |
| 增长 | zēngzhǎng | เติบโต/เพิ่ม | 3 | Bands 1–5 (cumulative) |
| 张 | zhāng | ลักษณนามของแผ่น/ใบ | 3 | Bands 1–5 (cumulative) |
| 照 | zhào | ส่อง/ถ่ายรูป | 3 | Bands 1–5 (cumulative) |
| 者 | zhě | ปัจจัย ผู้- | 3 | Bands 1–5 (cumulative) |
| 争 | zhēng | แย่งชิง/แข่งขัน | 3 | Bands 1–5 (cumulative) |
| 整 | zhěng | ทั้ง/เต็ม | 3 | Bands 1–5 (cumulative) |
| 整理 | zhěnglǐ | จัดระเบียบ | 3 | Bands 1–5 (cumulative) |
| 整天 | zhěngtiān | ทั้งวัน | 3 | Bands 1–5 (cumulative) |
| 整整 | zhěngzhěng | เต็ม ๆ | 3 | Bands 1–5 (cumulative) |
| 正式 | zhèngshì | เป็นทางการ | 3 | Bands 1–5 (cumulative) |
| 证 | zhèng | บัตร/หลักฐาน | 3 | Bands 1–5 (cumulative) |
| 证明 | zhèngmíng | พิสูจน์/หนังสือรับรอง | 3 | Bands 1–5 (cumulative) |
| 支持 | zhīchí | สนับสนุน | 3 | Bands 1–5 (cumulative) |
| 支付 | zhīfù | ชำระเงิน | 3 | Bands 1–5 (cumulative) |
| 直播 | zhíbō | ถ่ายทอดสด | 3 | Bands 1–5 (cumulative) |
| 直到 | zhídào | จนกระทั่ง | 3 | Bands 1–5 (cumulative) |
| 值 | zhí | มีค่า/ค่า | 3 | Bands 1–5 (cumulative) |
| 值得 | zhídé | คุ้มค่า/ควรค่า | 3 | Bands 1–5 (cumulative) |
| 职工 | zhígōng | พนักงาน/ลูกจ้าง | 3 | Bands 1–5 (cumulative) |
| 职业 | zhíyè | อาชีพ | 3 | Bands 1–5 (cumulative) |
| 只好 | zhǐhǎo | จำต้อง | 3 | Bands 1–5 (cumulative) |
| 只是 | zhǐshì | เพียงแต่/แค่ | 3 | Bands 1–5 (cumulative) |
| 只有 | zhǐyǒu | มีเพียง/ต้อง...จึง | 3 | Bands 1–5 (cumulative) |
| 指 | zhǐ | ชี้/หมายถึง | 3 | Bands 1–5 (cumulative) |
| 指出 | zhǐchū | ชี้ให้เห็น | 3 | Bands 1–5 (cumulative) |
| 至少 | zhìshǎo | อย่างน้อย | 3 | Bands 1–5 (cumulative) |
| 志愿 | zhìyuàn | สมัครใจ/ความตั้งใจ | 3 | Bands 1–5 (cumulative) |
| 中部 | zhōngbù | ภาคกลาง | 3 | Bands 1–5 (cumulative) |
| 中华民族 | Zhōnghuá Mínzú | ชนชาติจีน | 3 | Bands 1–5 (cumulative) |
| 终于 | zhōngyú | ในที่สุด | 3 | Bands 1–5 (cumulative) |
| 钟 | zhōng | นาฬิกา/ระฆัง | 3 | Bands 1–5 (cumulative) |
| 种 | zhǒng / zhòng | ชนิด/ประเภท / ปลูก | 3, 4 | Bands 1–5 (cumulative) |
| 种子 | zhǒngzi | เมล็ดพันธุ์ | 3 | Bands 1–5 (cumulative) |
| 周围 | zhōuwéi | รอบ ๆ | 3 | Bands 1–5 (cumulative) |
| 主意 | zhǔyi | ความคิด/ไอเดีย | 3 | Bands 1–5 (cumulative) |
| 注意 | zhùyì | ระวัง/ใส่ใจ | 3 | Bands 1–5 (cumulative) |
| 祝 | zhù | อวยพร/ขอให้ | 3 | Bands 1–5 (cumulative) |
| 抓住 | zhuāzhù | จับไว้/คว้าไว้ | 3 | Bands 1–5 (cumulative) |
| 专门 | zhuānmén | โดยเฉพาะ | 3 | Bands 1–5 (cumulative) |
| 专题 | zhuāntí | หัวข้อเฉพาะ | 3 | Bands 1–5 (cumulative) |
| 专业 | zhuānyè | สาขาวิชา/มืออาชีพ | 3 | Bands 1–5 (cumulative) |
| 转 | zhuǎn | หมุน/เปลี่ยน | 3 | Bands 1–5 (cumulative) |
| 准 | zhǔn | แม่นยำ/อนุญาต | 3 | Bands 1–5 (cumulative) |
| 子女 | zǐnǚ | บุตรหลาน | 3 | Bands 1–5 (cumulative) |
| 自然 | zìrán | ธรรมชาติ; เป็นธรรมชาติ | 3 | Bands 1–5 (cumulative) |
| 自身 | zìshēn | ตัวเอง | 3 | Bands 1–5 (cumulative) |
| 自主 | zìzhǔ | ตัดสินใจเอง | 3 | Bands 1–5 (cumulative) |
| 总 | zǒng | รวม; เสมอ | 3 | Bands 1–5 (cumulative) |
| 总结 | zǒngjié | สรุป | 3 | Bands 1–5 (cumulative) |
| 总是 | zǒngshì | เสมอ | 3 | Bands 1–5 (cumulative) |
| 足够 | zúgòu | เพียงพอ | 3 | Bands 1–5 (cumulative) |
| 足球 | zúqiú | ฟุตบอล | 3 | Bands 1–5 (cumulative) |
| 左右 | zuǒyòu | ประมาณ; ซ้ายขวา | 3 | Bands 1–5 (cumulative) |
| 作者 | zuòzhě | ผู้เขียน | 3 | Bands 1–5 (cumulative) |
| 做客 | zuòkè | ไปเป็นแขก | 3 | Bands 1–5 (cumulative) |
| 阿姨 | āyí | คุณน้า/คุณป้า | 4 | Bands 1–5 (cumulative) |
| 矮 | ǎi | เตี้ย | 4 | Bands 1–5 (cumulative) |
| 矮小 | ǎixiǎo | ตัวเตี้ยเล็ก | 4 | Bands 1–5 (cumulative) |
| 爱国 | àiguó | รักชาติ | 4 | Bands 1–5 (cumulative) |
| 安 | ān | สงบ; ติดตั้ง | 4 | Bands 1–5 (cumulative) |
| 安置 | ānzhì | จัดที่อยู่ให้ | 4 | Bands 1–5 (cumulative) |
| 按时 | ànshí | ตรงเวลา | 4 | Bands 1–5 (cumulative) |
| 暗示 | ànshì | บอกใบ้ | 4 | Bands 1–5 (cumulative) |
| 巴士 | bāshì | รถบัส | 4 | Bands 1–5 (cumulative) |
| 百货 | bǎihuò | สินค้าทั่วไป | 4 | Bands 1–5 (cumulative) |
| 摆动 | bǎidòng | แกว่งไกว | 4 | Bands 1–5 (cumulative) |
| 摆脱 | bǎituō | หลุดพ้น | 4 | Bands 1–5 (cumulative) |
| 败 | bài | แพ้ | 4 | Bands 1–5 (cumulative) |
| 办事 | bànshì | ทำธุระ | 4 | Bands 1–5 (cumulative) |
| 宝 | bǎo | สมบัติล้ำค่า | 4 | Bands 1–5 (cumulative) |
| 宝宝 | bǎobao | ลูกน้อย | 4 | Bands 1–5 (cumulative) |
| 宝石 | bǎoshí | อัญมณี | 4 | Bands 1–5 (cumulative) |
| 保密 | bǎomì | เก็บเป็นความลับ | 4 | Bands 1–5 (cumulative) |
| 保守 | bǎoshǒu | อนุรักษ์นิยม | 4 | Bands 1–5 (cumulative) |
| 抱 | bào | อุ้ม/กอด | 4 | Bands 1–5 (cumulative) |
| 倍 | bèi | เท่าตัว | 4 | Bands 1–5 (cumulative) |
| 被迫 | bèipò | จำใจต้อง | 4 | Bands 1–5 (cumulative) |
| 笨 | bèn | โง่/ทึ่ม | 4 | Bands 1–5 (cumulative) |
| 比分 | bǐfēn | สกอร์การแข่ง | 4 | Bands 1–5 (cumulative) |
| 毕业 | bìyè | จบการศึกษา | 4 | Bands 1–5 (cumulative) |
| 毕业生 | bìyèshēng | บัณฑิต | 4 | Bands 1–5 (cumulative) |
| 避 | bì | หลบหลีก | 4 | Bands 1–5 (cumulative) |
| 编 | biān | ถัก/เรียบเรียง | 4 | Bands 1–5 (cumulative) |
| 表扬 | biǎoyáng | ชมเชย | 4 | Bands 1–5 (cumulative) |
| 冰 | bīng | น้ำแข็ง | 4 | Bands 1–5 (cumulative) |
| 冰箱 | bīngxiāng | ตู้เย็น | 4 | Bands 1–5 (cumulative) |
| 冰雪 | bīngxuě | น้ำแข็งและหิมะ | 4 | Bands 1–5 (cumulative) |
| 兵 | bīng | ทหาร | 4 | Bands 1–5 (cumulative) |
| 不在乎 | bùzàihu | ไม่ใส่ใจ | 4 | Bands 1–5 (cumulative) |
| 不管 | bùguǎn | ไม่ว่า...ก็ | 4 | Bands 1–5 (cumulative) |
| 布置 | bùzhì | จัดตกแต่ง | 4 | Bands 1–5 (cumulative) |
| 步行 | bùxíng | เดินเท้า | 4 | Bands 1–5 (cumulative) |
| 擦 | cā | เช็ด/ถู | 4 | Bands 1–5 (cumulative) |
| 材料 | cáiliào | วัสดุ; ข้อมูล | 4 | Bands 1–5 (cumulative) |
| 财富 | cáifù | ความมั่งคั่ง | 4 | Bands 1–5 (cumulative) |
| 操作 | cāozuò | ใช้งาน/ควบคุมเครื่อง | 4 | Bands 1–5 (cumulative) |
| 测 | cè | วัด | 4 | Bands 1–5 (cumulative) |
| 测量 | cèliáng | วัดขนาด | 4 | Bands 1–5 (cumulative) |
| 测试 | cèshì | ทดสอบ | 4 | Bands 1–5 (cumulative) |
| 曾 | céng | เคย | 4 | Bands 1–5 (cumulative) |
| 茶叶 | cháyè | ใบชา | 4 | Bands 1–5 (cumulative) |
| 唱片 | chàngpiàn | แผ่นเสียง | 4 | Bands 1–5 (cumulative) |
| 抄写 | chāoxiě | คัดลอก | 4 | Bands 1–5 (cumulative) |
| 潮 | cháo | ชื้น; กระแส | 4 | Bands 1–5 (cumulative) |
| 潮流 | cháoliú | กระแสนิยม | 4 | Bands 1–5 (cumulative) |
| 沉 | chén | จม; หนัก | 4 | Bands 1–5 (cumulative) |
| 沉重 | chénzhòng | หนักอึ้ง | 4 | Bands 1–5 (cumulative) |
| 诚实 | chéngshí | ซื่อสัตย์ | 4 | Bands 1–5 (cumulative) |
| 诚信 | chéngxìn | ซื่อสัตย์น่าเชื่อถือ | 4 | Bands 1–5 (cumulative) |
| 吃惊 | chījīng | ตกใจ/ประหลาดใจ | 4 | Bands 1–5 (cumulative) |
| 迟到 | chídào | มาสาย | 4 | Bands 1–5 (cumulative) |
| 尺 | chǐ | ไม้บรรทัด; ฉื่อ | 4 | Bands 1–5 (cumulative) |
| 尺寸 | chǐcùn | ขนาด | 4 | Bands 1–5 (cumulative) |
| 充电 | chōngdiàn | ชาร์จไฟ | 4 | Bands 1–5 (cumulative) |
| 虫子 | chóngzi | แมลง/หนอน | 4 | Bands 1–5 (cumulative) |
| 抽 | chōu | ดึงออก; สูบ | 4 | Bands 1–5 (cumulative) |
| 抽奖 | chōujiǎng | จับสลากรางวัล | 4 | Bands 1–5 (cumulative) |
| 抽烟 | chōuyān | สูบบุหรี่ | 4 | Bands 1–5 (cumulative) |
| 出售 | chūshòu | ขาย/จำหน่าย | 4 | Bands 1–5 (cumulative) |
| 处于 | chǔyú | อยู่ในภาวะ | 4 | Bands 1–5 (cumulative) |
| 处 | chù | ที่/จุด/ส่วน | 4 | Bands 1–5 (cumulative) |
| 穿上 | chuānshang | สวมใส่แล้ว | 4 | Bands 1–5 (cumulative) |
| 窗户 | chuānghu | หน้าต่าง | 4 | Bands 1–5 (cumulative) |
| 窗台 | chuāngtái | ขอบหน้าต่าง | 4 | Bands 1–5 (cumulative) |
| 窗子 | chuāngzi | หน้าต่าง | 4 | Bands 1–5 (cumulative) |
| 春季 | chūnjì | ฤดูใบไม้ผลิ | 4 | Bands 1–5 (cumulative) |
| 纯 | chún | บริสุทธิ์ | 4 | Bands 1–5 (cumulative) |
| 纯净水 | chúnjìngshuǐ | น้ำบริสุทธิ์ | 4 | Bands 1–5 (cumulative) |
| 此 | cǐ | นี้/นี่ | 4 | Bands 1–5 (cumulative) |
| 刺 | cì | หนาม; แทง | 4 | Bands 1–5 (cumulative) |
| 粗 | cū | หนา/หยาบ | 4 | Bands 1–5 (cumulative) |
| 粗心 | cūxīn | สะเพร่า | 4 | Bands 1–5 (cumulative) |
| 促销 | cùxiāo | โปรโมชั่นลดราคา | 4 | Bands 1–5 (cumulative) |
| 答案 | dá'àn | คำตอบ/เฉลย | 4 | Bands 1–5 (cumulative) |
| 打败 | dǎbài | เอาชนะ | 4 | Bands 1–5 (cumulative) |
| 打雷 | dǎléi | ฟ้าร้อง | 4 | Bands 1–5 (cumulative) |
| 打扫 | dǎsǎo | ทำความสะอาด | 4 | Bands 1–5 (cumulative) |
| 打折 | dǎzhé | ลดราคา | 4 | Bands 1–5 (cumulative) |
| 打针 | dǎzhēn | ฉีดยา | 4 | Bands 1–5 (cumulative) |
| 大巴 | dàbā | รถบัสใหญ่ | 4 | Bands 1–5 (cumulative) |
| 大多 | dàduō | ส่วนใหญ่ | 4 | Bands 1–5 (cumulative) |
| 大哥 | dàgē | พี่ชายคนโต | 4 | Bands 1–5 (cumulative) |
| 大规模 | dà guīmó | ขนาดใหญ่ | 4 | Bands 1–5 (cumulative) |
| 大会 | dàhuì | การประชุมใหญ่ | 4 | Bands 1–5 (cumulative) |
| 大姐 | dàjiě | พี่สาวคนโต | 4 | Bands 1–5 (cumulative) |
| 大楼 | dà lóu | อาคารสูง | 4 | Bands 1–5 (cumulative) |
| 大陆 | dàlù | ทวีป; จีนแผ่นดินใหญ่ | 4 | Bands 1–5 (cumulative) |
| 大妈 | dàmā | คุณป้า | 4 | Bands 1–5 (cumulative) |
| 大爷 | dàye | คุณลุง | 4 | Bands 1–5 (cumulative) |
| 大众 | dàzhòng | ประชาชนทั่วไป | 4 | Bands 1–5 (cumulative) |
| 袋 | dài | ถุง | 4 | Bands 1–5 (cumulative) |
| 戴 | dài | สวมใส่ (เครื่องประดับ) | 4 | Bands 1–5 (cumulative) |
| 担保 | dānbǎo | รับประกัน | 4 | Bands 1–5 (cumulative) |
| 担心 | dānxīn | กังวล | 4 | Bands 1–5 (cumulative) |
| 单 | dān | เดี่ยว; ใบรายการ | 4 | Bands 1–5 (cumulative) |
| 导游 | dǎoyóu | ไกด์ | 4 | Bands 1–5 (cumulative) |
| 倒闭 | dǎobì | ปิดกิจการ | 4 | Bands 1–5 (cumulative) |
| 倒车 | dǎochē / dàochē | ต่อรถ/เปลี่ยนสาย / ถอยรถ | 4 | Bands 1–5 (cumulative) |
| 得意 | déyì | ภูมิใจลำพอง | 4 | Bands 1–5 (cumulative) |
| 灯光 | dēngguāng | แสงไฟ | 4 | Bands 1–5 (cumulative) |
| 登 | dēng | ปีนขึ้น | 4 | Bands 1–5 (cumulative) |
| 登录 | dēnglù | ล็อกอิน | 4 | Bands 1–5 (cumulative) |
| 登山 | dēngshān | ปีนเขา | 4 | Bands 1–5 (cumulative) |
| 底 | dǐ | ก้น/ท้าย | 4 | Bands 1–5 (cumulative) |
| 地面 | dìmiàn | พื้นดิน | 4 | Bands 1–5 (cumulative) |
| 地下 | dìxià | ใต้ดิน | 4 | Bands 1–5 (cumulative) |
| 地址 | dìzhǐ | ที่อยู่ | 4 | Bands 1–5 (cumulative) |
| 典型 | diǎnxíng | แบบฉบับ | 4 | Bands 1–5 (cumulative) |
| 点名 | diǎnmíng | เรียกชื่อ | 4 | Bands 1–5 (cumulative) |
| 电灯 | diàndēng | หลอดไฟ | 4 | Bands 1–5 (cumulative) |
| 电动车 | diàndòngchē | รถไฟฟ้า | 4 | Bands 1–5 (cumulative) |
| 电梯 | diàntī | ลิฟต์ | 4 | Bands 1–5 (cumulative) |
| 电源 | diànyuán | แหล่งจ่ายไฟ | 4 | Bands 1–5 (cumulative) |
| 定 | dìng | กำหนด/ตัดสินใจ | 4 | Bands 1–5 (cumulative) |
| 冬季 | dōngjì | ฤดูหนาว | 4 | Bands 1–5 (cumulative) |
| 动摇 | dòngyáo | สั่นคลอน/โอนเอน | 4 | Bands 1–5 (cumulative) |
| 独自 | dúzì | ตามลำพัง | 4 | Bands 1–5 (cumulative) |
| 堵 | dǔ | อุด/ปิดกั้น/ติด | 4 | Bands 1–5 (cumulative) |
| 堵车 | dǔchē | รถติด | 4 | Bands 1–5 (cumulative) |
| 肚子 | dùzi | ท้อง/พุง | 4 | Bands 1–5 (cumulative) |
| 锻炼 | duànliàn | ออกกำลังกาย | 4 | Bands 1–5 (cumulative) |
| 对付 | duìfu | รับมือ/จัดการ | 4 | Bands 1–5 (cumulative) |
| 对于 | duìyú | สำหรับ/ต่อ (เรื่อง...) | 4 | Bands 1–5 (cumulative) |
| 多次 | duō cì | หลายครั้ง | 4 | Bands 1–5 (cumulative) |
| 多年 | duō nián | หลายปี | 4 | Bands 1–5 (cumulative) |
| 多样 | duōyàng | หลากหลาย | 4 | Bands 1–5 (cumulative) |
| 多种 | duō zhǒng | หลายชนิด/หลายแบบ | 4 | Bands 1–5 (cumulative) |
| 恶心 | ěxin | คลื่นไส้/น่าขยะแขยง | 4 | Bands 1–5 (cumulative) |
| 儿童 | értóng | เด็ก (ที่ยังไม่โต) | 4 | Bands 1–5 (cumulative) |
| 而 | ér | แต่/และ (เชื่อมประโยค) | 4 | Bands 1–5 (cumulative) |
| 而是 | ér shì | แต่เป็น... (ไม่ใช่...) | 4 | Bands 1–5 (cumulative) |
| 耳机 | ěrjī | หูฟัง | 4 | Bands 1–5 (cumulative) |
| 二手 | èrshǒu | มือสอง | 4 | Bands 1–5 (cumulative) |
| 发烧 | fāshāo | เป็นไข้ | 4 | Bands 1–5 (cumulative) |
| 法 | fǎ | กฎหมาย/วิธี | 4 | Bands 1–5 (cumulative) |
| 法官 | fǎguān | ผู้พิพากษา | 4 | Bands 1–5 (cumulative) |
| 法律 | fǎlǜ | กฎหมาย | 4 | Bands 1–5 (cumulative) |
| 翻译 | fānyì | แปล/ล่าม | 4 | Bands 1–5 (cumulative) |
| 烦 | fán | รำคาญ/เบื่อ | 4 | Bands 1–5 (cumulative) |
| 反 | fǎn | ตรงกันข้าม/กลับด้าน | 4 | Bands 1–5 (cumulative) |
| 方针 | fāngzhēn | นโยบาย/แนวทางหลัก | 4 | Bands 1–5 (cumulative) |
| 放松 | fàngsōng | ผ่อนคลาย | 4 | Bands 1–5 (cumulative) |
| 肥 | féi | อ้วน/มัน/หลวม | 4 | Bands 1–5 (cumulative) |
| 分散 | fēnsàn | กระจาย/แยกย้าย | 4 | Bands 1–5 (cumulative) |
| 分为 | fēnwéi | แบ่งเป็น... | 4 | Bands 1–5 (cumulative) |
| 分之 | …fēn zhī… | …分之… (เศษส่วน) | 4 | Bands 1–5 (cumulative) |
| 封闭 | fēngbì | ปิดตาย/ปิดกั้น | 4 | Bands 1–5 (cumulative) |
| 否则 | fǒuzé | มิฉะนั้น/ไม่งั้น | 4 | Bands 1–5 (cumulative) |
| 夫妇 | fūfù | คู่สามีภรรยา | 4 | Bands 1–5 (cumulative) |
| 夫妻 | fūqī | สามีภรรยา | 4 | Bands 1–5 (cumulative) |
| 夫人 | fūrén | ภรรยา/คุณนาย (สุภาพ) | 4 | Bands 1–5 (cumulative) |
| 符号 | fúhào | สัญลักษณ์/เครื่องหมาย | 4 | Bands 1–5 (cumulative) |
| 符合 | fúhé | ตรงตาม/สอดคล้อง | 4 | Bands 1–5 (cumulative) |
| 付出 | fùchū | ทุ่มเท/เสียสละ | 4 | Bands 1–5 (cumulative) |
| 负担 | fùdān | ภาระ/แบกรับ | 4 | Bands 1–5 (cumulative) |
| 附近 | fùjìn | แถวใกล้ๆ/บริเวณใกล้เคียง | 4 | Bands 1–5 (cumulative) |
| 感兴趣 | gǎn xìngqù | สนใจ | 4 | Bands 1–5 (cumulative) |
| 高潮 | gāocháo | ไคลแมกซ์/จุดสูงสุด | 4 | Bands 1–5 (cumulative) |
| 高价 | gāojià | ราคาสูง | 4 | Bands 1–5 (cumulative) |
| 高尚 | gāoshàng | สูงส่ง/มีคุณธรรม | 4 | Bands 1–5 (cumulative) |
| 高铁 | gāotiě | รถไฟความเร็วสูง | 4 | Bands 1–5 (cumulative) |
| 隔 | gé | คั่น/เว้นระยะ | 4 | Bands 1–5 (cumulative) |
| 隔开 | gékāi | กั้น/แยกออกจากกัน | 4 | Bands 1–5 (cumulative) |
| 个体 | gètǐ | ปัจเจกบุคคล | 4 | Bands 1–5 (cumulative) |
| 各个 | gègè | แต่ละ/ทุกๆ | 4 | Bands 1–5 (cumulative) |
| 根据 | gēnjù | ตาม/อ้างอิงจาก | 4 | Bands 1–5 (cumulative) |
| 工程 | gōngchéng | งานก่อสร้าง/โครงการ | 4 | Bands 1–5 (cumulative) |
| 供应 | gōngyìng | จัดหา/จัดส่ง | 4 | Bands 1–5 (cumulative) |
| 共 | gòng | รวมทั้งหมด/ร่วมกัน | 4 | Bands 1–5 (cumulative) |
| 构造 | gòuzào | โครงสร้าง | 4 | Bands 1–5 (cumulative) |
| 购买 | gòumǎi | ซื้อ (ทางการ) | 4 | Bands 1–5 (cumulative) |
| 购物 | gòuwù | ช้อปปิ้ง/ซื้อของ | 4 | Bands 1–5 (cumulative) |
| 瓜 | guā | แตง/ผลตระกูลแตง | 4 | Bands 1–5 (cumulative) |
| 关于 | guānyú | เกี่ยวกับ | 4 | Bands 1–5 (cumulative) |
| 官方 | guānfāng | ทางการ/อย่างเป็นทางการ | 4 | Bands 1–5 (cumulative) |
| 逛 | guàng | เดินเที่ยว/เดินดูของ | 4 | Bands 1–5 (cumulative) |
| 归 | guī | กลับ/คืน/ขึ้นอยู่กับ | 4 | Bands 1–5 (cumulative) |
| 海水 | hǎishuǐ | น้ำทะเล | 4 | Bands 1–5 (cumulative) |
| 含 | hán | อม/มี (ส่วนผสม) | 4 | Bands 1–5 (cumulative) |
| 含量 | hánliàng | ปริมาณที่มี/สัดส่วน | 4 | Bands 1–5 (cumulative) |
| 含义 | hányì | ความหมาย/นัย | 4 | Bands 1–5 (cumulative) |
| 含有 | hányǒu | มี...อยู่ (ส่วนประกอบ) | 4 | Bands 1–5 (cumulative) |
| 寒假 | hánjià | ปิดเทอมหน้าหนาว | 4 | Bands 1–5 (cumulative) |
| 寒冷 | hánlěng | หนาวเย็น | 4 | Bands 1–5 (cumulative) |
| 航班 | hángbān | เที่ยวบิน | 4 | Bands 1–5 (cumulative) |
| 航空 | hángkōng | การบิน/ทางอากาศ | 4 | Bands 1–5 (cumulative) |
| 毫米 | háomǐ | มิลลิเมตร | 4 | Bands 1–5 (cumulative) |
| 毫升 | háoshēng | มิลลิลิตร | 4 | Bands 1–5 (cumulative) |
| 好友 | hǎoyǒu | เพื่อนสนิท | 4 | Bands 1–5 (cumulative) |
| 号码 | hàomǎ | หมายเลข/เบอร์ | 4 | Bands 1–5 (cumulative) |
| 黑暗 | hēi'àn | มืดมิด/มืดมน | 4 | Bands 1–5 (cumulative) |
| 红包 | hóngbāo | อั่งเปา/ซองแดง | 4 | Bands 1–5 (cumulative) |
| 后头 | hòutou | ข้างหลัง | 4 | Bands 1–5 (cumulative) |
| 厚 | hòu | หนา | 4 | Bands 1–5 (cumulative) |
| 户 | hù | ครัวเรือน/หลังคาเรือน | 4 | Bands 1–5 (cumulative) |
| 护士 | hùshi | พยาบาล | 4 | Bands 1–5 (cumulative) |
| 怀疑 | huáiyí | สงสัย/ไม่เชื่อ | 4 | Bands 1–5 (cumulative) |
| 黄瓜 | huángguā | แตงกวา | 4 | Bands 1–5 (cumulative) |
| 回复 | huífù | ตอบกลับ | 4 | Bands 1–5 (cumulative) |
| 汇 | huì | โอนเงิน/รวบรวม | 4 | Bands 1–5 (cumulative) |
| 汇报 | huìbào | รายงาน (ต่อผู้บังคับบัญชา) | 4 | Bands 1–5 (cumulative) |
| 伙 | huǒ | กลุ่ม/พวก (ลักษณนาม) | 4 | Bands 1–5 (cumulative) |
| 货 | huò | สินค้า | 4 | Bands 1–5 (cumulative) |
| 获 | huò | ได้รับ/ได้มา | 4 | Bands 1–5 (cumulative) |
| 获得 | huòdé | ได้รับ/ได้มา | 4 | Bands 1–5 (cumulative) |
| 获奖 | huòjiǎng | ได้รับรางวัล | 4 | Bands 1–5 (cumulative) |
| 获取 | huòqǔ | ได้มา/ดึงข้อมูล | 4 | Bands 1–5 (cumulative) |
| 几乎 | jīhū | เกือบจะ | 4 | Bands 1–5 (cumulative) |
| 机构 | jīgòu | องค์กร/สถาบัน | 4 | Bands 1–5 (cumulative) |
| 机遇 | jīyù | โอกาส (ที่เหมาะเจาะ) | 4 | Bands 1–5 (cumulative) |
| 积累 | jīlěi | สั่งสม/สะสม | 4 | Bands 1–5 (cumulative) |
| 激动 | jīdòng | ตื่นเต้น/ตื้นตันใจ | 4 | Bands 1–5 (cumulative) |
| 极 | jí | ที่สุด/สุดๆ | 4 | Bands 1–5 (cumulative) |
| 即将 | jíjiāng | กำลังจะ/ใกล้จะ | 4 | Bands 1–5 (cumulative) |
| 记载 | jìzǎi | บันทึก (เหตุการณ์) | 4 | Bands 1–5 (cumulative) |
| 技巧 | jìqiǎo | เทคนิค/ทักษะ | 4 | Bands 1–5 (cumulative) |
| 季 | jì | ฤดู/ไตรมาส | 4 | Bands 1–5 (cumulative) |
| 季度 | jìdù | ไตรมาส | 4 | Bands 1–5 (cumulative) |
| 季节 | jìjié | ฤดูกาล | 4 | Bands 1–5 (cumulative) |
| 既 | jì | ทั้ง...(และ)/ในเมื่อ | 4 | Bands 1–5 (cumulative) |
| 既然 | jìrán | ในเมื่อ... | 4 | Bands 1–5 (cumulative) |
| 寄 | jì | ส่ง (ทางไปรษณีย์) | 4 | Bands 1–5 (cumulative) |
| 加班 | jiābān | ทำงานล่วงเวลา (โอที) | 4 | Bands 1–5 (cumulative) |
| 加入 | jiārù | เข้าร่วม/เพิ่มเข้าไป | 4 | Bands 1–5 (cumulative) |
| 加油站 | jiāyóuzhàn | ปั๊มน้ำมัน | 4 | Bands 1–5 (cumulative) |
| 坚固 | jiāngù | แข็งแรงทนทาน | 4 | Bands 1–5 (cumulative) |
| 检测 | jiǎncè | ตรวจวัด/ตรวจสอบ | 4 | Bands 1–5 (cumulative) |
| 减 | jiǎn | ลบ/ลด | 4 | Bands 1–5 (cumulative) |
| 减肥 | jiǎnféi | ลดน้ำหนัก | 4 | Bands 1–5 (cumulative) |
| 减少 | jiǎnshǎo | ลดลง/ลด | 4 | Bands 1–5 (cumulative) |
| 渐渐 | jiànjiàn | ค่อยๆ/ทีละน้อย | 4 | Bands 1–5 (cumulative) |
| 江 | jiāng | แม่น้ำ (สายใหญ่) | 4 | Bands 1–5 (cumulative) |
| 奖 | jiǎng | รางวัล | 4 | Bands 1–5 (cumulative) |
| 奖金 | jiǎngjīn | โบนัส/เงินรางวัล | 4 | Bands 1–5 (cumulative) |
| 奖学金 | jiǎngxuéjīn | ทุนการศึกษา | 4 | Bands 1–5 (cumulative) |
| 降 | jiàng | ลดลง/ตกลง | 4 | Bands 1–5 (cumulative) |
| 降低 | jiàngdī | ลดต่ำลง/ลด | 4 | Bands 1–5 (cumulative) |
| 降价 | jiàngjià | ลดราคา | 4 | Bands 1–5 (cumulative) |
| 降落 | jiàngluò | ลงจอด/ร่อนลง | 4 | Bands 1–5 (cumulative) |
| 降温 | jiàngwēn | อุณหภูมิลดลง | 4 | Bands 1–5 (cumulative) |
| 教授 | jiàoshòu | ศาสตราจารย์ | 4 | Bands 1–5 (cumulative) |
| 街道 | jiēdào | ถนนในเมือง | 4 | Bands 1–5 (cumulative) |
| 结 | jié | ออก (ผล) / ผูก | 4 | Bands 1–5 (cumulative) |
| 姐妹 | jiěmèi | พี่น้องหญิง | 4 | Bands 1–5 (cumulative) |
| 解释 | jiěshì | อธิบาย | 4 | Bands 1–5 (cumulative) |
| 紧密 | jǐnmì | แน่นแฟ้น / ใกล้ชิด | 4 | Bands 1–5 (cumulative) |
| 禁止 | jìnzhǐ | ห้าม | 4 | Bands 1–5 (cumulative) |
| 竟然 | jìngrán | ไม่คิดว่า...จะ (เหนือความคาด) | 4 | Bands 1–5 (cumulative) |
| 镜头 | jìngtóu | เลนส์กล้อง / ช็อต | 4 | Bands 1–5 (cumulative) |
| 镜子 | jìngzi | กระจกเงา | 4 | Bands 1–5 (cumulative) |
| 究竟 | jiūjìng | ตกลง...กันแน่ (ถามให้ชัด) | 4 | Bands 1–5 (cumulative) |
| 居民 | jūmín | ผู้อยู่อาศัย / ชาวชุมชน | 4 | Bands 1–5 (cumulative) |
| 居住 | jūzhù | อาศัยอยู่ | 4 | Bands 1–5 (cumulative) |
| 局 | jú | สำนัก/กรม; เกม/ตา | 4 | Bands 1–5 (cumulative) |
| 距离 | jùlí | ระยะห่าง | 4 | Bands 1–5 (cumulative) |
| 聚 | jù | รวมตัวกัน | 4 | Bands 1–5 (cumulative) |
| 聚会 | jùhuì | งานสังสรรค์ | 4 | Bands 1–5 (cumulative) |
| 卷 | juǎn / juàn | ม้วน (กริยา) / ข้อสอบ / ม้วน (นาม) | 4 | Bands 1–5 (cumulative) |
| 开花 | kāihuā | ออกดอก / ดอกบาน | 4 | Bands 1–5 (cumulative) |
| 看来 | kànlái | ดูท่าแล้ว / ดูเหมือนว่า | 4 | Bands 1–5 (cumulative) |
| 考察 | kǎochá | ลงพื้นที่สำรวจ / ดูงาน | 4 | Bands 1–5 (cumulative) |
| 考虑 | kǎolǜ | พิจารณา / ไตร่ตรอง | 4 | Bands 1–5 (cumulative) |
| 棵 | kē | ต้น (ลักษณนามต้นไม้) | 4 | Bands 1–5 (cumulative) |
| 口袋 | kǒudai | กระเป๋าเสื้อ/กางเกง | 4 | Bands 1–5 (cumulative) |
| 口语 | kǒuyǔ | ภาษาพูด | 4 | Bands 1–5 (cumulative) |
| 苦 | kǔ | ขม / ลำบาก | 4 | Bands 1–5 (cumulative) |
| 快递 | kuàidì | พัสดุ / ขนส่งด่วน | 4 | Bands 1–5 (cumulative) |
| 宽广 | kuānguǎng | กว้างใหญ่ | 4 | Bands 1–5 (cumulative) |
| 矿泉水 | kuàngquánshuǐ | น้ำแร่ / น้ำดื่มขวด | 4 | Bands 1–5 (cumulative) |
| 扩展 | kuòzhǎn | ขยายออกไป (ขอบเขต) | 4 | Bands 1–5 (cumulative) |
| 括号 | kuòhào | วงเล็บ | 4 | Bands 1–5 (cumulative) |
| 垃圾 | lājī | ขยะ | 4 | Bands 1–5 (cumulative) |
| 拉开 | lākāi | ดึงเปิด / ทำให้ห่างออก | 4 | Bands 1–5 (cumulative) |
| 辣 | là | เผ็ด | 4 | Bands 1–5 (cumulative) |
| 来不及 | láibují | ไม่ทัน | 4 | Bands 1–5 (cumulative) |
| 来得及 | láidejí | ทัน / ยังทัน | 4 | Bands 1–5 (cumulative) |
| 来源 | láiyuán | แหล่งที่มา | 4 | Bands 1–5 (cumulative) |
| 老公 | lǎogōng | สามี (คำพูดสนิท) | 4 | Bands 1–5 (cumulative) |
| 老家 | lǎojiā | บ้านเกิด | 4 | Bands 1–5 (cumulative) |
| 乐趣 | lèqù | ความสนุก / ความเพลิดเพลิน | 4 | Bands 1–5 (cumulative) |
| 泪 | lèi | น้ำตา | 4 | Bands 1–5 (cumulative) |
| 泪水 | lèishuǐ | น้ำตา (ที่ไหลออกมา) | 4 | Bands 1–5 (cumulative) |
| 冷静 | lěngjìng | ใจเย็น / สงบสติ | 4 | Bands 1–5 (cumulative) |
| 离不开 | lí bu kāi | ขาดไม่ได้ | 4 | Bands 1–5 (cumulative) |
| 力气 | lìqi | แรง (กำลังกาย) | 4 | Bands 1–5 (cumulative) |
| 历史 | lìshǐ | ประวัติศาสตร์ | 4 | Bands 1–5 (cumulative) |
| 俩 | liǎ | สองคน | 4 | Bands 1–5 (cumulative) |
| 量 | liáng | วัด / ตวง | 4 | Bands 1–5 (cumulative) |
| 两边 | liǎngbiān | สองข้าง / สองฝ่าย | 4 | Bands 1–5 (cumulative) |
| 疗养 | liáoyǎng | พักฟื้นรักษาตัว | 4 | Bands 1–5 (cumulative) |
| 了解 | liǎojiě | เข้าใจ / รู้ลึก | 4 | Bands 1–5 (cumulative) |
| 列 | liè | แถว / ลักษณนามรถไฟ; ลิสต์ | 4 | Bands 1–5 (cumulative) |
| 列入 | lièrù | บรรจุเข้าใน (รายการ) | 4 | Bands 1–5 (cumulative) |
| 列为 | lièwéi | จัดให้เป็น... | 4 | Bands 1–5 (cumulative) |
| 楼梯 | lóutī | บันได | 4 | Bands 1–5 (cumulative) |
| 律师 | lǜshī | ทนายความ | 4 | Bands 1–5 (cumulative) |
| 轮 | lún | วงล้อ / รอบ | 4 | Bands 1–5 (cumulative) |
| 轮船 | lúnchuán | เรือกลไฟ / เรือใหญ่ | 4 | Bands 1–5 (cumulative) |
| 轮椅 | lúnyǐ | รถเข็นผู้ป่วย | 4 | Bands 1–5 (cumulative) |
| 轮子 | lúnzi | ล้อ | 4 | Bands 1–5 (cumulative) |
| 毛巾 | máojīn | ผ้าขนหนู | 4 | Bands 1–5 (cumulative) |
| 毛衣 | máoyī | เสื้อไหมพรม | 4 | Bands 1–5 (cumulative) |
| 帽子 | màozi | หมวก | 4 | Bands 1–5 (cumulative) |
| 没错 | méi cuò | ถูกต้อง / ใช่เลย | 4 | Bands 1–5 (cumulative) |
| 没法儿 | méifǎr | ไม่มีทาง / ทำไม่ได้ | 4 | Bands 1–5 (cumulative) |
| 没想到 | méi xiǎngdào | ไม่คิดว่า... / นึกไม่ถึง | 4 | Bands 1–5 (cumulative) |
| 美金 | měijīn | ดอลลาร์สหรัฐ | 4 | Bands 1–5 (cumulative) |
| 美女 | měinǚ | สาวสวย | 4 | Bands 1–5 (cumulative) |
| 梦 | mèng | ความฝัน / ฝัน | 4 | Bands 1–5 (cumulative) |
| 梦见 | mèngjiàn | ฝันเห็น | 4 | Bands 1–5 (cumulative) |
| 密 | mì | หนาแน่น / ชิดกัน | 4 | Bands 1–5 (cumulative) |
| 密码 | mìmǎ | รหัสผ่าน | 4 | Bands 1–5 (cumulative) |
| 免费 | miǎnfèi | ฟรี | 4 | Bands 1–5 (cumulative) |
| 面试 | miànshì | สัมภาษณ์งาน | 4 | Bands 1–5 (cumulative) |
| 描述 | miáoshù | บรรยาย (ให้เห็นภาพ) | 4 | Bands 1–5 (cumulative) |
| 名牌儿 | míngpáir | แบรนด์เนม | 4 | Bands 1–5 (cumulative) |
| 名人 | míngrén | คนดัง | 4 | Bands 1–5 (cumulative) |
| 模特儿 | mótèr | นางแบบ / นายแบบ | 4 | Bands 1–5 (cumulative) |
| 模型 | móxíng | แบบจำลอง | 4 | Bands 1–5 (cumulative) |
| 末 | mò | ปลาย / ท้าย (ช่วงเวลา) | 4 | Bands 1–5 (cumulative) |
| 默默 | mòmò | เงียบ ๆ / ไม่พูดไม่จา | 4 | Bands 1–5 (cumulative) |
| 男女 | nánnǚ | ชายหญิง | 4 | Bands 1–5 (cumulative) |
| 男士 | nánshì | สุภาพบุรุษ / ผู้ชาย (สุภาพ) | 4 | Bands 1–5 (cumulative) |
| 闹 | nào | ส่งเสียงดัง / ก่อกวน | 4 | Bands 1–5 (cumulative) |
| 闹钟 | nàozhōng | นาฬิกาปลุก | 4 | Bands 1–5 (cumulative) |
| 宁静 | níngjìng | เงียบสงบ | 4 | Bands 1–5 (cumulative) |
| 暖气 | nuǎnqì | ระบบทำความร้อน | 4 | Bands 1–5 (cumulative) |
| 拍照 | pāizhào | ถ่ายรูป | 4 | Bands 1–5 (cumulative) |
| 排列 | páiliè | เรียงลำดับ | 4 | Bands 1–5 (cumulative) |
| 牌 | pái | ป้าย / ไพ่ / ยี่ห้อ | 4 | Bands 1–5 (cumulative) |
| 盘 | pán | จาน / จาน (ลักษณนาม) | 4 | Bands 1–5 (cumulative) |
| 盘子 | pánzi | จาน / ถาด | 4 | Bands 1–5 (cumulative) |
| 胖子 | pàngzi | คนอ้วน | 4 | Bands 1–5 (cumulative) |
| 培训班 | péixùnbān | คอร์สอบรม | 4 | Bands 1–5 (cumulative) |
| 培育 | péiyù | เพาะปลูก / บ่มเพาะ | 4 | Bands 1–5 (cumulative) |
| 品质 | pǐnzhì | คุณภาพ / คุณลักษณะ | 4 | Bands 1–5 (cumulative) |
| 平稳 | píngwěn | มั่นคงราบรื่น | 4 | Bands 1–5 (cumulative) |
| 妻子 | qīzi | ภรรยา | 4 | Bands 1–5 (cumulative) |
| 期末 | qīmò | ปลายภาค | 4 | Bands 1–5 (cumulative) |
| 期限 | qīxiàn | กำหนดเวลา | 4 | Bands 1–5 (cumulative) |
| 期中 | qīzhōng | กลางภาค | 4 | Bands 1–5 (cumulative) |
| 气球 | qìqiú | ลูกโป่ง | 4 | Bands 1–5 (cumulative) |
| 汽水 | qìshuǐ | น้ำอัดลม | 4 | Bands 1–5 (cumulative) |
| 器官 | qìguān | อวัยวะ | 4 | Bands 1–5 (cumulative) |
| 前头 | qiántou | ข้างหน้า | 4 | Bands 1–5 (cumulative) |
| 巧克力 | qiǎokèlì | ช็อกโกแลต | 4 | Bands 1–5 (cumulative) |
| 亲密 | qīnmì | สนิทสนม | 4 | Bands 1–5 (cumulative) |
| 轻松 | qīngsōng | ผ่อนคลาย / สบาย ๆ | 4 | Bands 1–5 (cumulative) |
| 清醒 | qīngxǐng | มีสติ / ตื่นตัว | 4 | Bands 1–5 (cumulative) |
| 穷 | qióng | จน | 4 | Bands 1–5 (cumulative) |
| 穷人 | qióngrén | คนจน | 4 | Bands 1–5 (cumulative) |
| 秋季 | qiūjì | ฤดูใบไม้ร่วง | 4 | Bands 1–5 (cumulative) |
| 却 | què | แต่กลับ / แต่ | 4 | Bands 1–5 (cumulative) |
| 然而 | rán'ér | แต่ทว่า / อย่างไรก็ตาม | 4 | Bands 1–5 (cumulative) |
| 燃料 | ránliào | เชื้อเพลิง | 4 | Bands 1–5 (cumulative) |
| 热闹 | rènao | คึกคัก ครึกครื้น | 4 | Bands 1–5 (cumulative) |
| 人家 | rénjia | คนอื่น / เขา | 4 | Bands 1–5 (cumulative) |
| 日记 | rìjì | บันทึกประจำวัน | 4 | Bands 1–5 (cumulative) |
| 伞 | sǎn | ร่ม | 4 | Bands 1–5 (cumulative) |
| 扫 | sǎo | กวาด (พื้น) | 4 | Bands 1–5 (cumulative) |
| 色 | sè | สี | 4 | Bands 1–5 (cumulative) |
| 森林 | sēnlín | ป่า ป่าไม้ | 4 | Bands 1–5 (cumulative) |
| 闪 | shǎn | แวบ วาบ / หลบ | 4 | Bands 1–5 (cumulative) |
| 赏 | shǎng | ชื่นชม ชม | 4 | Bands 1–5 (cumulative) |
| 上个月 | shàng ge yuè | เดือนที่แล้ว | 4 | Bands 1–5 (cumulative) |
| 上楼 | shàng lóu | ขึ้นชั้นบน | 4 | Bands 1–5 (cumulative) |
| 上门 | shàngmén | มาถึงบ้าน / ไปหาถึงที่ | 4 | Bands 1–5 (cumulative) |
| 烧 | shāo | เผา ไหม้ / ต้ม / ตัวร้อน | 4 | Bands 1–5 (cumulative) |
| 设置 | shèzhì | ตั้งค่า จัดตั้ง | 4 | Bands 1–5 (cumulative) |
| 申请 | shēnqǐng | ยื่นขอ สมัคร | 4 | Bands 1–5 (cumulative) |
| 身高 | shēngāo | ส่วนสูง | 4 | Bands 1–5 (cumulative) |
| 深厚 | shēnhòu | ลึกซึ้ง แน่นแฟ้น | 4 | Bands 1–5 (cumulative) |
| 甚至 | shènzhì | แม้กระทั่ง ถึงขนาด | 4 | Bands 1–5 (cumulative) |
| 失败 | shībài | ล้มเหลว | 4 | Bands 1–5 (cumulative) |
| 失望 | shīwàng | ผิดหวัง | 4 | Bands 1–5 (cumulative) |
| 诗人 | shīrén | กวี | 4 | Bands 1–5 (cumulative) |
| 湿 | shī | เปียก ชื้น | 4 | Bands 1–5 (cumulative) |
| 实施 | shíshī | บังคับใช้ ดำเนินการ | 4 | Bands 1–5 (cumulative) |
| 食堂 | shítáng | โรงอาหาร | 4 | Bands 1–5 (cumulative) |
| 使劲 | shǐjìn | ออกแรง ใช้แรงเต็มที่ | 4 | Bands 1–5 (cumulative) |
| 市区 | shìqū | เขตเมือง ในตัวเมือง | 4 | Bands 1–5 (cumulative) |
| 是否 | shìfǒu | หรือไม่ (ใช่ไหม) | 4 | Bands 1–5 (cumulative) |
| 收回 | shōuhuí | เรียกคืน ถอนกลับ | 4 | Bands 1–5 (cumulative) |
| 收益 | shōuyì | ผลตอบแทน กำไร | 4 | Bands 1–5 (cumulative) |
| 手里 | shǒu li | ในมือ | 4 | Bands 1–5 (cumulative) |
| 守 | shǒu | เฝ้า รักษา ปฏิบัติตาม | 4 | Bands 1–5 (cumulative) |
| 受不了 | shòubuliǎo | ทนไม่ไหว | 4 | Bands 1–5 (cumulative) |
| 售货员 | shòuhuòyuán | พนักงานขาย | 4 | Bands 1–5 (cumulative) |
| 叔叔 | shūshu | อาผู้ชาย / คุณลุง | 4 | Bands 1–5 (cumulative) |
| 暑假 | shǔjià | ปิดเทอมหน้าร้อน | 4 | Bands 1–5 (cumulative) |
| 树林 | shùlín | ป่าเล็ก ดงไม้ | 4 | Bands 1–5 (cumulative) |
| 树叶 | shùyè | ใบไม้ | 4 | Bands 1–5 (cumulative) |
| 刷 | shuā | แปรง ขัด / รูดบัตร | 4 | Bands 1–5 (cumulative) |
| 刷牙 | shuā yá | แปรงฟัน | 4 | Bands 1–5 (cumulative) |
| 刷子 | shuāzi | แปรง (อุปกรณ์) | 4 | Bands 1–5 (cumulative) |
| 帅 | shuài | หล่อ เท่ | 4 | Bands 1–5 (cumulative) |
| 帅哥 | shuàigē | หนุ่มหล่อ | 4 | Bands 1–5 (cumulative) |
| 率先 | shuàixiān | เป็นคนแรก นำหน้า | 4 | Bands 1–5 (cumulative) |
| 睡着 | shuìzháo | หลับไป | 4 | Bands 1–5 (cumulative) |
| 顺序 | shùnxù | ลำดับ | 4 | Bands 1–5 (cumulative) |
| 松 | sōng | หลวม ไม่แน่น | 4 | Bands 1–5 (cumulative) |
| 松树 | sōngshù | ต้นสน | 4 | Bands 1–5 (cumulative) |
| 塑料 | sùliào | พลาสติก | 4 | Bands 1–5 (cumulative) |
| 塑料袋 | sùliàodài | ถุงพลาสติก | 4 | Bands 1–5 (cumulative) |
| 酸 | suān | เปรี้ยว / ปวดเมื่อย | 4 | Bands 1–5 (cumulative) |
| 酸奶 | suānnǎi | โยเกิร์ต | 4 | Bands 1–5 (cumulative) |
| 孙女 | sūnnǚ | หลานสาว (ลูกลูกชาย) | 4 | Bands 1–5 (cumulative) |
| 孙子 | sūnzi | หลานชาย (ลูกลูกชาย) | 4 | Bands 1–5 (cumulative) |
| 缩小 | suōxiǎo | ย่อ ทำให้เล็กลง | 4 | Bands 1–5 (cumulative) |
| 台上 | táishàng | บนเวที | 4 | Bands 1–5 (cumulative) |
| 躺 | tǎng | นอน เอนตัว | 4 | Bands 1–5 (cumulative) |
| 套餐 | tàocān | ชุดอาหาร เซ็ตเมนู | 4 | Bands 1–5 (cumulative) |
| 特价 | tèjià | ราคาพิเศษ | 4 | Bands 1–5 (cumulative) |
| 提供 | tígōng | จัดหาให้ เสนอให้ | 4 | Bands 1–5 (cumulative) |
| 提醒 | tíxǐng | เตือน (ไม่ให้ลืม) | 4 | Bands 1–5 (cumulative) |
| 体操 | tǐcāo | ยิมนาสติก | 4 | Bands 1–5 (cumulative) |
| 体检 | tǐjiǎn | ตรวจสุขภาพ | 4 | Bands 1–5 (cumulative) |
| 体重 | tǐzhòng | น้ำหนักตัว | 4 | Bands 1–5 (cumulative) |
| 替 | tì | แทน ทำให้ | 4 | Bands 1–5 (cumulative) |
| 替代 | tìdài | ทดแทน | 4 | Bands 1–5 (cumulative) |
| 填 | tián | เติม กรอก | 4 | Bands 1–5 (cumulative) |
| 填空 | tiánkòng | เติมช่องว่าง | 4 | Bands 1–5 (cumulative) |
| 挑 | tiāo / tiǎo | เลือก หยิบเลือก / เขี่ย เกี่ยวขึ้น | 4 | Bands 1–5 (cumulative) |
| 挑选 | tiāoxuǎn | คัดเลือก เลือกสรร | 4 | Bands 1–5 (cumulative) |
| 贴 | tiē | ติด แปะ | 4 | Bands 1–5 (cumulative) |
| 停下 | tíngxia | หยุด หยุดลง | 4 | Bands 1–5 (cumulative) |
| 通知书 | tōngzhīshū | หนังสือแจ้ง | 4 | Bands 1–5 (cumulative) |
| 同情 | tóngqíng | เห็นใจ สงสาร | 4 | Bands 1–5 (cumulative) |
| 童话 | tónghuà | เทพนิยาย นิทาน | 4 | Bands 1–5 (cumulative) |
| 童年 | tóngnián | วัยเด็ก | 4 | Bands 1–5 (cumulative) |
| 统计 | tǒngjì | สถิติ นับรวม | 4 | Bands 1–5 (cumulative) |
| 投 | tóu | ขว้าง หย่อน ส่ง | 4 | Bands 1–5 (cumulative) |
| 投诉 | tóusù | ร้องเรียน | 4 | Bands 1–5 (cumulative) |
| 透 | tòu | ทะลุ ซึมผ่าน / ถึงที่สุด | 4 | Bands 1–5 (cumulative) |
| 图案 | tú'àn | ลวดลาย | 4 | Bands 1–5 (cumulative) |
| 途中 | túzhōng | ระหว่างทาง | 4 | Bands 1–5 (cumulative) |
| 推迟 | tuīchí | เลื่อนออกไป | 4 | Bands 1–5 (cumulative) |
| 推销 | tuīxiāo | เร่ขาย โปรโมตสินค้า | 4 | Bands 1–5 (cumulative) |
| 脱 | tuō | ถอด (เสื้อผ้า) | 4 | Bands 1–5 (cumulative) |
| 袜子 | wàzi | ถุงเท้า | 4 | Bands 1–5 (cumulative) |
| 外汇 | wàihuì | เงินตราต่างประเทศ | 4 | Bands 1–5 (cumulative) |
| 外交官 | wàijiāoguān | นักการทูต | 4 | Bands 1–5 (cumulative) |
| 外套 | wàitào | เสื้อคลุม เสื้อโค้ท | 4 | Bands 1–5 (cumulative) |
| 弯 | wān | โค้ง งอ | 4 | Bands 1–5 (cumulative) |
| 晚点 | wǎndiǎn | ล่าช้า (รถ/เครื่องบิน) | 4 | Bands 1–5 (cumulative) |
| 王 | wáng | กษัตริย์ ราชา | 4 | Bands 1–5 (cumulative) |
| 网址 | wǎngzhǐ | ที่อยู่เว็บ (URL) | 4 | Bands 1–5 (cumulative) |
| 微信 | wēixìn | วีแชต | 4 | Bands 1–5 (cumulative) |
| 维持 | wéichí | รักษาไว้ คงสภาพ | 4 | Bands 1–5 (cumulative) |
| 维护 | wéihù | ปกป้อง ดูแลรักษา | 4 | Bands 1–5 (cumulative) |
| 味儿 | wèir | กลิ่น รสชาติ | 4 | Bands 1–5 (cumulative) |
| 稳 | wěn | มั่นคง นิ่ง | 4 | Bands 1–5 (cumulative) |
| 无 | wú | ไม่มี ปราศจาก | 4 | Bands 1–5 (cumulative) |
| 无法 | wúfǎ | ไม่สามารถ | 4 | Bands 1–5 (cumulative) |
| 无聊 | wúliáo | น่าเบื่อ เบื่อ | 4 | Bands 1–5 (cumulative) |
| 无论 | wúlùn | ไม่ว่า…ก็ตาม | 4 | Bands 1–5 (cumulative) |
| 无限 | wúxiàn | ไม่มีขีดจำกัด | 4 | Bands 1–5 (cumulative) |
| 五颜六色 | wǔyán-liùsè | หลากสี | 4 | Bands 1–5 (cumulative) |
| 误会 | wùhuì | เข้าใจผิด | 4 | Bands 1–5 (cumulative) |
| 西瓜 | xīguā | แตงโม | 4 | Bands 1–5 (cumulative) |
| 吸 | xī | ดูด สูด | 4 | Bands 1–5 (cumulative) |
| 吸管 | xīguǎn | หลอดดูด | 4 | Bands 1–5 (cumulative) |
| 吸烟 | xīyān | สูบบุหรี่ | 4 | Bands 1–5 (cumulative) |
| 吸引 | xīyǐn | ดึงดูด | 4 | Bands 1–5 (cumulative) |
| 喜爱 | xǐ'ài | ชื่นชอบ โปรดปราน | 4 | Bands 1–5 (cumulative) |
| 系列 | xìliè | ชุด ซีรีส์ | 4 | Bands 1–5 (cumulative) |
| 细 | xì | เล็กละเอียด บาง | 4 | Bands 1–5 (cumulative) |
| 细致 | xìzhì | พิถีพิถัน ประณีต | 4 | Bands 1–5 (cumulative) |
| 下个月 | xià ge yuè | เดือนหน้า | 4 | Bands 1–5 (cumulative) |
| 下降 | xiàjiàng | ลดลง ตกลง | 4 | Bands 1–5 (cumulative) |
| 下楼 | xià lóu | ลงไปชั้นล่าง | 4 | Bands 1–5 (cumulative) |
| 夏季 | xiàjì | ฤดูร้อน | 4 | Bands 1–5 (cumulative) |
| 鲜 | xiān | สด / รสกลมกล่อม | 4 | Bands 1–5 (cumulative) |
| 鲜花 | xiānhuā | ดอกไม้สด | 4 | Bands 1–5 (cumulative) |
| 鲜明 | xiānmíng | ชัดเจน โดดเด่น | 4 | Bands 1–5 (cumulative) |
| 咸 | xián | เค็ม | 4 | Bands 1–5 (cumulative) |
| 显著 | xiǎnzhù | เห็นได้ชัด เด่นชัด | 4 | Bands 1–5 (cumulative) |
| 相反 | xiāngfǎn | ตรงกันข้าม | 4 | Bands 1–5 (cumulative) |
| 箱 | xiāng | กล่อง หีบ ลัง | 4 | Bands 1–5 (cumulative) |
| 箱子 | xiāngzi | กล่องใหญ่ หีบ | 4 | Bands 1–5 (cumulative) |
| 相片 | xiàngpiàn | รูปถ่าย | 4 | Bands 1–5 (cumulative) |
| 小吃 | xiǎochī | ของกินเล่น/อาหารริมทาง | 4 | Bands 1–5 (cumulative) |
| 小伙子 | xiǎohuǒzi | หนุ่มน้อย | 4 | Bands 1–5 (cumulative) |
| 小型 | xiǎoxíng | ขนาดเล็ก | 4 | Bands 1–5 (cumulative) |
| 些 | xiē | บ้าง/ไม่กี่ (ปริมาณไม่แน่นอน) | 4 | Bands 1–5 (cumulative) |
| 新郎 | xīnláng | เจ้าบ่าว | 4 | Bands 1–5 (cumulative) |
| 新娘 | xīnniáng | เจ้าสาว | 4 | Bands 1–5 (cumulative) |
| 新鲜 | xīnxiān | สด/สดใหม่ | 4 | Bands 1–5 (cumulative) |
| 新型 | xīnxíng | แบบใหม่/รุ่นใหม่ | 4 | Bands 1–5 (cumulative) |
| 兴奋 | xīngfèn | ตื่นเต้น (ดีใจ) | 4 | Bands 1–5 (cumulative) |
| 型 | xíng | แบบ/รุ่น/ชนิด | 4 | Bands 1–5 (cumulative) |
| 型号 | xínghào | รุ่น (สินค้า) | 4 | Bands 1–5 (cumulative) |
| 醒 | xǐng | ตื่นนอน | 4 | Bands 1–5 (cumulative) |
| 兴趣 | xìngqù | ความสนใจ | 4 | Bands 1–5 (cumulative) |
| 胸部 | xiōngbù | หน้าอก | 4 | Bands 1–5 (cumulative) |
| 修理 | xiūlǐ | ซ่อม | 4 | Bands 1–5 (cumulative) |
| 选择 | xuǎnzé | เลือก/ทางเลือก | 4 | Bands 1–5 (cumulative) |
| 学分 | xuéfēn | หน่วยกิต | 4 | Bands 1–5 (cumulative) |
| 学年 | xuénián | ปีการศึกษา | 4 | Bands 1–5 (cumulative) |
| 学时 | xuéshí | ชั่วโมงเรียน | 4 | Bands 1–5 (cumulative) |
| 牙 | yá | ฟัน | 4 | Bands 1–5 (cumulative) |
| 牙刷 | yáshuā | แปรงสีฟัน | 4 | Bands 1–5 (cumulative) |
| 亚运会 | Yàyùnhuì | เอเชียนเกมส์ | 4 | Bands 1–5 (cumulative) |
| 呀 | ya | คำลงท้าย (เสียงอ่อนลง) | 4 | Bands 1–5 (cumulative) |
| 延期 | yánqī | เลื่อนกำหนด | 4 | Bands 1–5 (cumulative) |
| 延续 | yánxù | ต่อเนื่อง/สืบต่อ | 4 | Bands 1–5 (cumulative) |
| 严 | yán | เข้มงวด/แน่น | 4 | Bands 1–5 (cumulative) |
| 严格 | yángé | เข้มงวด/เคร่งครัด | 4 | Bands 1–5 (cumulative) |
| 严重 | yánzhòng | รุนแรง/ร้ายแรง | 4 | Bands 1–5 (cumulative) |
| 研究 | yánjiū | วิจัย/ศึกษา | 4 | Bands 1–5 (cumulative) |
| 研究生 | yánjiūshēng | นักศึกษาบัณฑิต | 4 | Bands 1–5 (cumulative) |
| 研制 | yánzhì | วิจัยและผลิต | 4 | Bands 1–5 (cumulative) |
| 盐 | yán | เกลือ | 4 | Bands 1–5 (cumulative) |
| 眼镜 | yǎnjìng | แว่นตา | 4 | Bands 1–5 (cumulative) |
| 眼泪 | yǎnlèi | น้ำตา | 4 | Bands 1–5 (cumulative) |
| 眼里 | yǎnli | ในสายตา/ในตา | 4 | Bands 1–5 (cumulative) |
| 养成 | yǎngchéng | ปลูกฝังเป็นนิสัย | 4 | Bands 1–5 (cumulative) |
| 药物 | yàowù | ยา/เวชภัณฑ์ | 4 | Bands 1–5 (cumulative) |
| 叶子 | yèzi | ใบไม้ | 4 | Bands 1–5 (cumulative) |
| 医疗 | yīliáo | การรักษาพยาบาล | 4 | Bands 1–5 (cumulative) |
| 医学 | yīxué | แพทยศาสตร์ | 4 | Bands 1–5 (cumulative) |
| 依靠 | yīkào | พึ่งพา/อาศัย | 4 | Bands 1–5 (cumulative) |
| 移 | yí | ย้าย/ขยับ | 4 | Bands 1–5 (cumulative) |
| 遗产 | yíchǎn | มรดก | 4 | Bands 1–5 (cumulative) |
| 遗传 | yíchuán | ถ่ายทอดทางพันธุกรรม | 4 | Bands 1–5 (cumulative) |
| 以内 | yǐnèi | ภายใน/ไม่เกิน | 4 | Bands 1–5 (cumulative) |
| 一般来说 | yībānláishuō | โดยทั่วไปแล้ว | 4 | Bands 1–5 (cumulative) |
| 引 | yǐn | นำ/ดึง/อ้าง | 4 | Bands 1–5 (cumulative) |
| 引导 | yǐndǎo | ชี้นำ/แนะแนว | 4 | Bands 1–5 (cumulative) |
| 引进 | yǐnjìn | นำเข้า/รับเข้ามา | 4 | Bands 1–5 (cumulative) |
| 引起 | yǐnqǐ | ก่อให้เกิด/ดึงดูด | 4 | Bands 1–5 (cumulative) |
| 英勇 | yīngyǒng | กล้าหาญ (วีรกรรม) | 4 | Bands 1–5 (cumulative) |
| 赢得 | yíngdé | ได้รับ/คว้า | 4 | Bands 1–5 (cumulative) |
| 勇敢 | yǒnggǎn | กล้าหาญ | 4 | Bands 1–5 (cumulative) |
| 优良 | yōuliáng | ดีเลิศ/คุณภาพดี | 4 | Bands 1–5 (cumulative) |
| 优秀 | yōuxiù | ยอดเยี่ยม | 4 | Bands 1–5 (cumulative) |
| 邮局 | yóujú | ไปรษณีย์ | 4 | Bands 1–5 (cumulative) |
| 有劲儿 | yǒujìnr | มีแรง/สนุก | 4 | Bands 1–5 (cumulative) |
| 有趣 | yǒuqù | น่าสนใจ/สนุก | 4 | Bands 1–5 (cumulative) |
| 有限 | yǒuxiàn | จำกัด | 4 | Bands 1–5 (cumulative) |
| 于是 | yúshì | แล้วก็/ดังนั้น | 4 | Bands 1–5 (cumulative) |
| 语法 | yǔfǎ | ไวยากรณ์ | 4 | Bands 1–5 (cumulative) |
| 语音 | yǔyīn | การออกเสียง/ระบบเสียง | 4 | Bands 1–5 (cumulative) |
| 玉 | yù | หยก | 4 | Bands 1–5 (cumulative) |
| 预测 | yùcè | ทำนาย/คาดการณ์ | 4 | Bands 1–5 (cumulative) |
| 遇 | yù | พบ/เจอ | 4 | Bands 1–5 (cumulative) |
| 遇到 | yùdào | เจอ/ประสบ | 4 | Bands 1–5 (cumulative) |
| 遇见 | yùjiàn | บังเอิญพบ | 4 | Bands 1–5 (cumulative) |
| 圆满 | yuánmǎn | สมบูรณ์/ลุล่วงด้วยดี | 4 | Bands 1–5 (cumulative) |
| 约会 | yuēhuì | นัดเดต/นัดพบ | 4 | Bands 1–5 (cumulative) |
| 月底 | yuèdǐ | สิ้นเดือน | 4 | Bands 1–5 (cumulative) |
| 阅读 | yuèdú | อ่าน | 4 | Bands 1–5 (cumulative) |
| 运动会 | yùndònghuì | งานแข่งกีฬา | 4 | Bands 1–5 (cumulative) |
| 运动员 | yùndòngyuán | นักกีฬา | 4 | Bands 1–5 (cumulative) |
| 赞赏 | zànshǎng | ชื่นชม | 4 | Bands 1–5 (cumulative) |
| 赞助 | zànzhù | สนับสนุนทุน | 4 | Bands 1–5 (cumulative) |
| 造型 | zàoxíng | รูปทรง/สไตล์ | 4 | Bands 1–5 (cumulative) |
| 战斗 | zhàndòu | ต่อสู้/การรบ | 4 | Bands 1–5 (cumulative) |
| 战胜 | zhànshèng | เอาชนะ | 4 | Bands 1–5 (cumulative) |
| 战士 | zhànshì | ทหาร/นักรบ | 4 | Bands 1–5 (cumulative) |
| 丈夫 | zhàngfu | สามี | 4 | Bands 1–5 (cumulative) |
| 招呼 | zhāohu | ทักทาย/เรียก | 4 | Bands 1–5 (cumulative) |
| 着急 | zháojí | ร้อนใจ/กังวล | 4 | Bands 1–5 (cumulative) |
| 折 | zhé | พับ/หัก | 4 | Bands 1–5 (cumulative) |
| 针 | zhēn | เข็ม | 4 | Bands 1–5 (cumulative) |
| 征服 | zhēngfú | พิชิต | 4 | Bands 1–5 (cumulative) |
| 之后 | zhīhòu | หลังจาก | 4 | Bands 1–5 (cumulative) |
| 之间 | zhījiān | ระหว่าง | 4 | Bands 1–5 (cumulative) |
| 之前 | zhīqián | ก่อน | 4 | Bands 1–5 (cumulative) |
| 之一 | zhīyī | หนึ่งใน | 4 | Bands 1–5 (cumulative) |
| 植物 | zhíwù | พืช | 4 | Bands 1–5 (cumulative) |
| 制订 | zhìdìng | จัดทำ/กำหนด | 4 | Bands 1–5 (cumulative) |
| 质量 | zhìliàng | คุณภาพ | 4 | Bands 1–5 (cumulative) |
| 治 | zhì | รักษา (โรค) | 4 | Bands 1–5 (cumulative) |
| 智力 | zhìlì | สติปัญญา | 4 | Bands 1–5 (cumulative) |
| 智能 | zhìnéng | อัจฉริยะ/สมาร์ท | 4 | Bands 1–5 (cumulative) |
| 中奖 | zhòngjiǎng | ถูกรางวัล | 4 | Bands 1–5 (cumulative) |
| 种植 | zhòngzhí | เพาะปลูก | 4 | Bands 1–5 (cumulative) |
| 著名 | zhùmíng | มีชื่อเสียง | 4 | Bands 1–5 (cumulative) |
| 著作 | zhùzuò | ผลงานเขียน | 4 | Bands 1–5 (cumulative) |
| 转动 | zhuǎndòng | หมุน | 4 | Bands 1–5 (cumulative) |
| 转身 | zhuǎnshēn | หันตัวกลับ | 4 | Bands 1–5 (cumulative) |
| 转弯 | zhuǎnwān | เลี้ยว | 4 | Bands 1–5 (cumulative) |
| 转移 | zhuǎnyí | ย้าย/เปลี่ยน | 4 | Bands 1–5 (cumulative) |
| 装置 | zhuāngzhì | อุปกรณ์ | 4 | Bands 1–5 (cumulative) |
| 准时 | zhǔnshí | ตรงเวลา | 4 | Bands 1–5 (cumulative) |
| 自 | zì | ตั้งแต่/จาก | 4 | Bands 1–5 (cumulative) |
| 自信 | zìxìn | มั่นใจในตัวเอง | 4 | Bands 1–5 (cumulative) |
| 嘴巴 | zuǐba | ปาก | 4 | Bands 1–5 (cumulative) |
| 作出 | zuòchū | ตัดสิน/ให้ (ผลลัพธ์) | 4 | Bands 1–5 (cumulative) |
| 做梦 | zuòmèng | ฝัน | 4 | Bands 1–5 (cumulative) |

_Thai meanings for Band 1–4 words come from the new HSK 4 (3.0) dataset enrichment (generated, see its report)._

## Additional vocabulary

Additional entries are **not** treated as errors; they come from the HSK 2.0 Level 5 source.
### Not found anywhere in Bands 1–5 (comparison B) (318)

These are HSK 2.0 Level 5 words that HSK 3.0 places above Band 5 or omits.

| Chinese | Pinyin | Existing source | Existing meaning | Notes |
|---|---|---|---|---|
| 哎 | āi | HSK5 | คำอุทานเรียกความสนใจ/แปลกใจ | not in HSK 3.0 Bands 1–5 (likely Band 6 or 7–9) |
| 唉 | āi | HSK5 | เสียงขานรับ / ถอนหายใจ | not in HSK 3.0 Bands 1–5 (likely Band 6 or 7–9) |
| 爱惜 | àixī | HSK5 | ถนอม หวงแหนไม่ให้เสียหาย | not in HSK 3.0 Bands 1–5 (likely Band 6 or 7–9) |
| 熬夜 | áoyè | HSK5 | อดนอน | not in HSK 3.0 Bands 1–5 (likely Band 6 or 7–9) |
| 傍晚 | bàngwǎn | HSK5 | ยามเย็น ใกล้ค่ำ | not in HSK 3.0 Bands 1–5 (likely Band 6 or 7–9) |
| 报社 | bàoshè | HSK5 | สำนักงานหนังสือพิมพ์ | not in HSK 3.0 Bands 1–5 (likely Band 6 or 7–9) |
| 悲观 | bēiguān | HSK5 | มองโลกในแง่ร้าย | not in HSK 3.0 Bands 1–5 (likely Band 6 or 7–9) |
| 本质 | běnzhì | HSK5 | แก่นแท้ ธาตุแท้ | not in HSK 3.0 Bands 1–5 (likely Band 6 or 7–9) |
| 鞭炮 | biānpào | HSK5 | ประทัด | not in HSK 3.0 Bands 1–5 (likely Band 6 or 7–9) |
| 便 | biàn | HSK5 | สะดวก / ก็ | not in HSK 3.0 Bands 1–5 (likely Band 6 or 7–9) |
| 标点 | biāodiǎn | HSK5 | เครื่องหมายวรรคตอน | not in HSK 3.0 Bands 1–5 (likely Band 6 or 7–9) |
| 冰激凌 | bīngjīlíng | HSK5 | ไอศกรีม | not in HSK 3.0 Bands 1–5 (likely Band 6 or 7–9) |
| 脖子 | bózi | HSK5 | คอ | not in HSK 3.0 Bands 1–5 (likely Band 6 or 7–9) |
| 不见得 | bújiànde | HSK5 | ไม่แน่ว่า | not in HSK 3.0 Bands 1–5 (likely Band 6 or 7–9) |
| 步骤 | bùzhòu | HSK5 | ขั้นตอน | not in HSK 3.0 Bands 1–5 (likely Band 6 or 7–9) |
| 彩虹 | cǎihóng | HSK5 | รุ้ง | not in HSK 3.0 Bands 1–5 (likely Band 6 or 7–9) |
| 踩 | cǎi | HSK5 | เหยียบ | not in HSK 3.0 Bands 1–5 (likely Band 6 or 7–9) |
| 惭愧 | cánkuì | HSK5 | ละอายใจ | not in HSK 3.0 Bands 1–5 (likely Band 6 or 7–9) |
| 操心 | cāoxīn | HSK5 | เป็นห่วง กังวล | not in HSK 3.0 Bands 1–5 (likely Band 6 or 7–9) |
| 测验 | cèyàn | HSK5 | การทดสอบ | not in HSK 3.0 Bands 1–5 (likely Band 6 or 7–9) |
| 炒 | chǎo | HSK5 | ผัด | not in HSK 3.0 Bands 1–5 (likely Band 6 or 7–9) |
| 车库 | chēkù | HSK5 | โรงรถ | not in HSK 3.0 Bands 1–5 (likely Band 6 or 7–9) |
| 车厢 | chēxiāng | HSK5 | ตู้โดยสาร ตู้รถไฟ | not in HSK 3.0 Bands 1–5 (likely Band 6 or 7–9) |
| 趁 | chèn | HSK5 | ถือโอกาส ฉวยโอกาส | not in HSK 3.0 Bands 1–5 (likely Band 6 or 7–9) |
| 称呼 | chēnghu | HSK5 | เรียก (ว่า) คำเรียกขาน | not in HSK 3.0 Bands 1–5 (likely Band 6 or 7–9) |
| 成分 | chéngfèn | HSK5 | ส่วนประกอบ | not in HSK 3.0 Bands 1–5 (likely Band 6 or 7–9) |
| 诚恳 | chéngkěn | HSK5 | จริงใจ | not in HSK 3.0 Bands 1–5 (likely Band 6 or 7–9) |
| 吃亏 | chīkuī | HSK5 | เสียเปรียบ | not in HSK 3.0 Bands 1–5 (likely Band 6 or 7–9) |
| 池塘 | chítáng | HSK5 | สระน้ำ บ่อ | not in HSK 3.0 Bands 1–5 (likely Band 6 or 7–9) |
| 迟早 | chízǎo | HSK5 | ไม่ช้าก็เร็ว | not in HSK 3.0 Bands 1–5 (likely Band 6 or 7–9) |
| 翅膀 | chìbǎng | HSK5 | ปีก | not in HSK 3.0 Bands 1–5 (likely Band 6 or 7–9) |
| 宠物 | chǒngwù | HSK5 | สัตว์เลี้ยง | not in HSK 3.0 Bands 1–5 (likely Band 6 or 7–9) |
| 抽屉 | chōuti | HSK5 | ลิ้นชัก | not in HSK 3.0 Bands 1–5 (likely Band 6 or 7–9) |
| 抽象 | chōuxiàng | HSK5 | นามธรรม | not in HSK 3.0 Bands 1–5 (likely Band 6 or 7–9) |
| 出示 | chūshì | HSK5 | แสดง (บัตร ฯลฯ) | not in HSK 3.0 Bands 1–5 (likely Band 6 or 7–9) |
| 传染 | chuánrǎn | HSK5 | ติดเชื้อ ติดต่อ | not in HSK 3.0 Bands 1–5 (likely Band 6 or 7–9) |
| 次要 | cìyào | HSK5 | รอง ไม่สำคัญนัก | not in HSK 3.0 Bands 1–5 (likely Band 6 or 7–9) |
| 匆忙 | cōngmáng | HSK5 | รีบร้อน | not in HSK 3.0 Bands 1–5 (likely Band 6 or 7–9) |
| 粗糙 | cūcāo | HSK5 | หยาบ; ไม่ละเอียด | not in HSK 3.0 Bands 1–5 (likely Band 6 or 7–9) |
| 醋 | cù | HSK5 | น้ำส้มสายชู; หึงหวง | not in HSK 3.0 Bands 1–5 (likely Band 6 or 7–9) |
| 催 | cuī | HSK5 | เร่ง; ทวง | not in HSK 3.0 Bands 1–5 (likely Band 6 or 7–9) |
| 打交道 | dǎjiāodào | HSK5 | ติดต่อคบหา; เกี่ยวข้องด้วย | not in HSK 3.0 Bands 1–5 (likely Band 6 or 7–9) |
| 打喷嚏 | dǎpēntì | HSK5 | จาม | not in HSK 3.0 Bands 1–5 (likely Band 6 or 7–9) |
| 大厦 | dàshà | HSK5 | อาคารขนาดใหญ่ | not in HSK 3.0 Bands 1–5 (likely Band 6 or 7–9) |
| 耽误 | dānwu | HSK5 | ทำให้ล่าช้า; เสียเวลา | not in HSK 3.0 Bands 1–5 (likely Band 6 or 7–9) |
| 胆小鬼 | dǎnxiǎoguǐ | HSK5 | คนขี้ขลาด | not in HSK 3.0 Bands 1–5 (likely Band 6 or 7–9) |
| 当心 | dāngxīn | HSK5 | ระวัง; ใส่ใจ | not in HSK 3.0 Bands 1–5 (likely Band 6 or 7–9) |
| 岛屿 | dǎoyǔ | HSK5 | เกาะ; หมู่เกาะ | not in HSK 3.0 Bands 1–5 (likely Band 6 or 7–9) |
| 倒霉 | dǎoméi | HSK5 | ซวย; โชคร้าย | not in HSK 3.0 Bands 1–5 (likely Band 6 or 7–9) |
| 滴 | dī | HSK5 | หยด; หยดลง | not in HSK 3.0 Bands 1–5 (likely Band 6 or 7–9) |
| 地道 | dìdao | HSK5 | ของแท้; ได้มาตรฐาน | not in HSK 3.0 Bands 1–5 (likely Band 6 or 7–9) |
| 地理 | dìlǐ | HSK5 | ภูมิศาสตร์ | not in HSK 3.0 Bands 1–5 (likely Band 6 or 7–9) |
| 地毯 | dìtǎn | HSK5 | พรม | not in HSK 3.0 Bands 1–5 (likely Band 6 or 7–9) |
| 点心 | diǎnxīn | HSK5 | ของว่าง; ขนม | not in HSK 3.0 Bands 1–5 (likely Band 6 or 7–9) |
| 钓 | diào | HSK5 | ตกปลา; ตกเบ็ด | not in HSK 3.0 Bands 1–5 (likely Band 6 or 7–9) |
| 逗 | dòu | HSK5 | หยอกล้อ; ตลก; พักอยู่ | not in HSK 3.0 Bands 1–5 (likely Band 6 or 7–9) |
| 兑换 | duìhuàn | HSK5 | แลกเงินตรา | not in HSK 3.0 Bands 1–5 (likely Band 6 or 7–9) |
| 蹲 | dūn | HSK5 | นั่งยอง | not in HSK 3.0 Bands 1–5 (likely Band 6 or 7–9) |
| 多亏 | duōkuī | HSK5 | โชคดีที่; ได้...ช่วย | not in HSK 3.0 Bands 1–5 (likely Band 6 or 7–9) |
| 多余 | duōyú | HSK5 | เกินความจำเป็น; ส่วนเกิน | not in HSK 3.0 Bands 1–5 (likely Band 6 or 7–9) |
| 躲藏 | duǒcáng | HSK5 | หลบซ่อน | not in HSK 3.0 Bands 1–5 (likely Band 6 or 7–9) |
| 恶劣 | èliè | HSK5 | เลวร้าย; แย่มาก | not in HSK 3.0 Bands 1–5 (likely Band 6 or 7–9) |
| 耳环 | ěrhuán | HSK5 | ต่างหู | not in HSK 3.0 Bands 1–5 (likely Band 6 or 7–9) |
| 发愁 | fāchóu | HSK5 | กลุ้มใจ; กังวล | not in HSK 3.0 Bands 1–5 (likely Band 6 or 7–9) |
| 发抖 | fādǒu | HSK5 | ตัวสั่น | not in HSK 3.0 Bands 1–5 (likely Band 6 or 7–9) |
| 妨碍 | fáng'ài | HSK5 | ขัดขวาง; กีดขวาง | not in HSK 3.0 Bands 1–5 (likely Band 6 or 7–9) |
| 仿佛 | fǎngfú | HSK5 | ราวกับว่า; คล้ายกับ | not in HSK 3.0 Bands 1–5 (likely Band 6 or 7–9) |
| 肥皂 | féizào | HSK5 | สบู่ | not in HSK 3.0 Bands 1–5 (likely Band 6 or 7–9) |
| 废话 | fèihuà | HSK5 | คำพูดไร้สาระ | not in HSK 3.0 Bands 1–5 (likely Band 6 or 7–9) |
| 讽刺 | fěngcì | HSK5 | เสียดสี; ถากถาง | not in HSK 3.0 Bands 1–5 (likely Band 6 or 7–9) |
| 辅导 | fǔdǎo | HSK5 | ติว; ช่วยสอนและแนะนำ | not in HSK 3.0 Bands 1–5 (likely Band 6 or 7–9) |
| 妇女 | fùnǚ | HSK5 | ผู้หญิง; สตรี | not in HSK 3.0 Bands 1–5 (likely Band 6 or 7–9) |
| 干燥 | gānzào | HSK5 | แห้ง; แห้งแล้ง | not in HSK 3.0 Bands 1–5 (likely Band 6 or 7–9) |
| 感激 | gǎnjī | HSK5 | ซาบซึ้งใจ; ขอบคุณ | not in HSK 3.0 Bands 1–5 (likely Band 6 or 7–9) |
| 钢铁 | gāngtiě | HSK5 | เหล็กกล้า; เหล็ก | not in HSK 3.0 Bands 1–5 (likely Band 6 or 7–9) |
| 高档 | gāodàng | HSK5 | ระดับสูง; เกรดดี | not in HSK 3.0 Bands 1–5 (likely Band 6 or 7–9) |
| 公寓 | gōngyù | HSK5 | อพาร์ตเมนต์;แฟลต | not in HSK 3.0 Bands 1–5 (likely Band 6 or 7–9) |
| 公主 | gōngzhǔ | HSK5 | เจ้าหญิง | not in HSK 3.0 Bands 1–5 (likely Band 6 or 7–9) |
| 恭喜 | gōngxǐ | HSK5 | ขอแสดงความยินดี | not in HSK 3.0 Bands 1–5 (likely Band 6 or 7–9) |
| 贡献 | gòngxiàn | HSK5 | อุทิศ;ให้คุณูปการ | not in HSK 3.0 Bands 1–5 (likely Band 6 or 7–9) |
| 姑姑 | gūgu | HSK5 | ป้า (พี่สาวน้องสาวของพ่อ) | not in HSK 3.0 Bands 1–5 (likely Band 6 or 7–9) |
| 古典 | gǔdiǎn | HSK5 | คลาสสิก;แบบโบราณ | not in HSK 3.0 Bands 1–5 (likely Band 6 or 7–9) |
| 股票 | gǔpiào | HSK5 | หุ้น | not in HSK 3.0 Bands 1–5 (likely Band 6 or 7–9) |
| 鼓舞 | gǔwǔ | HSK5 | ให้กำลังใจ;ปลุกใจ | not in HSK 3.0 Bands 1–5 (likely Band 6 or 7–9) |
| 挂号 | guàhào | HSK5 | ลงทะเบียน (โรงพยาบาล/ไปรษณีย์) | not in HSK 3.0 Bands 1–5 (likely Band 6 or 7–9) |
| 乖 | guāi | HSK5 | เชื่อฟัง;ว่านอนสอนง่าย | not in HSK 3.0 Bands 1–5 (likely Band 6 or 7–9) |
| 拐弯 | guǎiwān | HSK5 | เลี้ยว;หักโค้ง | not in HSK 3.0 Bands 1–5 (likely Band 6 or 7–9) |
| 怪不得 | guàibude | HSK5 | มิน่า;ไม่แปลกเลย | not in HSK 3.0 Bands 1–5 (likely Band 6 or 7–9) |
| 管子 | guǎnzi | HSK5 | ท่อ;หลอด | not in HSK 3.0 Bands 1–5 (likely Band 6 or 7–9) |
| 光滑 | guānghuá | HSK5 | เรียบลื่น;เป็นมัน | not in HSK 3.0 Bands 1–5 (likely Band 6 or 7–9) |
| 归纳 | guīnà | HSK5 | สรุป;รวบยอด | not in HSK 3.0 Bands 1–5 (likely Band 6 or 7–9) |
| 规矩 | guīju | HSK5 | กฎระเบียบ;เรียบร้อย | not in HSK 3.0 Bands 1–5 (likely Band 6 or 7–9) |
| 柜台 | guìtái | HSK5 | เคาน์เตอร์ | not in HSK 3.0 Bands 1–5 (likely Band 6 or 7–9) |
| 国庆节 | guóqìngjié | HSK5 | วันชาติจีน (1 ตุลาคม) | not in HSK 3.0 Bands 1–5 (likely Band 6 or 7–9) |
| 国王 | guówáng | HSK5 | กษัตริย์ | not in HSK 3.0 Bands 1–5 (likely Band 6 or 7–9) |
| 过期 | guòqī | HSK5 | หมดอายุ;เกินกำหนด | not in HSK 3.0 Bands 1–5 (likely Band 6 or 7–9) |
| 哈 | hā | HSK5 | ฮ่า (เสียงหัวเราะ);เป่าลมออกปาก | not in HSK 3.0 Bands 1–5 (likely Band 6 or 7–9) |
| 豪华 | háohuá | HSK5 | หรูหรา | not in HSK 3.0 Bands 1–5 (likely Band 6 or 7–9) |
| 好客 | hàokè | HSK5 | ชอบต้อนรับแขก;มีน้ำใจต้อนรับ | not in HSK 3.0 Bands 1–5 (likely Band 6 or 7–9) |
| 合影 | héyǐng | HSK5 | ถ่ายรูปหมู่;ภาพถ่ายหมู่ | not in HSK 3.0 Bands 1–5 (likely Band 6 or 7–9) |
| 何必 | hébì | HSK5 | จำเป็นอะไร;ทำไมต้อง | not in HSK 3.0 Bands 1–5 (likely Band 6 or 7–9) |
| 何况 | hékuàng | HSK5 | ยิ่งไปกว่านั้น;นับประสาอะไร | not in HSK 3.0 Bands 1–5 (likely Band 6 or 7–9) |
| 核心 | héxīn | HSK5 | แกนกลาง;หัวใจสำคัญ | not in HSK 3.0 Bands 1–5 (likely Band 6 or 7–9) |
| 猴子 | hóuzi | HSK5 | ลิง | not in HSK 3.0 Bands 1–5 (likely Band 6 or 7–9) |
| 后背 | hòubèi | HSK5 | หลัง (ของร่างกาย) | not in HSK 3.0 Bands 1–5 (likely Band 6 or 7–9) |
| 胡说 | húshuō | HSK5 | พูดเหลวไหล | not in HSK 3.0 Bands 1–5 (likely Band 6 or 7–9) |
| 胡同 | hútòng | HSK5 | ซอย;ตรอก (ในปักกิ่ง) | not in HSK 3.0 Bands 1–5 (likely Band 6 or 7–9) |
| 壶 | hú | HSK5 | กา (ต้มน้ำ/ชงชา) | not in HSK 3.0 Bands 1–5 (likely Band 6 or 7–9) |
| 蝴蝶 | húdié | HSK5 | ผีเสื้อ | not in HSK 3.0 Bands 1–5 (likely Band 6 or 7–9) |
| 糊涂 | hútu | HSK5 | เลอะเลือน;งง | not in HSK 3.0 Bands 1–5 (likely Band 6 or 7–9) |
| 花生 | huāshēng | HSK5 | ถั่วลิสง | not in HSK 3.0 Bands 1–5 (likely Band 6 or 7–9) |
| 华裔 | huáyì | HSK5 | คนเชื้อสายจีน | not in HSK 3.0 Bands 1–5 (likely Band 6 or 7–9) |
| 化学 | huàxué | HSK5 | เคมี;ทางเคมี | not in HSK 3.0 Bands 1–5 (likely Band 6 or 7–9) |
| 怀孕 | huáiyùn | HSK5 | ตั้งครรภ์ | not in HSK 3.0 Bands 1–5 (likely Band 6 or 7–9) |
| 幻想 | huànxiǎng | HSK5 | เพ้อฝัน;จินตนาการ | not in HSK 3.0 Bands 1–5 (likely Band 6 or 7–9) |
| 慌张 | huāngzhāng | HSK5 | ลนลาน;ตื่นตระหนก | not in HSK 3.0 Bands 1–5 (likely Band 6 or 7–9) |
| 灰 | huī | HSK5 | สีเทา;ขี้เถ้า;ฝุ่น;ท้อแท้ | not in HSK 3.0 Bands 1–5 (likely Band 6 or 7–9) |
| 灰尘 | huīchén | HSK5 | ฝุ่น | not in HSK 3.0 Bands 1–5 (likely Band 6 or 7–9) |
| 灰心 | huīxīn | HSK5 | ท้อแท้;หมดกำลังใจ | not in HSK 3.0 Bands 1–5 (likely Band 6 or 7–9) |
| 挥 | huī | HSK5 | โบก;สะบัด;สั่งการ | not in HSK 3.0 Bands 1–5 (likely Band 6 or 7–9) |
| 婚姻 | hūnyīn | HSK5 | การแต่งงาน;การสมรส | not in HSK 3.0 Bands 1–5 (likely Band 6 or 7–9) |
| 活跃 | huóyuè | HSK5 | คึกคัก;กระตือรือร้น | not in HSK 3.0 Bands 1–5 (likely Band 6 or 7–9) |
| 急诊 | jízhěn | HSK5 | รักษาฉุกเฉิน | not in HSK 3.0 Bands 1–5 (likely Band 6 or 7–9) |
| 系领带 | jìlǐngdài | HSK5 | ผูกเน็คไท | not in HSK 3.0 Bands 1–5 (likely Band 6 or 7–9) |
| 寂寞 | jìmò | HSK5 | เงียบเหงา;อ้างว้าง | not in HSK 3.0 Bands 1–5 (likely Band 6 or 7–9) |
| 夹子 | jiāzi | HSK5 | ที่หนีบ;กิ๊บ | not in HSK 3.0 Bands 1–5 (likely Band 6 or 7–9) |
| 嘉宾 | jiābīn | HSK5 | แขกผู้มีเกียรติ | not in HSK 3.0 Bands 1–5 (likely Band 6 or 7–9) |
| 假设 | jiǎshè | HSK5 | สมมติ;สมมติฐาน | not in HSK 3.0 Bands 1–5 (likely Band 6 or 7–9) |
| 假装 | jiǎzhuāng | HSK5 | แสร้งทำเป็น | not in HSK 3.0 Bands 1–5 (likely Band 6 or 7–9) |
| 嫁 | jià | HSK5 | (หญิง) แต่งงานออกเรือน;โยนความผิด | not in HSK 3.0 Bands 1–5 (likely Band 6 or 7–9) |
| 肩膀 | jiānbǎng | HSK5 | ไหล่ | not in HSK 3.0 Bands 1–5 (likely Band 6 or 7–9) |
| 艰巨 | jiānjù | HSK5 | ยากลำบากและหนักหนา | not in HSK 3.0 Bands 1–5 (likely Band 6 or 7–9) |
| 兼职 | jiānzhí | HSK5 | ทำงานพิเศษ;ควบตำแหน่ง | not in HSK 3.0 Bands 1–5 (likely Band 6 or 7–9) |
| 捡 | jiǎn | HSK5 | เก็บ (ขึ้นมา), หยิบ | not in HSK 3.0 Bands 1–5 (likely Band 6 or 7–9) |
| 酱油 | jiàngyóu | HSK5 | ซีอิ๊ว, ซอสถั่วเหลือง | not in HSK 3.0 Bands 1–5 (likely Band 6 or 7–9) |
| 浇 | jiāo | HSK5 | รด (น้ำ), ราด | not in HSK 3.0 Bands 1–5 (likely Band 6 or 7–9) |
| 狡猾 | jiǎohuá | HSK5 | เจ้าเล่ห์, ฉลาดแกมโกง | not in HSK 3.0 Bands 1–5 (likely Band 6 or 7–9) |
| 结账 | jiézhàng | HSK5 | เช็กบิล, ชำระเงิน | not in HSK 3.0 Bands 1–5 (likely Band 6 or 7–9) |
| 戒指 | jièzhi | HSK5 | แหวน | not in HSK 3.0 Bands 1–5 (likely Band 6 or 7–9) |
| 借口 | jièkǒu | HSK5 | ข้ออ้าง, อ้างว่า | not in HSK 3.0 Bands 1–5 (likely Band 6 or 7–9) |
| 金属 | jīnshǔ | HSK5 | โลหะ | not in HSK 3.0 Bands 1–5 (likely Band 6 or 7–9) |
| 谨慎 | jǐnshèn | HSK5 | ระมัดระวัง, รอบคอบ | not in HSK 3.0 Bands 1–5 (likely Band 6 or 7–9) |
| 经商 | jīngshāng | HSK5 | ทำการค้า, ประกอบธุรกิจ | not in HSK 3.0 Bands 1–5 (likely Band 6 or 7–9) |
| 救护车 | jiùhùchē | HSK5 | รถพยาบาล | not in HSK 3.0 Bands 1–5 (likely Band 6 or 7–9) |
| 舅舅 | jiùjiu | HSK5 | ลุง/น้าชาย (พี่ชายหรือน้องชายของแม่) | not in HSK 3.0 Bands 1–5 (likely Band 6 or 7–9) |
| 桔子 | júzi | HSK5 | ส้ม (ส้มจีน) | not in HSK 3.0 Bands 1–5 (likely Band 6 or 7–9) |
| 捐 | juān | HSK5 | บริจาค | not in HSK 3.0 Bands 1–5 (likely Band 6 or 7–9) |
| 军事 | jūnshì | HSK5 | การทหาร | not in HSK 3.0 Bands 1–5 (likely Band 6 or 7–9) |
| 均匀 | jūnyún | HSK5 | สม่ำเสมอ, เท่า ๆ กัน | not in HSK 3.0 Bands 1–5 (likely Band 6 or 7–9) |
| 卡车 | kǎchē | HSK5 | รถบรรทุก | not in HSK 3.0 Bands 1–5 (likely Band 6 or 7–9) |
| 砍 | kǎn | HSK5 | ฟัน, โค่น | not in HSK 3.0 Bands 1–5 (likely Band 6 or 7–9) |
| 刻苦 | kèkǔ | HSK5 | อดทนขยันขันแข็ง | not in HSK 3.0 Bands 1–5 (likely Band 6 or 7–9) |
| 空闲 | kòngxián | HSK5 | ว่าง, เวลาว่าง | not in HSK 3.0 Bands 1–5 (likely Band 6 or 7–9) |
| 口味 | kǒuwèi | HSK5 | รสชาติ, รสนิยมการกิน | not in HSK 3.0 Bands 1–5 (likely Band 6 or 7–9) |
| 夸 | kuā | HSK5 | ชม, คุยโวโอ้อวด | not in HSK 3.0 Bands 1–5 (likely Band 6 or 7–9) |
| 夸张 | kuāzhāng | HSK5 | เกินจริง, พูดเกินเลย | not in HSK 3.0 Bands 1–5 (likely Band 6 or 7–9) |
| 昆虫 | kūnchóng | HSK5 | แมลง | not in HSK 3.0 Bands 1–5 (likely Band 6 or 7–9) |
| 辣椒 | làjiāo | HSK5 | พริก | not in HSK 3.0 Bands 1–5 (likely Band 6 or 7–9) |
| 拦 | lán | HSK5 | ขวาง, กั้น, เรียก (รถ) | not in HSK 3.0 Bands 1–5 (likely Band 6 or 7–9) |
| 劳驾 | láojià | HSK5 | ขอโทษนะ, รบกวนหน่อย | not in HSK 3.0 Bands 1–5 (likely Band 6 or 7–9) |
| 老鼠 | lǎoshǔ | HSK5 | หนู | not in HSK 3.0 Bands 1–5 (likely Band 6 or 7–9) |
| 姥姥 | lǎolao | HSK5 | ยาย (แม่ของแม่) | not in HSK 3.0 Bands 1–5 (likely Band 6 or 7–9) |
| 雷 | léi | HSK5 | ฟ้าร้อง, ระเบิด (ทุ่นระเบิด) | not in HSK 3.0 Bands 1–5 (likely Band 6 or 7–9) |
| 冷淡 | lěngdàn | HSK5 | เฉยเมย, เย็นชา | not in HSK 3.0 Bands 1–5 (likely Band 6 or 7–9) |
| 灵活 | línghuó | HSK5 | ยืดหยุ่น, คล่องแคล่ว | not in HSK 3.0 Bands 1–5 (likely Band 6 or 7–9) |
| 零件 | língjiàn | HSK5 | ชิ้นส่วน, อะไหล่ | not in HSK 3.0 Bands 1–5 (likely Band 6 or 7–9) |
| 领域 | lǐngyù | HSK5 | แวดวง, ด้าน (วิชาการ) | not in HSK 3.0 Bands 1–5 (likely Band 6 or 7–9) |
| 浏览 | liúlǎn | HSK5 | เรียกดูผ่าน ๆ, เบราว์ส | not in HSK 3.0 Bands 1–5 (likely Band 6 or 7–9) |
| 流泪 | liúlèi | HSK5 | หลั่งน้ำตา, น้ำตาไหล | not in HSK 3.0 Bands 1–5 (likely Band 6 or 7–9) |
| 轮流 | lúnliú | HSK5 | ผลัดกัน, สลับเปลี่ยนกัน | not in HSK 3.0 Bands 1–5 (likely Band 6 or 7–9) |
| 麦克风 | màikèfēng | HSK5 | ไมโครโฟน | not in HSK 3.0 Bands 1–5 (likely Band 6 or 7–9) |
| 馒头 | mántou | HSK5 | หมั่นโถว (ซาลาเปาไม่มีไส้) | not in HSK 3.0 Bands 1–5 (likely Band 6 or 7–9) |
| 冒险 | màoxiǎn | HSK5 | เสี่ยง ผจญภัย | not in HSK 3.0 Bands 1–5 (likely Band 6 or 7–9) |
| 眉毛 | méimao | HSK5 | คิ้ว | not in HSK 3.0 Bands 1–5 (likely Band 6 or 7–9) |
| 煤炭 | méitàn | HSK5 | ถ่านหิน | not in HSK 3.0 Bands 1–5 (likely Band 6 or 7–9) |
| 魅力 | mèilì | HSK5 | เสน่ห์ | not in HSK 3.0 Bands 1–5 (likely Band 6 or 7–9) |
| 蜜蜂 | mìfēng | HSK5 | ผึ้ง | not in HSK 3.0 Bands 1–5 (likely Band 6 or 7–9) |
| 苗条 | miáotiao | HSK5 | เพรียวบาง อรชร | not in HSK 3.0 Bands 1–5 (likely Band 6 or 7–9) |
| 名牌 | míngpái | HSK5 | แบรนด์ดัง | not in HSK 3.0 Bands 1–5 (likely Band 6 or 7–9) |
| 名胜古迹 | míngshènggǔjì | HSK5 | แหล่งท่องเที่ยวและโบราณสถานชื่อดัง | not in HSK 3.0 Bands 1–5 (likely Band 6 or 7–9) |
| 模特 | mótè | HSK5 | นางแบบ นายแบบ | not in HSK 3.0 Bands 1–5 (likely Band 6 or 7–9) |
| 摩托车 | mótuōchē | HSK5 | มอเตอร์ไซค์ | not in HSK 3.0 Bands 1–5 (likely Band 6 or 7–9) |
| 陌生 | mòshēng | HSK5 | แปลกหน้า ไม่คุ้นเคย | not in HSK 3.0 Bands 1–5 (likely Band 6 or 7–9) |
| 目录 | mùlù | HSK5 | สารบัญ รายการ | not in HSK 3.0 Bands 1–5 (likely Band 6 or 7–9) |
| 难怪 | nánguài | HSK5 | มิน่าล่ะ ไม่แปลกเลย | not in HSK 3.0 Bands 1–5 (likely Band 6 or 7–9) |
| 嫩 | nèn | HSK5 | อ่อน นุ่ม | not in HSK 3.0 Bands 1–5 (likely Band 6 or 7–9) |
| 能源 | néngyuán | HSK5 | พลังงาน แหล่งพลังงาน | not in HSK 3.0 Bands 1–5 (likely Band 6 or 7–9) |
| 嗯 | ńg | HSK5 | เอ๊ะ หืม | not in HSK 3.0 Bands 1–5 (likely Band 6 or 7–9) |
| 宁可 | nìngkě | HSK5 | ยอม...ดีกว่า | not in HSK 3.0 Bands 1–5 (likely Band 6 or 7–9) |
| 欧洲 | ōuzhōu | HSK5 | ยุโรป | not in HSK 3.0 Bands 1–5 (likely Band 6 or 7–9) |
| 盼望 | pànwàng | HSK5 | ตั้งตารอ หวังว่า | not in HSK 3.0 Bands 1–5 (likely Band 6 or 7–9) |
| 佩服 | pèifú | HSK5 | ชื่นชม นับถือ | not in HSK 3.0 Bands 1–5 (likely Band 6 or 7–9) |
| 疲劳 | píláo | HSK5 | เหนื่อยล้า | not in HSK 3.0 Bands 1–5 (likely Band 6 or 7–9) |
| 飘 | piāo | HSK5 | ลอย ปลิว | not in HSK 3.0 Bands 1–5 (likely Band 6 or 7–9) |
| 拼音 | pīnyīn | HSK5 | พินอิน | not in HSK 3.0 Bands 1–5 (likely Band 6 or 7–9) |
| 平衡 | pínghéng | HSK5 | สมดุล | not in HSK 3.0 Bands 1–5 (likely Band 6 or 7–9) |
| 奇迹 | qíjì | HSK5 | ปาฏิหาริย์ สิ่งมหัศจรรย์ | not in HSK 3.0 Bands 1–5 (likely Band 6 or 7–9) |
| 气氛 | qìfēn | HSK5 | บรรยากาศ | not in HSK 3.0 Bands 1–5 (likely Band 6 or 7–9) |
| 谦虚 | qiānxū | HSK5 | ถ่อมตัว | not in HSK 3.0 Bands 1–5 (likely Band 6 or 7–9) |
| 巧妙 | qiǎomiào | HSK5 | แยบยล ชาญฉลาด | not in HSK 3.0 Bands 1–5 (likely Band 6 or 7–9) |
| 轻视 | qīngshì | HSK5 | ดูถูก ประมาท | not in HSK 3.0 Bands 1–5 (likely Band 6 or 7–9) |
| 清淡 | qīngdàn | HSK5 | รสอ่อน ไม่มัน จืด | not in HSK 3.0 Bands 1–5 (likely Band 6 or 7–9) |
| 情绪 | qíngxù | HSK5 | อารมณ์ | not in HSK 3.0 Bands 1–5 (likely Band 6 or 7–9) |
| 娶 | qǔ | HSK5 | แต่งงานกับผู้หญิง รับภรรยา | not in HSK 3.0 Bands 1–5 (likely Band 6 or 7–9) |
| 权力 | quánlì | HSK5 | อำนาจ | not in HSK 3.0 Bands 1–5 (likely Band 6 or 7–9) |
| 人事 | rénshì | HSK5 | งานบุคคล เรื่องของมนุษย์ | not in HSK 3.0 Bands 1–5 (likely Band 6 or 7–9) |
| 日程 | rìchéng | HSK5 | กำหนดการ ตารางงาน | not in HSK 3.0 Bands 1–5 (likely Band 6 or 7–9) |
| 日用品 | rìyòngpǐn | HSK5 | ของใช้ประจำวัน | not in HSK 3.0 Bands 1–5 (likely Band 6 or 7–9) |
| 嗓子 | sǎngzi | HSK5 | ลำคอ; เสียงร้อง | not in HSK 3.0 Bands 1–5 (likely Band 6 or 7–9) |
| 沙滩 | shātān | HSK5 | หาดทราย | not in HSK 3.0 Bands 1–5 (likely Band 6 or 7–9) |
| 删除 | shānchú | HSK5 | ลบทิ้ง ตัดออก | not in HSK 3.0 Bands 1–5 (likely Band 6 or 7–9) |
| 上当 | shàngdàng | HSK5 | ถูกหลอก หลงกล | not in HSK 3.0 Bands 1–5 (likely Band 6 or 7–9) |
| 声调 | shēngdiào | HSK5 | วรรณยุกต์ น้ำเสียง | not in HSK 3.0 Bands 1–5 (likely Band 6 or 7–9) |
| 绳子 | shéngzi | HSK5 | เชือก | not in HSK 3.0 Bands 1–5 (likely Band 6 or 7–9) |
| 省略 | shěnglüè | HSK5 | ละไว้ ตัดออก | not in HSK 3.0 Bands 1–5 (likely Band 6 or 7–9) |
| 失眠 | shīmián | HSK5 | นอนไม่หลับ | not in HSK 3.0 Bands 1–5 (likely Band 6 or 7–9) |
| 狮子 | shīzi | HSK5 | สิงโต | not in HSK 3.0 Bands 1–5 (likely Band 6 or 7–9) |
| 湿润 | shīrùn | HSK5 | ชื้น ชุ่มชื้น | not in HSK 3.0 Bands 1–5 (likely Band 6 or 7–9) |
| 时差 | shíchā | HSK5 | ความต่างของเวลา (เขตเวลา) | not in HSK 3.0 Bands 1–5 (likely Band 6 or 7–9) |
| 时髦 | shímáo | HSK5 | ทันสมัย เก๋ไก๋ | not in HSK 3.0 Bands 1–5 (likely Band 6 or 7–9) |
| 时期 | shíqī | HSK5 | ช่วงเวลา ยุค | not in HSK 3.0 Bands 1–5 (likely Band 6 or 7–9) |
| 时尚 | shíshàng | HSK5 | แฟชั่น ทันสมัย | not in HSK 3.0 Bands 1–5 (likely Band 6 or 7–9) |
| 实话 | shíhuà | HSK5 | ความจริง (คำพูดตามจริง) | not in HSK 3.0 Bands 1–5 (likely Band 6 or 7–9) |
| 实践 | shíjiàn | HSK5 | การปฏิบัติจริง; ลงมือทำ | not in HSK 3.0 Bands 1–5 (likely Band 6 or 7–9) |
| 使劲儿 | shǐjìnr | HSK5 | ออกแรงสุดกำลัง | not in HSK 3.0 Bands 1–5 (likely Band 6 or 7–9) |
| 收据 | shōujù | HSK5 | ใบเสร็จ | not in HSK 3.0 Bands 1–5 (likely Band 6 or 7–9) |
| 寿命 | shòumìng | HSK5 | อายุขัย อายุการใช้งาน | not in HSK 3.0 Bands 1–5 (likely Band 6 or 7–9) |
| 梳子 | shūzi | HSK5 | หวี | not in HSK 3.0 Bands 1–5 (likely Band 6 or 7–9) |
| 甩 | shuǎi | HSK5 | เหวี่ยง ทิ้ง สะบัด | not in HSK 3.0 Bands 1–5 (likely Band 6 or 7–9) |
| 税 | shuì | HSK5 | ภาษี | not in HSK 3.0 Bands 1–5 (likely Band 6 or 7–9) |
| 丝绸 | sīchóu | HSK5 | ผ้าไหม | not in HSK 3.0 Bands 1–5 (likely Band 6 or 7–9) |
| 丝毫 | sīháo | HSK5 | แม้แต่นิดเดียว | not in HSK 3.0 Bands 1–5 (likely Band 6 or 7–9) |
| 撕 | sī | HSK5 | ฉีก | not in HSK 3.0 Bands 1–5 (likely Band 6 or 7–9) |
| 随身 | suíshēn | HSK5 | ติดตัว พกติดตัว | not in HSK 3.0 Bands 1–5 (likely Band 6 or 7–9) |
| 太极拳 | tàijíquán | HSK5 | ไท่จี๋ฉวน (มวยไท้เก๊ก) | not in HSK 3.0 Bands 1–5 (likely Band 6 or 7–9) |
| 坦率 | tǎnshuài | HSK5 | ตรงไปตรงมา เปิดเผย | not in HSK 3.0 Bands 1–5 (likely Band 6 or 7–9) |
| 烫 | tàng | HSK5 | ลวก ร้อนจัด; ดัด (ผม) | not in HSK 3.0 Bands 1–5 (likely Band 6 or 7–9) |
| 逃避 | táobì | HSK5 | หลีกเลี่ยง หนีความรับผิดชอบ | not in HSK 3.0 Bands 1–5 (likely Band 6 or 7–9) |
| 淘气 | táoqì | HSK5 | ซุกซน | not in HSK 3.0 Bands 1–5 (likely Band 6 or 7–9) |
| 讨价还价 | tǎojiàhuánjià | HSK5 | ต่อรองราคา | not in HSK 3.0 Bands 1–5 (likely Band 6 or 7–9) |
| 疼爱 | téng'ài | HSK5 | รักใคร่เอ็นดู | not in HSK 3.0 Bands 1–5 (likely Band 6 or 7–9) |
| 提纲 | tígāng | HSK5 | โครงร่าง เค้าโครง | not in HSK 3.0 Bands 1–5 (likely Band 6 or 7–9) |
| 体贴 | tǐtiē | HSK5 | เอาใจใส่ ห่วงใย | not in HSK 3.0 Bands 1–5 (likely Band 6 or 7–9) |
| 兔子 | tùzi | HSK5 | กระต่าย | not in HSK 3.0 Bands 1–5 (likely Band 6 or 7–9) |
| 推辞 | tuīcí | HSK5 | ปฏิเสธ, บอกปัด | not in HSK 3.0 Bands 1–5 (likely Band 6 or 7–9) |
| 推荐 | tuījiàn | HSK5 | แนะนำ | not in HSK 3.0 Bands 1–5 (likely Band 6 or 7–9) |
| 退步 | tuìbù | HSK5 | ถดถอย, แย่ลงกว่าเดิม | not in HSK 3.0 Bands 1–5 (likely Band 6 or 7–9) |
| 歪 | wāi | HSK5 | เอียง, ไม่ตรง, เบี้ยว | not in HSK 3.0 Bands 1–5 (likely Band 6 or 7–9) |
| 外公 | wàigōng | HSK5 | ตา (พ่อของแม่) | not in HSK 3.0 Bands 1–5 (likely Band 6 or 7–9) |
| 王子 | wángzǐ | HSK5 | เจ้าชาย | not in HSK 3.0 Bands 1–5 (likely Band 6 or 7–9) |
| 往返 | wǎngfǎn | HSK5 | ไปกลับ, ไปๆ มาๆ | not in HSK 3.0 Bands 1–5 (likely Band 6 or 7–9) |
| 威胁 | wēixié | HSK5 | ข่มขู่, คุกคาม | not in HSK 3.0 Bands 1–5 (likely Band 6 or 7–9) |
| 委屈 | wěiqu | HSK5 | รู้สึกคับข้องใจ, น้อยใจ | not in HSK 3.0 Bands 1–5 (likely Band 6 or 7–9) |
| 胃口 | wèikǒu | HSK5 | ความอยากอาหาร, รสนิยม | not in HSK 3.0 Bands 1–5 (likely Band 6 or 7–9) |
| 温柔 | wēnróu | HSK5 | อ่อนโยน | not in HSK 3.0 Bands 1–5 (likely Band 6 or 7–9) |
| 文具 | wénjù | HSK5 | เครื่องเขียน | not in HSK 3.0 Bands 1–5 (likely Band 6 or 7–9) |
| 吻 | wěn | HSK5 | จูบ | not in HSK 3.0 Bands 1–5 (likely Band 6 or 7–9) |
| 勿 | wù | HSK5 | อย่า | not in HSK 3.0 Bands 1–5 (likely Band 6 or 7–9) |
| 物理 | wùlǐ | HSK5 | ฟิสิกส์ | not in HSK 3.0 Bands 1–5 (likely Band 6 or 7–9) |
| 雾 | wù | HSK5 | หมอก | not in HSK 3.0 Bands 1–5 (likely Band 6 or 7–9) |
| 吸取 | xīqǔ | HSK5 | ดูดซึม, รับเอา (บทเรียน) | not in HSK 3.0 Bands 1–5 (likely Band 6 or 7–9) |
| 瞎 | xiā | HSK5 | ตาบอด, มั่ว, ส่งเดชไร้เหตุผล | not in HSK 3.0 Bands 1–5 (likely Band 6 or 7–9) |
| 夏令营 | xiàlìngyíng | HSK5 | ค่ายฤดูร้อน | not in HSK 3.0 Bands 1–5 (likely Band 6 or 7–9) |
| 相对 | xiāngduì | HSK5 | ค่อนข้าง, สัมพัทธ์, ตรงข้ามกัน | not in HSK 3.0 Bands 1–5 (likely Band 6 or 7–9) |
| 项链 | xiàngliàn | HSK5 | สร้อยคอ | not in HSK 3.0 Bands 1–5 (likely Band 6 or 7–9) |
| 象棋 | xiàngqí | HSK5 | หมากรุกจีน | not in HSK 3.0 Bands 1–5 (likely Band 6 or 7–9) |
| 小麦 | xiǎomài | HSK5 | ข้าวสาลี | not in HSK 3.0 Bands 1–5 (likely Band 6 or 7–9) |
| 小气 | xiǎoqì | HSK5 | ขี้เหนียว | not in HSK 3.0 Bands 1–5 (likely Band 6 or 7–9) |
| 孝顺 | xiàoshùn | HSK5 | กตัญญูต่อพ่อแม่ | not in HSK 3.0 Bands 1–5 (likely Band 6 or 7–9) |
| 心脏 | xīnzàng | HSK5 | หัวใจ (อวัยวะ) | not in HSK 3.0 Bands 1–5 (likely Band 6 or 7–9) |
| 幸亏 | xìngkuī | HSK5 | โชคดีที่ | not in HSK 3.0 Bands 1–5 (likely Band 6 or 7–9) |
| 胸 | xiōng | HSK5 | หน้าอก, ใจ | not in HSK 3.0 Bands 1–5 (likely Band 6 or 7–9) |
| 叙述 | xùshù | HSK5 | เล่า, บรรยาย | not in HSK 3.0 Bands 1–5 (likely Band 6 or 7–9) |
| 学历 | xuélì | HSK5 | วุฒิการศึกษา | not in HSK 3.0 Bands 1–5 (likely Band 6 or 7–9) |
| 牙齿 | yáchǐ | HSK5 | ฟัน | not in HSK 3.0 Bands 1–5 (likely Band 6 or 7–9) |
| 宴会 | yànhuì | HSK5 | งานเลี้ยง | not in HSK 3.0 Bands 1–5 (likely Band 6 or 7–9) |
| 痒 | yǎng | HSK5 | คัน | not in HSK 3.0 Bands 1–5 (likely Band 6 or 7–9) |
| 样式 | yàngshì | HSK5 | แบบ, รูปแบบ | not in HSK 3.0 Bands 1–5 (likely Band 6 or 7–9) |
| 要不 | yàobù | HSK5 | ไม่เช่นนั้น, หรือไม่ก็ | not in HSK 3.0 Bands 1–5 (likely Band 6 or 7–9) |
| 遗憾 | yíhàn | HSK5 | น่าเสียดาย เสียใจ | not in HSK 3.0 Bands 1–5 (likely Band 6 or 7–9) |
| 因素 | yīnsù | HSK5 | ปัจจัย องค์ประกอบ | not in HSK 3.0 Bands 1–5 (likely Band 6 or 7–9) |
| 英俊 | yīngjùn | HSK5 | หล่อเหลา | not in HSK 3.0 Bands 1–5 (likely Band 6 or 7–9) |
| 英雄 | yīngxióng | HSK5 | วีรบุรุษ | not in HSK 3.0 Bands 1–5 (likely Band 6 or 7–9) |
| 应付 | yìngfu | HSK5 | รับมือ จัดการ พอผ่านไปได้ | not in HSK 3.0 Bands 1–5 (likely Band 6 or 7–9) |
| 拥挤 | yōngjǐ | HSK5 | แออัด | not in HSK 3.0 Bands 1–5 (likely Band 6 or 7–9) |
| 用功 | yònggōng | HSK5 | ขยันเรียน | not in HSK 3.0 Bands 1–5 (likely Band 6 or 7–9) |
| 悠久 | yōujiǔ | HSK5 | ยาวนาน (ประวัติศาสตร์ ประเพณี) | not in HSK 3.0 Bands 1–5 (likely Band 6 or 7–9) |
| 油炸 | yóuzhá | HSK5 | ทอด (ในน้ำมันมาก) | not in HSK 3.0 Bands 1–5 (likely Band 6 or 7–9) |
| 游览 | yóulǎn | HSK5 | เที่ยวชม ท่องเที่ยว | not in HSK 3.0 Bands 1–5 (likely Band 6 or 7–9) |
| 娱乐 | yúlè | HSK5 | ความบันเทิง ความสนุกสนาน | not in HSK 3.0 Bands 1–5 (likely Band 6 or 7–9) |
| 与其 | yǔqí | HSK5 | แทนที่จะ | not in HSK 3.0 Bands 1–5 (likely Band 6 or 7–9) |
| 语气 | yǔqì | HSK5 | น้ำเสียง ท่วงทำนองการพูด | not in HSK 3.0 Bands 1–5 (likely Band 6 or 7–9) |
| 乐器 | yuèqì | HSK5 | เครื่องดนตรี | not in HSK 3.0 Bands 1–5 (likely Band 6 or 7–9) |
| 晕 | yūn | HSK5 | เวียนหัว เป็นลม | not in HSK 3.0 Bands 1–5 (likely Band 6 or 7–9) |
| 赞美 | zànměi | HSK5 | ชื่นชม สรรเสริญ | not in HSK 3.0 Bands 1–5 (likely Band 6 or 7–9) |
| 则 | zé | HSK5 | แต่ (ขัดแย้ง) ก็ ส่วน | not in HSK 3.0 Bands 1–5 (likely Band 6 or 7–9) |
| 责备 | zébèi | HSK5 | ตำหนิ | not in HSK 3.0 Bands 1–5 (likely Band 6 or 7–9) |
| 窄 | zhǎi | HSK5 | แคบ | not in HSK 3.0 Bands 1–5 (likely Band 6 or 7–9) |
| 粘贴 | zhāntiē | HSK5 | แปะ ติด (กาว) วาง | not in HSK 3.0 Bands 1–5 (likely Band 6 or 7–9) |
| 长辈 | zhǎngbèi | HSK5 | ผู้ใหญ่ ผู้อาวุโส | not in HSK 3.0 Bands 1–5 (likely Band 6 or 7–9) |
| 账户 | zhànghù | HSK5 | บัญชี (ธนาคาร) | not in HSK 3.0 Bands 1–5 (likely Band 6 or 7–9) |
| 招待 | zhāodài | HSK5 | ต้อนรับ เลี้ยงรับรอง | not in HSK 3.0 Bands 1–5 (likely Band 6 or 7–9) |
| 着凉 | zháoliáng | HSK5 | เป็นหวัดเพราะเย็น ไม่สบายเพราะอากาศหนาว | not in HSK 3.0 Bands 1–5 (likely Band 6 or 7–9) |
| 照常 | zhàocháng | HSK5 | ตามปกติ | not in HSK 3.0 Bands 1–5 (likely Band 6 or 7–9) |
| 哲学 | zhéxué | HSK5 | ปรัชญา | not in HSK 3.0 Bands 1–5 (likely Band 6 or 7–9) |
| 睁 | zhēng | HSK5 | ลืมตา | not in HSK 3.0 Bands 1–5 (likely Band 6 or 7–9) |
| 支票 | zhīpiào | HSK5 | เช็ค | not in HSK 3.0 Bands 1–5 (likely Band 6 or 7–9) |
| 执照 | zhízhào | HSK5 | ใบอนุญาต | not in HSK 3.0 Bands 1–5 (likely Band 6 or 7–9) |
| 至于 | zhìyú | HSK5 | ส่วน...นั้น (เปลี่ยนเรื่อง) ถึงขั้น | not in HSK 3.0 Bands 1–5 (likely Band 6 or 7–9) |
| 秩序 | zhìxù | HSK5 | ความเป็นระเบียบ ระเบียบ | not in HSK 3.0 Bands 1–5 (likely Band 6 or 7–9) |
| 智慧 | zhìhuì | HSK5 | ปัญญา สติปัญญา | not in HSK 3.0 Bands 1–5 (likely Band 6 or 7–9) |
| 中旬 | zhōngxún | HSK5 | ช่วงกลางเดือน (วันที่ 11-20) | not in HSK 3.0 Bands 1–5 (likely Band 6 or 7–9) |
| 周到 | zhōudào | HSK5 | รอบคอบ ทั่วถึง | not in HSK 3.0 Bands 1–5 (likely Band 6 or 7–9) |
| 煮 | zhǔ | HSK5 | ต้ม | not in HSK 3.0 Bands 1–5 (likely Band 6 or 7–9) |
| 咨询 | zīxún | HSK5 | ปรึกษา ขอคำแนะนำ | not in HSK 3.0 Bands 1–5 (likely Band 6 or 7–9) |
| 姿势 | zīshì | HSK5 | ท่าทาง ท่วงท่า | not in HSK 3.0 Bands 1–5 (likely Band 6 or 7–9) |
| 自私 | zìsī | HSK5 | เห็นแก่ตัว | not in HSK 3.0 Bands 1–5 (likely Band 6 or 7–9) |
| 字幕 | zìmù | HSK5 | คำบรรยายใต้ภาพ | not in HSK 3.0 Bands 1–5 (likely Band 6 or 7–9) |

### Not in Band 5 but present in Bands 1–4 (comparison A only) (778)

These HSK 2.0 Level 5 words were moved to a lower band in HSK 3.0.

| Chinese | Pinyin | Existing source | Existing meaning | Notes |
|---|---|---|---|---|
| 爱护 | àihù | HSK5 | ทะนุถนอม ดูแลปกป้อง | in HSK 3.0 band 4 |
| 爱心 | àixīn | HSK5 | น้ำใจ ความเมตตา | in HSK 3.0 band 3 |
| 安装 | ānzhuāng | HSK5 | ติดตั้ง | in HSK 3.0 band 3 |
| 暗 | àn | HSK5 | มืด | in HSK 3.0 band 4 |
| 把握 | bǎwò | HSK5 | ความมั่นใจ / ยึดถือไว้ | in HSK 3.0 band 3 |
| 摆 | bǎi | HSK5 | วาง จัดวาง | in HSK 3.0 band 4 |
| 办理 | bànlǐ | HSK5 | ดำเนินการ จัดการ | in HSK 3.0 band 3 |
| 包裹 | bāoguǒ | HSK5 | พัสดุ / ห่อ | in HSK 3.0 band 4 |
| 包含 | bāohán | HSK5 | รวมไว้ มีอยู่ภายใน | in HSK 3.0 band 4 |
| 包括 | bāokuò | HSK5 | รวมถึง | in HSK 3.0 band 4 |
| 薄 | báo | HSK5 | บาง | in HSK 3.0 band 4 |
| 宝贝 | bǎobèi | HSK5 | ของล้ำค่า / ที่รัก | in HSK 3.0 band 4 |
| 宝贵 | bǎoguì | HSK5 | ล้ำค่า | in HSK 3.0 band 4 |
| 保持 | bǎochí | HSK5 | รักษาไว้ (สภาพ) ให้คงอยู่ | in HSK 3.0 band 3 |
| 保存 | bǎocún | HSK5 | เก็บรักษา | in HSK 3.0 band 3 |
| 保留 | bǎoliú | HSK5 | สงวนไว้ เก็บไว้ | in HSK 3.0 band 3 |
| 保险 | bǎoxiǎn | HSK5 | ประกัน / ปลอดภัย | in HSK 3.0 band 3 |
| 报到 | bàodào | HSK5 | รายงานตัว | in HSK 3.0 band 3 |
| 报道 | bàodào | HSK5 | รายงานข่าว | in HSK 3.0 band 3 |
| 报告 | bàogào | HSK5 | รายงาน | in HSK 3.0 band 3 |
| 背 | bēi | HSK5 | แบก / รับภาระ | in HSK 3.0 band 2 |
| 背景 | bèijǐng | HSK5 | ฉากหลัง | in HSK 3.0 band 4 |
| 被子 | bèizi | HSK5 | ผ้าห่ม | in HSK 3.0 band 3 |
| 本科 | běnkē | HSK5 | ปริญญาตรี | in HSK 3.0 band 4 |
| 本领 | běnlǐng | HSK5 | ความสามารถ ฝีมือ | in HSK 3.0 band 3 |
| 比例 | bǐlì | HSK5 | สัดส่วน | in HSK 3.0 band 3 |
| 必然 | bìrán | HSK5 | หลีกเลี่ยงไม่ได้ แน่นอน | in HSK 3.0 band 3 |
| 必要 | bìyào | HSK5 | จำเป็น | in HSK 3.0 band 3 |
| 避免 | bìmiǎn | HSK5 | หลีกเลี่ยง | in HSK 3.0 band 4 |
| 辩论 | biànlùn | HSK5 | โต้วาที อภิปราย | in HSK 3.0 band 4 |
| 标志 | biāozhì | HSK5 | เครื่องหมาย สัญลักษณ์ | in HSK 3.0 band 4 |
| 表达 | biǎodá | HSK5 | แสดงออก สื่อความ | in HSK 3.0 band 3 |
| 表面 | biǎomiàn | HSK5 | พื้นผิว ภายนอก | in HSK 3.0 band 3 |
| 表明 | biǎomíng | HSK5 | แสดงให้เห็น ชี้ชัด | in HSK 3.0 band 3 |
| 表情 | biǎoqíng | HSK5 | สีหน้า การแสดงออก | in HSK 3.0 band 4 |
| 表现 | biǎoxiàn | HSK5 | แสดงออก / พฤติกรรม | in HSK 3.0 band 3 |
| 播放 | bōfàng | HSK5 | ออกอากาศ เปิด (เสียง/ภาพ) | in HSK 3.0 band 3 |
| 补充 | bǔchōng | HSK5 | เสริม เพิ่มเติม | in HSK 3.0 band 3 |
| 不安 | bù'ān | HSK5 | ไม่สบายใจ | in HSK 3.0 band 3 |
| 不断 | bùduàn | HSK5 | ไม่หยุด ต่อเนื่อง | in HSK 3.0 band 3 |
| 不然 | bùrán | HSK5 | ไม่อย่างนั้น / มิฉะนั้น | in HSK 3.0 band 4 |
| 不如 | bùrú | HSK5 | สู้...ไม่ได้ / ...ดีกว่า | in HSK 3.0 band 2 |
| 不要紧 | búyàojǐn | HSK5 | ไม่เป็นไร ไม่สำคัญ | in HSK 3.0 band 4 |
| 布 | bù | HSK5 | ผ้า / ประกาศ | in HSK 3.0 band 3 |
| 部门 | bùmén | HSK5 | แผนก ฝ่าย | in HSK 3.0 band 3 |
| 财产 | cáichǎn | HSK5 | ทรัพย์สิน | in HSK 3.0 band 4 |
| 采访 | cǎifǎng | HSK5 | สัมภาษณ์ / หาข่าว | in HSK 3.0 band 4 |
| 采取 | cǎiqǔ | HSK5 | ใช้ ดำเนิน (มาตรการ) | in HSK 3.0 band 3 |
| 参考 | cānkǎo | HSK5 | อ้างอิง ค้นคว้าประกอบ | in HSK 3.0 band 4 |
| 参与 | cānyù | HSK5 | เข้าร่วม มีส่วนร่วม | in HSK 3.0 band 4 |
| 操场 | cāochǎng | HSK5 | สนามกีฬา สนามเด็กเล่น | in HSK 3.0 band 4 |
| 曾经 | céngjīng | HSK5 | เคย | in HSK 3.0 band 3 |
| 产品 | chǎnpǐn | HSK5 | ผลิตภัณฑ์ | in HSK 3.0 band 4 |
| 产生 | chǎnshēng | HSK5 | ก่อให้เกิด เกิดขึ้น | in HSK 3.0 band 3 |
| 长途 | chángtú | HSK5 | ระยะไกล | in HSK 3.0 band 4 |
| 常识 | chángshí | HSK5 | ความรู้ทั่วไป สามัญสำนึก | in HSK 3.0 band 4 |
| 抄 | chāo | HSK5 | คัดลอก | in HSK 3.0 band 4 |
| 超级 | chāojí | HSK5 | ซูเปอร์ ยิ่งยวด | in HSK 3.0 band 3 |
| 朝 | cháo | HSK5 | หันไปทาง / ราชวงศ์ | in HSK 3.0 band 3 |
| 潮湿 | cháoshī | HSK5 | เปียกชื้น | in HSK 3.0 band 4 |
| 吵 | chǎo | HSK5 | ทะเลาะ / เสียงดัง | in HSK 3.0 band 3 |
| 吵架 | chǎojià | HSK5 | ทะเลาะกัน | in HSK 3.0 band 3 |
| 彻底 | chèdǐ | HSK5 | ถึงที่สุด ทั้งหมด | in HSK 3.0 band 4 |
| 沉默 | chénmò | HSK5 | เงียบ ไม่พูด | in HSK 3.0 band 4 |
| 称赞 | chēngzàn | HSK5 | ชมเชย ยกย่อง | in HSK 3.0 band 4 |
| 成果 | chéngguǒ | HSK5 | ผลสำเร็จ ผลงาน | in HSK 3.0 band 3 |
| 成就 | chéngjiù | HSK5 | ความสำเร็จ ผลงาน | in HSK 3.0 band 3 |
| 成立 | chénglì | HSK5 | ก่อตั้ง / ฟังขึ้น | in HSK 3.0 band 3 |
| 成人 | chéngrén | HSK5 | ผู้ใหญ่ | in HSK 3.0 band 4 |
| 成熟 | chéngshú | HSK5 | เติบโต สุกงอม | in HSK 3.0 band 3 |
| 成长 | chéngzhǎng | HSK5 | เติบโต | in HSK 3.0 band 3 |
| 承担 | chéngdān | HSK5 | รับภาระ รับผิดชอบ | in HSK 3.0 band 4 |
| 承认 | chéngrèn | HSK5 | ยอมรับ | in HSK 3.0 band 4 |
| 承受 | chéngshòu | HSK5 | รับ ทนรับ | in HSK 3.0 band 4 |
| 程度 | chéngdù | HSK5 | ระดับ | in HSK 3.0 band 3 |
| 程序 | chéngxù | HSK5 | ขั้นตอน / โปรแกรม | in HSK 3.0 band 4 |
| 持续 | chíxù | HSK5 | ต่อเนื่อง | in HSK 3.0 band 3 |
| 尺子 | chǐzi | HSK5 | ไม้บรรทัด | in HSK 3.0 band 4 |
| 冲 | chōng | HSK5 | พุ่งเข้าใส่ / ปะทะ | in HSK 3.0 band 4 |
| 充电器 | chōngdiànqì | HSK5 | ที่ชาร์จ | in HSK 3.0 band 4 |
| 充分 | chōngfèn | HSK5 | เพียงพอ เต็มที่ | in HSK 3.0 band 4 |
| 充满 | chōngmǎn | HSK5 | เต็มไปด้วย | in HSK 3.0 band 3 |
| 重复 | chóngfù | HSK5 | ซ้ำ | in HSK 3.0 band 2 |
| 出口 | chūkǒu | HSK5 | ทางออก | in HSK 3.0 band 2 |
| 出色 | chūsè | HSK5 | โดดเด่น ยอดเยี่ยม | in HSK 3.0 band 4 |
| 出席 | chūxí | HSK5 | เข้าร่วม (การประชุม) | in HSK 3.0 band 4 |
| 初级 | chūjí | HSK5 | ระดับต้น | in HSK 3.0 band 3 |
| 处理 | chǔlǐ | HSK5 | จัดการ | in HSK 3.0 band 3 |
| 传播 | chuánbō | HSK5 | เผยแพร่ | in HSK 3.0 band 3 |
| 传说 | chuánshuō | HSK5 | ตำนาน | in HSK 3.0 band 3 |
| 传统 | chuántǒng | HSK5 | ประเพณี | in HSK 3.0 band 4 |
| 创造 | chuàngzào | HSK5 | สร้างสรรค์ สร้าง | in HSK 3.0 band 3 |
| 吹 | chuī | HSK5 | เป่า / คุยโว | in HSK 3.0 band 2 |
| 词汇 | cíhuì | HSK5 | คำศัพท์ | in HSK 3.0 band 4 |
| 此外 | cǐwài | HSK5 | นอกจากนี้ | in HSK 3.0 band 4 |
| 刺激 | cìjī | HSK5 | กระตุ้น | in HSK 3.0 band 4 |
| 从此 | cóngcǐ | HSK5 | นับแต่นั้น / จากนี้ไป | in HSK 3.0 band 4 |
| 从前 | cóngqián | HSK5 | แต่ก่อน; ในอดีต | in HSK 3.0 band 3 |
| 从事 | cóngshì | HSK5 | ประกอบอาชีพ; ทำงานด้านหนึ่ง | in HSK 3.0 band 3 |
| 促进 | cùjìn | HSK5 | ส่งเสริม; กระตุ้นให้ก้าวหน้า | in HSK 3.0 band 4 |
| 促使 | cùshǐ | HSK5 | ผลักดันให้; ทำให้เกิด | in HSK 3.0 band 4 |
| 存在 | cúnzài | HSK5 | มีอยู่; ดำรงอยู่ | in HSK 3.0 band 3 |
| 措施 | cuòshī | HSK5 | มาตรการ | in HSK 3.0 band 4 |
| 答应 | dāying | HSK5 | รับปาก; ขานรับ | in HSK 3.0 band 2 |
| 达到 | dádào | HSK5 | บรรลุ; ถึง (ระดับ) | in HSK 3.0 band 3 |
| 打工 | dǎgōng | HSK5 | ทำงานพิเศษ; ทำงานรับจ้าง | in HSK 3.0 band 2 |
| 打听 | dǎting | HSK5 | สอบถามข่าวคราว | in HSK 3.0 band 3 |
| 大方 | dàfang | HSK5 | ใจกว้าง; ใจป้ำ; ดูสง่า | in HSK 3.0 band 4 |
| 大型 | dàxíng | HSK5 | ขนาดใหญ่ | in HSK 3.0 band 4 |
| 代表 | dàibiǎo | HSK5 | ผู้แทน; เป็นตัวแทน; หมายถึง | in HSK 3.0 band 3 |
| 代替 | dàitì | HSK5 | แทนที่; ทดแทน | in HSK 3.0 band 4 |
| 待遇 | dàiyù | HSK5 | ค่าตอบแทนและสวัสดิการ; การปฏิบัติ | in HSK 3.0 band 4 |
| 担任 | dānrèn | HSK5 | รับตำแหน่ง; ทำหน้าที่ | in HSK 3.0 band 4 |
| 单纯 | dānchún | HSK5 | เรียบง่าย; บริสุทธิ์; ไม่ซับซ้อน | in HSK 3.0 band 4 |
| 单调 | dāndiào | HSK5 | ซ้ำซากจำเจ | in HSK 3.0 band 4 |
| 单独 | dāndú | HSK5 | ตามลำพัง; เพียงคนเดียว | in HSK 3.0 band 4 |
| 单位 | dānwèi | HSK5 | หน่วย; หน่วยงาน | in HSK 3.0 band 2 |
| 单元 | dānyuán | HSK5 | หน่วย (ที่ประกอบเป็นองค์รวม); บทเรียน | in HSK 3.0 band 3 |
| 淡 | dàn | HSK5 | จืด; จาง; อ่อน | in HSK 3.0 band 4 |
| 当地 | dāngdì | HSK5 | ในท้องถิ่น; ณ ที่นั้น | in HSK 3.0 band 3 |
| 导演 | dǎoyǎn | HSK5 | ผู้กำกับ; กำกับ | in HSK 3.0 band 3 |
| 导致 | dǎozhì | HSK5 | ก่อให้เกิด (ผลเสีย); นำไปสู่ | in HSK 3.0 band 4 |
| 到达 | dàodá | HSK5 | ไปถึง; มาถึง | in HSK 3.0 band 3 |
| 道理 | dàoli | HSK5 | เหตุผล; หลักการ | in HSK 3.0 band 2 |
| 登记 | dēngjì | HSK5 | ลงทะเบียน; บันทึกชื่อ | in HSK 3.0 band 4 |
| 等待 | děngdài | HSK5 | รอคอย; รอ | in HSK 3.0 band 3 |
| 等于 | děngyú | HSK5 | เท่ากับ; ก็เหมือนกับ | in HSK 3.0 band 2 |
| 的确 | díquè | HSK5 | จริงๆ; แน่นอน | in HSK 3.0 band 4 |
| 敌人 | dírén | HSK5 | ศัตรู | in HSK 3.0 band 4 |
| 地区 | dìqū | HSK5 | เขต; ภูมิภาค; บริเวณ | in HSK 3.0 band 3 |
| 地位 | dìwèi | HSK5 | ฐานะ; สถานะ; ตำแหน่ง | in HSK 3.0 band 4 |
| 电台 | diàntái | HSK5 | สถานีวิทยุ | in HSK 3.0 band 3 |
| 顶 | dǐng | HSK5 | ยอด; ดัน; ยัน | in HSK 3.0 band 4 |
| 动画片 | dònghuàpiān | HSK5 | การ์ตูนแอนิเมชัน | in HSK 3.0 band 4 |
| 豆腐 | dòufu | HSK5 | เต้าหู้ | in HSK 3.0 band 4 |
| 独立 | dúlì | HSK5 | อิสระ; เอกราช; ยืนด้วยตัวเอง | in HSK 3.0 band 4 |
| 独特 | dútè | HSK5 | เป็นเอกลักษณ์; พิเศษเฉพาะตัว | in HSK 3.0 band 4 |
| 度过 | dùguò | HSK5 | ใช้เวลา; ผ่านพ้น | in HSK 3.0 band 4 |
| 断 | duàn | HSK5 | ขาด; หัก; ตัดขาด | in HSK 3.0 band 3 |
| 对比 | duìbǐ | HSK5 | เปรียบเทียบ; ความแตกต่างที่ตัดกัน | in HSK 3.0 band 4 |
| 对待 | duìdài | HSK5 | ปฏิบัติต่อ | in HSK 3.0 band 3 |
| 对方 | duìfāng | HSK5 | อีกฝ่าย; ฝ่ายตรงข้าม | in HSK 3.0 band 3 |
| 对手 | duìshǒu | HSK5 | คู่ต่อสู้; คู่แข่ง | in HSK 3.0 band 3 |
| 对象 | duìxiàng | HSK5 | กลุ่มเป้าหมาย; แฟน | in HSK 3.0 band 3 |
| 顿 | dùn | HSK5 | มื้อ; ครั้ง (ลักษณนาม); หยุดชะงัก | in HSK 3.0 band 3 |
| 发表 | fābiǎo | HSK5 | แถลง; ตีพิมพ์; ประกาศ | in HSK 3.0 band 3 |
| 发达 | fādá | HSK5 | พัฒนาแล้ว; เจริญก้าวหน้า | in HSK 3.0 band 3 |
| 发挥 | fāhuī | HSK5 | แสดงความสามารถออกมา; ขยายความ | in HSK 3.0 band 4 |
| 发明 | fāmíng | HSK5 | คิดค้น; ประดิษฐ์ | in HSK 3.0 band 3 |
| 发票 | fāpiào | HSK5 | ใบกำกับสินค้า; ใบเสร็จ | in HSK 3.0 band 4 |
| 发言 | fāyán | HSK5 | กล่าวแสดงความเห็น; คำแถลง | in HSK 3.0 band 3 |
| 法院 | fǎyuàn | HSK5 | ศาล | in HSK 3.0 band 4 |
| 翻 | fān | HSK5 | พลิก; แปล; ข้าม | in HSK 3.0 band 4 |
| 反而 | fǎn'ér | HSK5 | กลับ...เสียอีก | in HSK 3.0 band 4 |
| 反复 | fǎnfù | HSK5 | ซ้ำแล้วซ้ำเล่า; กลับไปกลับมา | in HSK 3.0 band 3 |
| 反应 | fǎnyìng | HSK5 | ตอบสนอง; ปฏิกิริยา | in HSK 3.0 band 3 |
| 反映 | fǎnyìng | HSK5 | สะท้อน; รายงานขึ้นไป | in HSK 3.0 band 4 |
| 反正 | fǎnzhèng | HSK5 | ยังไงก็ตาม; อย่างไรเสีย | in HSK 3.0 band 3 |
| 范围 | fànwéi | HSK5 | ขอบเขต | in HSK 3.0 band 3 |
| 方 | fāng | HSK5 | สี่เหลี่ยม; ฝ่าย; ทิศ | in HSK 3.0 band 4 |
| 方案 | fāng'àn | HSK5 | แผน; โครงการ | in HSK 3.0 band 4 |
| 方式 | fāngshì | HSK5 | รูปแบบ; วิธีการ | in HSK 3.0 band 3 |
| 非 | fēi | HSK5 | ไม่ใช่; ต้อง...ให้ได้ (非...不可) | in HSK 3.0 band 4 |
| 分别 | fēnbié | HSK5 | แยกจากกัน; แยกเป็นแต่ละ; ความแตกต่าง | in HSK 3.0 band 3 |
| 分布 | fēnbù | HSK5 | กระจาย; กระจายตัว | in HSK 3.0 band 4 |
| 分配 | fēnpèi | HSK5 | จัดสรร; แบ่งสรร | in HSK 3.0 band 3 |
| 分手 | fēnshǒu | HSK5 | เลิกกัน; แยกทาง | in HSK 3.0 band 4 |
| 纷纷 | fēnfēn | HSK5 | ทยอยกัน; ต่างพากัน | in HSK 3.0 band 4 |
| 奋斗 | fèndòu | HSK5 | ต่อสู้ดิ้นรน; มุ่งมั่นสู้ | in HSK 3.0 band 4 |
| 风格 | fēnggé | HSK5 | สไตล์; ลีลา | in HSK 3.0 band 4 |
| 风景 | fēngjǐng | HSK5 | ทิวทัศน์; วิว | in HSK 3.0 band 4 |
| 风俗 | fēngsú | HSK5 | ประเพณี | in HSK 3.0 band 4 |
| 风险 | fēngxiǎn | HSK5 | ความเสี่ยง | in HSK 3.0 band 3 |
| 否定 | fǒudìng | HSK5 | ปฏิเสธ; ไม่ยอมรับ | in HSK 3.0 band 3 |
| 否认 | fǒurèn | HSK5 | ปฏิเสธว่าไม่จริง | in HSK 3.0 band 3 |
| 服装 | fúzhuāng | HSK5 | เครื่องแต่งกาย; เสื้อผ้า | in HSK 3.0 band 3 |
| 复制 | fùzhì | HSK5 | ทำสำเนา; คัดลอก | in HSK 3.0 band 4 |
| 改进 | gǎijìn | HSK5 | ปรับปรุง | in HSK 3.0 band 3 |
| 改善 | gǎishàn | HSK5 | ปรับปรุงให้ดีขึ้น | in HSK 3.0 band 4 |
| 改正 | gǎizhèng | HSK5 | แก้ไขให้ถูกต้อง | in HSK 3.0 band 4 |
| 盖 | gài | HSK5 | ปิด; คลุม; สร้าง (บ้าน) | in HSK 3.0 band 4 |
| 概括 | gàikuò | HSK5 | สรุป; สรุปรวบยอด | in HSK 3.0 band 4 |
| 概念 | gàiniàn | HSK5 | แนวคิด; มโนทัศน์ | in HSK 3.0 band 3 |
| 赶紧 | gǎnjǐn | HSK5 | รีบ; ด่วน | in HSK 3.0 band 3 |
| 赶快 | gǎnkuài | HSK5 | รีบ; เร็วเข้า | in HSK 3.0 band 3 |
| 感受 | gǎnshòu | HSK5 | รู้สึก; ความรู้สึก | in HSK 3.0 band 3 |
| 干活儿 | gànhuór | HSK5 | ทำงาน (ใช้แรงงาน) | in HSK 3.0 band 2 |
| 高级 | gāojí | HSK5 | ระดับสูง; ชั้นสูง | in HSK 3.0 band 2 |
| 告别 | gàobié | HSK5 | อำลา; บอกลา | in HSK 3.0 band 3 |
| 格外 | géwài | HSK5 | เป็นพิเศษ | in HSK 3.0 band 4 |
| 个别 | gèbié | HSK5 | เฉพาะคน; บางคนเท่านั้น | in HSK 3.0 band 4 |
| 个人 | gèrén | HSK5 | ส่วนตัว;ปัจเจกบุคคล | in HSK 3.0 band 3 |
| 个性 | gèxìng | HSK5 | บุคลิกลักษณะเฉพาะตัว;นิสัย | in HSK 3.0 band 3 |
| 各自 | gèzì | HSK5 | ต่างคนต่าง;แต่ละคน | in HSK 3.0 band 3 |
| 根 | gēn | HSK5 | ราก;ลักษณนามของสิ่งยาวเรียว | in HSK 3.0 band 4 |
| 根本 | gēnběn | HSK5 | รากฐาน;โดยสิ้นเชิง(ใช้กับปฏิเสธ) | in HSK 3.0 band 3 |
| 工厂 | gōngchǎng | HSK5 | โรงงาน | in HSK 3.0 band 3 |
| 工程师 | gōngchéngshī | HSK5 | วิศวกร | in HSK 3.0 band 3 |
| 工具 | gōngjù | HSK5 | เครื่องมือ | in HSK 3.0 band 3 |
| 工人 | gōngrén | HSK5 | คนงาน;กรรมกร | in HSK 3.0 band 1 |
| 工业 | gōngyè | HSK5 | อุตสาหกรรม | in HSK 3.0 band 3 |
| 公布 | gōngbù | HSK5 | ประกาศ;เปิดเผยต่อสาธารณะ | in HSK 3.0 band 3 |
| 公开 | gōngkāi | HSK5 | เปิดเผย;โจ่งแจ้ง | in HSK 3.0 band 3 |
| 公平 | gōngpíng | HSK5 | ยุติธรรม;เป็นธรรม | in HSK 3.0 band 2 |
| 公元 | gōngyuán | HSK5 | คริสต์ศักราช (ค.ศ.) | in HSK 3.0 band 4 |
| 功能 | gōngnéng | HSK5 | ฟังก์ชัน;สมรรถนะการใช้งาน | in HSK 3.0 band 3 |
| 构成 | gòuchéng | HSK5 | ประกอบขึ้นเป็น;เป็นองค์ประกอบ | in HSK 3.0 band 4 |
| 姑娘 | gūniang | HSK5 | หญิงสาว;ลูกสาว | in HSK 3.0 band 3 |
| 古代 | gǔdài | HSK5 | สมัยโบราณ | in HSK 3.0 band 3 |
| 骨头 | gǔtou | HSK5 | กระดูก | in HSK 3.0 band 4 |
| 固定 | gùdìng | HSK5 | ยึดให้แน่น;คงที่;ประจำ | in HSK 3.0 band 4 |
| 关闭 | guānbì | HSK5 | ปิด | in HSK 3.0 band 4 |
| 观察 | guānchá | HSK5 | สังเกต;สังเกตการณ์ | in HSK 3.0 band 3 |
| 观点 | guāndiǎn | HSK5 | ทัศนะ;มุมมอง | in HSK 3.0 band 2 |
| 观念 | guānniàn | HSK5 | แนวคิด;ความคิด | in HSK 3.0 band 3 |
| 官 | guān | HSK5 | เจ้าหน้าที่;อวัยวะ | in HSK 3.0 band 4 |
| 光临 | guānglín | HSK5 | เสด็จมา/มาเยือน (คำสุภาพ) | in HSK 3.0 band 4 |
| 光明 | guāngmíng | HSK5 | แสงสว่าง;สดใสมีความหวัง | in HSK 3.0 band 3 |
| 光盘 | guāngpán | HSK5 | แผ่นซีดี | in HSK 3.0 band 4 |
| 广场 | guǎngchǎng | HSK5 | ลานกว้าง;จตุรัส | in HSK 3.0 band 2 |
| 广大 | guǎngdà | HSK5 | กว้างใหญ่;ผู้คนจำนวนมาก | in HSK 3.0 band 3 |
| 规律 | guīlǜ | HSK5 | กฎเกณฑ์;แบบแผนที่แน่นอน | in HSK 3.0 band 4 |
| 规模 | guīmó | HSK5 | ขนาด;ขอบเขต | in HSK 3.0 band 4 |
| 规则 | guīzé | HSK5 | กฎ;ระเบียบ;เป็นระเบียบ | in HSK 3.0 band 4 |
| 果然 | guǒrán | HSK5 | ปรากฏว่าจริงอย่างที่คาด;ถ้าหากจริง | in HSK 3.0 band 3 |
| 果实 | guǒshí | HSK5 | ผลไม้;ผลลัพธ์ที่ได้ | in HSK 3.0 band 4 |
| 过分 | guòfèn | HSK5 | เกินไป;เลยเถิด | in HSK 3.0 band 4 |
| 海关 | hǎiguān | HSK5 | ศุลกากร | in HSK 3.0 band 3 |
| 海鲜 | hǎixiān | HSK5 | อาหารทะเล | in HSK 3.0 band 4 |
| 喊 | hǎn | HSK5 | ตะโกน;ร้องเรียก | in HSK 3.0 band 2 |
| 行业 | hángyè | HSK5 | อุตสาหกรรม;สายอาชีพ | in HSK 3.0 band 4 |
| 好奇 | hàoqí | HSK5 | อยากรู้อยากเห็น | in HSK 3.0 band 3 |
| 合法 | héfǎ | HSK5 | ถูกกฎหมาย | in HSK 3.0 band 3 |
| 合理 | hélǐ | HSK5 | สมเหตุสมผล;เหมาะสม | in HSK 3.0 band 3 |
| 合同 | hétong | HSK5 | สัญญา | in HSK 3.0 band 4 |
| 合作 | hézuò | HSK5 | ร่วมมือ | in HSK 3.0 band 3 |
| 和平 | hépíng | HSK5 | สันติภาพ;สงบ | in HSK 3.0 band 3 |
| 后果 | hòuguǒ | HSK5 | ผลที่ตามมา (มักเป็นผลเสีย) | in HSK 3.0 band 3 |
| 呼吸 | hūxī | HSK5 | หายใจ | in HSK 3.0 band 4 |
| 忽然 | hūrán | HSK5 | ทันใดนั้น | in HSK 3.0 band 2 |
| 忽视 | hūshì | HSK5 | ละเลย;มองข้าม | in HSK 3.0 band 4 |
| 划 | huá | HSK5 | พาย (เรือ);คุ้มค่า | in HSK 3.0 band 4 |
| 话题 | huàtí | HSK5 | หัวข้อสนทนา | in HSK 3.0 band 3 |
| 怀念 | huáiniàn | HSK5 | คิดถึง (อดีต);รำลึกถึง | in HSK 3.0 band 4 |
| 缓解 | huǎnjiě | HSK5 | บรรเทา;คลี่คลาย | in HSK 3.0 band 4 |
| 黄金 | huángjīn | HSK5 | ทองคำ;ล้ำค่า | in HSK 3.0 band 4 |
| 汇率 | huìlǜ | HSK5 | อัตราแลกเปลี่ยน | in HSK 3.0 band 4 |
| 婚礼 | hūnlǐ | HSK5 | พิธีแต่งงาน | in HSK 3.0 band 4 |
| 伙伴 | huǒbàn | HSK5 | เพื่อนร่วมงาน;หุ้นส่วน;พันธมิตร | in HSK 3.0 band 4 |
| 或许 | huòxǔ | HSK5 | บางที;อาจจะ | in HSK 3.0 band 4 |
| 机器 | jīqì | HSK5 | เครื่องจักร | in HSK 3.0 band 3 |
| 基本 | jīběn | HSK5 | พื้นฐาน;โดยหลัก | in HSK 3.0 band 3 |
| 激烈 | jīliè | HSK5 | รุนแรง;ดุเดือด | in HSK 3.0 band 4 |
| 及格 | jígé | HSK5 | สอบผ่าน | in HSK 3.0 band 4 |
| 极其 | jíqí | HSK5 | อย่างยิ่ง;ที่สุด | in HSK 3.0 band 4 |
| 急忙 | jímáng | HSK5 | รีบ;เร่งรีบ | in HSK 3.0 band 4 |
| 集合 | jíhé | HSK5 | ชุมนุม;รวมตัวกัน | in HSK 3.0 band 4 |
| 集体 | jítǐ | HSK5 | ส่วนรวม;เป็นหมู่คณะ | in HSK 3.0 band 3 |
| 集中 | jízhōng | HSK5 | รวมศูนย์;ตั้งสมาธิ | in HSK 3.0 band 3 |
| 计算 | jìsuàn | HSK5 | คำนวณ;นับ | in HSK 3.0 band 3 |
| 记录 | jìlù | HSK5 | บันทึก;สถิติ | in HSK 3.0 band 3 |
| 纪录 | jìlù | HSK5 | บันทึก;สถิติ (รูปแบบเขียนอื่นของ 记录) | in HSK 3.0 band 3 |
| 纪律 | jìlǜ | HSK5 | ระเบียบวินัย | in HSK 3.0 band 4 |
| 纪念 | jìniàn | HSK5 | รำลึก;ที่ระลึก | in HSK 3.0 band 3 |
| 家庭 | jiātíng | HSK5 | ครอบครัว | in HSK 3.0 band 2 |
| 家务 | jiāwù | HSK5 | งานบ้าน | in HSK 3.0 band 4 |
| 家乡 | jiāxiāng | HSK5 | บ้านเกิด | in HSK 3.0 band 3 |
| 假如 | jiǎrú | HSK5 | ถ้าหากว่า | in HSK 3.0 band 4 |
| 价值 | jiàzhí | HSK5 | คุณค่า;มูลค่า | in HSK 3.0 band 3 |
| 坚决 | jiānjué | HSK5 | เด็ดเดี่ยว;หนักแน่น | in HSK 3.0 band 3 |
| 坚强 | jiānqiáng | HSK5 | เข้มแข็ง | in HSK 3.0 band 3 |
| 简历 | jiǎnlì | HSK5 | ประวัติย่อ (เรซูเม่) | in HSK 3.0 band 4 |
| 简直 | jiǎnzhí | HSK5 | ช่างเป็น...เสียจริง, แทบจะ | in HSK 3.0 band 3 |
| 建立 | jiànlì | HSK5 | ก่อตั้ง, สร้างขึ้น | in HSK 3.0 band 3 |
| 建设 | jiànshè | HSK5 | สร้าง, พัฒนา | in HSK 3.0 band 3 |
| 健身 | jiànshēn | HSK5 | ออกกำลังกายเพื่อสุขภาพ | in HSK 3.0 band 4 |
| 讲究 | jiǎngjiu | HSK5 | พิถีพิถัน, ให้ความสำคัญ | in HSK 3.0 band 4 |
| 讲座 | jiǎngzuò | HSK5 | การบรรยาย, เลกเชอร์ | in HSK 3.0 band 4 |
| 交换 | jiāohuàn | HSK5 | แลกเปลี่ยน | in HSK 3.0 band 4 |
| 交际 | jiāojì | HSK5 | การสังคม, การติดต่อสมาคม | in HSK 3.0 band 4 |
| 交往 | jiāowǎng | HSK5 | คบหา, ติดต่อสัมพันธ์ | in HSK 3.0 band 3 |
| 角度 | jiǎodù | HSK5 | มุม, มุมมอง | in HSK 3.0 band 2 |
| 教材 | jiàocái | HSK5 | สื่อการสอน, ตำราเรียน | in HSK 3.0 band 3 |
| 教练 | jiàoliàn | HSK5 | โค้ช, ครูฝึก | in HSK 3.0 band 3 |
| 教训 | jiàoxun | HSK5 | บทเรียน, สั่งสอน | in HSK 3.0 band 4 |
| 阶段 | jiēduàn | HSK5 | ระยะ, ขั้น, ช่วง | in HSK 3.0 band 4 |
| 结实 | jiēshi | HSK5 | แข็งแรง, ทนทาน | in HSK 3.0 band 3 |
| 接待 | jiēdài | HSK5 | ต้อนรับ | in HSK 3.0 band 3 |
| 接近 | jiējìn | HSK5 | เข้าใกล้, ใกล้เคียง | in HSK 3.0 band 3 |
| 节省 | jiéshěng | HSK5 | ประหยัด | in HSK 3.0 band 4 |
| 结构 | jiégòu | HSK5 | โครงสร้าง | in HSK 3.0 band 4 |
| 结合 | jiéhé | HSK5 | รวมเข้าด้วยกัน, ผสมผสาน | in HSK 3.0 band 3 |
| 结论 | jiélùn | HSK5 | ข้อสรุป | in HSK 3.0 band 4 |
| 尽快 | jǐnkuài | HSK5 | โดยเร็วที่สุด | in HSK 3.0 band 4 |
| 尽量 | jǐnliàng | HSK5 | พยายามให้มากที่สุด | in HSK 3.0 band 3 |
| 紧急 | jǐnjí | HSK5 | เร่งด่วน, ฉุกเฉิน | in HSK 3.0 band 3 |
| 尽力 | jìnlì | HSK5 | พยายามสุดกำลัง | in HSK 3.0 band 4 |
| 进步 | jìnbù | HSK5 | ก้าวหน้า, พัฒนาขึ้น | in HSK 3.0 band 3 |
| 进口 | jìnkǒu | HSK5 | นำเข้า | in HSK 3.0 band 4 |
| 近代 | jìndài | HSK5 | ยุคใหม่ตอนต้น, ยุคปัจจุบันที่ไม่ไกลนัก | in HSK 3.0 band 4 |
| 经典 | jīngdiǎn | HSK5 | คลาสสิก, คัมภีร์ | in HSK 3.0 band 4 |
| 经营 | jīngyíng | HSK5 | ดำเนินกิจการ, บริหาร | in HSK 3.0 band 3 |
| 精力 | jīnglì | HSK5 | พละกำลัง, เรี่ยวแรง | in HSK 3.0 band 4 |
| 精神 | jīngshén | HSK5 | จิตใจ, จิตวิญญาณ, พลัง | in HSK 3.0 band 3 |
| 酒吧 | jiǔbā | HSK5 | บาร์ | in HSK 3.0 band 4 |
| 救 | jiù | HSK5 | ช่วย, ช่วยชีวิต | in HSK 3.0 band 3 |
| 巨大 | jùdà | HSK5 | มหึมา, ใหญ่โตมาก | in HSK 3.0 band 4 |
| 具备 | jùbèi | HSK5 | มี, พร้อมด้วย | in HSK 3.0 band 4 |
| 具体 | jùtǐ | HSK5 | เป็นรูปธรรม, เฉพาะเจาะจง | in HSK 3.0 band 3 |
| 据说 | jùshuō | HSK5 | ได้ยินว่า, ว่ากันว่า | in HSK 3.0 band 3 |
| 决赛 | juésài | HSK5 | รอบชิงชนะเลิศ | in HSK 3.0 band 3 |
| 决心 | juéxīn | HSK5 | ตั้งใจแน่วแน่, ความมุ่งมั่น | in HSK 3.0 band 3 |
| 角色 | juésè | HSK5 | บทบาท, ตัวละคร | in HSK 3.0 band 4 |
| 绝对 | juéduì | HSK5 | แน่นอน, เด็ดขาด | in HSK 3.0 band 3 |
| 开发 | kāifā | HSK5 | พัฒนา, ขุดค้น (ทรัพยากร) | in HSK 3.0 band 3 |
| 开放 | kāifàng | HSK5 | เปิด, บาน, เปิดกว้าง | in HSK 3.0 band 3 |
| 开水 | kāishuǐ | HSK5 | น้ำเดือด, น้ำต้มสุก | in HSK 3.0 band 4 |
| 看不起 | kànbuqǐ | HSK5 | ดูถูก | in HSK 3.0 band 4 |
| 看望 | kànwàng | HSK5 | ไปเยี่ยม | in HSK 3.0 band 4 |
| 靠 | kào | HSK5 | พิง, พึ่งพา | in HSK 3.0 band 2 |
| 可见 | kějiàn | HSK5 | จะเห็นได้ว่า, มองเห็นได้ | in HSK 3.0 band 4 |
| 可靠 | kěkào | HSK5 | เชื่อถือได้ | in HSK 3.0 band 3 |
| 可怕 | kěpà | HSK5 | น่ากลัว | in HSK 3.0 band 2 |
| 克 | kè | HSK5 | กรัม, เอาชนะ | in HSK 3.0 band 2 |
| 克服 | kèfú | HSK5 | เอาชนะ (อุปสรรค), แก้ไขข้อบกพร่อง | in HSK 3.0 band 3 |
| 客观 | kèguān | HSK5 | เป็นกลาง, ตามความเป็นจริง | in HSK 3.0 band 3 |
| 课程 | kèchéng | HSK5 | หลักสูตร, วิชาเรียน | in HSK 3.0 band 3 |
| 空间 | kōngjiān | HSK5 | พื้นที่ว่าง, ช่องว่าง | in HSK 3.0 band 4 |
| 会计 | kuàijì | HSK5 | นักบัญชี, การบัญชี | in HSK 3.0 band 4 |
| 宽 | kuān | HSK5 | กว้าง, ผ่อนปรน | in HSK 3.0 band 4 |
| 扩大 | kuòdà | HSK5 | ขยาย, ทำให้ใหญ่ขึ้น | in HSK 3.0 band 4 |
| 老百姓 | lǎobǎixìng | HSK5 | ประชาชนทั่วไป | in HSK 3.0 band 3 |
| 老板 | lǎobǎn | HSK5 | เจ้าของกิจการ, เจ้านาย | in HSK 3.0 band 3 |
| 老婆 | lǎopó | HSK5 | ภรรยา, เมีย (ภาษาพูด) | in HSK 3.0 band 4 |
| 老实 | lǎoshi | HSK5 | ซื่อสัตย์, ว่านอนสอนง่าย | in HSK 3.0 band 4 |
| 乐观 | lèguān | HSK5 | มองโลกในแง่ดี | in HSK 3.0 band 3 |
| 类型 | lèixíng | HSK5 | ประเภท, แบบ | in HSK 3.0 band 4 |
| 厘米 | límǐ | HSK5 | เซนติเมตร | in HSK 3.0 band 4 |
| 离婚 | líhūn | HSK5 | หย่า, หย่าร้าง | in HSK 3.0 band 3 |
| 理论 | lǐlùn | HSK5 | ทฤษฎี, โต้เถียง | in HSK 3.0 band 3 |
| 理由 | lǐyóu | HSK5 | เหตุผล | in HSK 3.0 band 3 |
| 力量 | lìliang | HSK5 | พลัง, กำลัง | in HSK 3.0 band 3 |
| 立即 | lìjí | HSK5 | ทันที | in HSK 3.0 band 4 |
| 立刻 | lìkè | HSK5 | ทันที, เดี๋ยวนี้ | in HSK 3.0 band 3 |
| 利息 | lìxī | HSK5 | ดอกเบี้ย | in HSK 3.0 band 4 |
| 利益 | lìyì | HSK5 | ผลประโยชน์ | in HSK 3.0 band 4 |
| 利用 | lìyòng | HSK5 | ใช้ประโยชน์, ฉวยโอกาส | in HSK 3.0 band 3 |
| 连忙 | liánmáng | HSK5 | รีบ (ทำทันที) | in HSK 3.0 band 3 |
| 连续 | liánxù | HSK5 | ต่อเนื่อง, ติดต่อกัน | in HSK 3.0 band 3 |
| 联合 | liánhé | HSK5 | รวมกัน, ร่วมมือกัน | in HSK 3.0 band 3 |
| 良好 | liánghǎo | HSK5 | ดี, น่าพอใจ | in HSK 3.0 band 4 |
| 粮食 | liángshi | HSK5 | ธัญพืช, อาหารหลัก | in HSK 3.0 band 4 |
| 亮 | liàng | HSK5 | สว่าง | in HSK 3.0 band 2 |
| 了不起 | liǎobuqǐ | HSK5 | เก่งมาก, ยอดเยี่ยม | in HSK 3.0 band 4 |
| 列车 | lièchē | HSK5 | รถไฟ (ขบวนรถ) | in HSK 3.0 band 4 |
| 临时 | línshí | HSK5 | ชั่วคราว, ฉุกเฉิน | in HSK 3.0 band 4 |
| 零食 | língshí | HSK5 | ขนมกินเล่น | in HSK 3.0 band 4 |
| 领导 | lǐngdǎo | HSK5 | นำ, ผู้นำ | in HSK 3.0 band 3 |
| 流传 | liúchuán | HSK5 | เล่าขานสืบต่อกันมา, แพร่สะพัด | in HSK 3.0 band 4 |
| 龙 | lóng | HSK5 | มังกร | in HSK 3.0 band 3 |
| 陆地 | lùdì | HSK5 | แผ่นดิน, พื้นดิน | in HSK 3.0 band 4 |
| 陆续 | lùxù | HSK5 | ทยอย, ต่อเนื่องกันไป | in HSK 3.0 band 4 |
| 录取 | lùqǔ | HSK5 | รับเข้า (หลังคัดเลือก) | in HSK 3.0 band 4 |
| 录音 | lùyīn | HSK5 | บันทึกเสียง | in HSK 3.0 band 3 |
| 论文 | lùnwén | HSK5 | บทความวิชาการ, วิทยานิพนธ์ | in HSK 3.0 band 4 |
| 落后 | luòhòu | HSK5 | ล้าหลัง ตามหลัง | in HSK 3.0 band 3 |
| 满足 | mǎnzú | HSK5 | พอใจ ทำให้พอใจ | in HSK 3.0 band 3 |
| 毛病 | máobìng | HSK5 | ข้อบกพร่อง ความผิดปกติ | in HSK 3.0 band 3 |
| 媒体 | méitǐ | HSK5 | สื่อ สื่อมวลชน | in HSK 3.0 band 3 |
| 美术 | měishù | HSK5 | ศิลปะ วิจิตรศิลป์ | in HSK 3.0 band 3 |
| 梦想 | mèngxiǎng | HSK5 | ความฝัน ใฝ่ฝัน | in HSK 3.0 band 4 |
| 秘密 | mìmì | HSK5 | ความลับ ลับ | in HSK 3.0 band 4 |
| 秘书 | mìshū | HSK5 | เลขานุการ | in HSK 3.0 band 4 |
| 密切 | mìqiè | HSK5 | ใกล้ชิด แนบแน่น | in HSK 3.0 band 4 |
| 面对 | miànduì | HSK5 | เผชิญหน้า เผชิญกับ | in HSK 3.0 band 3 |
| 面积 | miànjī | HSK5 | พื้นที่ (ขนาด) | in HSK 3.0 band 3 |
| 面临 | miànlín | HSK5 | เผชิญ ประสบกับ | in HSK 3.0 band 4 |
| 描写 | miáoxiě | HSK5 | พรรณนา บรรยาย | in HSK 3.0 band 4 |
| 名片 | míngpiàn | HSK5 | นามบัตร | in HSK 3.0 band 4 |
| 明确 | míngquè | HSK5 | ชัดเจน แน่ชัด | in HSK 3.0 band 3 |
| 明显 | míngxiǎn | HSK5 | เห็นได้ชัด ชัดเจน | in HSK 3.0 band 3 |
| 明星 | míngxīng | HSK5 | ดารา คนดัง | in HSK 3.0 band 2 |
| 命运 | mìngyùn | HSK5 | โชคชะตา ชะตากรรม | in HSK 3.0 band 3 |
| 摸 | mō | HSK5 | สัมผัส คลำ | in HSK 3.0 band 4 |
| 某 | mǒu | HSK5 | บาง...(ไม่ระบุแน่ชัด) | in HSK 3.0 band 3 |
| 木头 | mùtou | HSK5 | ไม้ ท่อนไม้ | in HSK 3.0 band 3 |
| 目标 | mùbiāo | HSK5 | เป้าหมาย | in HSK 3.0 band 3 |
| 目前 | mùqián | HSK5 | ขณะนี้ ปัจจุบัน | in HSK 3.0 band 3 |
| 哪怕 | nǎpà | HSK5 | ต่อให้ แม้ว่า | in HSK 3.0 band 4 |
| 难免 | nánmiǎn | HSK5 | หลีกเลี่ยงไม่ได้ ย่อมต้อง... | in HSK 3.0 band 4 |
| 脑袋 | nǎodài | HSK5 | หัว ศีรษะ | in HSK 3.0 band 4 |
| 内部 | nèibù | HSK5 | ภายใน | in HSK 3.0 band 4 |
| 内科 | nèikē | HSK5 | อายุรกรรม | in HSK 3.0 band 4 |
| 能干 | nénggàn | HSK5 | เก่ง มีความสามารถ | in HSK 3.0 band 4 |
| 年代 | niándài | HSK5 | ทศวรรษ ยุคสมัย | in HSK 3.0 band 3 |
| 年纪 | niánjì | HSK5 | อายุ | in HSK 3.0 band 3 |
| 念 | niàn | HSK5 | อ่าน เรียน | in HSK 3.0 band 3 |
| 农村 | nóngcūn | HSK5 | ชนบท | in HSK 3.0 band 3 |
| 农民 | nóngmín | HSK5 | ชาวนา เกษตรกร | in HSK 3.0 band 3 |
| 农业 | nóngyè | HSK5 | เกษตรกรรม | in HSK 3.0 band 3 |
| 浓 | nóng | HSK5 | เข้มข้น หนา | in HSK 3.0 band 4 |
| 女士 | nǚshì | HSK5 | คุณผู้หญิง สตรี | in HSK 3.0 band 4 |
| 拍 | pāi | HSK5 | ตบ ถ่าย | in HSK 3.0 band 3 |
| 派 | pài | HSK5 | กลุ่ม ฝ่าย ส่ง | in HSK 3.0 band 3 |
| 培训 | péixùn | HSK5 | อบรม ฝึกอบรม | in HSK 3.0 band 4 |
| 培养 | péiyǎng | HSK5 | บ่มเพาะ อบรมสั่งสอน | in HSK 3.0 band 4 |
| 配合 | pèihé | HSK5 | ร่วมมือ ประสานกัน | in HSK 3.0 band 3 |
| 碰 | pèng | HSK5 | ชน แตะ พบโดยบังเอิญ | in HSK 3.0 band 2 |
| 批 | pī | HSK5 | ล็อต ชุด; ตรวจ วิจารณ์ | in HSK 3.0 band 4 |
| 批准 | pīzhǔn | HSK5 | อนุมัติ | in HSK 3.0 band 3 |
| 片 | piàn | HSK5 | แผ่นบางๆ ชิ้น ผืน | in HSK 3.0 band 2 |
| 片面 | piànmiàn | HSK5 | ด้านเดียว ฝ่ายเดียว | in HSK 3.0 band 4 |
| 平 | píng | HSK5 | เรียบ ราบ เสมอกัน | in HSK 3.0 band 2 |
| 平安 | píng'ān | HSK5 | ปลอดภัย โดยสวัสดิภาพ | in HSK 3.0 band 2 |
| 平常 | píngcháng | HSK5 | ธรรมดา ปกติ | in HSK 3.0 band 2 |
| 平等 | píngděng | HSK5 | เสมอภาค เท่าเทียม | in HSK 3.0 band 2 |
| 平方 | píngfāng | HSK5 | ตาราง ยกกำลังสอง | in HSK 3.0 band 4 |
| 平静 | píngjìng | HSK5 | สงบ เงียบสงบ | in HSK 3.0 band 4 |
| 平均 | píngjūn | HSK5 | เฉลี่ย เท่าๆ กัน | in HSK 3.0 band 4 |
| 评价 | píngjià | HSK5 | ประเมิน ประเมินค่า | in HSK 3.0 band 3 |
| 迫切 | pòqiè | HSK5 | เร่งด่วน เร่งร้อน | in HSK 3.0 band 4 |
| 破产 | pòchǎn | HSK5 | ล้มละลาย | in HSK 3.0 band 4 |
| 破坏 | pòhuài | HSK5 | ทำลาย ทำให้เสียหาย | in HSK 3.0 band 3 |
| 期待 | qīdài | HSK5 | คาดหวัง รอคอย | in HSK 3.0 band 4 |
| 期间 | qījiān | HSK5 | ในช่วง ระหว่าง | in HSK 3.0 band 4 |
| 其余 | qíyú | HSK5 | ที่เหลือ ส่วนที่เหลือ | in HSK 3.0 band 4 |
| 企业 | qǐyè | HSK5 | วิสาหกิจ บริษัท | in HSK 3.0 band 4 |
| 汽油 | qìyóu | HSK5 | น้ำมันเบนซิน | in HSK 3.0 band 4 |
| 前途 | qiántú | HSK5 | อนาคต | in HSK 3.0 band 4 |
| 浅 | qiǎn | HSK5 | ตื้น จาง | in HSK 3.0 band 4 |
| 强调 | qiángdiào | HSK5 | เน้น เน้นย้ำ | in HSK 3.0 band 3 |
| 强烈 | qiángliè | HSK5 | รุนแรง เข้มข้น | in HSK 3.0 band 3 |
| 墙 | qiáng | HSK5 | กำแพง ผนัง | in HSK 3.0 band 2 |
| 切 | qiē | HSK5 | หั่น ตัด | in HSK 3.0 band 4 |
| 亲爱 | qīn'ài | HSK5 | ที่รัก ที่รักใคร่ | in HSK 3.0 band 4 |
| 亲切 | qīnqiè | HSK5 | อบอุ่น เป็นกันเอง | in HSK 3.0 band 3 |
| 亲自 | qīnzì | HSK5 | ด้วยตนเอง | in HSK 3.0 band 3 |
| 青春 | qīngchūn | HSK5 | วัยเยาว์ วัยหนุ่มสาว | in HSK 3.0 band 4 |
| 青少年 | qīngshàonián | HSK5 | วัยรุ่น เยาวชน | in HSK 3.0 band 2 |
| 轻易 | qīngyì | HSK5 | ง่ายๆ ตามอำเภอใจ | in HSK 3.0 band 4 |
| 情景 | qíngjǐng | HSK5 | ภาพ เหตุการณ์ ฉากตอน | in HSK 3.0 band 4 |
| 请求 | qǐngqiú | HSK5 | ขอร้อง ร้องขอ | in HSK 3.0 band 2 |
| 庆祝 | qìngzhù | HSK5 | ฉลอง เฉลิมฉลอง | in HSK 3.0 band 3 |
| 球迷 | qiúmí | HSK5 | แฟนบอล แฟนกีฬาประเภทลูกบอล | in HSK 3.0 band 3 |
| 趋势 | qūshì | HSK5 | แนวโน้ม | in HSK 3.0 band 4 |
| 取消 | qǔxiāo | HSK5 | ยกเลิก | in HSK 3.0 band 3 |
| 去世 | qùshì | HSK5 | เสียชีวิต ถึงแก่กรรม | in HSK 3.0 band 3 |
| 圈 | quān | HSK5 | วงกลม วง วงล้อม | in HSK 3.0 band 4 |
| 权利 | quánlì | HSK5 | สิทธิ | in HSK 3.0 band 4 |
| 全面 | quánmiàn | HSK5 | รอบด้าน ครอบคลุม | in HSK 3.0 band 3 |
| 确定 | quèdìng | HSK5 | แน่ใจ ยืนยัน กำหนด | in HSK 3.0 band 3 |
| 确认 | quèrèn | HSK5 | ยืนยัน | in HSK 3.0 band 4 |
| 群 | qún | HSK5 | กลุ่ม ฝูง | in HSK 3.0 band 3 |
| 燃烧 | ránshāo | HSK5 | ลุกไหม้ เผาไหม้ | in HSK 3.0 band 4 |
| 热爱 | rè'ài | HSK5 | รักอย่างลึกซึ้ง | in HSK 3.0 band 3 |
| 热烈 | rèliè | HSK5 | คึกคัก อบอุ่น กระตือรือร้น | in HSK 3.0 band 3 |
| 热心 | rèxīn | HSK5 | กระตือรือร้น เต็มใจช่วยเหลือ | in HSK 3.0 band 4 |
| 人才 | réncái | HSK5 | คนมีความสามารถ บุคลากรที่มีความสามารถ | in HSK 3.0 band 3 |
| 人口 | rénkǒu | HSK5 | ประชากร | in HSK 3.0 band 2 |
| 人类 | rénlèi | HSK5 | มนุษยชาติ มนุษย์ | in HSK 3.0 band 3 |
| 人民币 | rénmínbì | HSK5 | เงินหยวนของจีน (เหรินหมินปี้) | in HSK 3.0 band 3 |
| 人生 | rénshēng | HSK5 | ชีวิต ชีวิตคน | in HSK 3.0 band 3 |
| 人员 | rényuán | HSK5 | บุคลากร เจ้าหน้าที่ | in HSK 3.0 band 3 |
| 日常 | rìcháng | HSK5 | ประจำวัน ในชีวิตประจำวัน | in HSK 3.0 band 3 |
| 日历 | rìlì | HSK5 | ปฏิทิน | in HSK 3.0 band 4 |
| 日期 | rìqī | HSK5 | วันที่ (ในปฏิทิน) | in HSK 3.0 band 1 |
| 日子 | rìzi | HSK5 | วัน; ชีวิตความเป็นอยู่ | in HSK 3.0 band 2 |
| 如何 | rúhé | HSK5 | อย่างไร ... เป็นอย่างไร | in HSK 3.0 band 3 |
| 如今 | rújīn | HSK5 | ปัจจุบันนี้ ทุกวันนี้ | in HSK 3.0 band 4 |
| 弱 | ruò | HSK5 | อ่อนแอ; ด้อยกว่า | in HSK 3.0 band 4 |
| 色彩 | sècǎi | HSK5 | สีสัน; ลักษณะ (เชิงนามธรรม) | in HSK 3.0 band 4 |
| 晒 | shài | HSK5 | ตาก; ส่องแสงแผดเผา | in HSK 3.0 band 4 |
| 闪电 | shǎndiàn | HSK5 | ฟ้าแลบ สายฟ้า | in HSK 3.0 band 4 |
| 善良 | shànliáng | HSK5 | ใจดี มีจิตใจดีงาม | in HSK 3.0 band 4 |
| 善于 | shànyú | HSK5 | เก่งใน ชำนาญใน | in HSK 3.0 band 4 |
| 伤害 | shānghài | HSK5 | ทำร้าย ทำให้เสียหาย | in HSK 3.0 band 4 |
| 商品 | shāngpǐn | HSK5 | สินค้า | in HSK 3.0 band 3 |
| 商务 | shāngwù | HSK5 | เกี่ยวกับธุรกิจ การค้า | in HSK 3.0 band 4 |
| 商业 | shāngyè | HSK5 | การค้า ธุรกิจ | in HSK 3.0 band 3 |
| 设备 | shèbèi | HSK5 | อุปกรณ์ เครื่องมือ | in HSK 3.0 band 3 |
| 设计 | shèjì | HSK5 | ออกแบบ | in HSK 3.0 band 3 |
| 设施 | shèshī | HSK5 | สิ่งอำนวยความสะดวก | in HSK 3.0 band 4 |
| 身材 | shēncái | HSK5 | รูปร่าง สัดส่วน | in HSK 3.0 band 4 |
| 身份 | shēnfèn | HSK5 | ฐานะ สถานะ ตัวตน | in HSK 3.0 band 4 |
| 深刻 | shēnkè | HSK5 | ลึกซึ้ง | in HSK 3.0 band 3 |
| 神话 | shénhuà | HSK5 | เทพนิยาย ตำนาน | in HSK 3.0 band 4 |
| 神秘 | shénmì | HSK5 | ลึกลับ | in HSK 3.0 band 4 |
| 升 | shēng | HSK5 | ขึ้น เลื่อนขั้น; ลิตร | in HSK 3.0 band 3 |
| 生产 | shēngchǎn | HSK5 | ผลิต; คลอดบุตร | in HSK 3.0 band 3 |
| 生动 | shēngdòng | HSK5 | มีชีวิตชีวา เห็นภาพชัด | in HSK 3.0 band 3 |
| 生长 | shēngzhǎng | HSK5 | เติบโต งอกงาม | in HSK 3.0 band 3 |
| 胜利 | shènglì | HSK5 | ชัยชนะ | in HSK 3.0 band 3 |
| 失去 | shīqù | HSK5 | สูญเสีย | in HSK 3.0 band 3 |
| 失业 | shīyè | HSK5 | ตกงาน ว่างงาน | in HSK 3.0 band 4 |
| 诗 | shī | HSK5 | บทกวี กลอน | in HSK 3.0 band 4 |
| 石头 | shítou | HSK5 | หิน ก้อนหิน | in HSK 3.0 band 3 |
| 时代 | shídài | HSK5 | ยุค สมัย | in HSK 3.0 band 3 |
| 时刻 | shíkè | HSK5 | ช่วงเวลา; ตลอดเวลา | in HSK 3.0 band 3 |
| 实习 | shíxí | HSK5 | ฝึกงาน | in HSK 3.0 band 2 |
| 实现 | shíxiàn | HSK5 | ทำให้เป็นจริง บรรลุ | in HSK 3.0 band 2 |
| 实验 | shíyàn | HSK5 | การทดลอง | in HSK 3.0 band 3 |
| 实用 | shíyòng | HSK5 | ใช้งานได้จริง | in HSK 3.0 band 4 |
| 食物 | shíwù | HSK5 | อาหาร | in HSK 3.0 band 2 |
| 始终 | shǐzhōng | HSK5 | ตลอดมา ไม่เคยเปลี่ยน | in HSK 3.0 band 3 |
| 士兵 | shìbīng | HSK5 | ทหาร | in HSK 3.0 band 4 |
| 市场 | shìchǎng | HSK5 | ตลาด | in HSK 3.0 band 3 |
| 似的 | shìde | HSK5 | เหมือนกับ ราวกับ | in HSK 3.0 band 4 |
| 事实 | shìshí | HSK5 | ข้อเท็จจริง | in HSK 3.0 band 3 |
| 事物 | shìwù | HSK5 | สิ่งต่างๆ สรรพสิ่ง | in HSK 3.0 band 4 |
| 事先 | shìxiān | HSK5 | ล่วงหน้า ก่อนเกิดเหตุ | in HSK 3.0 band 4 |
| 试卷 | shìjuàn | HSK5 | กระดาษข้อสอบ | in HSK 3.0 band 4 |
| 收获 | shōuhuò | HSK5 | เก็บเกี่ยว; ผลที่ได้รับ | in HSK 3.0 band 4 |
| 手工 | shǒugōng | HSK5 | งานฝีมือ ทำด้วยมือ | in HSK 3.0 band 4 |
| 手术 | shǒushù | HSK5 | ผ่าตัด | in HSK 3.0 band 4 |
| 手套 | shǒutào | HSK5 | ถุงมือ | in HSK 3.0 band 4 |
| 手续 | shǒuxù | HSK5 | ขั้นตอน พิธีการ | in HSK 3.0 band 3 |
| 手指 | shǒuzhǐ | HSK5 | นิ้วมือ | in HSK 3.0 band 3 |
| 首 | shǒu | HSK5 | หัว; ตัวแรก; บท (ลักษณนาม) | in HSK 3.0 band 4 |
| 受伤 | shòushāng | HSK5 | ได้รับบาดเจ็บ | in HSK 3.0 band 3 |
| 书架 | shūjià | HSK5 | ชั้นวางหนังสือ | in HSK 3.0 band 3 |
| 舒适 | shūshì | HSK5 | สบาย | in HSK 3.0 band 4 |
| 输入 | shūrù | HSK5 | ป้อนข้อมูล; นำเข้า | in HSK 3.0 band 3 |
| 熟练 | shúliàn | HSK5 | ชำนาญ คล่องแคล่ว | in HSK 3.0 band 4 |
| 属于 | shǔyú | HSK5 | เป็นของ สังกัด | in HSK 3.0 band 3 |
| 数 | shǔ | HSK5 | นับ; (เทียบแล้ว) นับว่า | in HSK 3.0 band 2 |
| 数据 | shùjù | HSK5 | ข้อมูล | in HSK 3.0 band 4 |
| 数码 | shùmǎ | HSK5 | ดิจิทัล; ตัวเลข | in HSK 3.0 band 4 |
| 双方 | shuāngfāng | HSK5 | ทั้งสองฝ่าย | in HSK 3.0 band 3 |
| 说不定 | shuōbudìng | HSK5 | ไม่แน่ อาจจะ | in HSK 3.0 band 4 |
| 说服 | shuōfú | HSK5 | โน้มน้าว ชักชวนให้เชื่อ | in HSK 3.0 band 4 |
| 思考 | sīkǎo | HSK5 | คิดใคร่ครวญ | in HSK 3.0 band 4 |
| 思想 | sīxiǎng | HSK5 | ความคิด แนวคิด | in HSK 3.0 band 3 |
| 似乎 | sìhū | HSK5 | ดูเหมือนว่า | in HSK 3.0 band 4 |
| 随时 | suíshí | HSK5 | ทุกเมื่อ ได้ทุกเวลา | in HSK 3.0 band 2 |
| 随手 | suíshǒu | HSK5 | ถือโอกาส (ทำไปพร้อมกัน) | in HSK 3.0 band 4 |
| 缩短 | suōduǎn | HSK5 | ทำให้สั้นลง ย่นระยะ | in HSK 3.0 band 4 |
| 所 | suǒ | HSK5 | ลักษณนามบ้าน/สถาบัน; คำช่วยกริยา | in HSK 3.0 band 3 |
| 台阶 | táijiē | HSK5 | ขั้นบันได; ทางลง (เปรียบเทียบ) | in HSK 3.0 band 4 |
| 太太 | tàitai | HSK5 | คุณนาย ภรรยา | in HSK 3.0 band 2 |
| 谈判 | tánpàn | HSK5 | เจรจา | in HSK 3.0 band 3 |
| 套 | tào | HSK5 | ปลอก; สวม; ชุด (ลักษณนาม) | in HSK 3.0 band 2 |
| 特色 | tèsè | HSK5 | จุดเด่น ลักษณะเฉพาะ | in HSK 3.0 band 3 |
| 特殊 | tèshū | HSK5 | พิเศษ | in HSK 3.0 band 4 |
| 特征 | tèzhēng | HSK5 | ลักษณะเฉพาะ | in HSK 3.0 band 4 |
| 提问 | tíwèn | HSK5 | ตั้งคำถาม | in HSK 3.0 band 3 |
| 题目 | tímù | HSK5 | หัวข้อ โจทย์ | in HSK 3.0 band 3 |
| 体会 | tǐhuì | HSK5 | เข้าใจจากประสบการณ์ ซาบซึ้ง | in HSK 3.0 band 3 |
| 体现 | tǐxiàn | HSK5 | สะท้อนให้เห็น แสดงออก | in HSK 3.0 band 3 |
| 体验 | tǐyàn | HSK5 | สัมผัสด้วยตนเอง | in HSK 3.0 band 3 |
| 天空 | tiānkōng | HSK5 | ท้องฟ้า | in HSK 3.0 band 3 |
| 天真 | tiānzhēn | HSK5 | ไร้เดียงสา | in HSK 3.0 band 4 |
| 调皮 | tiáopí | HSK5 | ซุกซน | in HSK 3.0 band 4 |
| 调整 | tiáozhěng | HSK5 | ปรับ ปรับแก้ | in HSK 3.0 band 3 |
| 挑战 | tiǎozhàn | HSK5 | ท้าทาย; ความท้าทาย | in HSK 3.0 band 4 |
| 通常 | tōngcháng | HSK5 | ตามปกติ โดยทั่วไป | in HSK 3.0 band 3 |
| 统一 | tǒngyī | HSK5 | รวมเป็นหนึ่ง, ทำให้เป็นเอกภาพ | in HSK 3.0 band 4 |
| 痛苦 | tòngkǔ | HSK5 | ทุกข์ทรมาน, ความเจ็บปวด | in HSK 3.0 band 3 |
| 痛快 | tòngkuài | HSK5 | สะใจ, สบายใจ, ตรงไปตรงมา | in HSK 3.0 band 4 |
| 投入 | tóurù | HSK5 | ทุ่มเท, ใส่เข้าไป, ลงทุน | in HSK 3.0 band 4 |
| 投资 | tóuzī | HSK5 | ลงทุน, เงินลงทุน | in HSK 3.0 band 4 |
| 透明 | tòumíng | HSK5 | โปร่งใส | in HSK 3.0 band 4 |
| 突出 | tūchū | HSK5 | โดดเด่น, ยื่นออกมา | in HSK 3.0 band 3 |
| 土地 | tǔdì | HSK5 | ที่ดิน, ผืนดิน | in HSK 3.0 band 4 |
| 团 | tuán | HSK5 | ก้อน, กลุ่ม, คณะ | in HSK 3.0 band 3 |
| 推广 | tuīguǎng | HSK5 | เผยแพร่, ส่งเสริมให้แพร่หลาย | in HSK 3.0 band 3 |
| 退 | tuì | HSK5 | ถอย, คืน, ลดลง | in HSK 3.0 band 3 |
| 退休 | tuìxiū | HSK5 | เกษียณอายุ | in HSK 3.0 band 3 |
| 外交 | wàijiāo | HSK5 | การทูต, การต่างประเทศ | in HSK 3.0 band 3 |
| 完美 | wánměi | HSK5 | สมบูรณ์แบบ | in HSK 3.0 band 3 |
| 完善 | wánshàn | HSK5 | สมบูรณ์พร้อม, ปรับปรุงให้ดีขึ้น | in HSK 3.0 band 3 |
| 完整 | wánzhěng | HSK5 | ครบถ้วน, สมบูรณ์ไม่ขาดตกบกพร่อง | in HSK 3.0 band 3 |
| 玩具 | wánjù | HSK5 | ของเล่น | in HSK 3.0 band 3 |
| 万一 | wànyī | HSK5 | เผื่อว่า, หากเกิดขึ้นมา | in HSK 3.0 band 4 |
| 网络 | wǎngluò | HSK5 | เครือข่าย, อินเทอร์เน็ต | in HSK 3.0 band 4 |
| 危害 | wēihài | HSK5 | เป็นอันตราย, ทำร้าย | in HSK 3.0 band 3 |
| 微笑 | wēixiào | HSK5 | ยิ้ม, รอยยิ้ม | in HSK 3.0 band 4 |
| 围巾 | wéijīn | HSK5 | ผ้าพันคอ | in HSK 3.0 band 4 |
| 维修 | wéixiū | HSK5 | ซ่อมบำรุง | in HSK 3.0 band 4 |
| 伟大 | wěidà | HSK5 | ยิ่งใหญ่ | in HSK 3.0 band 3 |
| 尾巴 | wěiba | HSK5 | หาง | in HSK 3.0 band 4 |
| 未必 | wèibì | HSK5 | ไม่แน่ว่า, ไม่จำเป็นต้อง | in HSK 3.0 band 4 |
| 未来 | wèilái | HSK5 | อนาคต | in HSK 3.0 band 4 |
| 位于 | wèiyú | HSK5 | ตั้งอยู่ที่ | in HSK 3.0 band 4 |
| 位置 | wèizhi | HSK5 | ตำแหน่ง, ที่ตั้ง | in HSK 3.0 band 4 |
| 温暖 | wēnnuǎn | HSK5 | อบอุ่น | in HSK 3.0 band 3 |
| 文件 | wénjiàn | HSK5 | เอกสาร, ไฟล์ | in HSK 3.0 band 3 |
| 文明 | wénmíng | HSK5 | อารยธรรม, เจริญแล้ว | in HSK 3.0 band 3 |
| 文学 | wénxué | HSK5 | วรรณกรรม | in HSK 3.0 band 3 |
| 文字 | wénzì | HSK5 | ตัวหนังสือ, ภาษาเขียน | in HSK 3.0 band 3 |
| 闻 | wén | HSK5 | ได้กลิ่น, ข่าว, ได้ยิน | in HSK 3.0 band 2 |
| 稳定 | wěndìng | HSK5 | มั่นคง, คงที่ | in HSK 3.0 band 4 |
| 问候 | wènhòu | HSK5 | ทักทาย, ไต่ถามทุกข์สุข | in HSK 3.0 band 4 |
| 握手 | wòshǒu | HSK5 | จับมือ | in HSK 3.0 band 3 |
| 屋子 | wūzi | HSK5 | ห้อง, บ้าน | in HSK 3.0 band 3 |
| 无数 | wúshù | HSK5 | นับไม่ถ้วน | in HSK 3.0 band 4 |
| 无所谓 | wúsuǒwèi | HSK5 | ไม่เป็นไร, อะไรก็ได้ | in HSK 3.0 band 4 |
| 武术 | wǔshù | HSK5 | ศิลปะการต่อสู้, ยุทธวิธี | in HSK 3.0 band 3 |
| 吸收 | xīshōu | HSK5 | ดูดซับ, รับเข้ามา | in HSK 3.0 band 4 |
| 系 | xì | HSK5 | ผูก, เกี่ยวข้อง | in HSK 3.0 band 3 |
| 系统 | xìtǒng | HSK5 | ระบบ | in HSK 3.0 band 4 |
| 细节 | xìjié | HSK5 | รายละเอียด | in HSK 3.0 band 4 |
| 下载 | xiàzǎi | HSK5 | ดาวน์โหลด | in HSK 3.0 band 4 |
| 显得 | xiǎnde | HSK5 | ดูเหมือน, ดู... | in HSK 3.0 band 3 |
| 显然 | xiǎnrán | HSK5 | เห็นได้ชัด | in HSK 3.0 band 3 |
| 显示 | xiǎnshì | HSK5 | แสดงให้เห็น, แสดงผล | in HSK 3.0 band 3 |
| 县 | xiàn | HSK5 | อำเภอ (หน่วยปกครองของจีน) | in HSK 3.0 band 4 |
| 现代 | xiàndài | HSK5 | ยุคปัจจุบัน, สมัยใหม่ | in HSK 3.0 band 3 |
| 现实 | xiànshí | HSK5 | ความเป็นจริง, สอดคล้องกับความเป็นจริง | in HSK 3.0 band 3 |
| 现象 | xiànxiàng | HSK5 | ปรากฏการณ์ | in HSK 3.0 band 3 |
| 限制 | xiànzhì | HSK5 | จำกัด, ข้อจำกัด | in HSK 3.0 band 4 |
| 相处 | xiāngchǔ | HSK5 | อยู่ร่วมกัน, เข้ากัน | in HSK 3.0 band 4 |
| 相当 | xiāngdāng | HSK5 | ค่อนข้าง, เทียบเท่า, เหมาะสม | in HSK 3.0 band 3 |
| 相关 | xiāngguān | HSK5 | เกี่ยวข้องกัน | in HSK 3.0 band 3 |
| 相似 | xiāngsì | HSK5 | คล้ายกัน | in HSK 3.0 band 3 |
| 想念 | xiǎngniàn | HSK5 | คิดถึง | in HSK 3.0 band 4 |
| 想象 | xiǎngxiàng | HSK5 | จินตนาการ, นึกภาพ | in HSK 3.0 band 4 |
| 项 | xiàng | HSK5 | รายการ, ข้อ (ลักษณนาม) | in HSK 3.0 band 4 |
| 项目 | xiàngmù | HSK5 | โครงการ, รายการ | in HSK 3.0 band 4 |
| 消费 | xiāofèi | HSK5 | บริโภค, ใช้จ่าย | in HSK 3.0 band 3 |
| 消化 | xiāohuà | HSK5 | ย่อย | in HSK 3.0 band 4 |
| 消失 | xiāoshī | HSK5 | หายไป | in HSK 3.0 band 3 |
| 销售 | xiāoshòu | HSK5 | ขาย, จำหน่าย | in HSK 3.0 band 4 |
| 效率 | xiàolǜ | HSK5 | ประสิทธิภาพ | in HSK 3.0 band 4 |
| 写作 | xiězuò | HSK5 | การเขียน, งานเขียน | in HSK 3.0 band 3 |
| 心理 | xīnlǐ | HSK5 | จิตใจ, ด้านจิตวิทยา | in HSK 3.0 band 4 |
| 信号 | xìnhào | HSK5 | สัญญาณ | in HSK 3.0 band 2 |
| 信任 | xìnrèn | HSK5 | ไว้วางใจ, เชื่อถือ | in HSK 3.0 band 3 |
| 行动 | xíngdòng | HSK5 | การกระทำ, เคลื่อนไหว | in HSK 3.0 band 2 |
| 行人 | xíngrén | HSK5 | คนเดินถนน | in HSK 3.0 band 2 |
| 行为 | xíngwéi | HSK5 | พฤติกรรม | in HSK 3.0 band 2 |
| 形成 | xíngchéng | HSK5 | ก่อตัวขึ้น, ก่อให้เกิด | in HSK 3.0 band 3 |
| 形容 | xíngróng | HSK5 | บรรยาย, รูปลักษณ์ | in HSK 3.0 band 4 |
| 形式 | xíngshì | HSK5 | รูปแบบ | in HSK 3.0 band 3 |
| 形势 | xíngshì | HSK5 | สถานการณ์, ภูมิประเทศ | in HSK 3.0 band 4 |
| 形象 | xíngxiàng | HSK5 | ภาพลักษณ์, ภาพ | in HSK 3.0 band 3 |
| 形状 | xíngzhuàng | HSK5 | รูปร่าง, รูปทรง | in HSK 3.0 band 3 |
| 幸运 | xìngyùn | HSK5 | โชคดี | in HSK 3.0 band 3 |
| 性质 | xìngzhì | HSK5 | ลักษณะ, ธรรมชาติ, คุณสมบัติ | in HSK 3.0 band 4 |
| 兄弟 | xiōngdì | HSK5 | พี่น้องชาย, น้องชาย | in HSK 3.0 band 4 |
| 修改 | xiūgǎi | HSK5 | แก้ไข | in HSK 3.0 band 3 |
| 宣布 | xuānbù | HSK5 | ประกาศ | in HSK 3.0 band 3 |
| 宣传 | xuānchuán | HSK5 | โฆษณา, ประชาสัมพันธ์, โฆษณาชวนเชื่อ | in HSK 3.0 band 3 |
| 学术 | xuéshù | HSK5 | วิชาการ | in HSK 3.0 band 4 |
| 学问 | xuéwèn | HSK5 | ความรู้, วิชาความรู้ | in HSK 3.0 band 4 |
| 血 | xuè | HSK5 | เลือด | in HSK 3.0 band 3 |
| 寻找 | xúnzhǎo | HSK5 | ค้นหา | in HSK 3.0 band 4 |
| 训练 | xùnliàn | HSK5 | ฝึก, ฝึกอบรม | in HSK 3.0 band 3 |
| 迅速 | xùnsù | HSK5 | รวดเร็ว | in HSK 3.0 band 4 |
| 延长 | yáncháng | HSK5 | ยืดออกไป, ขยายเวลา | in HSK 3.0 band 4 |
| 演讲 | yǎnjiǎng | HSK5 | กล่าวปาฐกถา, สุนทรพจน์ | in HSK 3.0 band 4 |
| 阳台 | yángtái | HSK5 | ระเบียง | in HSK 3.0 band 4 |
| 腰 | yāo | HSK5 | เอว, เอวกางเกง, กลางเขา | in HSK 3.0 band 4 |
| 摇 | yáo | HSK5 | ส่าย, โยก, สั่น | in HSK 3.0 band 4 |
| 业余 | yèyú | HSK5 | นอกเวลางาน, สมัครเล่น | in HSK 3.0 band 4 |
| 夜 | yè | HSK5 | กลางคืน, ค่ำคืน | in HSK 3.0 band 2 |
| 一律 | yīlǜ | HSK5 | เหมือนกันหมด, ไม่มีข้อยกเว้น | in HSK 3.0 band 4 |
| 一再 | yīzài | HSK5 | ซ้ำแล้วซ้ำเล่า | in HSK 3.0 band 4 |
| 一致 | yīzhì | HSK5 | เป็นเอกฉันท์, สอดคล้องกัน | in HSK 3.0 band 4 |
| 依然 | yīrán | HSK5 | ยังคง (เหมือนเดิม) | in HSK 3.0 band 4 |
| 移动 | yídòng | HSK5 | เคลื่อนที่ เคลื่อนย้าย | in HSK 3.0 band 4 |
| 移民 | yímín | HSK5 | อพยพไปอยู่ต่างแดน ผู้อพยพ | in HSK 3.0 band 4 |
| 疑问 | yíwèn | HSK5 | ข้อสงสัย คำถาม | in HSK 3.0 band 4 |
| 以及 | yǐjí | HSK5 | รวมทั้ง และ | in HSK 3.0 band 4 |
| 以来 | yǐlái | HSK5 | ตั้งแต่...เป็นต้นมา | in HSK 3.0 band 3 |
| 亿 | yì | HSK5 | หนึ่งร้อยล้าน | in HSK 3.0 band 2 |
| 义务 | yìwù | HSK5 | หน้าที่ ภาระผูกพัน | in HSK 3.0 band 4 |
| 议论 | yìlùn | HSK5 | วิพากษ์วิจารณ์ พูดคุยแสดงความเห็น | in HSK 3.0 band 4 |
| 意外 | yìwài | HSK5 | ไม่คาดคิด อุบัติเหตุ | in HSK 3.0 band 3 |
| 意义 | yìyì | HSK5 | ความหมาย ความสำคัญ | in HSK 3.0 band 3 |
| 银 | yín | HSK5 | เงิน (โลหะ) | in HSK 3.0 band 3 |
| 迎接 | yíngjiē | HSK5 | ต้อนรับ | in HSK 3.0 band 3 |
| 营养 | yíngyǎng | HSK5 | สารอาหาร โภชนาการ | in HSK 3.0 band 3 |
| 营业 | yíngyè | HSK5 | เปิดดำเนินกิจการ | in HSK 3.0 band 4 |
| 影子 | yǐngzi | HSK5 | เงา | in HSK 3.0 band 4 |
| 应用 | yìngyòng | HSK5 | นำไปใช้ ประยุกต์ใช้ | in HSK 3.0 band 3 |
| 勇气 | yǒngqì | HSK5 | ความกล้าหาญ | in HSK 3.0 band 4 |
| 用途 | yòngtú | HSK5 | การใช้งาน ประโยชน์ใช้สอย | in HSK 3.0 band 4 |
| 优美 | yōuměi | HSK5 | งดงาม ไพเราะ สง่างาม | in HSK 3.0 band 4 |
| 优势 | yōushì | HSK5 | ข้อได้เปรียบ | in HSK 3.0 band 3 |
| 有利 | yǒulì | HSK5 | เป็นประโยชน์ เอื้อประโยชน์ | in HSK 3.0 band 3 |
| 幼儿园 | yòu'éryuán | HSK5 | โรงเรียนอนุบาล | in HSK 3.0 band 4 |
| 玉米 | yùmǐ | HSK5 | ข้าวโพด | in HSK 3.0 band 4 |
| 预报 | yùbào | HSK5 | พยากรณ์ | in HSK 3.0 band 3 |
| 预订 | yùdìng | HSK5 | จองล่วงหน้า | in HSK 3.0 band 4 |
| 预防 | yùfáng | HSK5 | ป้องกันล่วงหน้า | in HSK 3.0 band 3 |
| 员工 | yuángōng | HSK5 | พนักงาน | in HSK 3.0 band 3 |
| 原料 | yuánliào | HSK5 | วัตถุดิบ | in HSK 3.0 band 4 |
| 原则 | yuánzé | HSK5 | หลักการ | in HSK 3.0 band 4 |
| 圆 | yuán | HSK5 | กลม วงกลม | in HSK 3.0 band 4 |
| 愿望 | yuànwàng | HSK5 | ความปรารถนา | in HSK 3.0 band 3 |
| 运气 | yùnqi | HSK5 | โชค ดวง | in HSK 3.0 band 4 |
| 运输 | yùnshū | HSK5 | การขนส่ง | in HSK 3.0 band 3 |
| 运用 | yùnyòng | HSK5 | นำมาใช้ ประยุกต์ใช้ | in HSK 3.0 band 4 |
| 再三 | zàisān | HSK5 | ซ้ำแล้วซ้ำเล่า | in HSK 3.0 band 4 |
| 在乎 | zàihu | HSK5 | แคร์ ใส่ใจ | in HSK 3.0 band 4 |
| 在于 | zàiyú | HSK5 | อยู่ที่ ขึ้นอยู่กับ | in HSK 3.0 band 4 |
| 赞成 | zànchéng | HSK5 | เห็นด้วย | in HSK 3.0 band 4 |
| 造成 | zàochéng | HSK5 | ก่อให้เกิด ทำให้เกิด | in HSK 3.0 band 3 |
| 展开 | zhǎnkāi | HSK5 | กางออก ดำเนินการอย่างเต็มที่ | in HSK 3.0 band 3 |
| 占 | zhàn | HSK5 | ยึด ครอบครอง | in HSK 3.0 band 2 |
| 战争 | zhànzhēng | HSK5 | สงคราม | in HSK 3.0 band 4 |
| 着火 | zháohuǒ | HSK5 | ไฟไหม้ ติดไฟ | in HSK 3.0 band 4 |
| 召开 | zhàokāi | HSK5 | เรียกประชุม จัดประชุม | in HSK 3.0 band 4 |
| 针对 | zhēnduì | HSK5 | มุ่งเป้าไปที่ พุ่งเป้า | in HSK 3.0 band 4 |
| 真实 | zhēnshí | HSK5 | จริง แท้จริง | in HSK 3.0 band 3 |
| 阵 | zhèn | HSK5 | ช่วง ระลอก (ลักษณนาม) | in HSK 3.0 band 4 |
| 争论 | zhēnglùn | HSK5 | โต้เถียง ถกเถียง | in HSK 3.0 band 4 |
| 争取 | zhēngqǔ | HSK5 | พยายามให้ได้มา แข่งขันเพื่อให้ได้ | in HSK 3.0 band 3 |
| 征求 | zhēngqiú | HSK5 | ขอ (ความเห็น) รับฟัง | in HSK 3.0 band 4 |
| 整个 | zhěnggè | HSK5 | ทั้งหมด ทั้ง | in HSK 3.0 band 3 |
| 整齐 | zhěngqí | HSK5 | เป็นระเบียบ เรียบร้อย | in HSK 3.0 band 3 |
| 整体 | zhěngtǐ | HSK5 | ส่วนรวม ภาพรวม | in HSK 3.0 band 3 |
| 正 | zhèng | HSK5 | ตรง พอดี กำลัง | in HSK 3.0 band 1 |
| 证件 | zhèngjiàn | HSK5 | เอกสารยืนยันตัวตน | in HSK 3.0 band 3 |
| 证据 | zhèngjù | HSK5 | หลักฐาน | in HSK 3.0 band 3 |
| 政府 | zhèngfǔ | HSK5 | รัฐบาล | in HSK 3.0 band 4 |
| 政治 | zhèngzhì | HSK5 | การเมือง | in HSK 3.0 band 4 |
| 支 | zhī | HSK5 | ค้ำ ยัน (ลักษณนามแท่ง ด้าม เพลง) | in HSK 3.0 band 3 |
| 直 | zhí | HSK5 | ตรง | in HSK 3.0 band 3 |
| 指导 | zhǐdǎo | HSK5 | ชี้แนะ แนะนำ | in HSK 3.0 band 3 |
| 指挥 | zhǐhuī | HSK5 | บัญชาการ ควบคุมวง | in HSK 3.0 band 4 |
| 至今 | zhìjīn | HSK5 | จนถึงทุกวันนี้ | in HSK 3.0 band 3 |
| 志愿者 | zhìyuànzhě | HSK5 | อาสาสมัคร | in HSK 3.0 band 3 |
| 制定 | zhìdìng | HSK5 | กำหนด บัญญัติ ร่าง (กฎ แผน) | in HSK 3.0 band 3 |
| 制度 | zhìdù | HSK5 | ระบบ ระเบียบ | in HSK 3.0 band 3 |
| 制造 | zhìzào | HSK5 | ผลิต สร้าง | in HSK 3.0 band 3 |
| 制作 | zhìzuò | HSK5 | ทำ ผลิต (งานฝีมือ งานสร้างสรรค์) | in HSK 3.0 band 3 |
| 治疗 | zhìliáo | HSK5 | รักษา (โรค) | in HSK 3.0 band 4 |
| 中介 | zhōngjiè | HSK5 | ตัวกลาง นายหน้า | in HSK 3.0 band 4 |
| 中心 | zhōngxīn | HSK5 | ศูนย์กลาง ใจกลาง | in HSK 3.0 band 2 |
| 种类 | zhǒnglèi | HSK5 | ประเภท ชนิด | in HSK 3.0 band 4 |
| 重大 | zhòngdà | HSK5 | สำคัญยิ่ง ใหญ่หลวง | in HSK 3.0 band 3 |
| 重量 | zhòngliàng | HSK5 | น้ำหนัก | in HSK 3.0 band 4 |
| 猪 | zhū | HSK5 | หมู | in HSK 3.0 band 3 |
| 逐步 | zhúbù | HSK5 | ทีละขั้น | in HSK 3.0 band 4 |
| 逐渐 | zhújiàn | HSK5 | ค่อยๆ | in HSK 3.0 band 4 |
| 主持 | zhǔchí | HSK5 | ดำเนินรายการ เป็นประธานดำเนินการ | in HSK 3.0 band 3 |
| 主动 | zhǔdòng | HSK5 | ริเริ่มเอง เป็นฝ่ายกระทำ | in HSK 3.0 band 3 |
| 主人 | zhǔrén | HSK5 | เจ้าของ เจ้าบ้าน | in HSK 3.0 band 2 |
| 主任 | zhǔrèn | HSK5 | หัวหน้า ผู้อำนวยการ | in HSK 3.0 band 3 |
| 主题 | zhǔtí | HSK5 | หัวข้อหลัก ธีม | in HSK 3.0 band 4 |
| 主席 | zhǔxí | HSK5 | ประธาน | in HSK 3.0 band 4 |
| 主张 | zhǔzhāng | HSK5 | ยึดถือความเห็น สนับสนุน ข้อเสนอ | in HSK 3.0 band 3 |
| 祝福 | zhùfú | HSK5 | อวยพร | in HSK 3.0 band 4 |
| 抓 | zhuā | HSK5 | คว้า จับ | in HSK 3.0 band 3 |
| 抓紧 | zhuājǐn | HSK5 | จับแน่น รีบฉวย | in HSK 3.0 band 4 |
| 专家 | zhuānjiā | HSK5 | ผู้เชี่ยวชาญ | in HSK 3.0 band 3 |
| 专心 | zhuānxīn | HSK5 | ตั้งใจ จดจ่อ | in HSK 3.0 band 4 |
| 转变 | zhuǎnbiàn | HSK5 | เปลี่ยนแปลง | in HSK 3.0 band 3 |
| 转告 | zhuǎngào | HSK5 | ฝากบอกต่อ | in HSK 3.0 band 4 |
| 装 | zhuāng | HSK5 | ติดตั้ง ใส่ บรรจุ แต่งกาย | in HSK 3.0 band 2 |
| 装修 | zhuāngxiū | HSK5 | ตกแต่งปรับปรุงบ้าน | in HSK 3.0 band 4 |
| 状况 | zhuàngkuàng | HSK5 | สภาพ สถานการณ์ | in HSK 3.0 band 3 |
| 状态 | zhuàngtài | HSK5 | สภาวะ สภาพ | in HSK 3.0 band 3 |
| 追 | zhuī | HSK5 | ไล่ตาม สืบหา | in HSK 3.0 band 3 |
| 追求 | zhuīqiú | HSK5 | แสวงหา ไล่ตามอุดมคติ จีบ | in HSK 3.0 band 4 |
| 资格 | zīgé | HSK5 | คุณสมบัติ สิทธิ์ | in HSK 3.0 band 3 |
| 资金 | zījīn | HSK5 | เงินทุน | in HSK 3.0 band 3 |
| 资料 | zīliào | HSK5 | ข้อมูล เอกสาร | in HSK 3.0 band 4 |
| 资源 | zīyuán | HSK5 | ทรัพยากร | in HSK 3.0 band 4 |
| 自从 | zìcóng | HSK5 | ตั้งแต่ | in HSK 3.0 band 3 |
| 自动 | zìdòng | HSK5 | อัตโนมัติ โดยสมัครใจ | in HSK 3.0 band 3 |
| 自觉 | zìjué | HSK5 | รู้สึกตัว สำนึกเอง | in HSK 3.0 band 3 |
| 自由 | zìyóu | HSK5 | อิสระ เสรีภาพ | in HSK 3.0 band 2 |
| 字母 | zìmǔ | HSK5 | ตัวอักษร (ในภาษา) | in HSK 3.0 band 4 |
| 综合 | zōnghé | HSK5 | รวบรวม ผสมผสาน | in HSK 3.0 band 4 |
| 总共 | zǒnggòng | HSK5 | รวมทั้งหมด | in HSK 3.0 band 4 |
| 总理 | zǒnglǐ | HSK5 | นายกรัฐมนตรี | in HSK 3.0 band 4 |
| 总统 | zǒngtǒng | HSK5 | ประธานาธิบดี | in HSK 3.0 band 4 |
| 总之 | zǒngzhī | HSK5 | สรุปแล้ว | in HSK 3.0 band 4 |
| 阻止 | zǔzhǐ | HSK5 | ขัดขวาง ห้ามปราม | in HSK 3.0 band 4 |
| 组 | zǔ | HSK5 | จัดตั้ง กลุ่ม ชุด | in HSK 3.0 band 2 |
| 组成 | zǔchéng | HSK5 | ประกอบเป็น | in HSK 3.0 band 2 |
| 组合 | zǔhé | HSK5 | รวมกัน ชุดผสม | in HSK 3.0 band 3 |
| 最初 | zuìchū | HSK5 | แรกเริ่ม ตอนแรกสุด | in HSK 3.0 band 4 |
| 作品 | zuòpǐn | HSK5 | ผลงาน (ศิลปะ วรรณกรรม) | in HSK 3.0 band 3 |
| 作为 | zuòwéi | HSK5 | การกระทำ ผลงาน ในฐานะ | in HSK 3.0 band 4 |
| 作文 | zuòwén | HSK5 | เรียงความ เขียนเรียงความ | in HSK 3.0 band 2 |

## Vocabulary mismatches

Pronunciation comparison over every matched reference row: exact: 1,819, neutral-tone difference: 20, tone-sandhi spelling: 15, different reading (polyphone): 10, tone difference: 5.

| Chinese | Existing value | Reference value | Difference type | Proposed action |
|---|---|---|---|---|
| 打 | dǎ | dá (hsk30-b4-0134) | different reading (polyphone) | Review: reference lists a reading the existing entry lacks; propose adding it to readings after approval. |
| 一下儿 | yíxiàr | yīxiàr (hsk30-b1-0434) | tone-sandhi spelling | No change: existing keeps citation tones of 一/不; reference uses spoken sandhi (or vice versa). Display both if desired. |
| 一下儿 | yíxiàr | yīxiàr (hsk30-b5-0893) | tone-sandhi spelling | No change: existing keeps citation tones of 一/不; reference uses spoken sandhi (or vice versa). Display both if desired. |
| 背 | bēi | bèi (hsk30-b2-0017) | different reading (polyphone) | Review: reference lists a reading the existing entry lacks; propose adding it to readings after approval. |
| 背 | bēi | bèi (hsk30-b3-0030) | different reading (polyphone) | Review: reference lists a reading the existing entry lacks; propose adding it to readings after approval. |
| 道理 | dàoli | dàolǐ (hsk30-b2-0113) | neutral-tone difference | Review: add reference neutral-tone form as accepted variant; keep existing ID. |
| 精神 | jīngshén | jīngshen (hsk30-b3-0387) | neutral-tone difference | Review: add reference neutral-tone form as accepted variant; keep existing ID. |
| 力量 | lìliang | lìliàng (hsk30-b3-0444) | neutral-tone difference | Review: add reference neutral-tone form as accepted variant; keep existing ID. |
| 系 | xì | jì (hsk30-b4-0364) | different reading (polyphone) | Review: reference lists a reading the existing entry lacks; propose adding it to readings after approval. |
| 血 | xuè | xiě (hsk30-b3-0798) | different reading (polyphone) | Review: reference lists a reading the existing entry lacks; propose adding it to readings after approval. |
| 不要紧 | búyàojǐn | bùyàojǐn (hsk30-b4-0052) | tone-sandhi spelling | No change: existing keeps citation tones of 一/不; reference uses spoken sandhi (or vice versa). Display both if desired. |
| 动画片 | dònghuàpiān | dònghuàpiàn (hsk30-b4-0195) | tone difference | Review against a dictionary; update pinyin only after approval. |
| 合同 | hétong | hétóng (hsk30-b4-0318) | neutral-tone difference | Review: add reference neutral-tone form as accepted variant; keep existing ID. |
| 划 | huá | huà (hsk30-b4-0329) | different reading (polyphone) | Review: reference lists a reading the existing entry lacks; propose adding it to readings after approval. |
| 教训 | jiàoxun | jiàoxùn (hsk30-b4-0398) | neutral-tone difference | Review: add reference neutral-tone form as accepted variant; keep existing ID. |
| 老婆 | lǎopó | lǎopo (hsk30-b4-0461) | neutral-tone difference | Review: add reference neutral-tone form as accepted variant; keep existing ID. |
| 落 | là | luò (hsk30-b4-0500) | different reading (polyphone) | Review: reference lists a reading the existing entry lacks; propose adding it to readings after approval. |
| 脑袋 | nǎodài | nǎodai (hsk30-b4-0535) | neutral-tone difference | Review: add reference neutral-tone form as accepted variant; keep existing ID. |
| 散 | sǎn | sàn (hsk30-b4-0608) | different reading (polyphone) | Review: reference lists a reading the existing entry lacks; propose adding it to readings after approval. |
| 位置 | wèizhi | wèizhì (hsk30-b4-0758) | neutral-tone difference | Review: add reference neutral-tone form as accepted variant; keep existing ID. |
| 下载 | xiàzǎi | xiàzài (hsk30-b4-0788) | tone difference | Review against a dictionary; update pinyin only after approval. |
| 学问 | xuéwèn | xuéwen (hsk30-b4-0834) | neutral-tone difference | Review: add reference neutral-tone form as accepted variant; keep existing ID. |
| 应 | yīng | yìng (hsk30-b5-0908) | different reading (polyphone) | Review: reference lists a reading the existing entry lacks; propose adding it to readings after approval. |
| 岸上 | ànshàng | àn shang (hsk30-b5-0003) | neutral-tone difference | Review: add reference neutral-tone form as accepted variant; keep existing ID. |
| 比方 | bǐfāng | bǐfang (hsk30-b5-0026) | neutral-tone difference | Review: add reference neutral-tone form as accepted variant; keep existing ID. |
| 编辑 | biānjí | biānji (hsk30-b5-0036) | neutral-tone difference | Review: add reference neutral-tone form as accepted variant; keep existing ID. |
| 不顾 | búgù | bùgù (hsk30-b5-0051) | tone-sandhi spelling | No change: existing keeps citation tones of 一/不; reference uses spoken sandhi (or vice versa). Display both if desired. |
| 不利 | búlì | bùlì (hsk30-b5-0052) | tone-sandhi spelling | No change: existing keeps citation tones of 一/不; reference uses spoken sandhi (or vice versa). Display both if desired. |
| 不幸 | búxìng | bùxìng (hsk30-b5-0054) | tone-sandhi spelling | No change: existing keeps citation tones of 一/不; reference uses spoken sandhi (or vice versa). Display both if desired. |
| 不易 | búyì | bùyì (hsk30-b5-0055) | tone-sandhi spelling | No change: existing keeps citation tones of 一/不; reference uses spoken sandhi (or vice versa). Display both if desired. |
| 聪明 | cōngming | cōngmíng (hsk30-b5-0144) | neutral-tone difference | Review: add reference neutral-tone form as accepted variant; keep existing ID. |
| 大都 | dàdōu | dàdū (hsk30-b5-0160) | different reading (polyphone) | Review: reference lists a reading the existing entry lacks; propose adding it to readings after approval. |
| 尽可能 | jǐnkěnéng | jìn kěnéng (hsk30-b5-0406) | tone difference | Review against a dictionary; update pinyin only after approval. |
| 客气 | kèqì | kèqi (hsk30-b5-0443) | neutral-tone difference | Review: add reference neutral-tone form as accepted variant; keep existing ID. |
| 逻辑 | luóji | luójí (hsk30-b5-0487) | neutral-tone difference | Review: add reference neutral-tone form as accepted variant; keep existing ID. |
| 买卖 | mǎimài | mǎimai (hsk30-b5-0491) | neutral-tone difference | Review: add reference neutral-tone form as accepted variant; keep existing ID. |
| 葡萄酒 | pútáojiǔ | pútaojiǔ (hsk30-b5-0568) | tone difference | Review against a dictionary; update pinyin only after approval. |
| 情形 | qíngxíng | qíngxing (hsk30-b5-0604) | neutral-tone difference | Review: add reference neutral-tone form as accepted variant; keep existing ID. |
| 剩下 | shèngxià | shèngxia (hsk30-b5-0677) | neutral-tone difference | Review: add reference neutral-tone form as accepted variant; keep existing ID. |
| 熟悉 | shúxī | shúxi (hsk30-b5-0708) | neutral-tone difference | Review: add reference neutral-tone form as accepted variant; keep existing ID. |
| 一带 | yídài | yīdài (hsk30-b5-0889) | tone-sandhi spelling | No change: existing keeps citation tones of 一/不; reference uses spoken sandhi (or vice versa). Display both if desired. |
| 一句话 | yíjùhuà | yī jù huà (hsk30-b5-0891) | tone-sandhi spelling | No change: existing keeps citation tones of 一/不; reference uses spoken sandhi (or vice versa). Display both if desired. |
| 一路 | yílù | yīlù (hsk30-b5-0892) | tone-sandhi spelling | No change: existing keeps citation tones of 一/不; reference uses spoken sandhi (or vice versa). Display both if desired. |
| 一下子 | yíxiàzi | yīxiàzi (hsk30-b5-0894) | tone-sandhi spelling | No change: existing keeps citation tones of 一/不; reference uses spoken sandhi (or vice versa). Display both if desired. |
| 一向 | yíxiàng | yīxiàng (hsk30-b5-0895) | tone-sandhi spelling | No change: existing keeps citation tones of 一/不; reference uses spoken sandhi (or vice versa). Display both if desired. |
| 一口气 | yìkǒuqì | yīkǒuqì (hsk30-b5-0899) | tone-sandhi spelling | No change: existing keeps citation tones of 一/不; reference uses spoken sandhi (or vice versa). Display both if desired. |
| 一身 | yìshēn | yīshēn (hsk30-b5-0900) | tone-sandhi spelling | No change: existing keeps citation tones of 一/不; reference uses spoken sandhi (or vice versa). Display both if desired. |
| 用不着 | yòngbùzháo | yòngbuzháo (hsk30-b5-0913) | tone difference | Review against a dictionary; update pinyin only after approval. |
| 月饼 | yuèbǐng | yuèbing (hsk30-b5-0945) | neutral-tone difference | Review: add reference neutral-tone form as accepted variant; keep existing ID. |
| 只不过 | zhǐbúguò | zhǐbùguò (hsk30-b5-1011) | tone-sandhi spelling | No change: existing keeps citation tones of 一/不; reference uses spoken sandhi (or vice versa). Display both if desired. |

### Reference readings missing from existing entries

| Chinese | Existing readings | Reference rows (band, pinyin) |
|---|---|---|
| 打 | dǎ | 1: dǎ; 4: dá; 5: dǎ |
| 背 | bēi | 2: bèi; 3: bēi; 3: bèi |
| 精神 | jīngshén | 3: jīngshén; 3: jīngshen |
| 系 | xì | 3: xì; 4: jì |
| 划 | huá | 4: huá; 4: huà |
| 落 | là | 4: luò; 5: là |
| 散 | sǎn | 4: sàn; 5: sǎn |
| 应 | yīng | 4: yīng; 5: yìng |
| 编辑 | biānjí | 5: biānjí; 5: biānji |

Meaning and part-of-speech mismatches cannot be verified automatically because the reference CSVs contain neither field.

## Proposed part-of-speech updates

The existing dataset already carries generated POS labels (English codes). The proposal normalises them to the 15-class taxonomy (名词 … 其他), cross-checks words that also occur in the new HSK 4 dataset, and flags entries for manual review. Full list for all 2,163 entries: `reports/hsk5-pos-proposal.csv` (and `data/proposals/hsk5-pos-proposal.json`).

Entries needing review: **145**

| Chinese | Pinyin | Current | Proposed | Review notes |
|---|---|---|---|---|
| 把握 | bǎwò | noun | 名词 | differs from HSK 4 enrichment (noun / verb) |
| 包裹 | bāoguǒ | noun | 名词 | differs from HSK 4 enrichment (noun / verb) |
| 保险 | bǎoxiǎn | noun | 名词 | differs from HSK 4 enrichment (adjective / noun) |
| 报道 | bàodào | verb | 动词 | differs from HSK 4 enrichment (noun / verb) |
| 报告 | bàogào | verb | 动词 | differs from HSK 4 enrichment (noun / verb) |
| 背 | bēi | verb | 动词 | differs from HSK 4 enrichment (noun / verb) |
| 必然 | bìrán | adjective | 形容词 | differs from HSK 4 enrichment (adjective / adverb) |
| 辩论 | biànlùn | verb | 动词 | differs from HSK 4 enrichment (noun / verb) |
| 标志 | biāozhì | noun | 名词 | differs from HSK 4 enrichment (noun / verb) |
| 表现 | biǎoxiàn | verb | 动词 | differs from HSK 4 enrichment (noun / verb) |
| 不断 | bùduàn | adverb | 副词 | differs from HSK 4 enrichment (adverb / verb) |
| 不如 | bùrú | verb | 动词 | differs from HSK 4 enrichment (conjunction / verb) |
| 不要紧 | búyàojǐn | adjective | 形容词 | differs from HSK 4 enrichment (adjective / fixed expression) |
| 采访 | cǎifǎng | verb | 动词 | differs from HSK 4 enrichment (noun / verb) |
| 参考 | cānkǎo | verb | 动词 | differs from HSK 4 enrichment (noun / verb) |
| 超级 | chāojí | adjective | 形容词 | differs from HSK 4 enrichment (adjective / adverb) |
| 朝 | cháo | preposition | 介词 | differs from HSK 4 enrichment (preposition / verb) |
| 吵 | chǎo | verb | 动词 | differs from HSK 4 enrichment (adjective / verb) |
| 彻底 | chèdǐ | adjective | 形容词 | differs from HSK 4 enrichment (adjective / adverb) |
| 沉默 | chénmò | adjective | 形容词 | differs from HSK 4 enrichment (adjective / verb) |
| 成人 | chéngrén | noun | 名词 | differs from HSK 4 enrichment (noun / verb) |
| 成熟 | chéngshú | adjective | 形容词 | differs from HSK 4 enrichment (adjective / verb) |
| 充分 | chōngfèn | adjective | 形容词 | differs from HSK 4 enrichment (adjective / adverb) |
| 出口 | chūkǒu | noun | 名词 | differs from HSK 4 enrichment (noun / verb) |
| 传说 | chuánshuō | noun | 名词 | differs from HSK 4 enrichment (noun / verb) |
| 传统 | chuántǒng | noun | 名词 | differs from HSK 4 enrichment (adjective / noun) |
| 刺激 | cìjī | verb | 动词 | differs from HSK 4 enrichment (adjective / noun / verb) |
| 从前 | cóngqián | noun, adverb | 名词 · 副词 | differs from HSK 4 enrichment (noun) |
| 打工 | dǎgōng | verb | 动词 | differs from HSK 4 enrichment (fixed expression / verb) |
| 打交道 | dǎjiāodào | verb, phrase | 动词 · 固定短语 | label renamed to standard taxonomy: phrase→fixed expression |
| 打喷嚏 | dǎpēntì | verb, phrase | 动词 · 固定短语 | label renamed to standard taxonomy: phrase→fixed expression |
| 单独 | dāndú | adverb, adjective | 副词 · 形容词 | differs from HSK 4 enrichment (adverb) |
| 当地 | dāngdì | noun, adjective | 名词 · 形容词 | differs from HSK 4 enrichment (noun) |
| 滴 | dī | noun, verb, measure word | 名词 · 动词 · 量词 | 3+ classes – verify |
| 堆 | duī | verb, noun, measure word | 动词 · 名词 · 量词 | 3+ classes – verify |
| 顶 | dǐng | noun, verb, measure word | 名词 · 动词 · 量词 | 3+ classes – verify |
| 独立 | dúlì | adjective, noun, verb | 形容词 · 名词 · 动词 | 3+ classes – verify; differs from HSK 4 enrichment (adjective / verb) |
| 顿 | dùn | measure word, verb, adverb | 量词 · 动词 · 副词 | 3+ classes – verify; differs from HSK 4 enrichment (measure word) |
| 方 | fāng | noun, adjective, measure word, adverb | 名词 · 形容词 · 量词 · 副词 | 3+ classes – verify; differs from HSK 4 enrichment (adjective / noun) |
| 非 | fēi | adverb, verb | 副词 · 动词 | differs from HSK 4 enrichment (adverb / other) |
| 分别 | fēnbié | verb, noun, adverb | 动词 · 名词 · 副词 | 3+ classes – verify |
| 否定 | fǒudìng | verb | 动词 | differs from HSK 4 enrichment (adjective / verb) |
| 概括 | gàikuò | verb | 动词 | differs from HSK 4 enrichment (adjective / verb) |
| 根本 | gēnběn | noun, adjective, adverb | 名词 · 形容词 · 副词 | 3+ classes – verify |
| 构成 | gòuchéng | verb | 动词 | differs from HSK 4 enrichment (noun / verb) |
| 怪不得 | guàibude | phrase, verb | 固定短语 · 动词 | label renamed to standard taxonomy: phrase→fixed expression |
| 规律 | guīlǜ | noun | 名词 | differs from HSK 4 enrichment (adjective / noun) |
| 果然 | guǒrán | adverb, conjunction | 副词 · 连词 | differs from HSK 4 enrichment (adverb) |
| 合作 | hézuò | verb | 动词 | differs from HSK 4 enrichment (noun / verb) |
| 呼吸 | hūxī | verb | 动词 | differs from HSK 4 enrichment (noun / verb) |
| 黄金 | huángjīn | noun, adjective | 名词 · 形容词 | differs from HSK 4 enrichment (noun) |
| 基本 | jīběn | adjective, noun, adverb | 形容词 · 名词 · 副词 | 3+ classes – verify; differs from HSK 4 enrichment (adjective) |
| 急忙 | jímáng | adverb | 副词 | differs from HSK 4 enrichment (adjective / adverb) |
| 集合 | jíhé | verb | 动词 | differs from HSK 4 enrichment (noun / verb) |
| 集体 | jítǐ | adjective | 形容词 | differs from HSK 4 enrichment (noun) |
| 集中 | jízhōng | verb | 动词 | differs from HSK 4 enrichment (adjective / verb) |
| 坚决 | jiānjué | adjective | 形容词 | differs from HSK 4 enrichment (adjective / adverb) |
| 讲究 | jiǎngjiu | verb, adjective | 动词 · 形容词 | differs from HSK 4 enrichment (adjective / noun / verb) |
| 接近 | jiējìn | verb | 动词 | differs from HSK 4 enrichment (adjective / verb) |
| 结合 | jiéhé | verb, noun | 动词 · 名词 | differs from HSK 4 enrichment (verb) |
| 进步 | jìnbù | verb, noun, adjective | 动词 · 名词 · 形容词 | 3+ classes – verify |
| 开放 | kāifàng | verb | 动词 | differs from HSK 4 enrichment (adjective / verb) |
| 可见 | kějiàn | conjunction, adjective | 连词 · 形容词 | differs from HSK 4 enrichment (conjunction / verb) |
| 克 | kè | measure word, verb | 量词 · 动词 | differs from HSK 4 enrichment (measure word) |
| 理论 | lǐlùn | noun, verb | 名词 · 动词 | differs from HSK 4 enrichment (noun) |
| 连续 | liánxù | verb, adjective | 动词 · 形容词 | differs from HSK 4 enrichment (adverb / verb) |
| 亮 | liàng | adjective, verb | 形容词 · 动词 | differs from HSK 4 enrichment (adjective) |
| 密切 | mìqiè | adjective | 形容词 | differs from HSK 4 enrichment (adjective / verb) |
| 目前 | mùqián | noun, adverb | 名词 · 副词 | differs from HSK 4 enrichment (noun) |
| 拍 | pāi | verb | 动词 | differs from HSK 4 enrichment (noun / verb) |
| 平衡 | pínghéng | noun, verb, adjective | 名词 · 动词 · 形容词 | 3+ classes – verify |
| 平均 | píngjūn | adjective, verb, adverb | 形容词 · 动词 · 副词 | 3+ classes – verify; differs from HSK 4 enrichment (adjective / verb) |
| 期待 | qīdài | verb, noun | 动词 · 名词 | differs from HSK 4 enrichment (verb) |
| 圈 | quān | noun, verb, measure word | 名词 · 动词 · 量词 | 3+ classes – verify; differs from HSK 4 enrichment (measure word / noun) |
| 吐 | tǔ | verb | 动词 | polyphonic – POS should be split per reading |
| 群 | qún | measure word | 量词 | differs from HSK 4 enrichment (measure word / noun) |
| 如何 | rúhé | adverb, pronoun | 副词 · 代词 | differs from HSK 4 enrichment (pronoun) |
| 如今 | rújīn | adverb | 副词 | differs from HSK 4 enrichment (noun) |
| 无奈 | wúnài | adjective, adverb, conjunction | 形容词 · 副词 · 连词 | 3+ classes – verify |
| 商务 | shāngwù | adjective, noun | 形容词 · 名词 | differs from HSK 4 enrichment (noun) |
| 升 | shēng | verb, measure word | 动词 · 量词 | differs from HSK 4 enrichment (verb) |
| 生产 | shēngchǎn | verb | 动词 | differs from HSK 4 enrichment (noun / verb) |
| 失业 | shīyè | verb, noun | 动词 · 名词 | differs from HSK 4 enrichment (verb) |
| 休闲 | xiūxián | noun, verb, adjective | 名词 · 动词 · 形容词 | 3+ classes – verify |
| 似的 | shìde | adjective, particle | 形容词 · 助词 | differs from HSK 4 enrichment (particle) |
| 事先 | shìxiān | adverb | 副词 | differs from HSK 4 enrichment (adverb / noun) |
| 首 | shǒu | measure word, noun | 量词 · 名词 | differs from HSK 4 enrichment (measure word) |
| 数 | shǔ | verb | 动词 | differs from HSK 4 enrichment (noun / verb) |
| 说不定 | shuōbudìng | adverb | 副词 | differs from HSK 4 enrichment (adverb / verb) |
| 似乎 | sìhū | adverb, verb | 副词 · 动词 | differs from HSK 4 enrichment (adverb) |
| 所 | suǒ | particle, measure word, noun | 助词 · 量词 · 名词 | 3+ classes – verify; differs from HSK 4 enrichment (measure word / particle) |
| 套 | tào | measure word, verb, noun | 量词 · 动词 · 名词 | 3+ classes – verify; differs from HSK 4 enrichment (measure word) |
| 特色 | tèsè | noun | 名词 | differs from HSK 4 enrichment (adjective / noun) |
| 调整 | tiáozhěng | verb | 动词 | differs from HSK 4 enrichment (noun / verb) |
| 通常 | tōngcháng | adverb, adjective | 副词 · 形容词 | differs from HSK 4 enrichment (adverb) |
| 团 | tuán | noun, measure word, verb | 名词 · 量词 · 动词 | 3+ classes – verify |
| 万一 | wànyī | conjunction | 连词 | differs from HSK 4 enrichment (conjunction / noun) |
| 闻 | wén | verb, noun | 动词 · 名词 | differs from HSK 4 enrichment (verb) |
| 系 | xì | verb | 动词 | differs from HSK 4 enrichment (noun / verb) |
| 系统 | xìtǒng | noun, adjective | 名词 · 形容词 | differs from HSK 4 enrichment (noun) |
| 现代 | xiàndài | noun | 名词 | differs from HSK 4 enrichment (adjective / noun) |
| 相当 | xiāngdāng | adverb, adjective, verb | 副词 · 形容词 · 动词 | 3+ classes – verify |
| 相对 | xiāngduì | adverb, adjective, verb | 副词 · 形容词 · 动词 | 3+ classes – verify |
| 相似 | xiāngsì | adjective, verb | 形容词 · 动词 | differs from HSK 4 enrichment (adjective) |
| 项 | xiàng | measure word, noun | 量词 · 名词 | differs from HSK 4 enrichment (measure word) |
| 心理 | xīnlǐ | noun, adjective | 名词 · 形容词 | differs from HSK 4 enrichment (noun) |
| 形容 | xíngróng | verb, noun | 动词 · 名词 | differs from HSK 4 enrichment (verb) |
| 形象 | xíngxiàng | noun | 名词 | differs from HSK 4 enrichment (adjective / noun) |
| 学术 | xuéshù | adjective, noun | 形容词 · 名词 | differs from HSK 4 enrichment (noun) |
| 一律 | yīlǜ | adjective, adverb | 形容词 · 副词 | differs from HSK 4 enrichment (adverb) |
| 以来 | yǐlái | noun | 名词 | differs from HSK 4 enrichment (other) |
| 银 | yín | noun, adjective | 名词 · 形容词 | differs from HSK 4 enrichment (noun) |
| 针对 | zhēnduì | verb, preposition | 动词 · 介词 | differs from HSK 4 enrichment (verb) |
| 阵 | zhèn | measure word, noun | 量词 · 名词 | differs from HSK 4 enrichment (measure word) |
| 治疗 | zhìliáo | verb, noun | 动词 · 名词 | differs from HSK 4 enrichment (verb) |
| 中介 | zhōngjiè | noun, verb | 名词 · 动词 | differs from HSK 4 enrichment (noun) |
| 专心 | zhuānxīn | adjective, verb | 形容词 · 动词 | differs from HSK 4 enrichment (adjective) |
| 装 | zhuāng | verb, noun | 动词 · 名词 | differs from HSK 4 enrichment (verb) |
| 装修 | zhuāngxiū | verb, noun | 动词 · 名词 | differs from HSK 4 enrichment (verb) |
| 自从 | zìcóng | preposition | 介词 | differs from HSK 4 enrichment (conjunction / preposition) |
| 组 | zǔ | verb, noun, measure word | 动词 · 名词 · 量词 | 3+ classes – verify |
| 最初 | zuìchū | adjective, adverb | 形容词 · 副词 | differs from HSK 4 enrichment (noun) |
| 作为 | zuòwéi | noun, verb, preposition | 名词 · 动词 · 介词 | 3+ classes – verify |
| 作文 | zuòwén | noun, verb | 名词 · 动词 | differs from HSK 4 enrichment (noun) |
| 便利 | biànlì | adjective, verb, noun | 形容词 · 动词 · 名词 | 3+ classes – verify |
| 不敢当 | bùgǎndāng | phrase | 固定短语 | label renamed to standard taxonomy: phrase→fixed expression |
| 不能不 | bùnéngbù | phrase | 固定短语 | label renamed to standard taxonomy: phrase→fixed expression |
| 打 | dǎ | preposition, verb | 介词 · 动词 | differs from HSK 4 enrichment (measure word / verb) |
| 得了 | déle | phrase | 固定短语 | label renamed to standard taxonomy: phrase→fixed expression |
| 封 | fēng | verb, measure word | 动词 · 量词 | differs from HSK 4 enrichment (measure word) |
| 高度 | gāodù | noun, adjective, adverb | 名词 · 形容词 · 副词 | 3+ classes – verify |
| 鼓 | gǔ | noun, verb, adjective | 名词 · 动词 · 形容词 | 3+ classes – verify |
| 怪 | guài | verb, adjective, adverb | 动词 · 形容词 · 副词 | 3+ classes – verify |
| 可 | kě | conjunction, adverb, verb | 连词 · 副词 · 动词 | 3+ classes – verify |
| 刻 | kè | verb, measure word | 动词 · 量词 | differs from HSK 4 enrichment (measure word) |
| 肯定 | kěndìng | adjective, adverb, verb | 形容词 · 副词 · 动词 | 3+ classes – verify |
| 牛 | niú | adjective | 形容词 | differs from HSK 4 enrichment (noun) |
| 散 | sǎn | verb, adjective | 动词 · 形容词 | differs from HSK 4 enrichment (verb) |
| 扇 | shān | verb, measure word, noun | 动词 · 量词 · 名词 | 3+ classes – verify; polyphonic – POS should be split per reading |
| 熊 | xióng | noun, verb, adjective | 名词 · 动词 · 形容词 | 3+ classes – verify |
| 一句话 | yíjùhuà | phrase | 固定短语 | label renamed to standard taxonomy: phrase→fixed expression |
| 一下儿 | yíxiàr | adverb, measure word | 副词 · 量词 | differs from HSK 4 enrichment (other) |
| 应 | yīng | auxiliary verb | 动词 | label renamed to standard taxonomy: auxiliary verb→verb |
| 愿 | yuàn | verb, auxiliary verb | 动词 | label renamed to standard taxonomy: auxiliary verb→verb |
| 在内 | zàinèi | phrase | 固定短语 | label renamed to standard taxonomy: phrase→fixed expression |

## Final recommendation

- **Match:** the dataset matches neither list exactly. It contains all 1,067 Band 5 headwords plus 1,096 HSK 2.0 Level 5 words (318 of which are outside HSK 3.0 Bands 1–5).
- **Missing:** nothing from Band 5; 2,378 Band 1–4 headwords if HSK 5 were meant to be cumulative (these are now covered by the separate HSK 4 (3.0) dataset).
- **Additional:** 1,096 versus Band 5; 318 versus the cumulative list.
- **Inconsistent information:** 50 pronunciation differences (mostly tone-sandhi / neutral-tone notation), 9 headwords where the reference lists an extra reading, 0 entries without POS.
- **Recommendation:** keep the existing HSK 5 dataset unchanged as the primary study list (it is a superset of Band 5). Optionally (after approval): (1) add the reference readings listed above to `readings`, (2) accept the reviewed POS proposal, (3) tag each entry with its HSK 3.0 band so you can filter by band.
- **Impact of a future update:** all of these are additive field changes. Vocabulary IDs (`vocab-<hanzi>`) stay the same, so quiz history, Wrong Answer Bank, spaced-repetition schedules and mastery are preserved. Only *removing* or *renaming* a headword would orphan progress; nothing here proposes that.

**Approval needed:** reply with which of the proposed changes (readings / POS / band tags) to apply to HSK 5. Until then the HSK 5 files stay read-only.
