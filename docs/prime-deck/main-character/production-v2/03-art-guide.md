# MAIN CHARACTER | 78장 원화 제작 지시서

[네 사람의 작화 기준](00-art-direction.md) / [합성 규격](02-frame.md) / [검수표](04-QA-TC.md)

도상 색인은 앱의 설명과 대조할 때 씁니다. 프레임 모서리의 별과 명패 양끝의 파도, 중앙 보석과 계열 문양은 도상 수에 넣지 않습니다. 카드에 그릴 대상과 수량은 필수 배치를 따릅니다.

## 스타킹 원화

세 색 모두 [의상 검수 기준](00-art-direction.md#의상-검수)을 따릅니다. 살색에는 얇은 샴페인빛 반사광을, 커피색에는 투명한 연갈색을, 검정에는 피부색이 비치는 먹빛을 남깁니다. 주시점 인물의 착장만 조정하며 다른 인물과 보호대, 신발, 구도는 유지합니다. 원단이 보이는 원화는 67장입니다. 정의는 상반신만 나오고 소드 3과 완드 8은 무인 장면입니다. 이 세 장의 착장은 설정표로만 확인합니다.

## 15초 영상 프롬프트 사용법

카드를 뽑으면 재생하는 15초 영상의 연출 05입니다. 최종 승인 원화 78장을 기준으로 썼습니다. 모든 영상은 9:16 세로 화면이고 음악은 120 BPM 이상입니다. 카드마다 ‘15초 영상’ 아래를 펼쳐 프롬프트 전체를 복사합니다. 공통 작화 기준, 인물 고정, 카드별 의상과 스타킹 색, 금지 사항이 함께 들어 있습니다.

1. 등장인물의 [캐스트 원화와 표정 시트](cast/README.md)는 캐릭터 참조 칸에만 넣습니다. 얼굴과 머리 모양만 참조하고 의상은 프롬프트의 CHARACTERS를 따릅니다. 첫 프레임 칸에 넣으면 영상 맨 앞에 그대로 보입니다.
2. 첫 프레임 칸이 필수인 도구에는 카드별 [시작 단색 이미지](video/start/)를 넣습니다. 0~0.5초에는 인물이 없으므로 참조 이미지가 비치면 이 구간을 잘라 냅니다.
3. 최종 승인 원화(저장소의 `.scratch/prime-deck/ima2-main-character/art/`)는 마지막 프레임 칸에만 넣습니다. 프레임과 명패가 없는 원화를 사용합니다. 카드 원화는 10:17이라 9:16에 맞추면 좌우가 조금 잘립니다. 필수 상징이 잘리지 않는지 확인합니다.
4. 10~12초 무렵에 화면 전체를 덮는 전환이 한 번 있습니다. 덮는 동작은 그 전에 미리 나오지 않아야 합니다. 화면이 다시 열리면 카드의 소품이 모두 제자리에 있어야 합니다. 소품이 서서히 생기면 마지막 프레임을 빼고 생성한 뒤, 화면이 완전히 덮인 순간에 카드 원화로 잘라 붙입니다.
5. 15초를 한 번에 만듭니다. 기준작은 펜타클 3(MC-039)입니다. 컷은 적게 쓰고, 소품이나 눈에서 시작한 카메라가 전신까지 한 번에 물러납니다. 화면을 덮기 직전에는 얼굴로 다가갑니다. MC-014~038 프롬프트의 `NO CUT`은 끊지 않고 이어 가는 장면이고, `EXIT`는 그 움직임의 속도와 방향을 다음 장면이 이어받는 전환입니다. 마지막에는 인물이 멈추고 카드 상징에만 빛이 한 번 지나갑니다.
6. 영상 앞부분에서는 네 사람 모두 평범하고 고른 이로 그립니다. 작화 기준에 있는 해온의 작은 송곳니는 프롬프트에 적거나 강조하지 않습니다. 해온의 얼굴 참조에는 웃는 기준 컷 대신 입을 다문 [정면 얼굴](video/face/haeon.png)을 넣습니다. 마지막 장면의 입 모양은 원화를 따릅니다.
7. 운명의 수레바퀴의 T A R O는 영상에서 비워 두고 후반 작업에서 넣습니다.
8. 결과물은 [검수표](04-QA-TC.md)의 F 항목으로 확인하고, 고칠 점은 [영상 검수](video/REVIEW.md)에 카드별로 적습니다. 도상 수량과 인체는 마지막 장면에서 한 번 더 셉니다.

‘4초 연출’의 동작은 영상 안에 한 장면으로 넣었습니다. 화면이 열린 뒤 소품을 새로 나타나게 하는 동작은 전환 앞으로 옮기거나 뺐습니다. 보관 중인 영상 샘플은 컵 10(MC-032), 완드 5(MC-069), 완드 7(MC-071), 완드 킹(MC-078)입니다. 이 문서의 구도 설명과 승인 원화가 다르면 영상은 승인 원화를 따릅니다.

### 연출 변경 기록

- ~~01　소품과 그래픽 중심 구성~~ → 첫 프레임에 묶이고 인물이 덜 보여 철회했습니다.
- ~~02　캐릭터 뽑기 구성. 소품과 배경이 조립되며 원화로 연결~~ → 참조 이미지가 첫 프레임에 보이고 소품이 서서히 생겨 철회했습니다. 이경 편은 96 BPM이라 힘이 빠졌습니다.
- ~~03　단색으로 시작하고 120 BPM 이상으로 올렸습니다. 화면 전체를 덮는 전환 뒤에 완성된 카드 장면을 보여 줍니다.~~ → 승인 원화와 의상, 구도, 자세가 다른 카드가 있어 04로 바꿨습니다.
- ~~04　03의 시작 단색과 빠르기, 전환 방식을 잇고 의상과 전환 직전 동작, 마지막 장면을 승인 원화 78장에 맞췄습니다. 마지막 1초 이상은 원화 자세로 멈춥니다.~~ → 단색 배경이 길어 단조롭고 전환 뒤가 정지 그림처럼 보여 05로 바꿨습니다.
- 05　04 샘플에서 전환 뒤가 정지 그림처럼 보이고 완드 5의 배경이 단조로웠습니다. 원화의 배경을 앞부분부터 쓰고, 전환 앞뒤의 위치를 맞추며, 인물이 움직이면서 원화 자세로 들어가도록 바꿨습니다.
  - ~~다음 샘플: 완드 7(MC-071), 컵 10(MC-032)~~ → 두 편을 확인하고 05를 78장 전체에 적용했습니다.
  - 샘플에서 찾은 문제를 막는 조건을 더했습니다. 덮는 동작은 한 번만 나오고, 소품은 손에서 사라지지 않으며, 카메라는 다리에 가까이 가지 않습니다. 배경은 첫 장면부터 원화와 같은 장소이고 마지막 음은 끝까지 울립니다. 완드 5와 완드 킹은 먼저 쓴 05 문구를 그대로 둡니다.
  - 처음 만든 네 편은 모두 보관합니다. 수정 후보는 완드 5(MC-069), 완드 킹(MC-078), 완드 7(MC-071)이며 [영상 검수](video/REVIEW.md)에서 수정 여부를 정합니다.
  - 펜타클 3(MC-039)을 기준작으로 정하고 나머지를 보완했습니다. 한 장면에는 한 동작만 두고, 카드 상징과 관계없는 소품은 뺐습니다. 스타킹 색은 모든 장면에서 원화와 같고, 음악은 14.5초까지 줄지 않습니다.
  - ~~그록 몫(MC-001~038, 컵 10 제외)~~ → 그록 몫(MC-001~013)은 같은 내용을 여섯 컷으로 나눈 `.scratch/prime-deck/ima2-main-character/grok-cuts-06/`의 카드별 파일로 만듭니다. 한 번에 만든다는 사용법 5번은 그록 몫에 적용하지 않습니다. 한 번에 만든 두 편에서 컷이 뭉개지고 화면을 덮는 전환이 빠졌기 때문입니다.
  - ~~MC-014~038(컵 10 제외)도 여섯 컷으로 나눠 제작~~ → 뮤즈가 맡으며, 펜타클 3처럼 15초를 한 번에 만듭니다. 컷을 나눠 붙이면 흐름이 끊기고 전환이 밋밋했습니다.
  - 장면 사이를 그냥 자르지 않습니다. ~~MC-014~038에는 카드마다 다른 전환을 `EXIT`로 네 번 적었고~~ → 펜타클 3처럼 이어 찍는 `NO CUT`과 크게 움직이는 `EXIT`를 섞었고, 나머지는 빠르게 훑기, 동작 맞춰 잇기, 회전, 뚫고 들어가기 가운데 골라 씁니다. 화면 전체를 덮는 전환은 그대로 한 번입니다.
  - 해온의 송곳니를 강조하던 문구를 뺐습니다. 송곳니가 과하게 나오고 다른 인물에게 번지는 것을 막으려는 것입니다. ~~해온만 활짝 웃을 때 아주 작은 끝이 보일 수 있습니다.~~ → 송곳니라는 말이 오히려 강조가 될 수 있어 프롬프트에서 모두 빼고, 해온의 얼굴 참조도 입을 다문 얼굴로 바꿨습니다.

## 메이저 / 카메라 앞에 서기까지

첫발부터 네 명이 함께 서는 순간까지 리오의 선택을 따라갑니다. 갈등과 상실은 해진시의 벽화, 투사 영상과 사물로 표현합니다.

### MC-001 바보 / The Fool

**첫발**　촬영을 부탁받은 리오가 파란 계단 마지막 단을 딛기 직전 뒤돌아봅니다.

- 인물과 연기　한리오 04 대표 표정
- 시점 인물 착장　살색
- 렌즈와 구도　24 mm  발치에서 우상향. 계단 끝에 앞발, 아래에 바다
- 빛　맑은 오후의 왼쪽 역광, 살구색 반사광과 청명한 파랑
- 필수 배치　흰 개 한 마리는 뒤꿈치 곁, 흰 장미는 손에, 작은 봇짐은 어깨에
- 도상 색인　절벽 끝의 발걸음 / 흰 장미 / 작은 봇짐 / 곁을 따르는 개
- 4초 연출　개가 먼저 귀를 세우고 리본이 뒤따라 뜸
- 검수 조건　앞발 밑의 빈틈과 개의 시선이 보이고 장미가 가방 장식으로 붙지 않음
- 명패　0 / [명패 SVG](frames/svg/the-fool.svg) / [투명 PNG](frames/png/the-fool.png) / 납품 파일 `art/the-fool.webp`
- 15초 영상　해안 마을을 내달리던 리오가 흰 강아지와 함께 파란 계단을 뛰어오릅니다. 리오가 던진 흰 장미의 꽃잎이 화면을 덮었다 걷히면, 그 장미를 다시 든 채 계단 위에서 돌아보며 웃는 원화로 이어집니다. 시작 단색은 [#1F4FD8](video/start/the-fool.png)입니다.
- 영상 상태　그록이 만든 첫 영상은 폐기하고 다시 만듭니다.

<details><summary>MC-001 영상 프롬프트 05 / 9:16 / 15초</summary>

```text
15-second vertical 9:16 hand-drawn Japanese 2D anime film, road-movie pop energy, cut like a music video. One clear action per shot, close and wide alternating. No plain cuts: change shots on the beat with whip pans, match cuts, spins or zoom-throughs. From the first character shot to the last, use the same soft painterly shading, light and colour as the end frame. First image: flat #1F4FD8, no person, 0.0s only. Character images: face and hair reference only, never shown as frames. Approved key art: END frame only.

CHARACTER | adult woman, same outfit throughout, plain even teeth
- Rio, 25: honey-blonde curly twin tails, black ribbons, violet eyes. White off-shoulder short-sleeved top with a magenta graphic and black shoulder straps, black choker with a small star charm, white cuffed shorts, black belt, tan canvas satchel on a brown cross-body strap, white sneakers, sheer nude-tone tights with a soft sheen.

WORLD | A bright seaside hill town: blue stairs climbing to the upper right, white wall, steel handrail and ivy, sea, coastal town and rail viaduct at left, sun top left, wind off the water.

0.0-0.5 Flat cobalt. A white diagonal streaks across it.
0.5-2.4 The streak becomes sunlight on a whitewashed lane. Rio, the only person there, bursts round the corner at us, violet eyes wide, a tilted grin, satchel bouncing, one white rose in her own right hand.
2.4-4.4 Reveal hit: she hops onto a low sea wall, full figure against sky and sea, arms out, and breathes the rose in. Hold.
4.4-6.4 She runs along the sea wall toward us. One small white terrier with a brown collar falls in beside her; she notices, laughs, and speeds up to race it.
6.4-8.4 She and the dog stop at the foot of the blue stairs. She looks up the long climb, and for one beat the grin goes quiet. The dog barks once. She nods.
8.4-10.6 Seen from higher up the stairs: she comes bounding up straight at us, the dog at her heels, twin tails flying, nearer with every step. She winds up and throws the rose at the lens.
10.6-11.4 The rose bursts open on the lens; white petals cover the whole frame.
11.4-13.5 The petals blow past. She has run by us and we have turned with her: now a wide, low back view of the climb, the rose whole again in her own right hand at screen right. Her own right foot lands on the higher step, left leg stretches back, left arm swings low. Her face comes round over her right shoulder last, twin tails flying past and settling; the dog, already beside her at lower left, lifts its head to her.
13.5-15.0 Completely still, matching the end frame: Rio mid-climb looking back at us with an open smile, rose upright, satchel at her left hip, one terrier at lower left, stairs rising to the upper right.

AUDIO | 168 BPM city-pop breakbeat, instrumental: slap bass, guitar chops, brass stabs. Horn hit at 2.4, band cut to one hi-hat at 10.6, full brass at 11.4, major chord from 13.5. Music stays at full level to 14.5; the last note still rings at 15.0.

AVOID | More than one Rio, one dog or one rose, the rose changing hands, climbing on the spot, a close view of hips on the stairs. The covering move shown any earlier, props vanishing from hands, camera close to legs or under skirts, a different place before the end, flat backgrounds after 0.5s, a frozen picture right after the cover, anyone fading in, crossfades, extra fingers, duplicate people, outfit changes, text, logos, frames, 3D look, strobing.
```

</details>

### MC-002 마법사 / The Magician

**손에 든 도구**　리오가 이동 편집대를 펴고 첫 촬영 신호를 보냅니다.

- 인물과 연기　한리오 07 결심
- 시점 인물 착장　검정
- 렌즈와 구도　35 mm  작업대 높이 정면. 양팔로 위아래를 연결
- 빛　유리창의 흰 사광, 크림색 벽과 짙은 남색 명암
- 필수 배치　머리 위 무한대 전선, 허리의 꼬리 문 뱀 버클, 탁자에 완드와 잔과 검과 별 동전 각 1
- 도상 색인　머리 위의 무한대 / 하늘과 땅을 잇는 손끝 / 탁자 위 네 가지 도구 / 허리를 두른 뱀
- 4초 연출　든 손에서 아래 손으로 초점 이동
- 검수 조건　네 도구를 손이 가리지 않고 양손이 반대 방향을 가리킴
- 명패　I / [명패 SVG](frames/svg/the-magician.svg) / [투명 PNG](frames/png/the-magician.png) / 납품 파일 `art/the-magician.webp`
- 15초 영상　리오가 편집 테이블을 미끄러지듯 오가며 네 가지 도구를 차례로 다루는 손재주를 보여 줍니다. 손바닥이 렌즈를 덮었다가 그대로 옆으로 뻗으며 두 팔을 벌린 마법사 원화로 이어집니다. 시작 단색은 [#14204A](video/start/the-magician.png)입니다.

<details><summary>MC-002 영상 프롬프트 05 / 9:16 / 15초</summary>

```text
15-second vertical 9:16 hand-drawn Japanese 2D anime film, heist-caper swagger, cut like a music video. One clear action per shot, close and wide alternating. No plain cuts: change shots on the beat with whip pans, match cuts, spins or zoom-throughs. From the first character shot to the last, use the same soft painterly shading, light and colour as the end frame. First image: flat #14204A, no person, 0.0s only. Character images: face and hair reference only, never shown as frames. Approved key art: END frame only.

CHARACTER | adult woman, same outfit throughout, plain even teeth
- Rio, 25: honey-blonde curly twin tails, black ribbons, violet eyes. White off-shoulder tee with a magenta graphic and black shoulder straps, black choker with a star charm, white cuffed shorts, black belt with a gold snake-ring buckle, chunky white sneakers, sheer black tights.

WORLD | A sunny seaside skate plaza turned outdoor editing set: juice bar at left, ramp and elevated rail at right, a metal flight-case table on casters with two monitors, a control panel, one dark cable looped overhead.

0.0-0.5 Flat navy. A gold line snaps taut across the centre.
0.5-2.0 The line becomes the bright edge of the metal table. Rio slides in behind it, elbows down, violet eyes level with us, brows low, and cracks her knuckles.
2.0-4.0 Reveal hit: finger snap. Both monitors light, plaza sun floods her, twin tails kick up. Waist up. Hold.
4.0-6.6 Sleight of hand at the table, one tool per beat, each set down in its final place from screen left to right: a dark wand with a violet gem, a goblet of pink drink, a short sword laid flat, a gold star coin.
6.6-8.8 She flicks the hanging cable with one finger; it swings overhead and settles into one flat figure-eight. Reflections of sea run over the monitors.
8.8-10.4 Quiet: close on her face, all play gone, listening for the moment. Her own left hand finds a small black remote with one red light.
10.4-11.2 Her own right palm sweeps in and covers the whole lens.
11.2-13.4 The palm peels off and keeps going: the same arm whips straight out to screen left, index finger pointing off screen, while her left arm swings out to screen right with the remote. The camera rides back with the gesture to a full frontal view as she stamps her feet wide behind the table. Goblet trembles, cable rocks once, twin tails drop last.
13.4-15.0 Completely still, matching the end frame: Rio behind the table, arms level out to both sides, brows low, lips closed, eyes on us; wand, goblet, sword, coin on the table, one figure-eight cable above.

AUDIO | 132 BPM electro-funk, instrumental: clavinet, rubber synth bass, tight claps. Bass drop at 2.0, one snare per tool, one-beat silence under the palm at 10.4, full groove at 11.2, held chord from 13.4. Music stays at full level to 14.5; the last note still rings at 15.0.

AVOID | One arm up and one down, hands hiding the table tools, a fifth tool, two cable loops. The covering move shown any earlier, props vanishing from hands, camera close to legs or under skirts, a different place before the end, flat backgrounds after 0.5s, a frozen picture right after the cover, anyone fading in, crossfades, extra fingers, duplicate people, outfit changes, text, logos, frames, 3D look, strobing.
```

</details>

### MC-003 여사제 / The High Priestess

**먼저 알아챈 사람**　이경은 출발 시각이 적힌 종이를 접어 무릎 아래로 살짝 감춥니다.

- 인물과 연기　도이경 02 사선
- 시점 인물 착장　커피색
- 렌즈와 구도　50 mm  문턱 정면 대칭. 얼굴과 발끝을 같은 축에 배치
- 빛　가로등의 꿀빛 측광, 남색 그림자와 따뜻한 피부
- 필수 배치　좌흑 우백 기둥 사이 얇은 발, 반만 나온 두루마리, 이마와 신발 아래 초승달 각 1개
- 도상 색인　초승달을 딛은 발끝 / 검은 기둥과 흰 기둥 사이의 베일 / 무릎 위에 반쯤 감춘 두루마리 / 이마 위 초승달 관
- 4초 연출　발이 걷히다 멎고 눈동자만 이동
- 검수 조건　초승달 두 위치가 분리되고 종이 절반은 가려짐
- 명패　II / [명패 SVG](frames/svg/the-high-priestess.svg) / [투명 PNG](frames/png/the-high-priestess.png) / 납품 파일 `art/the-high-priestess.webp`
- 15초 영상　노을 지는 광장에서 이경이 붉은 줄이 그어진 쪽지를 받아 들고 시선을 피해 자리를 찾습니다. 흰 쪽지가 화면을 덮었다가 무릎 위로 내려오며 두 기둥 사이에 앉은 원화로 이어집니다. 시작 단색은 [#EFE9DC](video/start/the-high-priestess.png)입니다.

<details><summary>MC-003 영상 프롬프트 05 / 9:16 / 15초</summary>

```text
15-second vertical 9:16 hand-drawn Japanese 2D anime film, espionage-noir restraint, cut like a music video. One clear action per shot, close and wide alternating. No plain cuts: change shots on the beat with whip pans, match cuts, spins or zoom-throughs. From the first character shot to the last, use the same soft painterly shading, light and colour as the end frame. First image: flat #EFE9DC, no person, 0.0s only. Character images: face and hair reference only, never shown as frames. Approved key art: END frame only.

CHARACTER | adult woman, same outfit throughout, plain even teeth
- Ikyeong, 28: long black hime cut, crimson ribbon on her own left, mole under her own left eye, red eyes. Red track jacket with cream sleeve stripes open over a beige high-neck top with thin black harness straps, black choker, charcoal pleated skirt, dark brown low-heeled pumps, one gold crescent pin on her fringe, sheer coffee-brown tights, as light as in the end frame in every shot, even in shade.

WORLD | A dusk seaside plaza: low orange light from the left, a lit streetlamp, a kiosk with red striped awning, a black pillar and a white marble pillar with a stone ledge between them.

0.0-0.5 Flat bone white. A black half slides in and stops on the centre line.
0.5-2.8 The seam is the gap between the two pillars. Ikyeong's red eye opens in it, sunset on one cheek, and slides to the corner.
2.8-4.8 Reveal hit: she steps out from behind the black pillar into low sun, red jacket and ribbon catching fire at the edges. Waist up, sidelong look. Hold.
4.8-6.8 She crosses the plaza without hurry. A folded white slip with one red stripe is already between two of her fingers. Her long shadow passes over the tiles.
6.8-8.6 Someone's footsteps off screen. She turns into the white pillar's shade, slips the paper up her sleeve, counts three breaths with her eyes closed.
8.6-10.8 She sits down on the ledge between the pillars, beside a rolled scroll tied with red cord, knees together. She draws the slip out again and almost smiles at it.
10.8-11.6 She lifts the slip to the lens; blank white paper covers the whole frame.
11.6-13.6 The paper lowers in her own hands, down and away into her lap, and the camera glides back with it until both pillars stand at the frame edges and she is whole. Ribbon and hair drift, light moves across the floor to a glowing crescent in the tile before her shoes. Her head tilts; only then do her eyes slide aside to screen left.
13.6-15.0 Completely still, matching the end frame: Ikyeong seated, both feet flat, eyes aside, lips closed, slip held in both hands in her lap, crescent pin on her fringe, one crescent in the floor, scroll at screen left.

AUDIO | 124 BPM minimal techno, instrumental: dry kick, rim clicks, plucked koto, sub pulses. Koto chord at 2.8, kick drops out at 10.8, deep koto and kick together at 11.6, one koto note from 13.6. Music stays at full level to 14.5; the last note still rings at 15.0.

AVOID | More than two crescents, writing on the slip, a camera below knee height when she is seated. The covering move shown any earlier, props vanishing from hands, camera close to legs or under skirts, a different place before the end, flat backgrounds after 0.5s, a frozen picture right after the cover, anyone fading in, crossfades, extra fingers, duplicate people, outfit changes, text, logos, frames, 3D look, strobing.
```

</details>

### MC-004 여황제 / The Empress

**자라나는 뜰**　해온이 주스 바 옥상 텃밭에서 익은 열매를 친구 쪽으로 내밉니다.

- 인물과 연기　서해온 05 웃음
- 시점 인물 착장　검정
- 렌즈와 구도　35 mm  밀 이삭 사이 낮은 시점. 손과 얼굴은 대각선
- 빛　맑은 오후의 왼쪽 역광, 살구색 반사광과 청명한 파랑
- 필수 배치　머리띠에 별 12개, 금성 기호가 있는 하트 방패, 석류 무늬 재킷, 금빛 밀밭
- 도상 색인　밀이 익어가는 들판 / 별 열두 개를 두른 관 / 금성의 기호가 새겨진 하트형 방패 / 석류 무늬 겉옷
- 4초 연출　밀대가 갈라지며 열매가 드러남
- 검수 조건　별이 전부 정면에 보이며 금성 기호가 과일과 분리됨
- 명패　III / [명패 SVG](frames/svg/the-empress.svg) / [투명 PNG](frames/png/the-empress.png) / 납품 파일 `art/the-empress.webp`
- 15초 영상　해온이 금빛 밀밭을 헤치고 나오며 잘 익은 석류를 반으로 가릅니다. 붉은 석류 단면이 화면을 덮었다가 볼 옆으로 물러나면서 하트 방패를 함께 들어 올린 원화로 이어집니다. 시작 단색은 [#F2B83A](video/start/the-empress.png)입니다.

<details><summary>MC-004 영상 프롬프트 05 / 9:16 / 15초</summary>

```text
15-second vertical 9:16 hand-drawn Japanese 2D anime film, technicolor-musical joy, cut like a music video. One clear action per shot, close and wide alternating. No plain cuts: change shots on the beat with whip pans, match cuts, spins or zoom-throughs. From the first character shot to the last, use the same soft painterly shading, light and colour as the end frame. First image: flat #F2B83A, no person, 0.0s only. Character images: face and hair reference only, never shown as frames. Approved key art: END frame only.

CHARACTER | adult woman, same outfit throughout, plain even teeth
- Haeon, 26: pink low braids, red ribbons, ahoge, magenta-to-honey eyes. Gold tiara of twelve small stars, red cropped bolero embroidered with pomegranates and blossoms with wide three-quarter sleeves, pale sage gathered dress with matching belt and gold buckle, red bows on her braid ends, sheer black tights.

WORLD | Ripe wheat as high as her waist under a huge blue sky: a white pergola post with vines and red flowers at upper left, blue sea, a far suspension bridge at left, a hill city at right. Warm wind rolls through the wheat in waves. She is always framed from the thighs up.

0.0-0.5 Flat wheat gold. A lighter wave rolls across it like wind.
0.5-2.4 The gold turns into real wheat, very close. It parts and Haeon's laughing face comes through, ahoge springing up.
2.4-4.4 Reveal hit: she spins once in the open field, red bolero and sage dress swinging, twelve-star tiara flashing in the sun, arms flung wide. Hold.
4.4-6.4 She runs her palms over the wheat as she wades; petals and chaff fly. She plucks a pomegranate from the pergola vine and weighs it like treasure.
6.4-8.4 She splits it in her hands, juice beads in the light; her eyes go round with wonder. She keeps one half.
8.4-10.6 She ducks under the wheat line. The field is still for one beat. Then a red heart-shaped shield with a gold Venus symbol rises out of it, and her eyes over its rim.
10.6-11.4 She thrusts the pomegranate half at the lens; glistening red seeds cover the whole frame.
11.4-13.5 The fruit draws back in her own right hand to beside her cheek at screen left, and her laughing face is right there behind it. Her left hand swings the shield up to shoulder height at screen right. The wind hits the wheat behind her and runs out to the sea; braids swing, then rest as her head tips to one side.
13.5-15.0 Completely still, matching the end frame: Haeon half body in the wheat, laughing, eyes open on us, pomegranate half at screen left with seeds to us, heart shield at screen right, twelve stars on the tiara.

AUDIO | 130 BPM samba house, instrumental: surdo and kick, shakers, nylon guitar, flute. Full batucada at 2.4, hush with one shaker at 9.5, snare flam at 10.6, whole band at 11.4, flute chord from 13.5. Music stays at full level to 14.5; the last note still rings at 15.0.

AVOID | Any star count but twelve, two pomegranate halves at the end, shoes or knees in frame. The covering move shown any earlier, props vanishing from hands, camera close to legs or under skirts, a different place before the end, flat backgrounds after 0.5s, a frozen picture right after the cover, anyone fading in, crossfades, extra fingers, duplicate people, outfit changes, text, logos, frames, 3D look, strobing.
```

</details>

### MC-005 황제 / The Emperor

**경계를 정하는 일**　이경이 운영석에서 다리를 교차하고 코스 한쪽을 닫습니다.

- 인물과 연기　도이경 07 결심
- 시점 인물 착장　커피색
- 렌즈와 구도　28 mm  좌석 아래 정면. 뒤로 붉은 방파제
- 빛　맑은 오후의 왼쪽 역광, 살구색 반사광과 청명한 파랑
- 필수 배치　좌석 네 귀의 숫양 머리 4개, 십자가 달린 구체, 재킷 아래 보호대
- 도상 색인　숫양 머리가 새겨진 옥좌 / 십자가 달린 지구본 / 교차한 다리 / 옷 아래 드러난 갑옷
- 4초 연출　차단봉이 내려오며 시선 고정
- 검수 조건　교차한 다리와 보호대가 보이고 숫양 장식 네 개가 잘리지 않음
- 명패　IV / [명패 SVG](frames/svg/the-emperor.svg) / [투명 PNG](frames/png/the-emperor.png) / 납품 파일 `art/the-emperor.webp`
- 15초 영상　항구 광장을 걸어온 이경이 붉은 왕좌를 차지하고, 재킷 지퍼를 올리는 손짓 하나로 장면을 닫습니다. 붉은 소매가 화면을 덮었다 걷히며 다리를 꼰 황제 원화로 이어집니다. 시작 단색은 [#D7261E](video/start/the-emperor.png)입니다.

<details><summary>MC-005 영상 프롬프트 05 / 9:16 / 15초</summary>

```text
15-second vertical 9:16 hand-drawn Japanese 2D anime film, political-thriller command, cut like a music video. One clear action per shot, close and wide alternating. No plain cuts: change shots on the beat with whip pans, match cuts, spins or zoom-throughs. From the first character shot to the last, use the same soft painterly shading, light and colour as the end frame. First image: flat #D7261E, no person, 0.0s only. Character images: face and hair reference only, never shown as frames. Approved key art: END frame only.

CHARACTER | adult woman, same outfit throughout, plain even teeth
- Ikyeong, 28: long black hime cut, crimson ribbon on her own left, mole under her own left eye, red eyes. Red track jacket with cream sleeve stripes half-zipped over a black chest protector with a pale collar band, charcoal pleated skirt, glossy oxblood low-heeled pumps, sheer coffee-brown tights, as light as in the end frame in every shot, even in shade.

WORLD | A seaside plaza in clear daylight: harbour and red lighthouse at left, hillside town and rail viaduct at right, and one red tufted throne with a gold frame, four gold ram heads and a gold orb with a cross fixed on top.

0.0-0.5 Flat signal red. One black bar drops and locks.
0.5-2.0 The red is the throne's leather, rushing past the lens. Over its top Ikyeong's red eyes rise, unblinking, hair blown across them.
2.0-4.0 Reveal hit: she walks straight at us down the empty plaza, jacket open, gulls bursting up on both sides, camera backing away at chest height. Hold on her stare.
4.0-6.6 She circles the throne, fingertips trailing over one gold ram head after another. The sea wind drops when she stops.
6.6-8.8 She taps the armrest once. Flags along the harbour snap straight. She allows herself half a second of amusement, then buries it.
8.8-10.4 She turns and sits back as if it had always been hers, filmed from the shoulders up; her hand takes the zipper pull.
10.4-11.2 Her crimson sleeve sweeps across the lens and covers the whole frame in red cloth.
11.2-13.4 The sleeve pulls away as her own right hand finishes the zipper halfway up her chest, her left pinning the hem. The camera draws back frontally to the whole throne; the upper leg completes its cross, shoe angling down at lower left, elbows settle wide on the armrests, the ribbon tail falls last. Brows lower.
13.4-15.0 Completely still, matching the end frame: Ikyeong enthroned, full body, legs crossed, right fist at the zipper, left hand at the hem, eyes on us, four ram heads, orb above her head.

AUDIO | 140 BPM EBM march, instrumental: pounding kick, sequenced bass, anvil, low brass. Anvil at 2.0, single taps at 7.5, brass swell into 10.4, heaviest anvil at 11.2, low brass chord from 13.4. Music stays at full level to 14.5; the last note still rings at 15.0.

AVOID | The orb in her hand, missing ram heads, the crossed legs seen from underneath, red flicker. The covering move shown any earlier, props vanishing from hands, camera close to legs or under skirts, a different place before the end, flat backgrounds after 0.5s, a frozen picture right after the cover, anyone fading in, crossfades, extra fingers, duplicate people, outfit changes, text, logos, frames, 3D look, strobing.
```

</details>

### MC-006 교황 / The Hierophant

**전해 받은 열쇠**　이경이 첫 촬영 전 두 친구에게 파크의 수신호를 가르칩니다.

- 인물과 연기　도이경 01 정면 / 한리오 02 사선 / 윤세나 02 사선
- 시점 인물 착장　살색
- 렌즈와 구도　40 mm  두 친구 어깨 너머 삼각형. 중앙 손을 비움
- 빛　맑은 오후의 왼쪽 역광, 살구색 반사광과 청명한 파랑
- 필수 배치　머리 위 3단 처마, 교차 열쇠 2개, 장미와 백합 패치 각 1개, 세운 두 손가락
- 도상 색인　삼중관 / 엇갈린 두 개의 열쇠 / 장미와 백합을 두른 두 조력자 / 축복을 건네는 두 손가락
- 4초 연출　두 사람이 신호를 보고 고개를 듦
- 검수 조건　열쇠와 손가락의 쌍이 따로 읽히고 두 패치가 다른 사람에게 있음
- 명패　V / [명패 SVG](frames/svg/the-hierophant.svg) / [투명 PNG](frames/png/the-hierophant.png) / 납품 파일 `art/the-hierophant.webp`
- 15초 영상　이경이 해변 광장에서 수신호를 가르치고 리오와 세나가 엉뚱하게 따라 합니다. 세 손이 모여 화면을 덮었다 풀리면, 낮게 앉아 두 손가락을 세운 이경과 귀 기울이는 두 사람의 원화로 이어집니다. 시작 단색은 [#F4EEDC](video/start/the-hierophant.png)입니다.

<details><summary>MC-006 영상 프롬프트 05 / 9:16 / 15초</summary>

```text
15-second vertical 9:16 hand-drawn Japanese 2D anime film, kung-fu training comedy, cut like a music video. One clear action per shot, close and wide alternating. No plain cuts: change shots on the beat with whip pans, match cuts, spins or zoom-throughs. From the first character shot to the last, use the same soft painterly shading, light and colour as the end frame. First image: flat #F4EEDC, no person, 0.0s only. Character images: face and hair reference only, never shown as frames. Approved key art: END frame only.

CHARACTERS | adult women, same outfit throughout, plain even teeth
- Ikyeong, 28: long black hime cut, crimson ribbon on her own left, mole under her own left eye, red eyes. Red track jacket with cream sleeve stripes open over a dark grey turtleneck, two crossed gold keys on the jacket's left chest, charcoal pleated skirt, black loafers with gold bars, sheer nude-tone tights with a soft sheen.
- Rio, 25: honey-blonde curly twin tails, black ribbons, violet eyes. White off-shoulder tee with a magenta graphic and one red rose patch on the sleeve, black shoulder straps and choker, white shorts, black belt, chunky white sneakers, natural skin-tone legs.
- Sena, 24: lavender bob, one long strand, white bunny pin above a mint pin at her own left temple, blue-to-mint eyes. Navy hooded jacket with purple piping and a cream hood, one white lily patch on the upper sleeve, khaki cargo shorts, black knee and elbow pads, white-and-purple sneakers, hair in a side braid, natural skin-tone legs.

WORLD | A seaside skate plaza under a three-tiered flat eave: juice bar at right, ramps, sea and coastal town at left, soft bright day.

0.0-0.5 Flat ivory. Three gold bars snap in, top, middle, bottom.
0.5-2.8 The bars are the lit edges of the three eaves. Tilt down fast: Ikyeong's own right hand cuts into frame, two fingers up, red eyes level behind it.
2.8-4.8 Reveal hit: waist up, jacket open over grey turtleneck, two crossed gold keys shining on her chest, sea light behind her. She waits. Hold.
4.8-6.8 Rio skids in from screen left and copies the sign with three fingers. Ikyeong corrects one finger down without looking.
6.8-8.6 Sena rolls in on a mint skateboard from screen right, hops off and does the sign perfectly, deadpan. Rio's jaw drops; Ikyeong's mouth twitches.
8.6-10.8 Ikyeong lowers into a squat and beckons. The two drop to the ground before her, Rio at screen left, Sena at screen right, the board rolling wheels-up beside Sena.
10.8-11.6 All three push their two-finger signs at the lens; hands overlap and cover the whole frame.
11.6-13.6 The hands part. Rio's and Sena's fall back to prop their chins; Ikyeong's right hand stays up beside her face, exactly there, and her left opens palm-up as she goes on explaining. The camera eases back behind the two listeners to seated eye level; they lean in, hair swings and rests.
13.6-15.0 Completely still, matching the end frame: Ikyeong squatting at centre, two fingers up, eyes to Rio, mid-word. Rio left foreground and Sena right foreground on the ground, chins on fists, looking up at her; mint board wheels-up at lower right.

AUDIO | 126 BPM organ house, instrumental: organ stabs, four-on-the-floor, tambourine, claps. Organ chord at 2.8, clap for Rio's mistake, drop-out at 10.8, full organ and brass at 11.6, held chord from 13.6. Music stays at full level to 14.5; the last note still rings at 15.0.

AVOID | More than two raised fingers at the end, keys off the jacket chest, rose patch on Sena, lily patch on Rio, a camera below Ikyeong's knees. The covering move shown any earlier, props vanishing from hands, camera close to legs or under skirts, a different place before the end, flat backgrounds after 0.5s, a frozen picture right after the cover, anyone fading in, crossfades, extra fingers, duplicate people, outfit changes, text, logos, frames, 3D look, strobing.
```

</details>

### MC-007 연인 / The Lovers

**같이 고른 길**　합격 편지를 쥔 세나가 갈림길에서 리오와 눈을 맞춥니다.

- 인물과 연기　윤세나 04 대표 표정 / 한리오 02 사선
- 시점 인물 착장　살색
- 렌즈와 구도　50 mm  두 옆얼굴 사이로 먼 산이 솟는 수평 투숏
- 빛　맑은 오후의 왼쪽 역광, 살구색 반사광과 청명한 파랑
- 필수 배치　천사 날개 벽화 아래 두 사람, 불꽃 나무와 열매 나무, 열매 쪽 줄기를 감은 뱀
- 도상 색인　두 사람을 굽어보는 천사 / 불꽃 나무와 열매 맺은 나무 / 나무를 휘감은 뱀 / 두 사람 사이로 솟은 산
- 4초 연출　편지가 내려가고 시선이 만남
- 검수 조건　산과 날개가 두 얼굴 사이에 남고 뱀이 열매 쪽에만 있음
- 명패　VI / [명패 SVG](frames/svg/the-lovers.svg) / [투명 PNG](frames/png/the-lovers.png) / 납품 파일 `art/the-lovers.webp`
- 15초 영상　세나는 봉인한 편지를 안고, 리오는 주머니에 손을 넣고 같은 길의 양쪽 끝에서 걸어옵니다. 바람에 날린 붉은 잎과 사과 잎이 화면을 덮었다 걷히며 서로를 마주 본 원화로 이어집니다. 시작 단색은 [#B9A4E6](video/start/the-lovers.png)입니다.

<details><summary>MC-007 영상 프롬프트 05 / 9:16 / 15초</summary>

```text
15-second vertical 9:16 hand-drawn Japanese 2D anime film, new-wave romance, cut like a music video. One clear action per shot, close and wide alternating. No plain cuts: change shots on the beat with whip pans, match cuts, spins or zoom-throughs. From the first character shot to the last, use the same soft painterly shading, light and colour as the end frame. First image: flat #B9A4E6, no person, 0.0s only. Character images: face and hair reference only, never shown as frames. Approved key art: END frame only.

CHARACTERS | adult women, same outfit throughout, plain even teeth
- Sena, 24: lavender bob, one long strand, white bunny pin above a mint pin at her own left temple, blue-to-mint eyes. Pale blue sailor-collar blouse with rolled sleeves and a yellow neckerchief, navy pleated skirt with two white hem stripes, beige canvas sneakers, hair in a side braid over one shoulder, sheer nude-tone tights with a soft sheen.
- Rio, 25: honey-blonde curly twin tails, black ribbons, violet eyes. Pink cable-knit cropped cardigan with gold buttons over a white camisole, black choker with a star charm, black belt, olive wide-leg cropped trousers, black loafers with gold bars, natural skin-tone legs.

WORLD | One sunny street by the sea: zebra crossing, low wall with an angel-wing mural, a flame-leaved red and orange tree at left, an apple tree with red apples at right, a distant green mountain, bridge and city beyond.

0.0-0.5 Flat lavender. A mint band and a pink band cross.
0.5-2.4 The bands become sky and awning reflected in a shop window. Sena's thumb presses a red wax seal on a cream envelope; her eyes lift, unsure.
2.4-4.4 Reveal hit: she steps into the street, wind in her pale blue blouse and yellow neckerchief, envelope held to her chest. Hold.
4.4-6.4 She starts along the mural wall under the apple tree, faster with every step; petals of light slide over her.
6.4-8.4 From the far end under the flame tree Rio strolls in, hands in trouser pockets, kicking a leaf. She looks up, and her stride misses a beat.
8.4-10.6 Side view, both in one frame: Rio walking in from the left, always facing right, Sena from the right, always facing left, the gap closing. Both slow down. Both breathe in.
10.6-11.4 A gust throws red leaves from the left and green leaves from the right across the lens until they cover the whole frame.
11.4-13.5 The leaves stream off to the sides and both are still walking, now in one wide level view, taking the last two steps and stopping a pace apart at the crossing, where they will stay. Rio's head turns to Sena, smile opening; Sena raises the envelope in both hands and looks at her. Hair and neckerchief swing on, then rest; the last leaf touches the ground.
13.5-15.0 Completely still, matching the end frame: Rio at screen left, hands in pockets, smiling at Sena; Sena at screen right, envelope at her chest, small smile, eyes on Rio; wing mural behind each, mountain between them, one snake on the apple trunk.

AUDIO | 152 BPM shimmering J-rock, instrumental: tremolo guitars, driving bass, open hats. Ringing chord at 2.4, bass alone at 8.4, leaf-rush cymbal at 10.6, full band at 11.4, one bright chord from 13.5. Music stays at full level to 14.5; the last note still rings at 15.0.

AVOID | Swapped sides, touching or hugging, the mountain hidden, snake anywhere but the apple tree. The covering move shown any earlier, props vanishing from hands, camera close to legs or under skirts, a different place before the end, flat backgrounds after 0.5s, a frozen picture right after the cover, anyone fading in, crossfades, extra fingers, duplicate people, outfit changes, text, logos, frames, 3D look, strobing.
```

</details>

### MC-008 전차 / The Chariot

**한 방향으로**　세나가 상반된 두 경사면을 가르며 중앙선으로 보드를 몹니다.

- 인물과 연기　윤세나 07 결심
- 시점 인물 착장　커피색
- 렌즈와 구도　20 mm  진행 방향 앞에서 낮게 후진. 보드 코가 하단 중앙
- 빛　맑은 오후의 왼쪽 역광, 살구색 반사광과 청명한 파랑
- 필수 배치　좌우 흑백 스핑크스 경사판, 늘어진 고삐, 어깨 초승달, 별무늬 차양
- 도상 색인　검은 스핑크스와 흰 스핑크스 / 쥐지 않은 고삐 / 어깨 위 초승달 장식 / 머리 위 별이 새겨진 천개
- 4초 연출　앞바퀴가 중앙선에 맞으며 수평 회복
- 검수 조건　손이 고삐에 닿지 않고 흑백 머리 사이로 보드가 통과함
- 명패　VII / [명패 SVG](frames/svg/the-chariot.svg) / [투명 PNG](frames/png/the-chariot.png) / 납품 파일 `art/the-chariot.webp`
- 15초 영상　세나가 두 스핑크스가 지키는 보울로 망설임 없이 떨어져 속도를 올립니다. 그림자가 화면을 덮고 지나가면 같은 코너를 파고드는 낮은 자세 그대로 전차 원화에 멈춥니다. 시작 단색은 [#0A0A0F](video/start/the-chariot.png)입니다.
- 영상 상태　그록이 만든 첫 영상은 폐기하고 다시 만듭니다.

<details><summary>MC-008 영상 프롬프트 05 / 9:16 / 15초</summary>

```text
15-second vertical 9:16 hand-drawn Japanese 2D anime film, racing-film intensity, cut like a music video. One clear action per shot, close and wide alternating. No plain cuts: change shots on the beat with whip pans, match cuts, spins or zoom-throughs. From the first character shot to the last, use the same soft painterly shading, light and colour as the end frame. First image: flat #0A0A0F, no person, 0.0s only. Character images: face and hair reference only, never shown as frames. Approved key art: END frame only.

CHARACTER | adult woman, same outfit throughout, plain even teeth
- Sena, 24: lavender bob, one long strand, white bunny pin above a mint pin at her own left temple, blue-to-mint eyes. Green cropped jacket with white sleeve stripes and a gold crescent on the upper sleeve, cream ribbed top, dark navy skirt, teal gloves with black wrist guards, white-and-black knee pads, white sneakers with teal trim, sheer coffee-brown tights, as light as in the end frame in every shot, even in shade.

WORLD | One blue-grey concrete skate bowl on a seaside rooftop, midday. On its rim stand two huge stone heads of Egyptian sphinxes in navy-and-gold striped headdresses: one black at screen left, one white at screen right, only these two. Slack gold ropes on the wall, a navy canopy with gold stars, city and sea beyond. One skateboard exists: dark navy deck, gold edge, always under Sena's shoes or hand.

0.0-0.5 Flat black. One white line shoots up the centre.
0.5-2.0 The line is the bright lip of the bowl. The nose of her one navy board slides out over it and tips; above it Sena's eyes rise, chin up one notch.
2.0-4.0 Reveal hit: wide. She stands on her board on the rim, black stone sphinx head at screen left, white one at screen right, green jacket whipping, full figure against sky. Hold. Then she simply tips forward.
4.0-6.6 The drop: the camera falls just ahead of her down the curved wall. City and canopy streak upward, her hair tears back, wheels howl. Her face does not change.
6.6-8.8 Side view: she shoots up the opposite wall, grinds one beat along the lip in a spray of sparks, and drops back in, faster.
8.8-10.4 Close, from the front at chest height, racing backward before her: she sinks into a deep crouch and closes both gloved fists. All sound is gone. The star-dotted shadow of the canopy rushes up behind us.
10.4-11.2 The shadow swallows her and the lens; star-dotted navy dark covers the whole frame.
11.2-13.4 She bursts out of the shadow into sun, same crouch, same speed, now seen from high above and ahead as she leans the last curve toward lower left. One curved red arrow painted on the floor sweeps in under her wheels, its only appearance; her right fist cuts low by the front knee, the left draws back; hair and jacket catch up with her and the lean bites and holds.
13.4-15.0 Completely still, matching the end frame: Sena in a deep crouch on the navy board, nose to lower left, brows low, eyes up at us, both fists closed, red arrow below, black sphinx at left, white at right, canopy above.

AUDIO | 174 BPM drum and bass, instrumental: rolling breaks, reese bass, clipped guitar. Drop at 2.0, everything muted at 9.5, wind only at 10.4, loudest break at 11.2, one synth note from 13.4. Music stays at full level to 14.5; the last note still rings at 15.0.

AVOID | A second skateboard, boards standing upright, more than two sphinx heads, the red arrow before 11.2s, a straight arrow, ropes in her hands, swapped sphinxes, a view under the skirt, a kickflip. The covering move shown any earlier, props vanishing from hands, camera close to legs or under skirts, a different place before the end, flat backgrounds after 0.5s, a frozen picture right after the cover, anyone fading in, crossfades, extra fingers, duplicate people, outfit changes, text, logos, frames, 3D look, strobing.
```

</details>

### MC-009 힘 / Strength

**기다려 주는 힘**　해온이 야외 공원의 사자 조형물 턱을 두 손으로 부드럽게 감쌉니다.

- 인물과 연기　서해온 02 사선
- 시점 인물 착장　살색
- 렌즈와 구도　65 mm  사자 눈높이. 왼쪽 얼굴과 오른쪽 갈기가 맞닿을 거리
- 빛　맑은 오후의 왼쪽 역광, 살구색 반사광과 청명한 파랑
- 필수 배치　머리 위 무한대 철제 고리, 흰 재킷과 꽃 허리띠, 닫힌 사자 입
- 도상 색인　머리 위의 무한대 / 사자의 턱을 감싸 쥔 두 손 / 흰옷과 꽃으로 엮은 허리띠
- 4초 연출　손에 힘이 풀리고 어깨가 내려감
- 검수 조건　손바닥은 턱 양편에 놓이고 입을 벌리거나 누르지 않음
- 명패　VIII / [명패 SVG](frames/svg/strength.svg) / [투명 PNG](frames/png/strength.png) / 납품 파일 `art/strength.webp`
- 15초 영상　천둥 같은 소리에 놀란 해온이 광장 끝의 거대한 사자상을 발견하고, 무서움을 누르며 천천히 다가갑니다. 두 손바닥이 화면을 감쌌다 열리면 그 손이 사자의 턱을 받친 원화로 이어집니다. 시작 단색은 [#D99A2B](video/start/strength.png)입니다.

<details><summary>MC-009 영상 프롬프트 05 / 9:16 / 15초</summary>

```text
15-second vertical 9:16 hand-drawn Japanese 2D anime film, monster film turned gentle, cut like a music video. One clear action per shot, close and wide alternating. No plain cuts: change shots on the beat with whip pans, match cuts, spins or zoom-throughs. From the first character shot to the last, use the same soft painterly shading, light and colour as the end frame. First image: flat #D99A2B, no person, 0.0s only. Character images: face and hair reference only, never shown as frames. Approved key art: END frame only.

CHARACTER | adult woman, same outfit throughout, plain even teeth
- Haeon, 26: pink low braids, red ribbons, ahoge, magenta-to-honey eyes. White varsity jacket with pink sleeves and pink-and-white striped cuffs and hem, a flower corsage with a red ribbon at the waist, white shorts, pink-and-white sneakers, red bows on her braid ends, sheer nude-tone tights with a soft sheen.

WORLD | A sunlit seaside plaza: kiosk with pink striped awning and pastel skate ramp at left, rail viaduct and sea, a pale stone lion with closed eyes and mouth on a stepped plinth at right, one silver infinity ring on a thin pole.

0.0-0.5 Flat ochre. Two white rings pulse out from the centre.
0.5-2.8 The rings are ripples shaking in a cup on the kiosk counter. Haeon's eyes jump up from behind it, ahoge bristling, as thunder rolls off the sea.
2.8-4.8 Reveal hit: wind slams the plaza; she braces against it, jacket and braids streaming, corsage ribbon snapping, one arm before her face. Hold.
4.8-6.8 Through the flying petals she sees it: the huge stone lion, half in shadow. She steps back. Then she tilts her head.
6.8-8.6 She walks to it against the wind with open hands, each step slower and softer; the wind drops as she comes and petals begin to fall straight down.
8.6-10.8 She looks up at its closed eyes from very near, and her frightened mouth turns into a small smile. She lowers herself before it.
10.8-11.6 Her two open palms come up and cup the lens from both sides until warm skin and shade cover the whole frame.
11.6-13.6 The hands open a little and move forward: they are already settling under the stone jaw. The camera slides out to a level side view as she finishes sinking into her squat, knees together, braids swinging past her shoulder. Her thumbs stroke the stone once; her face tips up to it; the last petals land.
13.6-15.0 Completely still, matching the end frame: Haeon squatting at screen left in profile, hands under the lion's chin, small closed smile, eyes on its face; stone lion at right, one infinity ring above her head.

AUDIO | 120 BPM Afro house, instrumental: steady kick, shakers, handpan, cello. Thunder-drum hit at 2.8, layers drop away through 9.0, heartbeat kick at 10.8, handpan and cello bloom at 11.6, handpan chord from 13.6. Music stays at full level to 14.5; the last note still rings at 15.0.

AVOID | The lion moving or opening its eyes or mouth, two rings, a close framing of thighs. The covering move shown any earlier, props vanishing from hands, camera close to legs or under skirts, a different place before the end, flat backgrounds after 0.5s, a frozen picture right after the cover, anyone fading in, crossfades, extra fingers, duplicate people, outfit changes, text, logos, frames, 3D look, strobing.
```

</details>

### MC-010 은둔자 / The Hermit

**혼자 남은 빛**　마감 후 이경이 옥상 끝에서 혼자 남은 카메라를 찾습니다.

- 인물과 연기　도이경 03 측면
- 시점 인물 착장　커피색
- 렌즈와 구도　70 mm  옆모습 오른쪽. 왼쪽 먼 설산은 옥상 영화관 스크린
- 빛　가로등의 꿀빛 측광, 남색 그림자와 따뜻한 피부
- 필수 배치　육각별 등불 1개, 땅에 닿는 긴 지팡이, 회색 망토, 눈 덮인 능선
- 도상 색인　손에 든 등불 / 짚고 선 지팡이 / 잿빛 망토 / 눈 덮인 봉우리
- 4초 연출　등불이 돌아 렌즈에 작은 반사광이 맺힘
- 검수 조건　등불과 설산이 겹치지 않고 지팡이 끝이 바닥에 닿음
- 명패　IX / [명패 SVG](frames/svg/the-hermit.svg) / [투명 PNG](frames/png/the-hermit.png) / 납품 파일 `art/the-hermit.webp`
- 15초 영상　어두워지는 옥상에서 이경이 별 모양 등불 하나로 길을 찾습니다. 망토 자락이 화면을 덮었다 걷히면 난간 앞에서 등불을 높이 든 은둔자의 옆모습으로 이어집니다. 시작 단색은 [#0E1630](video/start/the-hermit.png)입니다.

<details><summary>MC-010 영상 프롬프트 05 / 9:16 / 15초</summary>

```text
15-second vertical 9:16 hand-drawn Japanese 2D anime film, detective-noir solitude, cut like a music video. One clear action per shot, close and wide alternating. No plain cuts: change shots on the beat with whip pans, match cuts, spins or zoom-throughs. From the first character shot to the last, use the same soft painterly shading, light and colour as the end frame. First image: flat #0E1630, no person, 0.0s only. Character images: face and hair reference only, never shown as frames. Approved key art: END frame only.

CHARACTER | adult woman, same outfit throughout, plain even teeth
- Ikyeong, 28: long black hime cut, crimson ribbon on her own left, mole under her own left eye, red eyes. Long grey hooded cloak clasped at the collar with a gold pin over a red track jacket with cream sleeve stripes, dark top, black pleated skirt, dark brown low-heeled flats, sheer coffee-brown tights, as light as in the end frame in every shot, even in shade.

WORLD | A seaside rooftop skate plaza at nightfall: concrete parapet with steel rail along the right, an outdoor cinema screen on a truss showing a snowy mountain, a kiosk, a lit streetlamp, the dusk coast far below. Her lantern lights only what is near it.

0.0-0.5 Flat navy. One honey dot appears and swings.
0.5-2.4 The dot is a six-pointed star lantern on a short chain, swinging in the dark. It lights one red eye, then the mole, then closed lips.
2.4-4.4 Reveal hit: she raises it and the rooftop appears round her, grey cloak lifting over the red jacket, long staff in her other hand. Strict profile. Hold.
4.4-6.4 She walks the length of the roof, staff striking the concrete on the beat, light sliding over ramps and rails, her shadow circling her.
6.4-8.4 Wind almost puts the light out. She shelters it inside her cloak; the glow comes through the cloth and her face softens, unseen by anyone.
8.4-10.6 She reaches the parapet. Beneath, a thousand small lights of the coast. She stops, and the cloak keeps walking without her for a beat.
10.6-11.4 The grey cloak blows across the lens and covers the whole frame.
11.4-13.5 The cloak streams off to screen left, where it will hang, and she is there in full profile facing screen right, already lifting the lantern: chain rising hand-high above her brow, staff tip grounding just ahead of her shoes. The light swings, smaller and smaller. Her half-closed eyes follow it up.
13.5-15.0 Completely still, matching the end frame: Ikyeong in strict profile facing right, star lantern high at upper right, staff upright in the other hand, cloak trailing left, snow mountain on the screen at upper left, streetlamp at upper right.

AUDIO | 130 BPM sparse UK garage, instrumental: two-step kick and rim, sub bass, felt piano. Sub drop at 2.4, staff on the kicks, wind alone at 10.6, full piano at 11.4, one piano note from 13.5. Music stays at full level to 14.5; the last note still rings at 15.0.

AVOID | Two lanterns or staffs, the lantern over the cinema screen, her looking at the camera at the end. The covering move shown any earlier, props vanishing from hands, camera close to legs or under skirts, a different place before the end, flat backgrounds after 0.5s, a frozen picture right after the cover, anyone fading in, crossfades, extra fingers, duplicate people, outfit changes, text, logos, frames, 3D look, strobing.
```

</details>

### MC-011 운명의 수레바퀴 / Wheel of Fortune

**바뀐 차례**　리오가 부두의 회전식 필름 진열대를 돌리자 자기 뒷모습이 걸립니다.

- 인물과 연기　한리오 06 놀람
- 시점 인물 착장　커피색
- 렌즈와 구도　28 mm  진열대 위 사선 부감. 오른쪽 틈에 놀란 얼굴
- 빛　낮은 해가 만드는 금빛 윤곽과 길게 뻗은 그림자
- 필수 배치　바퀴살 8개인 바퀴 위 스핑크스, 오르는 자칼과 내려가는 뱀, 테의 T A R O, 책 든 네 생물
- 도상 색인　바퀴 꼭대기의 스핑크스 / 오르내리는 두 형상 / 바퀴 테를 두른 글자들 / 네 모서리에서 책을 읽는 형상들
- 4초 연출　바퀴가 한 칸 돌아 빈 칸이 채워짐
- 검수 조건　자칼과 뱀의 진행 방향이 반대이고 네 모서리의 책이 전부 보임
- 명패　X / [명패 SVG](frames/svg/wheel-of-fortune.svg) / [투명 PNG](frames/png/wheel-of-fortune.png) / 납품 파일 `art/wheel-of-fortune.webp`
- 15초 영상　노을 진 바다 위에서 리오가 거대한 금빛 수레바퀴의 손잡이를 발견하고 힘껏 돌립니다. 빠르게 지나가는 바퀴살이 화면을 덮었다 멈추면 손잡이를 잡고 웃는 원화로 이어집니다. 시작 단색은 [#E8B23A](video/start/wheel-of-fortune.png)입니다.

<details><summary>MC-011 영상 프롬프트 05 / 9:16 / 15초</summary>

```text
15-second vertical 9:16 hand-drawn Japanese 2D anime film, time-loop screwball comedy, cut like a music video. One clear action per shot, close and wide alternating. No plain cuts: change shots on the beat with whip pans, match cuts, spins or zoom-throughs. From the first character shot to the last, use the same soft painterly shading, light and colour as the end frame. First image: flat #E8B23A, no person, 0.0s only. Character images: face and hair reference only, never shown as frames. Approved key art: END frame only.

CHARACTER | adult woman, same outfit throughout, plain even teeth
- Rio, 25: honey-blonde curly twin tails, black ribbons, violet eyes. Golden-yellow buttoned vest over a white puff-sleeved blouse, black choker with a star charm, teal-blue pleated mini skirt with gold buttons, brown brogue oxfords, sheer coffee-brown tights, as light as in the end frame in every shot, even in shade.

WORLD | A round brass platform over water at sunset: one tall golden wheel with eight spokes and a blank rim on a pedestal, a winged gold sphinx on top, a black jackal climbing its left side, a gold snake descending its right, four winged readers with books at its corners, a glass dome with a brass telescope, sea and bridge. All of them are statues fixed to the stand.

0.0-0.5 Flat gold. Eight thin dark lines fan out from the centre.
0.5-2.0 The lines are the wheel's spokes against the sun, turning slowly. Rio's face pops up between two of them, mouth a small o.
2.0-4.0 Reveal hit: she swings round the pedestal into the light, twin tails flying, yellow vest blazing, and bows to us. Hold.
4.0-6.6 She finds the crank, tries it with one finger, then one hand, then her whole weight. The wheel groans round; golden light sweeps the platform like a lighthouse.
6.6-8.8 It runs away with her: the sky behind her turns from sunset to dawn to noon and back, one change per beat. She hangs on, hair blown a new way each time, the place the same.
8.8-10.4 It slows. She looks at her own hand on the crank, thoughtful for the first time, then back over her shoulder at us, up to something.
10.4-11.2 She heaves once more; the blurred golden spokes rush past the lens and cover the whole frame.
11.2-13.4 The spokes slow to eight clear ones and stop, the wheel standing at screen left just where it stood. The camera is high above her now, still rising a little; she leans out from the crank toward us, feet coming together, left hand landing on her lapel, laughing as her twin tails swing past and drop.
13.4-15.0 Completely still, matching the end frame: High view: Rio at screen right, right hand on the crank, left on her vest, laughing up at us; still wheel at left with sphinx, jackal, snake and four readers; sunset sea, dome and telescope.

AUDIO | 128 BPM electro swing, instrumental: house kick, muted trumpet, clarinet runs, ratchet clicks. Trumpet shout at 2.0, ratchet speeding up from 4.0, clarinet glissando at 10.4, big-band hit at 11.2, brass chord from 13.4. Music stays at full level to 14.5; the last note still rings at 15.0.

AVOID | Letters on the rim, any spoke count but eight, statues moving, the wheel turning again after it stops, a view under the skirt. The covering move shown any earlier, props vanishing from hands, camera close to legs or under skirts, a different place before the end, flat backgrounds after 0.5s, a frozen picture right after the cover, anyone fading in, crossfades, extra fingers, duplicate people, outfit changes, text, logos, frames, 3D look, strobing.
```

</details>

### MC-012 정의 / Justice

**같은 기준**　이경이 두 편집본을 똑같은 길이로 펼쳐 양쪽을 비교합니다.

- 인물과 연기　도이경 01 정면
- 시점 인물 착장　커피색
- 렌즈와 구도　50 mm  데스크 정면. 눈과 수평 저울을 평행하게
- 빛　유리창의 흰 사광, 크림색 벽과 짙은 남색 명암
- 필수 배치　수직 검 1자루, 양팔저울, 네모난 관 모양 헤드셋, 두 기둥 사이 자주색 막
- 도상 색인　곧게 세운 검 / 수평을 이룬 저울 / 네모난 관 / 기둥 사이로 드리운 자주색 베일
- 4초 연출　기울었던 저울이 한 번 흔들리고 멈춤
- 검수 조건　검과 저울대가 직각이며 두 접시 높이가 같음
- 명패　XI / [명패 SVG](frames/svg/justice.svg) / [투명 PNG](frames/png/justice.png) / 납품 파일 `art/justice.webp`
- 15초 영상　헤드폰을 쓴 이경이 책상 위 필름과 흔들리는 저울을 두고 판단을 내립니다. 눕혀 든 칼날이 화면을 덮었다가 곧게 세워지며 정의 원화의 완벽한 대칭으로 이어집니다. 시작 단색은 [#0A0A0C](video/start/justice.png)입니다.

<details><summary>MC-012 영상 프롬프트 05 / 9:16 / 15초</summary>

```text
15-second vertical 9:16 hand-drawn Japanese 2D anime film, sword-duel precision, cut like a music video. One clear action per shot, close and wide alternating. No plain cuts: change shots on the beat with whip pans, match cuts, spins or zoom-throughs. From the first character shot to the last, use the same soft painterly shading, light and colour as the end frame. First image: flat #0A0A0C, no person, 0.0s only. Character images: face and hair reference only, never shown as frames. Approved key art: END frame only.

CHARACTER | adult woman, same outfit throughout, plain even teeth
- Ikyeong, 28: long black hime cut, crimson ribbon on her own left, mole under her own left eye, red eyes. Gold square-crowned headphones over her hair, crimson track jacket with cream sleeve stripes worn open, black mock-neck top with a thin cream collar line, crimson ribbon at one side of her head, sheer coffee-brown tights, as light as in the end frame in every shot, even in shade.

WORLD | A high room by the sea: dark leather chair, wooden desk, brass scale, two film strips, sheer purple veil between two cream pillars, window with sea at left, sky, city and skate ramp at right. Hard sunlight with moving veil shadows. Camera waist-up or closer always.

0.0-0.5 Flat black. A thin steel line crosses it corner to corner.
0.5-2.0 The line is the edge of a sword sliding past a red eye; the eye does not blink. Gold headphones glint.
2.0-4.0 Reveal hit: she stands at the window, the purple veil exploding inward round her, and stops the sword dead level in her own right hand. Hold.
4.0-6.6 One clean practice cut: the veil parts, the dust in the sunbeams splits, her hair draws a black ring. She ends it perfectly level.
6.6-8.8 She sits. The scale on the desk is rocking, left, right. She lays two film strips side by side and studies them, chin on her knuckles, one cheek puffed.
8.8-10.4 She slides one headphone off, listens to the real sea, slides it back. Her eyes rise to us. The decision is made.
10.4-11.2 She draws the flat of the blade across the lens; bright steel covers the whole frame.
11.2-13.4 The steel turns on its edge and stands up: the sword is already upright in her right hand at screen left, pommel meeting the desk with one knock. The camera pulls straight back to a level, symmetrical half body. The knock runs through the desk and the scale rocks once, twice, and comes level; her left hand settles flat on the film; the veil sinks.
13.4-15.0 Completely still, matching the end frame: Ikyeong frontal behind the desk, red eyes on us, sword upright at screen left, brass scale level at centre with two equal pans, left hand on the upper of two film strips.

AUDIO | 150 BPM industrial techno, instrumental: distorted kick, steel scrapes, one bell. Drop at 2.0, muffled as if inside headphones from 6.6, steel ring at 10.4, kick and bell together at 11.2, bell from 13.4. Music stays at full level to 14.5; the last note still rings at 15.0.

AVOID | Two swords, a tilted scale at the end, legs or skirt in frame, crimson flicker. The covering move shown any earlier, props vanishing from hands, camera close to legs or under skirts, a different place before the end, flat backgrounds after 0.5s, a frozen picture right after the cover, anyone fading in, crossfades, extra fingers, duplicate people, outfit changes, text, logos, frames, 3D look, strobing.
```

</details>

### MC-013 매달린 사람 / The Hanged Man

**거꾸로 본 착지**　세나가 거꾸로 재생한 연습 화면에서 놓쳤던 친구의 손짓을 발견합니다.

- 인물과 연기　윤세나 02 사선
- 시점 인물 착장　검정
- 렌즈와 구도　35 mm  대형 재생 화면 정면. 안의 인물만 거꾸로
- 빛　낮은 해가 만드는 금빛 윤곽과 길게 뻗은 그림자
- 필수 배치　잎 돋은 T자 나무와 한 발목이 맞닿는 착시, 다른 다리는 4자, 머리 둘레 금빛 원
- 도상 색인　한쪽 발목으로 매달린 자세 / 다리가 그리는 숫자 4 / 머리 둘레의 빛 / 살아 있는 나무로 된 교수대
- 4초 연출　역재생이 멎고 화면 안 눈이 친구를 봄
- 검수 조건　실제 결박 없이 발목 한쪽만 축에 닿고 바깥 수평선은 똑바름
- 명패　XII / [명패 SVG](frames/svg/the-hanged-man.svg) / [투명 PNG](frames/png/the-hanged-man.png) / 납품 파일 `art/the-hanged-man.webp`
- 15초 영상　옥상 코트에서 보드를 타던 세나가 문득 멈추고, 세상이 거꾸로 흐르는 것을 봅니다. 보드 밑면이 화면을 덮었다 내려오면 코트에 누워 하늘을 올려다보는 원화로 이어집니다. 시작 단색은 [#F0A93B](video/start/the-hanged-man.png)입니다.

<details><summary>MC-013 영상 프롬프트 05 / 9:16 / 15초</summary>

```text
15-second vertical 9:16 hand-drawn Japanese 2D anime film, time-stopping calm inside a fast film, cut like a music video. One clear action per shot, close and wide alternating. No plain cuts: change shots on the beat with whip pans, match cuts, spins or zoom-throughs. From the first character shot to the last, use the same soft painterly shading, light and colour as the end frame. First image: flat #F0A93B, no person, 0.0s only. Character images: face and hair reference only, never shown as frames. Approved key art: END frame only.

CHARACTER | adult woman, same outfit throughout, plain even teeth
- Sena, 24: lavender bob, one long strand, white bunny pin above a mint pin at her own left temple, blue-to-mint eyes. Rust-orange track jacket with cream sleeve stripes, zipped halfway over bare collarbones, navy athletic shorts with white trim, white low-top sneakers, no pads or gloves, sheer black tights.

WORLD | A blue rooftop court by the sea: painted white lines, a gold tree painted flat on the floor with two forks of green leaves, a gold circle painted on the floor, flower boxes, railing, skyline, real leaf shadows swaying.

0.0-0.5 Flat sunset gold. Pale bands sweep up, then run backward.
0.5-2.8 The bands are light through her wheels. Sena's board roars over the court lines, camera at deck height; her eyes slide to us.
2.8-4.8 Reveal hit: waist up, full sun, rust-orange jacket snapping, lavender hair streaming, the whole sea behind her. Hold.
4.8-6.8 She weaves the painted lines faster and faster, crossing the golden tree; leaf shadows strobe softly over her face.
6.8-8.6 She drags one foot and stops. Around her everything runs backward for four beats: leaves rise to the branches, gulls fly tail first, her own hair unblows. Only her eyes move normally.
8.6-10.8 She looks down at the gold circle, then up at the sky, and gives in with a small breath. She sits down on the court inside it and leans back on her hands.
10.8-11.6 She nudges the board with her toe; it tips up and its painted underside covers the whole frame.
11.6-13.6 The deck drops and lies wheels-up along the bottom edge. Above it we look almost straight down: Sena is easing the last inch onto her back, head to the bottom of frame, hair spilling out over the circle. Her right leg slides straight up the court, the left folds across to a figure four, left hand comes to rest on her stomach. The camera floats up a little and stops.
13.6-15.0 Completely still, matching the end frame: Looking down on Sena flat on her back, eyes open on us, faint smile, legs in a figure four, gold circle round her head, painted gold tree beyond her straight foot, one board wheels-up at the bottom.

AUDIO | 160 BPM footwork, instrumental: stuttering kicks, tape-rewind whirr, sub bass. Crash at 2.8, reversed cymbals from 6.8, one thud at 10.8, deep warm bass at 11.6, one soft chord from 13.6. Music stays at full level to 14.5; the last note still rings at 15.0.

AVOID | Her hanging, floating or upside down in the air, a real tree, rope or strap, a 3D halo. The covering move shown any earlier, props vanishing from hands, camera close to legs or under skirts, a different place before the end, flat backgrounds after 0.5s, a frozen picture right after the cover, anyone fading in, crossfades, extra fingers, duplicate people, outfit changes, text, logos, frames, 3D look, strobing.
```

</details>

### MC-014 죽음 / Death

**끝내는 용기**　리오가 옛 팀의 마지막 필름을 감고 세나는 새벽 셔터를 올립니다.

- 인물과 연기　한리오 08 서운함 / 윤세나 03 측면
- 시점 인물 착장　검정
- 렌즈와 구도　35 mm  필름통에서 두 기둥 사이 아침 해까지 깊은 원근
- 빛　낮은 해가 만드는 금빛 윤곽과 길게 뻗은 그림자
- 필수 배치　백마 탄 해골 행렬 벽화, 검은 바탕의 흰 장미 깃발, 숙인 리오와 선 세나
- 도상 색인　백마를 탄 형상 / 두 기둥 사이로 떠오르는 해 / 쥐고 있는 흰 장미 깃발 / 엎드리거나 맞이하는 사람들
- 4초 연출　셔터 아래 빛이 들어와 필름통을 가름
- 검수 조건　장미와 백마가 각각 보이고 두 사람의 높낮이가 다름
- 명패　XIII / [명패 SVG](frames/svg/death.svg) / [투명 PNG](frames/png/death.png) / 납품 파일 `art/death.webp`
- 15초 영상　리오가 마지막 필름을 감고, 세나가 무거운 셔터를 밀어 올려 새벽을 들입니다. 쏟아진 햇빛이 화면을 덮었다 잦아들면 같은 자리에서 필름을 정리하는 두 사람의 원화로 이어집니다. 시작 단색은 [#0B0B0B](video/start/death.png)입니다.

<details><summary>MC-014 영상 프롬프트 05 / 9:16 / 15초</summary>

```text
15-second vertical 9:16 hand-drawn Japanese 2D anime film, quiet last-reel drama, cut like a music video. Few cuts, long flowing takes, one clear action at a time. NO CUT = the same take carries on. EXIT = this move sweeps at full speed into the next shot. Soft painterly shading, light and colour of the end frame throughout. First image: flat #0B0B0B, no person, 0.0s only. Character images: face and hair reference only, never shown as frames. Approved key art: END frame only.

CHARACTERS | adult women, same outfit throughout, plain even teeth
- Rio, 25: honey-blonde curly twin tails, black ribbons, violet eyes. White off-shoulder tee with a magenta lightning graphic, black shoulder straps, black choker with a star pendant, white shorts with a black belt, white sneakers, sheer black tights.
- Sena, 24: lavender bob, one long strand, white bunny pin above a mint pin at her own left temple, blue-to-mint eyes. Navy hoodie with a cream hood and purple piping, grey cargo shorts, black wrist guards, elbow pads and knee pads, white socks with purple stripes, purple-and-white high-top sneakers, natural skin-tone legs.

WORLD | An open garage studio by the sea before sunrise, roll-up shutter across the top, wall with a pale mural of a crowned skeleton on a white horse, black flag with one white rose, ramps, juice stall, sea horizon. It starts in blue dark and fills with dawn gold.

0.0-0.5 Flat black. Two white scratches jitter like film leader.
0.5-2.4 A projector's light flickers on Rio's face in the dark room, violet eyes watching the last frames. The smile goes out with the light. NO CUT: the camera eases back from her face as the film runs out.
2.4-4.4 Reveal hit: the reel runs out; film leaps off the spool and falls round her in long loops. She catches the end to her chest, waist up, rim-lit blue. Hold. EXIT: one loop of film swings past and the view drops with it into her hands.
4.4-6.4 She winds it in, hand over hand, kneeling by a steel can. Dust floats. One ribbon trembles. NO CUT: the loose end of film slides along the floor and the camera follows it to the shutter.
6.4-8.4 Sena's purple high-tops stop at the shutter; a green board is leaned on the pillar. She looks back at Rio, says nothing, and reaches up with both hands. NO CUT: the camera rises with her hands, then pushes in on Rio as the gap opens.
8.4-10.6 She pushes. A blade of gold opens along the floor, climbs Rio's knees, her hands, her lowered eyes. Sena's arms shake; she pushes again.
10.6-11.4 The rising sun comes under the shutter straight into the lens; warm light covers the whole frame for a few frames.
11.4-13.5 The light sinks to the sun itself, low on the sea at centre left. In front of it they are still at work: Sena at right giving the shutter its last hand's breadth and holding it, Rio at lower left bowing her head as she feeds the film into the open can. Long shadows swing into place, the flag fills once and falls, Rio's hair slides off her shoulder.
13.5-15.0 Completely still, matching the end frame: Rio kneeling at lower left, eyes on the open can, lips closed; Sena standing at right, back three-quarter, both hands on the half-raised shutter; mural, one flag with one rose, one sun. Only light moves: a glint on the rim of the sun.

AUDIO | 126 BPM second-line funeral brass, instrumental: sousaphone, snare rolls, muted trumpet. Trumpet at 2.4, drum alone from 6.4, cymbal swell at 10.6, whole brass band at 11.4, trumpet chord from 13.5. Music stays at full level to 14.5; the last note still rings at 15.0.

AVOID | The mural moving, both women at the same height, the lid on the can, film burning, a repeated flash. The covering move shown any earlier, props vanishing from hands, camera close to legs or under skirts, a different place before the end, flat backgrounds after 0.5s, a frozen picture right after the cover, anyone fading in, crossfades, extra fingers, duplicate people, outfit changes, text, logos, frames, 3D look, strobing.
```

</details>

### MC-015 절제 / Temperance

**한쪽으로 쏠리지 않게**　해온이 수변 데크에서 두 잔 사이로 음료를 옮겨 농도를 맞춥니다.

- 인물과 연기　서해온 07 결심
- 시점 인물 착장　살색
- 렌즈와 구도　45 mm  비스듬한 전신. 위 왼손과 아래 오른손의 낙차
- 빛　수면의 청록 반사광, 피부는 모래빛 중간색 유지
- 필수 배치　잔 2개와 한 줄기 물, 한 발은 물에 한 발은 뭍에, 붓꽃과 산길 끝 관 모양 빛
- 도상 색인　두 잔 사이를 오가는 물줄기 / 물과 땅에 동시에 놓인 두 발 / 물가에 핀 붓꽃 / 산 너머로 이어진 길과 빛나는 관
- 4초 연출　가늘어지던 물줄기가 마지막 한 방울로 끊김
- 검수 조건　물길이 두 잔 입구를 잇고 두 발이 서로 다른 면에 닿음
- 명패　XIV / [명패 SVG](frames/svg/temperance.svg) / [투명 PNG](frames/png/temperance.png) / 납품 파일 `art/temperance.webp`
- 15초 영상　물가의 데크에서 해온이 두 잔 사이로 주황빛 음료를 자유자재로 옮깁니다. 잔 바닥이 화면을 덮었다 들리면 물과 데크를 한 발씩 딛고 끊기지 않는 줄기를 붓는 원화로 이어집니다. 시작 단색은 [#17A6A0](video/start/temperance.png)입니다.

<details><summary>MC-015 영상 프롬프트 05 / 9:16 / 15초</summary>

```text
15-second vertical 9:16 hand-drawn Japanese 2D anime film, bartender-showpiece cool, cut like a music video. Few cuts, long flowing takes, one clear action at a time. The flat graphic turns into the real object. NO CUT = the same take carries on. EXIT = this move sweeps at full speed into the next shot. From the first character shot to the last, use the same soft painterly shading, light and colour as the end frame. First image: flat #17A6A0, no person, 0.0s only. Character images: face and hair reference only, never shown as frames. Approved key art: END frame only.

CHARACTER | adult woman, same outfit throughout, plain even teeth
- Haeon, 26: pink low braids, red ribbons, ahoge, magenta-to-honey eyes. Cream varsity jacket with pink sleeves and striped cuffs worn open, coral tee, cream shorts, coral crossbody bag, pink-and-white sneakers; hair loose and windblown around two front braids with crimson bows, sheer nude-tone tights with a soft sheen.

WORLD | A seaside deck by clear shallow water: violet irises, metal railing, bright sea, green hill with a zigzag path to one small glowing gate, monorail bridge, wooden juice stall with striped awning. Always exactly two clear cups, one in each of Haeon's hands from her first shot to the last.

0.0-0.5 Flat teal. One orange line drops through the centre and wobbles.
0.5-2.0 The line is juice pouring past the lens in sunlight. Behind it, bent by the liquid, Haeon's honey eyes narrow in concentration. NO CUT: the camera slips round the stream and pulls back to her full figure.
2.0-4.0 Reveal hit: she snaps the stream off and stands full figure before the stall, cups crossed at her chest, jacket blowing, a crooked proud smile. Hold. EXIT: the camera swings round after the orange thread.
4.0-6.6 She pours over her shoulder, under her arm, round her back while walking down the deck; the orange thread never breaks and the sea flashes through it. NO CUT: a gull's shadow crosses her and the view tips up to it.
6.6-8.8 A gull swoops. She bends back under it, keeps the stream going, and looks astonished at herself, then smug. EXIT: her spin out of the bend whirls the camera down to the water's edge.
8.8-10.4 At the deck edge she stops. One foot steps down into the shallow water, ripples running to the irises. She plants the other on the planks. All play leaves her face.
10.4-11.2 Her own left hand swings the upper cup over the lens; the round base and orange juice cover the whole frame.
11.2-13.4 The cup lifts away to upper screen right, still in that hand, already tilting. The stream leaves its rim and lands in the lower cup in her right hand as the camera glides back to her wide stance. She leans in, the wobble in the thread grows smaller and smaller; braids sway, ripples spread round her shoe.
13.4-15.0 Completely still, matching the end frame: Haeon in a very wide stance, one foot in water at screen left, one on the deck at right, eyes down on the lower cup, lips pressed, one unbroken orange arc between two cups. Only light moves: a glint on the upper cup, then the lower.

AUDIO | 122 BPM marimba house, instrumental: soft kick, marimba, kalimba, round bass. Marimba chord at 2.0, one kalimba note per beat from 8.8, drop-out at 10.4, full pattern at 11.2, marimba chord from 13.4. Music stays at full level to 14.5; the last note still rings at 15.0.

AVOID | A third cup, empty hands, spilling, both feet on the same ground, eyes on us at the end. The covering move shown any earlier, props vanishing from hands, camera close to legs or under skirts, a different place before the end, flat backgrounds after 0.5s, a frozen picture right after the cover, anyone fading in, crossfades, extra fingers, duplicate people, outfit changes, text, logos, frames, 3D look, strobing.
```

</details>

### MC-016 악마 / The Devil

**지울 수 있는 매듭**　둘이 조회 수에 매달린 밤, 리오가 느슨한 편집 케이블을 내려다봅니다.

- 인물과 연기　한리오 07 결심 / 윤세나 08 서운함
- 시점 인물 착장　커피색
- 렌즈와 구도　32 mm  모니터 아래에서 올려다봄. 뒤의 그림자를 크게
- 빛　가로등의 꿀빛 측광, 남색 그림자와 따뜻한 피부
- 필수 배치　박쥐 날개와 짐승 다리의 광고 그림자, 이마의 역오망성, 아래 향한 횃불, 느슨한 사슬 두 줄
- 도상 색인　이마의 역오망성 / 아래로 향한 횃불 / 목에 헐겁게 걸린 사슬 / 박쥐 날개와 짐승의 다리
- 4초 연출　모니터가 꺼지고 손이 고리에서 빠짐
- 검수 조건　사슬은 두 재킷 깃 위에 걸쳐 여유가 있고 역별 꼭짓점 하나가 아래임
- 명패　XV / [명패 SVG](frames/svg/the-devil.svg) / [투명 PNG](frames/png/the-devil.png) / 납품 파일 `art/the-devil.webp`
- 15초 영상　밤의 광장에서 리오가 노트북 빛에 홀려 점점 가까이 다가가고, 세나가 지친 얼굴로 곁에 앉습니다. 노트북 뚜껑이 화면을 덮었다 내려가면 벽의 거대한 그림자 아래 앉은 두 사람의 원화로 이어집니다. 시작 단색은 [#10142E](video/start/the-devil.png)입니다.

<details><summary>MC-016 영상 프롬프트 05 / 9:16 / 15초</summary>

```text
15-second vertical 9:16 hand-drawn Japanese 2D anime film, horror film as shadow play, cut like a music video. Few cuts, long flowing takes. NO CUT = the same take carries on. EXIT = this move sweeps at full speed into the next shot. Soft painterly shading, light and colour of the end frame throughout. First image: flat #10142E, no person, 0.0s only. Character images: face and hair reference only, never shown as frames. Approved key art: END frame only.

CHARACTERS | adult women, same outfit throughout, plain even teeth
- Rio, 25: honey-blonde curly twin tails, black ribbons, violet eyes. White off-shoulder tee with a magenta graphic, black shoulder straps, black choker with a star pendant, white shorts with a black belt, white sneakers, sheer coffee-brown tights, as light as in the end frame in every shot, even in shade.
- Sena, 24: lavender bob, one long strand, white bunny pin above a mint pin at her own left temple, blue-to-mint eyes. Navy hoodie with a cream hood worn down, purple piping and mint drawstrings, beige cargo shorts, black elbow pads and knee pads, white socks with purple stripes, dark sneakers, natural skin-tone legs.

WORLD | A seaside skate plaza at night: curved ramp wall, one honey street lamp at upper left, a closing juice bar at right, navy sky, one open laptop on the ground with a cold magenta-white glow. One loose steel chain. Before 11.6s the shadow on the wall stays out of frame.

0.0-0.5 Flat navy. A cold pale rectangle of light blinks on.
0.5-2.8 The rectangle is a screen mirrored in two violet eyes. Rio's face leans in, lit from below, grin too wide. NO CUT: the camera flies back out of her pupil until she is tiny in the night.
2.8-4.8 Reveal hit: wide. She is alone in the dark plaza, crouched before one tiny glow, twin tails and shadow long across the concrete. Hold. EXIT: the glow pulses and the camera rushes in along its light.
4.8-6.8 The glow pulses on the beat and she edges nearer each time; lamps along the coast go out behind her one by one. NO CUT: the camera slides right with the last dying lamp, to footsteps.
6.8-8.6 Sena crosses the lamplight, sits down heavily at screen right, hood down, one knee up, cheek on her fist. She looks at Rio, not the screen. Rio does not notice. EXIT: the camera races up the steel chain to Rio's shoulder.
8.6-10.8 Rio finally feels the chain lying over her shoulder. She follows it with her eyes to Sena's forearm, lifts it with one finger: no weight at all. Her grin fades. The glow pulses; she looks back.
10.8-11.6 She tilts the laptop lid toward us; its dark back covers the whole frame.
11.6-13.6 The lid lowers and stays across the bottom of frame. Over it both are in the same places, Rio leaning in, one palm coming down flat on the floor, Sena's cheek sinking deeper on her fist. The camera cranes up a little and finds what stood behind them all along: a vast bat-winged shadow on the ramp wall, wavering with the lamp, then holding. The chain swings and hangs.
13.6-15.0 Completely still, matching the end frame: Rio crouched at left, brows drawn, eyes on the laptop; Sena seated at right, eyes lowered; one slack chain between them; on the wall a winged beast shadow, one inverted five-pointed star, one small inverted torch. Only light moves: a glint running down the chain.

AUDIO | 145 BPM drift phonk, instrumental: distorted kick, cowbell melody, sliding bass. Cowbell drop at 2.8, kick fades to a pulse at 8.6, power-down sweep at 10.8, heaviest bass at 11.6, low cowbell chord from 13.6. Music stays at full level to 14.5.

AVOID | The chain tight, locked or round a neck, the shadow becoming a real creature, a second star. The covering move shown any earlier, props vanishing from hands, camera close to legs or under skirts, a different place before the end, flat backgrounds after 0.5s, a frozen picture right after the cover, anyone fading in, crossfades, extra fingers, duplicate people, outfit changes, text, logos, frames, 3D look, strobing.
```

</details>

### MC-017 탑 / The Tower

**예고에 없던 장면**　오후 다섯 시 십칠 분, 창에 비친 리오의 뒷모습 위로 전광판의 탑이 갈라집니다.

- 인물과 연기　한리오 06 놀람
- 시점 인물 착장　살색
- 렌즈와 구도　24 mm  아래에서 12도 기울임. 왼쪽 눈과 우상단 균열
- 빛　낮은 해가 만드는 금빛 윤곽과 길게 뻗은 그림자
- 필수 배치　번개에 벗겨진 왕관, 불붙은 창, 추락하는 종이 인형 2개, 큰 불씨 3점
- 도상 색인　왕관을 떨어뜨리는 번개 / 떨어지는 두 형상 / 불타는 창 / 떨어지는 불꽃 방울들
- 4초 연출　한 번의 섬광 뒤 종이 인형이 서로 갈라짐
- 검수 조건　실제 사람의 추락 없이 종이 두 장과 분리된 왕관이 실루엣으로 읽힘
- 명패　XVI / [명패 SVG](frames/svg/the-tower.svg) / [투명 PNG](frames/png/the-tower.png) / 납품 파일 `art/the-tower.webp`
- 15초 영상　해 질 녘 테라스에서 여유롭게 촬영하던 리오의 머리카락이 정전기에 떠오릅니다. 단 한 번의 번개가 화면을 하얗게 채웠다 꺼지면 전광판 속 갈라진 탑을 올려다보는 놀란 얼굴로 이어집니다. 시작 단색은 [#141110](video/start/the-tower.png)입니다.

<details><summary>MC-017 영상 프롬프트 05 / 9:16 / 15초</summary>

```text
15-second vertical 9:16 hand-drawn Japanese 2D anime film, disaster-film shock, cut like a music video. Few cuts, long flowing takes, one clear action at a time. The flat graphic turns into the real object. NO CUT = the same take carries on. EXIT = this move sweeps at full speed into the next shot. From the first character shot to the last, use the same soft painterly shading, light and colour as the end frame. First image: flat #141110, no person, 0.0s only. Character images: face and hair reference only, never shown as frames. Approved key art: END frame only.

CHARACTER | adult woman, same outfit throughout, plain even teeth
- Rio, 25: honey-blonde curly twin tails, black ribbons, violet eyes. White off-shoulder tee with a magenta lightning-bolt graphic, black shoulder straps, black choker with a star pendant, white shorts with a black belt and gold buckle, sheer nude-tone tights with a soft sheen.

WORLD | A glass-walled terrace over a bay city at sunset: railing, steel gantry, low sun on the sea. A big billboard hangs on the gantry at upper right; until 11.4s only its dark back edge or its navy glow on her face is seen. Rio is framed from the knees up or closer.

0.0-0.5 Flat soot black. One gold line ticks round the centre, four ticks.
0.5-2.4 The gold is the sun flaring along the glass wall. Rio walks beside her own reflection, twin tails swinging, and winks at it. NO CUT: the camera circles off the glass to her front.
2.4-4.4 Reveal hit: she turns to us on the terrace, sunset behind her, finger pointed at the lens, total confidence. Hold. EXIT: her pointing finger swings the camera round her.
4.4-6.4 She poses, checks the railing, spins; the reflection is a fraction late each time. She does not see it. We do. NO CUT: her spin stops dead and the camera with it.
6.4-8.4 The wind stops. Her hair lifts slowly with static, strand by strand. A hairline shiver runs through the glass. She touches her choker. EXIT: a hairline of light races up the glass and the camera pushes in on her face.
8.4-10.6 Navy light falls across her face from above. The smile empties out. She turns three-quarter toward screen right and her eyes begin to climb.
10.6-11.4 One white lightning flash covers the whole frame, a single time.
11.4-13.5 The white drains first from her eyes: same face, same place at lower left, pupils tiny, head still tipping back. The camera drops low and swings round her shoulder; the billboard is there, huge, its cracked tower already lit. Thunder hits; hair and tee blow back once, one sweat drop slides, her mouth opens. The shake dies away.
13.5-15.0 Completely still, matching the end frame: Rio waist up at lower left, head back, eyes wide on the billboard at upper right showing one tower split by one bolt, one falling crown, two white paper dolls, three embers; glass wall with her faint reflection at left, sun low at far right. Only light moves: a glint along the tower's crack.

AUDIO | 175 BPM orchestral breakcore, instrumental: chopped breaks, string stabs, ticking woodblock. String hit at 2.4, woodblock alone from 8.4, thunder crack at 10.6, full orchestra at 11.4, strings on one note from 13.5. Music stays at full level to 14.5; the last note still rings at 15.0.

AVOID | Anything real burning or collapsing, a second flash, other counts on the billboard, the billboard picture moving, her feet in frame. The covering move shown any earlier, props vanishing from hands, camera close to legs or under skirts, a different place before the end, flat backgrounds after 0.5s, a frozen picture right after the cover, anyone fading in, crossfades, extra fingers, duplicate people, outfit changes, text, logos, frames, 3D look, strobing.
```

</details>

### MC-018 별 / The Star

**다시 내민 마음**　세나가 물가에 한쪽 무릎을 꿇고 연습 뒤 남은 물을 둑과 못에 나눠 붓습니다.

- 인물과 연기　윤세나 02 사선
- 시점 인물 착장　살색
- 렌즈와 구도　35 mm  수면 높이. 인물은 아래 오른쪽, 머리 위 빈 하늘
- 빛　가로등의 꿀빛 측광, 남색 그림자와 따뜻한 피부
- 필수 배치　큰 팔각별 1개와 작은 별 7개, 물병 2개, 나뭇가지 새 1마리, 가벼운 운동복
- 도상 색인　가장 큰 여덟 갈래 별과 그를 둘러싼 일곱 별 / 두 개의 물병에서 흐르는 물 / 물가에 무릎 꿇은 맨몸 / 나뭇가지에 앉은 새
- 4초 연출　두 물길 중 못 쪽에만 파문이 번짐
- 검수 조건　큰 별의 광선이 여덟 갈래이며 두 물줄기 도착점이 다름
- 명패　XVII / [명패 SVG](frames/svg/the-star.svg) / [투명 PNG](frames/png/the-star.png) / 납품 파일 `art/the-star.webp`
- 15초 영상　연습을 마친 세나가 저녁 광장에서 후드를 젖히고 물병의 물로 열을 식힙니다. 남색 물결이 화면을 덮었다 가라앉으면 두 물줄기를 나눠 붓는 세나와 큰 별의 원화로 이어집니다. 시작 단색은 [#F6E7A1](video/start/the-star.png)입니다.

<details><summary>MC-018 영상 프롬프트 05 / 9:16 / 15초</summary>

```text
15-second vertical 9:16 hand-drawn Japanese 2D anime film, quiet night awe, cut like a music video. Few cuts, long flowing takes, one clear action at a time. The flat graphic turns into the real object. NO CUT = the same take carries on. EXIT = this move sweeps at full speed into the next shot. From the first character shot to the last, use the same soft painterly shading, light and colour as the end frame. First image: flat #F6E7A1, no person, 0.0s only. Character images: face and hair reference only, never shown as frames. Approved key art: END frame only.

CHARACTER | adult woman, same outfit throughout, plain even teeth
- Sena, 24: lavender bob, one long strand, white bunny pin above a mint pin at her own left temple, blue-to-mint eyes. Navy hoodie with a cream hood worn down, purple piping and mint drawstrings, grey cargo shorts, black elbow pads and knee pads, black fingerless gloves with wrist straps, navy-and-purple high-top sneakers with mint laces, sheer nude-tone tights with a soft sheen.

WORLD | A seaside skate plaza at blue dusk: wet paving, narrow curved stone channel, still pond with lily pads, juice stall, one lit lamp, a leafy branch with one bird, the sea. She holds one clear bottle in each hand from 2.8s to the end. Until 11.6s the camera stays level or low and no stars are shown.

0.0-0.5 Flat pale yellow. One thin navy ring spreads from the centre.
0.5-2.8 The ring is a ripple in the pond. Sena's face shows in it upside down, lavender hair dripping; she closes her eyes. NO CUT: a drop breaks the reflection and the camera rises out of the pond with her.
2.8-4.8 Reveal hit: she throws her head back, water flying off her hair in a silver arc, full figure against the blue sea, a bottle in each hand. Hold. EXIT: the camera flies through the hanging silver drops.
4.8-6.8 She drinks, then pours one gulp over her head and shakes it out. The lamp comes on. She almost laughs. EXIT: shaken water streaks sideways into points of lamplight.
6.8-8.6 The plaza empties. The music thins to water. She listens, turning toward the sound of the channel. NO CUT: the camera glides down along the running channel to her.
8.6-10.8 She lowers onto one knee between channel and pond and looks out over the sea, shoulders dropping at last.
10.8-11.6 She sweeps the pond with one hand; a dark navy wave washes up over the lens and covers the whole frame.
11.6-13.6 The water slides down off the lens into the pond at the bottom of frame, rings still running. She is kneeling there, both arms opening, right to the channel at screen left, left low at screen right; the two streams begin to fall and catch the light. The camera rises a little with her gaze and the sky is there, one great eight-rayed star and seven small ones. Wet hair swings and rests.
13.6-15.0 Completely still, matching the end frame: Sena on one knee, face in profile to screen left, calm eyes on the sea, one stream into the channel, one into the pond, one large star, seven small, one bird, one lamp. Only light moves: the seven small stars glint one by one, then the great one.

AUDIO | 120 BPM ambient techno, instrumental: soft kick, glass harmonica arpeggio, water drops. Filter opens at 2.8, water and one note from 6.8, sub wave at 10.8, full shimmering chords at 11.6, seven plucked notes ringing from 13.6. Music stays at full level to 14.5; the last note still rings at 15.0.

AVOID | Any other star count, stars before 11.6s, missing gloves or pads, streams landing in the same water. The covering move shown any earlier, props vanishing from hands, camera close to legs or under skirts, a different place before the end, flat backgrounds after 0.5s, a frozen picture right after the cover, anyone fading in, crossfades, extra fingers, duplicate people, outfit changes, text, logos, frames, 3D look, strobing.
```

</details>

### MC-019 달 / The Moon

**잘못 읽은 신호**　이경이 갯벌 위로 길게 번진 두 그림자의 주인을 가늠합니다.

- 인물과 연기　도이경 04 대표 표정
- 시점 인물 착장　커피색
- 렌즈와 구도　55 mm  난간 너머 후방 사선. 굽은 길을 두 탑 사이로
- 빛　가로등의 꿀빛 측광, 남색 그림자와 따뜻한 피부
- 필수 배치　달 1개, 탑 2개, 양쪽의 개와 늑대, 물 밖 가재, 이슬 맺힌 길
- 도상 색인　지평선 위 두 개의 탑 / 함께 울부짖는 개와 늑대 / 물 밖으로 나온 가재 / 구불구불 이어지는 이슬의 길
- 4초 연출　물이 빠지면서 가재와 길 첫 굽이가 드러남
- 검수 조건　달과 물빛 반사가 별개 달로 보이지 않고 동물 둘이 서로 다름
- 명패　XVIII / [명패 SVG](frames/svg/the-moon.svg) / [투명 PNG](frames/png/the-moon.png) / 납품 파일 `art/the-moon.webp`
- 15초 영상　달빛 산책로에서 이경이 자기 앞을 지나간 긴 두 그림자를 쫓습니다. 검은 머리카락이 화면을 덮었다 흩어지면 난간에 기대 어깨 너머로 돌아보는 원화로 이어집니다. 시작 단색은 [#1B1F5C](video/start/the-moon.png)입니다.

<details><summary>MC-019 영상 프롬프트 05 / 9:16 / 15초</summary>

```text
15-second vertical 9:16 hand-drawn Japanese 2D anime film, ghost-story mystery, cut like a music video. Few cuts, long flowing takes, one clear action at a time. The flat graphic turns into the real object. NO CUT = the same take carries on. EXIT = this move sweeps at full speed into the next shot. From the first character shot to the last, use the same soft painterly shading, light and colour as the end frame. First image: flat #1B1F5C, no person, 0.0s only. Character images: face and hair reference only, never shown as frames. Approved key art: END frame only.

CHARACTER | adult woman, same outfit throughout, plain even teeth
- Ikyeong, 28: long black hime cut, crimson ribbon on her own left, mole under her own left eye, red eyes. Crimson track jacket with cream sleeve stripes and striped hem, black pleated skirt, black low-heeled loafers, long crimson ribbon tied at the side of her head, sheer coffee-brown tights, as light as in the end frame in every shot, even in shade.

WORLD | A wet curved promenade at night by a tidal flat: metal railing, dewy reeds, one street lamp, a juice bar's honey windows, two dark hills with two towers. Until 11.4s only two long moving shadows hint at animals, and the moon stays above frame. Camera at chest height or higher.

0.0-0.5 Flat indigo. Two long pale wedges stretch up and sway.
0.5-2.4 The wedges are two strips of moonlight on wet stone. A red eye slides into the corner of the frame and follows them. NO CUT: the camera pulls back from her eye as she steps forward.
2.4-4.4 Reveal hit: Ikyeong steps into the lamplight, ribbon and hair lifting in the sea wind, crimson jacket the only warm thing in the night. Waist up. Hold. EXIT: the camera races down her long shadow.
4.4-6.4 Two long shadows, one fluffy, one sharp-eared, cross the paving ahead of her. She glances behind: nobody. She puffs one cheek, offended, and follows. NO CUT: she whirls to look behind and the view whirls with her.
6.4-8.4 She stalks from lamp to lamp. Every time she stops, they stop. She spins round; only reeds and tide. EXIT: the camera shoots out over the dark water toward a howl, then back to her face.
8.4-10.6 Far off, a single low howl and a small bark answer each other. Her shoulders go down. She understands, and the suspicion in her face turns to something gentler.
10.6-11.4 Wind throws her long black hair across the lens and covers the whole frame.
11.4-13.5 The hair blows clear to the right and she is at the railing right of centre, back to us, weight just coming onto the top rail, hair still streaming. Beyond her the tidal flat lies open: dog and wolf side by side, one ear flicking, shadows running toward us under the full moon. The camera stops at eye level; her head turns back over her shoulder last, and her ribbon falls.
13.5-15.0 Completely still, matching the end frame: Ikyeong from behind at the railing, red eyes on us over her shoulder, lips closed; one golden dog and one grey wolf facing the moon, one lobster on the mud, one moon, two towers, one lamp. Only light moves: moonlight running once over the wet flat.

AUDIO | 136 BPM surf noir, instrumental: tremolo baritone guitar, theremin, ride cymbal, walking bass. Guitar stab at 2.4, bass alone from 8.4, cymbal wash at 10.6, full band at 11.4, guitar chord from 13.5. Music stays at full level to 14.5; the last note still rings at 15.0.

AVOID | The animals turning round, a second moon or lobster, a low camera behind her, a lifting skirt. The covering move shown any earlier, props vanishing from hands, camera close to legs or under skirts, a different place before the end, flat backgrounds after 0.5s, a frozen picture right after the cover, anyone fading in, crossfades, extra fingers, duplicate people, outfit changes, text, logos, frames, 3D look, strobing.
```

</details>

### MC-020 태양 / The Sun

**가장 먼저 터진 웃음**　해온이 흰 말 모양 놀이기구에서 붉은 깃발을 흔들며 착지에 환호합니다.

- 인물과 연기　서해온 05 웃음
- 시점 인물 착장　커피색
- 렌즈와 구도　25 mm  아래에서 역광. 크게 웃는 얼굴 옆에 빈 하늘
- 빛　맑은 오후의 왼쪽 역광, 살구색 반사광과 청명한 파랑
- 필수 배치　얼굴 있는 해 1개, 해바라기 담, 백마, 붉은 깃발, 성인 해온의 가벼운 여름옷
- 도상 색인　백마를 탄 벌거벗은 아이 / 만개한 해바라기 담장 / 붉은 깃발 / 환하게 빛나는 얼굴을 가진 해
- 4초 연출　깃발이 펴지며 웃는 얼굴이 드러남
- 검수 조건　해 그림과 얼굴이 겹치지 않고 말의 흰 머리와 붉은 깃발이 모두 보임
- 명패　XIX / [명패 SVG](frames/svg/the-sun.svg) / [투명 PNG](frames/png/the-sun.png) / 납품 파일 `art/the-sun.webp`
- 15초 영상　해온이 작은 붉은 깃발을 들고 해바라기 밭을 달리며 흰 말과 경주합니다. 해바라기가 화면을 덮었다 지나가면 말 위에서 몸을 숙이고 활짝 웃는 태양 원화로 이어집니다. 시작 단색은 [#FFC928](video/start/the-sun.png)입니다.

<details><summary>MC-020 영상 프롬프트 05 / 9:16 / 15초</summary>

```text
15-second vertical 9:16 hand-drawn Japanese 2D anime film, pop sports-comedy joy, cut like a music video. Few cuts, long flowing takes, one clear action at a time. The flat graphic turns into the real object. NO CUT = the same take carries on. EXIT = this move sweeps at full speed into the next shot. From the first character shot to the last, use the same soft painterly shading, light and colour as the end frame. First image: flat #FFC928, no person, 0.0s only. Character images: face and hair reference only, never shown as frames. Approved key art: END frame only.

CHARACTER | adult woman, same outfit throughout, plain even teeth
- Haeon, 26: pink low braids, red ribbons, ahoge, magenta-to-honey eyes. Yellow sleeveless blouse with a large yellow bow at the collar, white shorts; hair loose and windblown with a tall ahoge around two front braids with red bows, sheer coffee-brown tights, as light as in the end frame in every shot, even in shade.

WORLD | A vast sunflower field on a seaside hill in full summer sun: cafe terrace with striped awning at left, bay far at upper right, one golden sun emblem with a calm face on a tall pole at upper left. Haeon is framed from the thighs up or closer, one small red pennant on a short gold stick in her own right hand throughout.

0.0-0.5 Flat sunflower yellow. White rays turn one notch.
0.5-2.0 The yellow is petals against the lens. They shake, and Haeon bursts up between two sunflowers, laughing, eyes wide open. NO CUT: her spring carries the camera up with her.
2.0-4.0 Reveal hit: she leaps above the flower line, pennant high, yellow blouse and sky, the whole field bowing in the wind round her. Hold. EXIT: the sun wheels once round the frame as she lands running.
4.0-6.6 She races along a row, pennant streaming. A white mane flashes past behind the flowers on the other side. She looks; it looks. Both speed up. NO CUT: the camera whips low through the green stalks to her side.
6.6-8.8 Neck and neck, side view: her profile and the horse's profile level with each other, braids and mane streaming, petals flying. Both glance sideways at once. EXIT: the horse surges ahead and the camera swings round after it.
8.8-10.4 The horse wins, snorts, waits for her. Breathless, she lays her forehead on its nose and laughs without a sound. Then she grabs the mane.
10.4-11.2 They plunge through the tallest sunflowers; one huge yellow bloom covers the whole frame.
11.2-13.4 The bloom whips past to the bottom corner and she is astride at centre, still bouncing with the last strides as the white head swings in at lower right. She leans forward over its neck, left hand landing between its ears, right hand bringing the pennant up beside her shoulder. Hair, mane and petals overtake them and settle.
13.4-15.0 Completely still, matching the end frame: Haeon astride the white horse, leaning to us, laughing, eyes open, pennant upright at screen left, horse's head lower right with blue bridle, one sun emblem with a face at upper left, sunflowers below. Only light moves: a glint on the sun emblem.

AUDIO | 180 BPM ska-punk, instrumental: upstroke guitar, trumpet and trombone, galloping snare. Horn chord at 2.0, one breath of silence at 9.6, crash at 10.4, loudest horns at 11.2, horn chord from 13.4. Music stays at full level to 14.5; the last note still rings at 15.0.

AVOID | Closed eyes at the end, two suns, a second horse, the horse rearing at the end, shoes in frame. The covering move shown any earlier, props vanishing from hands, camera close to legs or under skirts, a different place before the end, flat backgrounds after 0.5s, a frozen picture right after the cover, anyone fading in, crossfades, extra fingers, duplicate people, outfit changes, text, logos, frames, 3D look, strobing.
```

</details>

### MC-021 심판 / Judgement

**내 목소리가 들린다**　리오가 삭제했던 소리를 켜자 친구 셋이 객석에서 두 팔을 듭니다.

- 인물과 연기　한리오 06 놀람 / 윤세나 04 대표 표정 / 도이경 02 사선 / 서해온 05 웃음
- 시점 인물 착장　맨다리
- 렌즈와 구도　30 mm  스크린 옆에서 첫 줄을 바라봄. 리오 옆얼굴은 전경
- 빛　유리창의 흰 사광, 크림색 벽과 짙은 남색 명암
- 필수 배치　십자 깃발이 달린 천사의 나팔, 관처럼 열린 좌석 세 칸, 스크린의 설산과 바다
- 도상 색인　나팔을 부는 천사 / 십자 깃발이 달린 나팔 / 무덤에서 팔 벌려 일어나는 사람들 / 눈 덮인 산과 잔잔한 바다
- 4초 연출　소리가 켜지고 세 사람이 차례로 일어섬
- 검수 조건　세 자리에서 팔이 올라가며 나팔 끝의 깃발과 리오의 놀란 눈이 보임
- 명패　XX / [명패 SVG](frames/svg/judgement.svg) / [투명 PNG](frames/png/judgement.png) / 납품 파일 `art/judgement.webp`
- 15초 영상　관객석에서 리오가 떨리는 손으로 휴대폰의 재생 버튼을 누르자 소리가 실내를 가득 채웁니다. 주먹을 치켜든 친구들의 소매가 화면을 덮었다 열리면 모두 함께 환호하는 원화로 이어집니다. 시작 단색은 [#0F1B3D](video/start/judgement.png)입니다.

<details><summary>MC-021 영상 프롬프트 05 / 9:16 / 15초</summary>

```text
15-second vertical 9:16 hand-drawn Japanese 2D anime film, concert-film lift, cut like a music video. Few cuts, long flowing takes. NO CUT = same take. EXIT = fast sweep into the next shot. Soft painterly shading, light and colour of the end frame throughout. First image: flat #0F1B3D, no person, 0.0s only. Character images: face and hair reference only, never shown as frames. Approved key art: END frame only.

CHARACTERS | adult women, same outfit throughout, plain even teeth
- Rio, 25: honey-blonde curly twin tails, black ribbons, violet eyes. White off-shoulder tee with a magenta graphic, black shoulder straps, black choker with a star pendant, white shorts with a black belt, a navy phone with a white star on its back, natural skin-tone legs.
- Sena, 24: lavender bob, one long strand, white bunny pin above a mint pin at her own left temple. Navy hoodie with a cream hood worn down and mint drawstrings, khaki cargo shorts, black elbow pads and knee pads, navy-white-and-mint sneakers, natural skin-tone legs.
- Ikyeong, 28: long black hime cut, crimson ribbon on her own left, mole under her own left eye, red eyes. Crimson jacket with cream cuff stripes worn open, black top, black choker, dark pleated skirt, black flat shoes, natural skin-tone legs.
- Haeon, 26: pink low braids, red ribbons, ahoge, magenta-to-honey eyes. Cream varsity jacket with pink sleeves, coral tee, cream shorts, coral crossbody bag, pink-and-white sneakers, natural skin-tone legs.

WORLD | A bright glass atrium by the sea: one row of three tall navy seats, a navy seat in front, a juice bar at left, a big screen at upper right, dark until 11.4s. Seats as in the end frame: Rio in front at screen left, then Sena, Ikyeong, Haeon behind from left to right.

0.0-0.5 Flat navy. One gold line lies level and blips once.
0.5-2.4 The line is the progress bar's light on a fingertip. Rio's thumb trembles over her navy phone; she bites her lip, eyes shining in the dark. NO CUT: the camera dives to her thumb.
2.4-4.4 Reveal hit: she presses. Sound rolls out as wind; the blinds fly open and daylight floods the atrium, her twin tails lifting. Waist up. Hold. EXIT: the camera rides the wind down the seats.
4.4-6.4 The wind reaches Haeon: her ahoge jumps, her eyes squeeze shut, and she laughs out loud. NO CUT: it flies on along the row.
6.4-8.4 The wind runs on along the row: Sena opens one eye, then both; Ikyeong stops pretending not to listen. In front, Rio looks back at them. NO CUT: it swoops in, face after face.
8.4-10.6 All three lean forward, fists closing on their knees. Rio's free hand closes too, at her chest.
10.6-11.4 All three throw their fists up; navy, crimson and pink sleeves sweep past the lens and cover the whole frame.
11.4-13.5 The sleeves shoot up out of the way and stay up: from just behind Rio we see the three in their seats, arms still rising to full stretch, bouncing once. The big screen above is already blazing with an angel and a long gold trumpet. Rio's head snaps toward it, mouth falling open, phone sinking to her lap.
13.5-15.0 Completely still, matching the end frame: Rio large at lower left in profile, astonished, phone in one hand, fist at her chest; Sena, Ikyeong and Haeon seated behind with both fists straight up; angel, trumpet and one red-cross banner on the screen. Only light moves: a glint along the trumpet.

AUDIO | 138 BPM uplifting trance, instrumental: low-passed kick from 0.5. Filter snaps open at 2.4, snare build from 8.4, half a beat of silence at 10.6, supersaws and brass fanfare at 11.4, one huge chord from 13.5. Music stays at full level to 14.5.

AVOID | Anyone standing, a fifth person, swapped seats. The covering move shown any earlier, props vanishing from hands, camera close to legs or under skirts, a different place before the end, flat backgrounds after 0.5s, a frozen picture right after the cover, anyone fading in, crossfades, extra fingers, duplicate people, outfit changes, text, logos, frames, 3D look, strobing.
```

</details>

### MC-022 세계 / The World

**남겨 둔 네 초**　역 앞 타원형 정원에서 리오가 처음으로 카메라 쪽에 서서 두 스틱을 듭니다.

- 인물과 연기　한리오 05 웃음 / 윤세나 04 대표 표정 / 도이경 04 대표 표정 / 서해온 05 웃음
- 시점 인물 착장　커피색
- 렌즈와 구도　28 mm  정면 전신. 세 친구는 타원 바깥에, 리오는 안쪽에
- 빛　맑은 오후의 왼쪽 역광, 살구색 반사광과 청명한 파랑
- 필수 배치　타원 월계수, 보라색 천, 양손에 스틱 각 1개, 모서리에 사람과 독수리와 황소와 사자
- 도상 색인　타원형 월계관 / 자주색 천을 두르고 춤추는 형상 / 양손에 쥔 지팡이 두 개 / 네 모서리의 네 형상
- 4초 연출　리오가 반 바퀴 돌며 네 사람이 한 화면에 모임
- 검수 조건　타원이 닫히고 두 스틱이 분리되며 네 생물이 친구 얼굴을 가리지 않음
- 명패　XXI / [명패 SVG](frames/svg/the-world.svg) / [투명 PNG](frames/png/the-world.png) / 납품 파일 `art/the-world.webp`
- 15초 영상　늘 촬영하던 리오가 월계수 문 앞으로 불려 나오고, 세 친구가 한 명씩 자리를 채웁니다. 보라색 천이 화면을 덮었다 걷히면 화환 안에서 두 지팡이를 든 리오와 친구들의 원화로 이어집니다. 시작 단색은 [#7B4FD0](video/start/the-world.png)입니다.

<details><summary>MC-022 영상 프롬프트 05 / 9:16 / 15초</summary>

```text
15-second vertical 9:16 hand-drawn Japanese 2D anime film, curtain-call celebration, cut like a music video. Few cuts, long flowing takes. NO CUT = same take. EXIT = fast sweep into the next shot. Soft painterly shading, light and colour of the end frame throughout. First image: flat #7B4FD0, no person, 0.0s only. Character images: face and hair reference only, never shown as frames. Approved key art: END frame only.

CHARACTERS | adult women, same outfit throughout, plain even teeth
- Rio, 25: honey-blonde curly twin tails, black ribbons, violet eyes. White off-shoulder tee with a magenta graphic, black shoulder straps, black choker with a small pendant, white shorts with a black belt, white sneakers, sheer coffee-brown tights, always as light as in the end frame.
- Sena, 24: lavender bob, one long strand, white bunny pin above a mint pin at her own left temple. Navy hoodie with a cream hood worn down and mint drawstrings, beige cargo shorts, black elbow pads, knee pads and fingerless gloves, purple socks, purple-and-white sneakers, natural skin-tone legs.
- Ikyeong, 28: long black hime cut, crimson ribbon on her own left, mole under her own left eye, red eyes. Crimson track jacket with cream sleeve stripes worn open, dark top, black choker, dark skirt.
- Haeon, 26: pink low braids, red ribbons, ahoge, magenta-to-honey eyes. Cream varsity jacket with pink sleeves and striped cuffs, cream shorts, pale pink sneakers, natural skin-tone legs.

WORLD | A round paved seaside plaza with hydrangea beds under blue sky. At its centre stands a tall closed oval laurel wreath of gold with purple cloth, fixed to it a gold human bust, a pale eagle, a gold bull head and a gold lion head. Until 11.6s the wreath is seen only in part or out of focus.

0.0-0.5 Flat violet. Four soft colours, gold, lavender, crimson, pink, meet at the centre.
0.5-2.8 The colours are lens flare: Rio lowers an old camera from her eye. NO CUT: the camera backs away as the old camera comes down.
2.8-4.8 Reveal hit: she sets the camera down, picks up two slim wands, violet gem and pink gem, and jogs into the plaza, grin breaking. Hold. EXIT: her run whips the view into rolling wheels.
4.8-6.8 Sena rolls past her on a mint board, stops at screen left and stands the board on its tail. NO CUT: the spinning board turns the view to the right.
6.8-8.6 Ikyeong is already at the right, arms folded, pretending she came by chance. Haeon slides under her elbow and drops into a squat, chin in both hands. EXIT: a fast half circle pushes in on Rio.
8.6-10.8 Rio looks left, looks right. For one beat she nearly cries. Then she backs toward the wreath, wands rising.
10.8-11.6 Purple cloth on the wreath blows across the lens and covers the whole frame.
11.6-13.6 The cloth swings back up to the top of the oval and the wreath stands whole round Rio. She lands a small hop, both feet wide inside it, flinging a wand out to each side; the three friends are in their places, each still turning to us.
13.6-15.0 Completely still, matching the end frame: Rio inside the laurel oval, feet wide, laughing, eyes open on us, violet wand at screen left, pink at right; Sena with board at left, Ikyeong arms folded at right, Haeon squatting at lower right; bust, eagle, bull and lion on the oval. Only light moves: the four emblems glint one by one.

AUDIO | 128 BPM orchestral disco, instrumental: kick, string runs, horns, slap bass. Horn hit at 2.8, a new instrument for each friend, harp sweep at 10.8, whole orchestra at 11.6, one full chord from 13.6. Music stays at full level to 14.5.

AVOID | Purple cloth on Rio, an open wreath, both wands in one hand, a moving emblem, swapped places. The covering move shown any earlier, props vanishing from hands, camera close to legs or under skirts, a different place before the end, flat backgrounds after 0.5s, a frozen picture right after the cover, anyone fading in, crossfades, extra fingers, duplicate people, outfit changes, text, logos, frames, 3D look, strobing.
```

</details>

## 컵 / 서로에게 건네는 마음

해온이 잔을 내민 거리와 상대의 시선으로 사이가 얼마나 가까운지 드러냅니다. 유리 반사는 입구가 하나 더 생기지 않게 처리합니다.

### MC-023 컵 에이스 / Ace of Cups

**첫 잔**　개점 첫날 해온이 수련 연못 위로 넘치는 시음 잔을 받습니다.

- 인물과 연기　서해온 06 놀람
- 시점 인물 착장　검정
- 렌즈와 구도　65 mm  수면을 스치는 근접. 손바닥은 중앙
- 빛　수면의 청록 반사광, 피부는 모래빛 중간색 유지
- 필수 배치　구름 모양 소매 위 넘치는 잔 1개, 흰 원반을 문 비둘기와 수련
- 도상 색인　구름 속에서 뻗어 나온 손과 넘치는 잔 / 잔 위로 내려오는 비둘기와 성체 / 수면 위에 뜬 수련 / 잔 둘레로 떨어지는 물방울
- 4초 연출　물방울이 연잎을 굴러 물에 떨어짐
- 검수 조건　원반은 새 부리에 있고 잔 밑동과 연잎 사이로 물방울이 보임
- 명패　A / [명패 SVG](frames/svg/ace-of-cups.svg) / [투명 PNG](frames/png/ace-of-cups.png) / 납품 파일 `art/ace-of-cups.webp`
- 15초 영상　연못가에서 쉬던 해온이 하늘에서 떨어지는 낯선 잔을 엉겁결에 받아 냅니다. 흰 비둘기의 날개가 화면을 덮었다 걷히면 손바닥에서 음료가 넘치는 원화로 이어집니다. 시작 단색은 [#80E2ED](video/start/ace-of-cups.png)입니다.

<details><summary>MC-023 영상 프롬프트 05 / 9:16 / 15초</summary>

```text
15-second vertical 9:16 hand-drawn Japanese 2D anime film, first-encounter wonder, cut like a music video. Few cuts, long flowing takes, one clear action at a time. The flat graphic turns into the real object. NO CUT = the same take carries on. EXIT = this move sweeps at full speed into the next shot. From the first character shot to the last, use the same soft painterly shading, light and colour as the end frame. First image: flat #80E2ED, no person, 0.0s only. Character images: face and hair reference only, never shown as frames. Approved key art: END frame only.

CHARACTER | adult woman, same outfit throughout, plain even teeth
- Haeon, 26: pink low braids, red ribbons, ahoge, magenta-to-honey eyes. Cream varsity jacket with pink sleeves and pink-and-white striped cuffs, coral top, coral cross-body strap, cream shorts, white lace-up sneakers, small red bows on both braid ends, sheer black tights.

WORLD | A sunlit seaside skate plaza with a clear pond and stone rim: pink water lily, green pads, pastel ramps, viaduct with train, sea, pink-awning juice stand at upper right.

0.0-0.5 Flat aqua. White rings spread from the centre.
0.5-2.0 The rings are ripples on the pond. Haeon's face appears in the water, poking it with one finger, bored, cheek on her knee. NO CUT: a ripple races out and the camera rises from the water with her.
2.0-4.0 Reveal hit: a gust. She springs up on the rim, jacket and braids flying, petals and spray rising round her, full figure, eyes on the sky. Hold. EXIT: a spark of sun flares and the camera shoots up to it.
4.0-6.6 Something glints high above: one clear cup with a white lid and orange striped straw, tumbling slowly out of the sun. She runs along the rim under it, arms out, left, right, left. NO CUT: time stretches as the cup turns over above her.
6.6-8.8 Slow motion: one clear cup with a white lid and a striped straw turns over in the air, orange light sliding across her face. She stretches out her own right hand to it. EXIT: time snaps back and the camera drops with the cup.
8.8-10.4 She drops into a squat on the rim, left hand slapping down on the stone, right arm shooting toward us, palm up. The cup lands on it, upright, trembling. She holds her breath.
10.4-11.2 A white dove sweeps past the lens; its wing covers the whole frame in white.
11.2-13.4 The wing beats away to screen left and the dove hovers there, the cup's lid now in its beak. Under it, on the same open palm, the cup tips and orange spills over the rim, through her fingers, ring after ring into the pond. The camera drifts back above the water; braids swing down, her brows jump, her mouth makes a small O.
13.4-15.0 Completely still, matching the end frame: Haeon squatting at right on the stone rim, palm out to us with one overflowing cup, left hand on the stone, wide-eyed; one dove with the lid at left; water lily at lower left. Only light moves: a glint on each falling drop.

AUDIO | 150 BPM future bass, instrumental: plucked glass synth, supersaws, sub. Drop at 2.0, half-time from 6.6, wingbeat snare roll at 10.4, widest chords at 11.2, one chord from 13.4. Music stays at full level to 14.5; the last note still rings at 15.0.

AVOID | A second cup or dove, the lid anywhere but the cup or beak, her standing at the end. The covering move shown any earlier, props vanishing from hands, camera close to legs or under skirts, a different place before the end, flat backgrounds after 0.5s, a frozen picture right after the cover, anyone fading in, crossfades, extra fingers, duplicate people, outfit changes, text, logos, frames, 3D look, strobing.
```

</details>

### MC-024 컵 2 / Two of Cups

**같은 높이**　세나가 다음 촬영을 청하며 리오와 서로의 잔을 바꿉니다.

- 인물과 연기　윤세나 04 대표 표정 / 한리오 02 사선
- 시점 인물 착장　맨다리
- 렌즈와 구도　50 mm  옆모습 대칭. 두 잔은 턱 아래
- 빛　수면의 청록 반사광, 피부는 모래빛 중간색 유지
- 필수 배치　각자 1개씩 든 잔 2개, 중앙에 날개와 사자 머리와 쌍뱀이 달린 지팡이 간판
- 도상 색인　서로 잔을 건네는 두 사람 / 두 잔 위로 솟은 헤르메스의 지팡이 / 지팡이 날개 사이의 사자 머리 / 마주 보는 두 사람의 시선
- 4초 연출　잔이 스치기 전 서로 눈을 맞춤
- 검수 조건　두 손의 소유자가 구별되고 잔 사이로 간판 축이 내려옴
- 명패　2 / [명패 SVG](frames/svg/two-of-cups.svg) / [투명 PNG](frames/png/two-of-cups.png) / 납품 파일 `art/two-of-cups.webp`
- 15초 영상　해변 주스 가게 앞에서 리오와 세나가 각자의 음료를 사이에 두고 눈치를 봅니다. 두 잔이 화면을 덮었다 갈라지면 마주 앉아 잔을 건네는 원화로 이어집니다. 시작 단색은 [#80E2ED](video/start/two-of-cups.png)입니다.

<details><summary>MC-024 영상 프롬프트 05 / 9:16 / 15초</summary>

```text
15-second vertical 9:16 hand-drawn Japanese 2D anime film, shy two-hander with bossa swing, cut like a music video. Few cuts, long flowing takes, one clear action at a time. The flat graphic turns into the real object. NO CUT = the same take carries on. EXIT = this move sweeps at full speed into the next shot. Soft painterly shading, light and colour of the end frame throughout. First image: flat #80E2ED, no person, 0.0s only. Character images: face and hair reference only, never shown as frames. Approved key art: END frame only.

CHARACTERS | adult women, same outfit throughout, plain even teeth
- Sena, 24: lavender bob, one long strand, white bunny pin above a mint pin at her own left temple, blue-to-mint eyes. Dark navy hoodie with cream hood, lavender piping and mint drawstrings, black wrist guards, black elbow and knee pads, khaki cargo shorts, white socks with purple stripes, purple-and-white skate shoes with mint laces, natural skin-tone legs.
- Rio, 25: honey-blonde curly twin tails, black ribbons, violet eyes. White off-shoulder tee with a magenta graphic, black shoulder straps, black choker with a star pendant, white shorts, black belt, white ankle socks, white sneakers, natural skin-tone legs.

WORLD | A sunny terrace: striped-awning juice bar at upper left, sea and viaduct with train at right, a mint skateboard on the paving. A round navy shop sign with one gold winged staff, lion head and two entwined snakes hangs above; before 11.4s only its swaying shadow on the ground is seen.

0.0-0.5 Flat sky blue. One white line draws down the centre.
0.5-2.4 The line is the straw between two faces reflected in a cup's lid. Sena's blue-violet eye, very close, shifts to one side and back. NO CUT: the straw tips aside and the camera pulls back past the cup to her.
2.4-4.4 Reveal hit: she kicks her mint board to a stop on the terrace, hood blowing back, one lidded mint-green drink in her hand, full figure, chin up. Hold. EXIT: her board's last spin swings the camera round the corner.
4.4-6.4 Rio comes round the corner with a pink drink, grinning, rehearsed. She sees Sena. The grin falls off; she hides the cup behind her back. NO CUT: the camera slides sideways until their profiles face each other.
6.4-8.4 Side view, both in one frame: Rio at left facing right, Sena at right facing left. One looks, the other looks away. Both chew their straws. NO CUT: both heads turn at once and the camera drops with them.
8.4-10.6 Both give up at once and sink into a squat in the same spot, knees nearly touching. Both hold out their cups in the same instant. Rio snorts.
10.6-11.4 The two cups cross right at the lens; mint-green and pink light cover the whole frame.
11.4-13.5 The cups part and each has gone to the other's side: Rio holds the green one at screen left, Sena takes the pink one in both hands at right, Rio's spare palm still under it. The camera slides out to a level side view; hair and drawstrings swing, the sign rocks to a stop above the gap, and their eyes finally meet.
13.5-15.0 Completely still, matching the end frame: Rio squatting at left, open smile, green cup; Sena squatting at right, lips closed, pink cup in both hands; a clear gap between the cups, winged-staff sign above it. Only light moves: a glint on one cup, then the other.

AUDIO | 124 BPM bossa house, instrumental: nylon guitar, kick, upright bass, vibraphone. Vibraphone hit at 2.4, guitar alone from 6.4, one clap at 10.6, full band at 11.4, vibraphone chord from 13.5. Music stays at full level to 14.5; the last note still rings at 15.0.

AVOID | A third cup, cups touching at the end, swapped sides, either woman standing at the end. The covering move shown any earlier, props vanishing from hands, camera close to legs or under skirts, a different place before the end, flat backgrounds after 0.5s, a frozen picture right after the cover, anyone fading in, crossfades, extra fingers, duplicate people, outfit changes, text, logos, frames, 3D look, strobing.
```

</details>

### MC-025 컵 3 / Three of Cups

**한 번에 성공한 날**　해온이 두 친구와 둥글게 서서 첫 완주를 축하합니다.

- 인물과 연기　서해온 05 웃음 / 한리오 05 웃음 / 윤세나 04 대표 표정
- 시점 인물 착장　커피색
- 렌즈와 구도　24 mm  원 안쪽에서 위로. 세 팔 사이 하늘
- 빛　맑은 오후의 왼쪽 역광, 살구색 반사광과 청명한 파랑
- 필수 배치　머리마다 꽃잎 화관, 각자 위로 든 잔 1개씩 총 3개, 발치 과일과 곡식
- 도상 색인　잔을 높이 들어 마주하는 세 사람 / 머리에 두른 꽃과 잎 장식 / 발치에 놓인 과일과 곡식 / 서로를 향해 둥글게 선 자세
- 4초 연출　세 잔이 가운데 모이고 세나가 늦게 웃음
- 검수 조건　세 잔의 입구가 포개지지 않고 손과 주인이 각각 연결됨
- 명패　3 / [명패 SVG](frames/svg/three-of-cups.svg) / [투명 PNG](frames/png/three-of-cups.png) / 납품 파일 `art/three-of-cups.webp`
- 15초 영상　축제가 열린 해변 광장에서 해온이 친구들을 차례로 데려와 화관을 씌웁니다. 데이지 꽃잎이 화면을 덮었다 흩어지면 세 잔을 하늘로 든 원화로 이어집니다. 시작 단색은 [#FFB38A](video/start/three-of-cups.png)입니다.

<details><summary>MC-025 영상 프롬프트 05 / 9:16 / 15초</summary>

```text
15-second vertical 9:16 hand-drawn Japanese 2D anime film, festival-disco happiness, cut like a music video. Few cuts, long flowing takes, one clear action at a time. NO CUT = the same take carries on. EXIT = this move sweeps at full speed into the next shot. Soft painterly shading, light and colour of the end frame throughout. First image: flat #FFB38A, no person, 0.0s only. Character images: face and hair reference only, never shown as frames. Approved key art: END frame only.

CHARACTERS | adult women, same outfit throughout, plain even teeth
- Haeon, 26: pink low braids, red ribbons, ahoge, magenta-to-honey eyes. White daisy crown, cream varsity jacket with pink sleeves and striped cuffs, coral top, coral cross-body bag, cream shorts, small red bows on both braid ends, sheer coffee-brown tights, as light as in the end frame in every shot, even in shade.
- Sena, 24: lavender bob, one long strand, white bunny pin above a mint pin at her own left temple, blue-to-mint eyes. White daisy crown, dark navy hoodie with cream hood, lavender piping and mint drawstrings, khaki cargo shorts, black knee pads, natural skin-tone legs.
- Rio, 25: honey-blonde curly twin tails, black ribbons, violet eyes. White daisy crown, white off-shoulder tee with a magenta graphic, black shoulder straps, black choker with a star pendant, white shorts, black belt with a gold buckle, natural skin-tone legs.

WORLD | A seaside plaza on harvest day, deep blue sky, white paving, bougainvillea, balustrade and sea, a wicker basket of oranges, grapes, daisies and golden wheat on a table in the foreground. Everyone framed from the knees up.

0.0-0.5 Flat apricot. White sun wedges turn a quarter.
0.5-2.8 The apricot is sunlight through a tumbler of orange juice. Haeon's laughing eye bends huge through the glass. NO CUT: the camera bursts out through the juice and keeps pulling back.
2.8-4.8 Reveal hit: she bursts backward out of a cloud of daisies, crown on her head, glass high in her own right hand, whole square behind her. Hold. EXIT: a tossed daisy crown spins and the camera follows it.
4.8-6.8 She drops a crown on Sena, who was quietly peeling an orange. Sena looks up at it, tries not to be pleased, picks up a yellow drink. NO CUT: another crown flies and the view swings with it to Rio.
6.8-8.6 Rio leans into frame demanding one too. Haeon and Sena crown her together, crooked. She strikes a pose with a pink drink. EXIT: her pose holds half a beat, then the dance sweeps the camera away.
8.6-10.8 The camera swings along the three of them dancing, Haeon left, Sena centre, Rio right, shoulders knocking on the beat. They look at each other: now?
10.8-11.6 Haeon throws an armful of petals; white and pink daisies cover the whole frame.
11.6-13.6 The petals blow up into the blue and three arms go up after them, orange, yellow, pink, glasses rocking with light. The camera has dropped low below them, basket and wheat along the bottom edge. They bounce once more on their toes; Sena's smile opens; the last petals fall past.
13.6-15.0 Completely still, matching the end frame: Low angle: Haeon left and Rio right laughing with eyes shut, Sena centre smiling with eyes on us, three tumblers apart against the sky, daisy crowns on all, fruit and wheat below. Only light moves: the three glasses glint one by one.

AUDIO | 128 BPM disco, instrumental: string stabs, octave bass, claps. String hit at 2.8, an instrument joins with each friend, crash at 10.8, full strings at 11.6, major chord from 13.6. Music stays at full level to 14.5; the last note still rings at 15.0.

AVOID | Glasses touching, a fourth glass, changed order, feet in frame. The covering move shown any earlier, props vanishing from hands, camera close to legs or under skirts, a different place before the end, flat backgrounds after 0.5s, a frozen picture right after the cover, anyone fading in, crossfades, extra fingers, duplicate people, outfit changes, text, logos, frames, 3D look, strobing.
```

</details>

### MC-026 컵 4 / Four of Cups

**듣지 못한 제안**　리오는 나무 아래 팔짱을 끼고 해온이 내민 신메뉴 너머를 봅니다.

- 인물과 연기　한리오 08 서운함 / 서해온 02 사선
- 시점 인물 착장　커피색
- 렌즈와 구도　55 mm  무릎 높이. 해온은 구름 무늬 소매만 등장
- 빛　흐린 창의 확산광, 회청색 배경과 코랄색 볼
- 필수 배치　땅 위 잔 3개와 옆에서 든 잔 1개, 총 4개
- 도상 색인　나무 아래 팔짱을 낀 자세 / 눈앞에 놓인 세 개의 잔 / 구름에서 내미는 또 하나의 잔 / 먼 곳을 향한 무심한 시선
- 4초 연출　얼음이 흔들려도 리오의 시선은 바다에 머묾
- 검수 조건　네 번째 잔이 공중에 떠 보이지 않고 리오의 시선이 그 잔을 비켜 감
- 명패　4 / [명패 SVG](frames/svg/four-of-cups.svg) / [투명 PNG](frames/png/four-of-cups.png) / 납품 파일 `art/four-of-cups.webp`
- 15초 영상　나무 아래에서 심통이 난 리오 앞에 음료가 하나씩 놓이지만, 리오는 끝까지 고개를 돌립니다. 분홍 소매가 화면을 덮었다 물러나면 네 번째 잔을 곁눈질하는 원화로 이어집니다. 시작 단색은 [#9DB4C8](video/start/four-of-cups.png)입니다.

<details><summary>MC-026 영상 프롬프트 05 / 9:16 / 15초</summary>

```text
15-second vertical 9:16 hand-drawn Japanese 2D anime film, minimal sulk with comic timing, cut like a music video. Few cuts, long flowing takes, one clear action at a time. The flat graphic turns into the real object. NO CUT = the same take carries on. EXIT = this move sweeps at full speed into the next shot. From the first character shot to the last, use the same soft painterly shading, light and colour as the end frame. First image: flat #9DB4C8, no person, 0.0s only. Character images: face and hair reference only, never shown as frames. Approved key art: END frame only.

CHARACTERS | adult women, same outfit throughout, plain even teeth
- Rio, 25: honey-blonde curly twin tails, black ribbons, violet eyes. White off-shoulder tee with a magenta graphic, black shoulder straps, black choker with a star pendant, white shorts, black belt with a gold buckle, chunky white sneakers, sheer coffee-brown tights, as light as in the end frame in every shot, even in shade.
- Haeon, 26: pink low braids, red ribbons, ahoge, magenta-to-honey eyes. Seen only as one forearm and hand entering from screen right, in a pink varsity sleeve printed with white clouds and a pink-and-white striped cuff.

WORLD | An overcast seaside skate plaza: round wooden bench circling a big tree, pink-flowered shrub, pink juice kiosk at upper right, sea, viaduct with train. The giver is never seen, only one forearm in a pink varsity sleeve with white clouds.

0.0-0.5 Flat grey-blue. White arrows rush by, right to left.
0.5-2.0 The arrows are leaves torn along by wind. Behind them one violet eye, already looking the other way. NO CUT: the camera swings back from her eye round the tree.
2.0-4.0 Reveal hit: Rio stands under the tree, arms folded, twin tails and leaves whipping round her, herself a rock. Full figure. Hold for a full bar. EXIT: the view whips round as she turns her back.
4.0-6.6 She drops onto the bench, back to the trunk. The sleeve slides a pink drink onto the paving and leaves. She turns her head away. NO CUT: the view swings the other way with her head.
6.6-8.8 Two more drinks: the pink sleeve sets down a yellow lemon one and she turns the other way; it sets down a dark red one and she looks straight up at the leaves. Three drinks stand at lower left. EXIT: the gust brakes hard and the camera pushes in on her face.
8.8-10.4 The wind stops. Her stomach seems to say something; she freezes, mortified, crosses one leg over the other and refolds her arms tighter.
10.4-11.2 The cloud-print sleeve swings across the lens and covers the whole frame in pink.
11.2-13.4 The sleeve draws back to the right edge and its hand is holding out one cup of orange drink at chest height, ice still turning. The camera glides back to a slightly low view. Rio's head is turned toward it but her chin stays down; her eyes slide sideways to the cup, dart off, slide back. Leaf shadows sway and stop.
13.4-15.0 Completely still, matching the end frame: Rio at left on the bench, arms folded, legs crossed, pouting, eyes sideways; three cups on the ground at lower left, a fourth held out from the right by the sleeve. Only light moves: the three drinks glint one by one, then the fourth.

AUDIO | 126 BPM deep house, instrumental: dry kick, rim clicks, muted Rhodes. Bass drops out at 2.0, one Rhodes stab per cup, dead stop at 10.4, warm full chords at 11.2, one Rhodes chord from 13.4. Music stays at full level to 14.5; the last note still rings at 15.0.

AVOID | The giver's face or body, unfolded arms at the end, a fifth cup, a floating cup. The covering move shown any earlier, props vanishing from hands, camera close to legs or under skirts, a different place before the end, flat backgrounds after 0.5s, a frozen picture right after the cover, anyone fading in, crossfades, extra fingers, duplicate people, outfit changes, text, logos, frames, 3D look, strobing.
```

</details>

### MC-027 컵 5 / Five of Cups

**엎질러진 오후**　리오가 마지막 촬영을 놓친 줄 알고 검은 우비에 얼굴을 묻습니다.

- 인물과 연기　한리오 08 서운함
- 시점 인물 착장　커피색
- 렌즈와 구도　40 mm  어깨 뒤 부감. 웅덩이 너머 작은 성과 다리
- 빛　낮은 해가 만드는 금빛 윤곽과 길게 뻗은 그림자
- 필수 배치　발 앞에 넘어진 잔 3개, 등 뒤 마른 턱에 선 잔 2개, 총 5개
- 도상 색인　검은 망토를 걸친 뒷모습 / 쓰러진 세 개의 잔 / 등 뒤에 그대로 서 있는 두 개의 잔 / 다리 건너 보이는 작은 성
- 4초 연출　음료가 흘러 다리의 반사를 흔듦
- 검수 조건　뒤의 두 잔은 똑바로 서 있고 앞 세 잔만 젖은 면에 닿음
- 명패　5 / [명패 SVG](frames/svg/five-of-cups.svg) / [투명 PNG](frames/png/five-of-cups.png) / 납품 파일 `art/five-of-cups.webp`
- 15초 영상　비 갠 항구를 달려온 리오가 이미 떠난 배를 보고 멈춥니다. 검은 코트가 화면을 덮었다 무릎으로 내려오면 쏟아진 세 잔 앞에 앉은 원화로 이어집니다. 시작 단색은 [#1E2A44](video/start/five-of-cups.png)입니다.

<details><summary>MC-027 영상 프롬프트 05 / 9:16 / 15초</summary>

```text
15-second vertical 9:16 hand-drawn Japanese 2D anime film, shoegaze heartbreak, cut like a music video. Few cuts, long flowing takes, one clear action at a time. The flat graphic turns into the real object. NO CUT = the same take carries on. EXIT = this move sweeps at full speed into the next shot. From the first character shot to the last, use the same soft painterly shading, light and colour as the end frame. First image: flat #1E2A44, no person, 0.0s only. Character images: face and hair reference only, never shown as frames. Approved key art: END frame only.

CHARACTER | adult woman, same outfit throughout, plain even teeth
- Rio, 25: honey-blonde curly twin tails, black ribbons, violet eyes. Burgundy caped trench coat with brass buckles, cream knit sweater, white plaid pleated skirt, black choker with a star pendant, olive-green rubber ankle boots with a buckle, a folded black coat carried in her arms, sheer coffee-brown tights, as light as in the end frame in every shot, even in shade.

WORLD | A harbour just after rain: wet granite steps, pink flowers, a white cable-stayed bridge, fortress hill, blue sky opening. Five blue paper cups: two stand on a stone ledge at left from start to finish; three stand in a row on the paving until Rio's coat hem knocks them down at 8.8s, and stay down.

0.0-0.5 Flat ink navy. One gold bar sweeps down.
0.5-2.8 The bar is sun on wet stone under running olive boots. Rio's face, close, breath open, hair stuck to her cheek, a black coat clutched to her chest. NO CUT: the camera falls back before her as she runs out of the alley.
2.8-4.8 Reveal hit: she bursts out of the alley onto the quay, burgundy cape flaring like a wing, whole harbour before her. She skids to a stop. Hold. EXIT: her feet stop but the camera flies on over the water.
4.8-6.8 Out past the bridge a small white boat is already far away. She lifts one arm to call. No sound comes. The arm goes down. EXIT: the camera rushes back along the same line to her face.
6.8-8.6 Wind. She smiles at nobody, a practised smile, and it does not hold. The camera moves in until only her eyes are left. NO CUT: it pulls out of her eyes and round to the swinging cape.
8.6-10.8 She turns away; the cape swings and one, two, three blue cups topple and roll. She watches the spill spread round her boots. Her knees give.
10.8-11.6 The black coat slips from her arms across the lens and covers the whole frame.
11.6-13.6 The coat slides down and settles over her lap: she is just sitting down on the steps, boots apart, its sleeve still swinging. The camera sinks with her to a low frontal view. The last cup rolls a quarter turn and stops. Her own left elbow finds her knee, her cheek her fist; hair falls forward, her eyes go down to the puddle.
13.6-15.0 Completely still, matching the end frame: Rio seated on wet steps, cheek on her fist, eyes half closed and lowered, lips closed, black coat over her lap; three fallen blue cups before her, two upright on the ledge at left, bridge at right. Only light moves: a glint crossing the puddle.

AUDIO | 140 BPM shoegaze dream pop, instrumental: driving bass, tight drums, washed tremolo guitar, piano. Cymbal choke then full guitars at 2.8, one tom per falling cup, bass alone at 10.8, guitars return wide at 11.6, one piano chord from 13.6. Music stays at full level to 14.5; the last note still rings at 15.0.

AVOID | More than three fallen cups, the black coat worn, tears in streams, her looking up at the end. The covering move shown any earlier, props vanishing from hands, camera close to legs or under skirts, a different place before the end, flat backgrounds after 0.5s, a frozen picture right after the cover, anyone fading in, crossfades, extra fingers, duplicate people, outfit changes, text, logos, frames, 3D look, strobing.
```

</details>

### MC-028 컵 6 / Six of Cups

**처음 왔던 뜰**　이경이 옛집 정원에서 첫 개점 때처럼 꽃을 담아 해온에게 줍니다.

- 인물과 연기　도이경 02 사선 / 서해온 04 대표 표정
- 시점 인물 착장　커피색
- 렌즈와 구도　45 mm  담 너머. 두 손이 가운데서 만남
- 빛　흐린 창의 확산광, 회청색 배경과 코랄색 볼
- 필수 배치　꽃 든 잔은 담 위 4개, 계단 1개, 손에 1개로 총 6개. 어린 시절 분필 그림
- 도상 색인　오래된 정원에서 노는 아이들 / 꽃으로 가득 채운 여섯 개의 잔 / 낯익은 듯 낯선 정원의 풍경 / 저 멀리 보이는 옛집
- 4초 연출　하얀 꽃잎 하나가 손등에 닿음
- 검수 조건　꽃으로 잔 입구를 전부 가리지 않고 분필 그림은 바닥에만 있음
- 명패　6 / [명패 SVG](frames/svg/six-of-cups.svg) / [투명 PNG](frames/png/six-of-cups.png) / 납품 파일 `art/six-of-cups.webp`
- 15초 영상　돌담 골목에서 이경이 들꽃을 유리잔에 꽂아 무심한 척 해온에게 다가갑니다. 꽃다발이 화면을 덮었다 내려오면 두 사람의 손이 한 잔을 함께 받친 원화로 이어집니다. 시작 단색은 [#F4EBDD](video/start/six-of-cups.png)입니다.

<details><summary>MC-028 영상 프롬프트 05 / 9:16 / 15초</summary>

```text
15-second vertical 9:16 hand-drawn Japanese 2D anime film, bright, tender memory, cut like a music video. Few cuts, long flowing takes, one clear action at a time. The flat graphic turns into the real object. NO CUT = the same take carries on. EXIT = this move sweeps at full speed into the next shot. From the first character shot to the last, use the same soft painterly shading, light and colour as the end frame. First image: flat #F4EBDD, no person, 0.0s only. Character images: face and hair reference only, never shown as frames. Approved key art: END frame only.

CHARACTERS | adult women, same outfit throughout, plain even teeth
- Ikyeong, 28: long black hime cut, crimson ribbon on her own left, mole under her own left eye, red eyes. Red track jacket with cream sleeve stripes and cream-striped cuffs, black pleated skirt, dark brown ballet flats with small bows, sheer coffee-brown tights, as light as in the end frame in every shot, even in shade.
- Haeon, 26: pink low braids, red ribbons, ahoge, magenta-to-honey eyes. Cream varsity jacket with pink sleeves and striped cuffs, coral top, coral cross-body bag, cream shorts, white ankle socks, pink sneakers, small red bows on both braid ends, natural skin-tone legs.

WORLD | An old seaside lane under soft cloud: stone wall with ivy, four glasses of flowers in a row on top, one glass of pink flowers on a low stone step at right, wooden house, camellia branch, a child's chalk drawing on the paving, hydrangeas, sea beyond.

0.0-0.5 Flat cream. White chalk strokes scribble across.
0.5-2.4 The strokes are the chalk drawing on the lane: a house, two girls, a sun, a heart. Black flat shoes stop beside it. Ikyeong tilts her head at it, hair sliding down. NO CUT: the camera rises from the chalk to her face and backs away.
2.4-4.4 Reveal hit: she walks on along the wall, a bunch of wildflowers over her shoulder, jacket and ribbon lifting, petals coming loose behind her. Hold. EXIT: loose petals race ahead into the chalk squares.
4.4-6.4 She thinks no one is there and hopscotches three squares, perfectly solemn. She lands, looks round, fixes her fringe. NO CUT: her landing bounces the camera up over the hydrangeas.
6.4-8.4 Haeon's pink ahoge pokes up from behind the hydrangeas. She has seen everything. Both stare. Haeon beams. EXIT: the view whips from stare to stare, twice.
8.4-10.6 Ikyeong sits down on the low step as if nothing happened, puts the flowers into a clear glass one stem at a time. Her ears are red. Haeon squats in front of her, waiting.
10.6-11.4 She holds the flowers out at the lens; petals cover the whole frame.
11.4-13.5 The glass of flowers lowers to the centre, in both her hands, and Haeon's hands are rising under it. The camera draws back sideways to a level view of both, the water in the glass rocking, a petal falling on a knuckle. Haeon's face lifts, laughing; Ikyeong's eyes drop to the flowers.
13.5-15.0 Completely still, matching the end frame: Haeon squatting at left, laughing up at her; Ikyeong seated at right, eyes lowered, lips closed; four hands on one glass; four glasses on the wall, one on the step, chalk drawing in front. Only light moves: a glint on the glass of flowers.

AUDIO | 132 BPM jangle dream pop, instrumental: chorus guitar, driving bass, snare, glockenspiel. Guitar chord at 2.4, glockenspiel for the hopscotch, one-beat rest at 10.6, full band at 11.4, ringing chord from 13.5. Music stays at full level to 14.5; the last note still rings at 15.0.

AVOID | Any total but six glasses of flowers, swapped sides, either woman standing at the end. The covering move shown any earlier, props vanishing from hands, camera close to legs or under skirts, a different place before the end, flat backgrounds after 0.5s, a frozen picture right after the cover, anyone fading in, crossfades, extra fingers, duplicate people, outfit changes, text, logos, frames, 3D look, strobing.
```

</details>

### MC-029 컵 7 / Seven of Cups

**일곱 개의 결말**　리오가 안개 낀 쇼윈도 앞에서 어떤 마지막 컷을 쓸지 망설입니다.

- 인물과 연기　한리오 06 놀람
- 시점 인물 착장　커피색
- 렌즈와 구도　32 mm  아래에 실루엣, 위 진열대 4칸과 3칸
- 빛　가로등의 꿀빛 측광, 남색 그림자와 따뜻한 피부
- 필수 배치　구름 위 잔 7개에 얼굴, 베일, 뱀, 성, 보석, 월계관, 용을 하나씩 배치
- 도상 색인　구름 속에 떠 있는 일곱 개의 잔 / 잔 속의 얼굴 / 잔 속의 뱀과 용 / 월계관과 보석을 담은 잔들 / 검은 실루엣으로 선 인물
- 4초 연출　옆으로 한 걸음 옮기며 유리 반사가 이동
- 검수 조건　내용물 일곱 종류가 중복되지 않고 반사가 잔 수를 늘리지 않음
- 명패　7 / [명패 SVG](frames/svg/seven-of-cups.svg) / [투명 PNG](frames/png/seven-of-cups.png) / 납품 파일 `art/seven-of-cups.webp`
- 15초 영상　해 질 녘 골목에서 리오가 안개 낀 진열창의 일곱 잔에 이끌립니다. 입김이 유리와 화면을 하얗게 덮었다 걷히면 쪼그려 앉아 올려다보는 원화로 이어집니다. 시작 단색은 [#16224A](video/start/seven-of-cups.png)입니다.

<details><summary>MC-029 영상 프롬프트 05 / 9:16 / 15초</summary>

```text
15-second vertical 9:16 hand-drawn Japanese 2D anime film, dream-logic temptation, cut like a music video. Few cuts, long flowing takes, one clear action at a time. The flat graphic turns into the real object. NO CUT = the same take carries on. EXIT = this move sweeps at full speed into the next shot. From the first character shot to the last, use the same soft painterly shading, light and colour as the end frame. First image: flat #16224A, no person, 0.0s only. Character images: face and hair reference only, never shown as frames. Approved key art: END frame only.

CHARACTER | adult woman, same outfit throughout, plain even teeth
- Rio, 25: honey-blonde curly twin tails, black ribbons, violet eyes. White off-shoulder tee with a magenta graphic, black shoulder straps, black choker with a star pendant, white shorts, black belt, white sneakers with a star on the side, sheer coffee-brown tights, as light as in the end frame in every shot, even in shade.

WORLD | A seaside street at dusk: a wide misted shop window glowing honey under a pink striped awning, lit street lamp, juice bottles and fruit on the counter, sea and viaduct, twilight sky. Before 11.2s the shelves show only soft glowing shapes through the fogged glass.

0.0-0.5 Flat navy. Seven soft dots light up, four above, three below.
0.5-2.0 The dots are lights behind fogged glass. Rio's face comes near from outside, violet eyes filling with gold. NO CUT: the camera backs away and the lights in the glass stretch into streaks.
2.0-4.0 Reveal hit: the awning lamps switch on down the street and wind throws her twin tails; she stands small before the huge shining window. Hold. EXIT: the view slips through the glass to the reflection's side.
4.0-6.6 She walks along it, and her reflection wears something new at every step, one per beat: a veil, a laurel crown, a tiny castle in her hands, dragon wings. She herself never changes. NO CUT: her spin turns the whole window like a revolving door.
6.6-8.8 She spins round to catch her reflection out. It is plain again. She pulls a face at it; the reflection is half a beat late. EXIT: a smash zoom through the reflection to her real face.
8.8-10.4 She comes close, finger hovering. The glow rises and falls like breathing. Want, then doubt, then want again cross her face. She sinks into a squat without taking her eyes off it.
10.4-11.2 She breathes on the glass at the lens; white fog covers the whole frame.
11.2-13.4 The fog shrinks away from the centre outward and we are beside her now, at her level, the window filling the right. The mist inside parts at the same pace and the seven goblets stand clear on their two shelves. She leans in an inch, one finger coming to her chin, twin tails swinging forward; the lamp flickers once and steadies.
13.4-15.0 Completely still, matching the end frame: Rio squatting at lower left in profile to the right, eyes wide, small O mouth; upper shelf four goblets: marble face, lace veil, white snake, castle; lower shelf three: pink gem, laurel wreath, white dragon. Only light moves: the seven goblets glint one by one.

AUDIO | 174 BPM liquid drum and bass, instrumental: rolling break, warm sub, glassy pads. Drop at 2.0, pads only from 8.8, a breath at 10.4, break and sub back at 11.2, one pad chord from 13.4. Music stays at full level to 14.5; the last note still rings at 15.0.

AVOID | Any count but seven goblets, repeated contents, her standing at the end, the window opening. The covering move shown any earlier, props vanishing from hands, camera close to legs or under skirts, a different place before the end, flat backgrounds after 0.5s, a frozen picture right after the cover, anyone fading in, crossfades, extra fingers, duplicate people, outfit changes, text, logos, frames, 3D look, strobing.
```

</details>

### MC-030 컵 8 / Eight of Cups

**떠날 시간**　세나가 파크 뒤편 찻집을 나서며 지팡이를 짚고 비탈을 오릅니다.

- 인물과 연기　윤세나 03 측면
- 시점 인물 착장　살색
- 렌즈와 구도　35 mm  등 뒤 낮은 시점. 위쪽 한 칸을 비워 길을 냄
- 빛　낮은 해가 만드는 금빛 윤곽과 길게 뻗은 그림자
- 필수 배치　아래 5개 위 3개로 쌓은 잔 8개, 일식과 지팡이
- 도상 색인　등을 돌린 채 떠나는 인물 / 가지런히 쌓인 여덟 개의 잔 / 일식이 지는 하늘 / 지팡이를 짚은 걸음
- 4초 연출　비어 있는 칸 사이로 뒤꿈치가 멀어짐
- 검수 조건　잔은 모두 서 있고 빈틈으로 출구가 보이며 해가 가려짐
- 명패　8 / [명패 SVG](frames/svg/eight-of-cups.svg) / [투명 PNG](frames/png/eight-of-cups.png) / 납품 파일 `art/eight-of-cups.webp`
- 15초 영상　일식이 시작된 저녁, 세나가 찻집에 여덟 잔을 남겨 두고 돌아섭니다. 달그림자가 화면을 덮었다 지나가면 지팡이를 짚고 계단을 오르는 뒷모습의 원화로 이어집니다. 시작 단색은 [#E9B44C](video/start/eight-of-cups.png)입니다.

<details><summary>MC-030 영상 프롬프트 05 / 9:16 / 15초</summary>

```text
15-second vertical 9:16 hand-drawn Japanese 2D anime film, lonely resolve under an eclipse, cut like a music video. Few cuts, long flowing takes, one clear action at a time. The flat graphic turns into the real object. NO CUT = the same take carries on. EXIT = this move sweeps at full speed into the next shot. From the first character shot to the last, use the same soft painterly shading, light and colour as the end frame. First image: flat #E9B44C, no person, 0.0s only. Character images: face and hair reference only, never shown as frames. Approved key art: END frame only.

CHARACTER | adult woman, same outfit throughout, plain even teeth
- Sena, 24: lavender bob, one long strand, white bunny pin above a mint pin at her own left temple, blue-to-mint eyes. Dark navy hoodie with cream hood, lavender piping and mint drawstrings, black-and-cream elbow pads, black wrist guards, grey cargo shorts with lavender straps, black-and-cream knee pads, white socks, purple-and-cream high-top skate shoes, sheer nude-tone tights with a soft sheen.

WORLD | A hillside stone stair above a sunset sea: wooden tea shop porch at left, a cream-clothed table with exactly eight gold-rimmed white teacups, five in a row and three on top, hydrangea pot, stone wall at right. A dark disc slides over the sun through the whole film.

0.0-0.5 Flat gold. A black disc slides halfway over a white one.
0.5-2.4 The discs are tea and light in a cup. Sena's face is mirrored there; she sets the cup down, completing the stack of eight. EXIT: the round tea becomes the round sun, match cut.
2.4-4.4 Reveal hit: the shop curtain blows open and she stands in low gold light, hood and hair lifting, orb-topped staff in her hand, full figure. Hold. EXIT: the blown curtain swings us onto the stairs.
4.4-6.4 She puts both palms together to the empty shop, one small bow, and goes. The staff taps the stones on the beat. NO CUT: each staff tap jolts the camera a step closer.
6.4-8.4 Halfway along the wall the tap stops. Close: her inner brows lift, her lips almost open. Behind her, far off and small, eight cups shine. EXIT: the view flies back to the eight cups, then round to her face.
8.4-10.6 She does not turn back to the shop. She pulls the hood straight, breathes out, and her eyes turn to the sky. The light is turning strange and blue.
10.6-11.4 The shadow of the eclipse races up the hill and covers the whole frame in dark.
11.4-13.5 A thin ring of light opens in the dark at upper left, the sun behind its disc, and the hill comes back in copper and violet, shadows swinging toward us. She is already climbing, seen low from behind: staff planting at centre, forward foot taking the higher step, rear heel lifting, hair blown forward. Her head turns to profile and stays on the sky.
13.5-15.0 Completely still, matching the end frame: Sena from behind at right, mid-step up the stairs, staff upright at centre, profile to the left, eyes on the eclipse; eight cups on the table at left, five and three. Only light moves: the eight cups glint one by one.

AUDIO | 138 BPM motorik synthwave, instrumental: steady bass, dry snare, analog arpeggio. Snare flam at 2.4, staff taps on the snare, deep drop at 10.6, wide arpeggio and bass at 11.4, synth chord from 13.5. Music stays at full level to 14.5; the last note still rings at 15.0.

AVOID | Any split but five and three, her face to the camera at the end, a second sun. The covering move shown any earlier, props vanishing from hands, camera close to legs or under skirts, a different place before the end, flat backgrounds after 0.5s, a frozen picture right after the cover, anyone fading in, crossfades, extra fingers, duplicate people, outfit changes, text, logos, frames, 3D look, strobing.
```

</details>

### MC-031 컵 9 / Nine of Cups

**내 몫의 자리**　해온이 영업을 일찍 마치고 손님 쪽 의자에 앉아 팔짱을 낍니다.

- 인물과 연기　서해온 04 대표 표정
- 시점 인물 착장　맨다리
- 렌즈와 구도　50 mm  바 정면. 벤치 양옆에 여백
- 빛　유리창의 흰 사광, 크림색 벽과 짙은 남색 명암
- 필수 배치　뒤 선반에 4개와 가운데 1개와 4개로 아치를 이룬 잔 9개
- 도상 색인　아치형으로 늘어선 아홉 개의 잔 / 팔짱을 끼고 만족스레 앉은 자세 / 넉넉히 마련된 자리
- 4초 연출　앉은 몸이 자리 잡자 입꼬리가 살짝 뜸
- 검수 조건　어깨에 가린 잔 없이 아홉 개가 보이고 앞 탁자는 비어 있음
- 명패　9 / [명패 SVG](frames/svg/nine-of-cups.svg) / [투명 PNG](frames/png/nine-of-cups.png) / 납품 파일 `art/nine-of-cups.webp`
- 15초 영상　카페 문을 닫은 해온이 아홉 잔을 직접 만들어 선반에 올리고, 오늘은 손님 자리에 앉습니다. 앞치마가 화면을 덮었다 벗겨지면 팔짱을 끼고 활짝 웃는 원화로 이어집니다. 시작 단색은 [#FFF3D6](video/start/nine-of-cups.png)입니다.

<details><summary>MC-031 영상 프롬프트 05 / 9:16 / 15초</summary>

```text
15-second vertical 9:16 hand-drawn Japanese 2D anime film, nu-disco self-treat, cut like a music video. Few cuts, long flowing takes, one clear action at a time. The flat graphic turns into the real object. NO CUT = the same take carries on. EXIT = this move sweeps at full speed into the next shot. From the first character shot to the last, use the same soft painterly shading, light and colour as the end frame. First image: flat #FFF3D6, no person, 0.0s only. Character images: face and hair reference only, never shown as frames. Approved key art: END frame only.

CHARACTER | adult woman, same outfit throughout, plain even teeth
- Haeon, 26: pink low braids, red ribbons, ahoge, magenta-to-honey eyes. Cream varsity jacket with pink sleeves and pink-and-white striped cuffs, coral top, cream shorts, pink sneakers with white laces, small red bows on both braid ends, natural skin-tone legs.

WORLD | A sunny seaside cafe: long navy booth, round wooden pedestal table, arched navy niche with wooden shelves above the booth, tall window to sea and hills at left, blender and counter at right. The niche fills in front of us: every glass she sets down stays there.

0.0-0.5 Flat cream. Coral stripes roll downward.
0.5-2.8 The stripes are the blind coming down over the door. Haeon's face pops up under its edge, eyes open, checks left and right, grins. NO CUT: the camera slips in under the blind with her.
2.8-4.8 Reveal hit: she slides backward across the empty shining floor on the beat, sneakers squeaking, arms out, apron flying, sun in stripes over her. Hold. EXIT: a tossed orange carries the camera up into the work.
4.8-6.8 Work as dance: oranges tossed and caught, blender lid slapped on the beat, juice pouring in gold ropes. NO CUT: swirling juice circles into the rim of a glass.
6.8-8.6 Stemmed glasses go up on the shelves in fours and one: four at left, four at right, the last in the top centre. She kisses her fingers at it. EXIT: her blown kiss sends the camera flying to the booth.
8.6-10.8 She looks at the guest booth. She has never sat there. A little shy, she brushes the seat, unties the apron knot.
10.8-11.6 The apron flies at the lens and its cloth covers the whole frame.
11.6-13.6 The cloth drops out of the bottom of frame and she is landing in the middle of the booth, cushions bouncing, braids jumping. The camera eases back to a level frontal view; one leg swings over the other under the table, her arms fold themselves with a flourish, her head tips, the nine glasses above her tremble with light and go still.
13.6-15.0 Completely still, matching the end frame: Haeon centred in the booth, arms folded, legs crossed under the empty round table, laughing, eyes on us; nine glasses in the arch behind: four left, one top centre, four right. Only light moves: the nine glasses glint one by one.

AUDIO | 122 BPM nu-disco funk, instrumental: slap bass, wah guitar, kick, clavinet. Clav stab at 2.8, one claves hit per glass, one clap at 10.8, whole groove at 11.6, bright chord from 13.6. Music stays at full level to 14.5; the last note still rings at 15.0.

AVOID | Any count but nine at the end, a glass on the table or in her hands at the end, glasses hidden behind her head, tights. The covering move shown any earlier, props vanishing from hands, camera close to legs or under skirts, a different place before the end, flat backgrounds after 0.5s, a frozen picture right after the cover, anyone fading in, crossfades, extra fingers, duplicate people, outfit changes, text, logos, frames, 3D look, strobing.
```

</details>

### MC-032 컵 10 / Ten of Cups

**한 지붕 아래**　비가 갠 뒤 해온과 이경은 어깨를 감싸고 리오와 세나는 손을 잡고 뜁니다.

- 인물과 연기　서해온 05 웃음 / 도이경 05 웃음 / 한리오 05 웃음 / 윤세나 05 웃음
- 시점 인물 착장　살색
- 렌즈와 구도　26 mm  넓은 전경. 네 사람 머리 위로 반원
- 빛　맑은 오후의 왼쪽 역광, 살구색 반사광과 청명한 파랑
- 필수 배치　무지개 장식에 잔 10개를 좌우 5개씩, 건너편 작은 집
- 도상 색인　하늘에 걸린 무지개 위 열 개의 잔 / 서로 어깨를 감싸 안은 두 사람 / 손을 잡고 뛰노는 두 아이 / 저 멀리 보이는 집
- 4초 연출　잡은 손이 위로 뜨며 물웅덩이에 파문
- 검수 조건　사람 손에는 잔이 없고 무지개 양 끝까지 열 개가 모두 보임
- 명패　10 / [명패 SVG](frames/svg/ten-of-cups.svg) / [투명 PNG](frames/png/ten-of-cups.png) / 납품 파일 `art/ten-of-cups.webp`
- 15초 영상　비가 갠 광장에서 해온이 친구를 한 명씩 끌어내 함께 달리는 영상입니다. 노란 우산이 화면을 덮었다가 바람에 날아가면 같은 걸음으로 달리던 네 사람 위로 무지개와 열 잔이 드러나며 원화로 이어집니다. 시작 단색은 [#80E2ED](video/start/ten-of-cups.png)입니다.
- 영상 상태　샘플 1편을 보관 중입니다. 그대로 쓸 수 있고 작은 보완점만 [영상 검수](video/REVIEW.md#컵-10)에 적었습니다.

<details><summary>MC-032 영상 프롬프트 05 / 9:16 / 15초</summary>

```text
15-second vertical 9:16 hand-drawn Japanese 2D anime film, joyful music video energy. From the first character shot to the last, use the same soft painterly shading, sunlight and colour as the end frame. First image: flat sky blue #80E2ED, no person, 0.0s only. Character images: face and hair reference only, never shown as frames. Approved key art: END frame only.

CHARACTERS | adult women, same outfit throughout
- Haeon, 26: pink low braids, red ribbons, ahoge, small fangs. Cream varsity jacket with pink sleeves, coral top, coral bag, cream shorts, sheer nude-tone tights with a soft sheen, white-pink sneakers.
- Ikyeong, 28: long black hime cut, crimson ribbon on her own left, red eyes. Open crimson track jacket with cream stripes, black top with a clearly visible cream neckline, black choker, black pleated skirt, black flats.
- Rio, 25: honey-blonde curly twin tails, black ribbons, violet eyes, star choker. White off-shoulder tee with magenta lightning, white shorts, black belt, white socks, white sneakers.
- Sena, 24: lavender bob, one long strand, white bunny pin above a mint pin at her own left temple. Navy hoodie, cream hood, mint drawstrings, olive-grey cargo shorts, grey knee pads, purple sneakers.
Legs of Ikyeong, Rio and Sena: natural skin tone, no dark hosiery.

WORLD | One real place from 0.5s on: a wet seaside plaza just after rain, floor like a mirror, pink blossoms over a juice bar at left, elevated train, blue sea, hillside village at right in every shot. It starts in silver rain light and turns to full sun by 8.4s. Until 11.4s the camera stays low or close and the upper sky is never shown.

0.0-0.5 Flat sky blue. White diagonal rain lines thin out and stop.
0.5-2.6 A mirror-still puddle fills the frame. Haeon's sneaker stamps into it; through the flying drops she bursts up laughing, a furled yellow umbrella in her left hand, where it stays in view until 10.6.
2.6-4.4 Reveal hit: full figure, she spins once on the shining floor, braids and water arcing round her, and holds out her free right hand to us.
4.4-6.4 Ikyeong under the juice bar awning, arms folded. Haeon hooks her arm and pulls her out into the light; Ikyeong's cool face cracks into a laugh.
6.4-8.4 Both running past the blossoms. Rio jumps off the rail and lands in step, grabbing Ikyeong's hand; she reaches back and pulls Sena along. Sena stumbles, then smiles for the first time.
8.4-10.6 Full sun. The four run straight at us, waist-up, from screen left Haeon, Ikyeong, Rio, Sena, the same order, spacing and size as the key art. The camera retreats at their speed. Shoulders bump, hair flies.
10.6-11.4 Haeon snaps the yellow umbrella open at the lens. Wet yellow canopy covers the whole frame.
11.4-13.5 The wind snatches the umbrella up and out through the top of the frame. Match cut: the four are still in the same stride and places, now full body. Following the umbrella, the view opens upward and the rainbow is already there above them with its ten orange drinks. Two more bounding steps, laughing, Ikyeong's arm round Haeon's shoulders, Ikyeong, Rio and Sena linked by their hands into the key art pose.
13.5-15.0 Completely still at that peak, matching the end frame: all four laughing at us, rainbow overhead with five lidded cups along its left half and five along its right, a clear gap at the top.

AUDIO | 160 BPM bright future bass, instrumental: bell lead, saw chords, claps. Splash and drop at 2.6, a new layer as each friend joins, an umbrella pop into half a beat of silence at 11.0, the full chorus at 11.4, one shining chord from 13.5 ringing to 15.0 without fading out.

AVOID | Rainbow or cups before 11.4, the umbrella vanishing or opening early, any count but ten cups, umbrella in the last shot, changed order, a frozen picture right after the cover, duplicate people, fused hands, extra fingers, outfit changes, empty flat backgrounds after 0.5s, crossfades, text, logos, frames, 3D look, views under skirts, strobing.
```

</details>

### MC-033 컵 페이지 / Page of Cups

**뜻밖의 답장**　세나가 수족관 카페의 잔에서 물고기 장난감이 튀어나오자 멈칫합니다.

- 인물과 연기　윤세나 06 놀람
- 시점 인물 착장　살색
- 렌즈와 구도　75 mm  눈과 잔을 대각선으로 잇는 근접
- 빛　맑은 오후의 왼쪽 역광, 살구색 반사광과 청명한 파랑
- 필수 배치　잔 1개, 입구에 물고기 1마리, 물결무늬 소매와 바다
- 도상 색인　잔에서 고개를 내민 물고기 / 물고기를 가만히 들여다보는 시선 / 물결무늬가 드리운 옷자락과 배경의 바다
- 4초 연출　물고기 코가 튀어 오르고 동공이 내려감
- 검수 조건　세나가 보는 곳과 물고기 머리가 만나며 물고기 꼬리는 잔 안에 남음
- 명패　P / [명패 SVG](frames/svg/page-of-cups.svg) / [투명 PNG](frames/png/page-of-cups.png) / 납품 파일 `art/page-of-cups.webp`
- 15초 영상　수국이 핀 카페에서 세나가 푸른 잔을 주문해 놓고 멍하니 바라봅니다. 물방울이 화면을 덮었다 걷히면 잔 밖으로 고개를 내민 금붕어와 눈이 마주친 원화로 이어집니다. 시작 단색은 [#9FE8D0](video/start/page-of-cups.png)입니다.

<details><summary>MC-033 영상 프롬프트 05 / 9:16 / 15초</summary>

```text
15-second vertical 9:16 hand-drawn Japanese 2D anime film, curious seaside daydream, cut like a music video. Few cuts, long flowing takes, one clear action at a time. The flat graphic turns into the real object. NO CUT = the same take carries on. EXIT = this move sweeps at full speed into the next shot. From the first character shot to the last, use the same soft painterly shading, light and colour as the end frame. First image: flat #9FE8D0, no person, 0.0s only. Character images: face and hair reference only, never shown as frames. Approved key art: END frame only.

CHARACTER | adult woman, same outfit throughout, plain even teeth
- Sena, 24: lavender bob, one long strand, white bunny pin above a mint pin at her own left temple, blue-to-mint eyes. Cream sailor-collar hooded top with navy collar stripes and a navy tie, wide sleeves printed with indigo great-wave patterns, teal denim shorts, cream loafers with gold bits, sheer nude-tone tights with a soft sheen.

WORLD | A seaside cafe terrace in dappled shade: wooden spindle-back chair, round marble table with gold rim, one blue cut-glass goblet with a gold rim, hydrangeas all along the front, blue shopfront with striped awning, sea with a lighthouse.

0.0-0.5 Flat mint. White bubbles rise in a loose column.
0.5-2.0 The bubbles are inside blue glass. Through it Sena's eye, huge and bent, blinks once. NO CUT: the blue glass swings aside and the camera pulls back to her.
2.0-4.0 Reveal hit: a sea wind crosses the terrace; hydrangea petals rise round her as she stands on her chair's rung to look at the sea, wave-print sleeves open like wings. Hold. EXIT: the rolling waves on her sleeve carry the view down to her seat.
4.0-6.6 She sits, perches with her knees drawn up, loafers on the rung, and hums. She flicks the goblet. Ting. The wave pattern on her sleeve seems to roll once with the sound. NO CUT: the ting ripples the whole picture once.
6.6-8.8 She flicks the blue goblet again. Ting. Something inside answers: tick. She stops. She looks under the table. She looks at the sky. Nothing. NO CUT: the camera ducks under the table with her and comes up at the glass.
8.8-10.4 She sets her cheek on her fist and lowers her face level with the glass, eyes narrowed, very patient. One bubble rises and stops at the surface.
10.4-11.2 The goblet splashes; water and white bubbles burst over the lens and cover the whole frame.
11.2-13.4 The water runs down the lens and clears. Nothing else has moved: same knees, same cheek on the same fist. But out of the rim one orange goldfish holds up its head, dripping, looking at her. The camera is easing back and up to take in chair, table and flowers; drops land, her hair lifts and falls, her brows rise and her mouth opens into a small O.
13.4-15.0 Completely still, matching the end frame: Sena perched on the chair at left, knees together, cheek on fist, wide eyes on the fish; one blue goblet on the marble table at right, one goldfish with its head over the rim; hydrangeas in front. Only light moves: a glint round the blue rim.

AUDIO | 134 BPM two-step garage, instrumental: shuffled drums, round sub, marimba. Sub hit at 2.0, marimba answers each ting, drums cut to ticks from 8.8, splash at 10.4, full shuffle at 11.2, marimba chord from 13.4. Music stays at full level to 14.5; the last note still rings at 15.0.

AVOID | The fish fully out of the glass, a second fish or goblet, her feet on the ground at the end. The covering move shown any earlier, props vanishing from hands, camera close to legs or under skirts, a different place before the end, flat backgrounds after 0.5s, a frozen picture right after the cover, anyone fading in, crossfades, extra fingers, duplicate people, outfit changes, text, logos, frames, 3D look, strobing.
```

</details>

### MC-034 컵 나이트 / Knight of Cups

**건네러 가는 길**　리오가 사과할 말을 연습하며 천천히 움직이는 백마 회전목마에서 잔을 받칩니다.

- 인물과 연기　한리오 02 사선
- 시점 인물 착장　검정
- 렌즈와 구도　50 mm  말과 평행한 옆 이동. 수평 유지
- 빛　수면의 청록 반사광, 피부는 모래빛 중간색 유지
- 필수 배치　양손에 잔 1개, 날개 모양 헬멧 장식, 걷는 백마의 낮은 앞발
- 도상 색인　날개 달린 투구 / 조용히 걷는 말의 걸음 / 두 손으로 받쳐 든 잔
- 4초 연출　말이 한 번 오르내려도 수면은 잔 안에 남음
- 검수 조건　두 손이 같은 잔을 받치고 말이 질주하는 자세로 보이지 않음
- 명패　KN / [명패 SVG](frames/svg/knight-of-cups.svg) / [투명 PNG](frames/png/knight-of-cups.png) / 납품 파일 `art/knight-of-cups.webp`
- 15초 영상　회전목마 불빛 속에서 리오가 금빛 잔을 두 손에 들고 건넬 말을 연습합니다. 금빛 기둥이 화면을 덮고 지나가면 흰 목마에 앉아 시선을 내린 원화로 이어집니다. 시작 단색은 [#1FB5B0](video/start/knight-of-cups.png)입니다.

<details><summary>MC-034 영상 프롬프트 05 / 9:16 / 15초</summary>

```text
15-second vertical 9:16 hand-drawn Japanese 2D anime film, French-house romance, cut like a music video. Few cuts, long flowing takes, one clear action at a time. The flat graphic turns into the real object. NO CUT = the same take carries on. EXIT = this move sweeps at full speed into the next shot. From the first character shot to the last, use the same soft painterly shading, light and colour as the end frame. First image: flat #1FB5B0, no person, 0.0s only. Character images: face and hair reference only, never shown as frames. Approved key art: END frame only.

CHARACTER | adult woman, same outfit throughout, plain even teeth
- Rio, 25: honey-blonde curly twin tails, black ribbons, violet eyes. White off-shoulder tee with a magenta graphic, black shoulder straps, black choker with a star pendant, white shorts, black belt with a gold buckle, white platform sneakers, sheer black tights.

WORLD | A seaside carousel in bright day: canopy with warm bulbs, twisted gold poles, gold railing, glossy floor reflecting teal sea, one white horse with a gold wing ornament on its headstall and a pink-and-gold saddle, kiosk with striped awning at right. The carousel turns slowly from 2.4s and stops by 13.5s.

0.0-0.5 Flat teal. One white line stays perfectly level while bands scroll past.
0.5-2.4 The line is the surface of the drink in one gold goblet. Above it Rio's violet eyes, rehearsing; her lips move without sound. NO CUT: the camera lifts out of the drink and pulls back as the bulbs catch.
2.4-4.4 Reveal hit: the bulbs light in a wave and the carousel starts; she steps up onto the turning floor, goblet held level in both hands, twin tails streaming. Full figure. Hold. EXIT: the carousel flings the view round one full turn.
4.4-6.4 She walks against the turn, practising, one try per beat: a bow, a hand-kiss face, a brave salute with her chin. The goblet never tilts. NO CUT: her bow drops out of frame and she rises among horse shadows.
6.4-8.4 Horses' shadows and sea light sweep over her. She catches her reflection in a pole and loses all her courage; she laughs at herself, small. EXIT: the white horse's rise lifts the camera to her face.
8.4-10.6 She sits up sideways on the white horse, knees together. It rises and sinks on its pole. She looks far ahead, and the smile turns real and quiet.
10.6-11.4 A twisted gold pole slides past the lens, so close it covers the whole frame.
11.4-13.5 The pole slides on and comes to rest behind her shoulder. She is sitting exactly as before, goblet in both hands at her chest; the camera has drifted out to a level side view of the whole horse. The ride slows: lights stretch, then round off, the sea stops sliding, her twin tails swing forward and back. Her eyes lower to one side; her lips close on the unsaid line.
13.5-15.0 Completely still, matching the end frame: Rio side-saddle on the white horse facing right, both sneakers on the gold stirrup, goblet in both hands, eyes lowered sideways, gold pole behind her. Only light moves: a glint on the gold goblet.

AUDIO | 128 BPM filtered French house, instrumental: music-box riff, pumping bass, claps. Filter opens at 2.4, music box alone from 8.6, reverse cymbal at 10.6, full filter bloom at 11.4, music-box chord from 13.5. Music stays at full level to 14.5; the last note still rings at 15.0.

AVOID | Wings or a helmet on Rio, a hand leaving the goblet, the horse galloping, her astride, a second goblet. The covering move shown any earlier, props vanishing from hands, camera close to legs or under skirts, a different place before the end, flat backgrounds after 0.5s, a frozen picture right after the cover, anyone fading in, crossfades, extra fingers, duplicate people, outfit changes, text, logos, frames, 3D look, strobing.
```

</details>

### MC-035 컵 퀸 / Queen of Cups

**지금은 듣는 쪽**　해온이 밀봉한 잔을 품고 파도 소리에 친구의 목소리를 겹쳐 듣습니다.

- 인물과 연기　서해온 02 사선
- 시점 인물 착장　커피색
- 렌즈와 구도　70 mm  방파제 쪽 측면. 얼굴 아래에 뚜껑
- 빛　수면의 청록 반사광, 피부는 모래빛 중간색 유지
- 필수 배치　장식 뚜껑이 닫힌 잔 1개, 작은 조각상 달린 의자, 발치 파도
- 도상 색인　뚜껑이 달린 화려한 잔 / 발치에 닿을 듯 밀려오는 파도 / 옥좌를 장식한 작은 조각상 / 잔을 바라보는 꿈꾸는 듯한 시선
- 4초 연출　파도가 신발 직전에 멈추고 시선이 낮아짐
- 검수 조건　뚜껑이 두 번째 잔처럼 떨어져 있지 않고 눈길이 잔에 닿음
- 명패　Q / [명패 SVG](frames/svg/queen-of-cups.svg) / [투명 PNG](frames/png/queen-of-cups.png) / 납품 파일 `art/queen-of-cups.webp`
- 15초 영상　해온이 방파제에서 뚜껑 덮인 잔을 귀에 대고 바다 소리를 듣습니다. 햇빛을 머금은 둥근 뚜껑이 화면을 덮었다 내려오면 잔을 가만히 들여다보는 원화로 이어집니다. 시작 단색은 [#0E7C86](video/start/queen-of-cups.png)입니다.

<details><summary>MC-035 영상 프롬프트 05 / 9:16 / 15초</summary>

```text
15-second vertical 9:16 hand-drawn Japanese 2D anime film, listening to the sea, cut like a music video. Few cuts, long flowing takes, one clear action at a time. The flat graphic turns into the real object. NO CUT = the same take carries on. EXIT = this move sweeps at full speed into the next shot. From the first character shot to the last, use the same soft painterly shading, light and colour as the end frame. First image: flat #0E7C86, no person, 0.0s only. Character images: face and hair reference only, never shown as frames. Approved key art: END frame only.

CHARACTER | adult woman, same outfit throughout, plain even teeth
- Haeon, 26: pink low braids, red ribbons, ahoge, magenta-to-honey eyes. Cream varsity jacket with pink sleeves and pink-and-white striped cuffs, coral top, coral cross-body bag, cream shorts, white sneakers with pink trim, small red bows on both braid ends, sheer coffee-brown tights, as light as in the end frame in every shot, even in shade.

WORLD | A bright seaside terrace: white wrought-iron chair with pink slats and a small mermaid figurine on its arm, steel railing, waves breaking white on tetrapods, hill town and striped-awning kiosk at upper right. One clear lidded cup of orange drink with a striped straw stays in Haeon's hands throughout.

0.0-0.5 Flat deep teal. Thin white rings spread from the left like sound.
0.5-2.8 The rings are light in a shell-curved plastic lid. Beyond it, Haeon's ear, hair tucked behind it; her eyes slide sideways, listening. NO CUT: the sound rings burst outward and the camera flies back to her full figure.
2.8-4.8 Reveal hit: a wave bursts white behind the railing and she stands against it, full figure, jacket and braids flying, hugging the cup. Hold. EXIT: a smash zoom from the wave to her ear.
4.8-6.8 She holds the cup to her ear like a shell. The wave behind her stops in mid-air for one beat, then falls. Her eyes fly open. Again: lift, stop, fall. NO CUT: the falling wave shoves the camera along the rail.
6.8-8.6 She runs along the rail playing the sea like an orchestra, silent laugh, spray on the beat. EXIT: her conductor's arm swings it down into the chair.
8.6-10.8 She grows quiet. She drops into the iron chair, body to the left, one leg over the other, and listens for real. The whole sea goes flat and shining.
10.8-11.6 She raises the cup to the sun; the clear dome fills with light and covers the whole frame.
11.6-13.6 The glare slides off the dome as the cup comes down in both her hands to just before her face. The camera moves out to a level three-quarter side view; the sea starts to breathe again behind the rail, one wave climbing and breaking. Her braids sway, her shoulders drop, her head bows to the cup as if it had just said something.
13.6-15.0 Completely still, matching the end frame: Haeon at right in the iron chair facing left, legs crossed, one lidded cup in both hands, eyes lowered to it, lips closed; figurine on the chair arm, railing and surf at left. Only light moves: a glint sliding over the clear dome.

AUDIO | 172 BPM liquid drum and bass, instrumental: brushed break, soft sub, Rhodes, harp. Wave and sub hit at 2.8, drums stop with each frozen wave, harp alone at 9.5, one low thud at 10.8, full flow at 11.6, Rhodes chord from 13.6. Music stays at full level to 14.5; the last note still rings at 15.0.

AVOID | Water over the railing, the lid off, a second cup, her eyes on us at the end. The covering move shown any earlier, props vanishing from hands, camera close to legs or under skirts, a different place before the end, flat backgrounds after 0.5s, a frozen picture right after the cover, anyone fading in, crossfades, extra fingers, duplicate people, outfit changes, text, logos, frames, 3D look, strobing.
```

</details>

### MC-036 컵 킹 / King of Cups

**흔들리지 않는 자리**　바다가 거칠어져도 이경은 돌 벤치에 앉아 친구의 전화를 기다립니다.

- 인물과 연기　도이경 01 정면
- 시점 인물 착장　커피색
- 렌즈와 구도　40 mm  수평 정면. 바다만 기울어진 파도
- 빛　수면의 청록 반사광, 피부는 모래빛 중간색 유지
- 필수 배치　본인 오른손 잔 1개, 왼손 짧은 홀, 뛰는 물고기와 먼 배
- 도상 색인　출렁이는 바다 위에 놓인 돌 옥좌 / 오른손에 쥔 큰 잔과 왼손의 짧은 홀 / 한쪽에서 뛰어오르는 물고기 / 먼바다를 지나는 배
- 4초 연출　물고기가 사라지고 배가 수평으로 이동
- 검수 조건　잔은 화면 왼쪽에 있고 홀과 뒤바뀌지 않으며 벤치는 수평임
- 명패　K / [명패 SVG](frames/svg/king-of-cups.svg) / [투명 PNG](frames/png/king-of-cups.png) / 납품 파일 `art/king-of-cups.webp`
- 15초 영상　거센 바닷바람이 광장을 흔들어도 이경만은 흔들리지 않습니다. 붉은 리본과 머리카락이 화면을 덮었다 걷히면 돌 벤치에 앉아 잔과 홀을 든 원화로 이어집니다. 시작 단색은 [#0B1B3A](video/start/king-of-cups.png)입니다.

<details><summary>MC-036 영상 프롬프트 05 / 9:16 / 15초</summary>

```text
15-second vertical 9:16 hand-drawn Japanese 2D anime film, unshaken authority, cut like a music video. Few cuts, long flowing takes, one clear action at a time. The flat graphic turns into the real object. NO CUT = the same take carries on. EXIT = this move sweeps at full speed into the next shot. From the first character shot to the last, use the same soft painterly shading, light and colour as the end frame. First image: flat #0B1B3A, no person, 0.0s only. Character images: face and hair reference only, never shown as frames. Approved key art: END frame only.

CHARACTER | adult woman, same outfit throughout, plain even teeth
- Ikyeong, 28: long black hime cut, crimson ribbon on her own left, mole under her own left eye, red eyes. Open red track jacket with cream sleeve stripes and striped cuffs, black mock-neck top, black pleated skirt, dark brown pointed pumps, sheer coffee-brown tights, as light as in the end frame in every shot, even in shade.

WORLD | A seaside plaza in hard sun and heavy wind: grey stone bench, railing, whitecaps, one ship on the horizon, striped-awning kiosk at right. From 2.4s Ikyeong holds one glass of pink grapefruit drink in her own right hand and one short gold scepter with a small red crown in her left, always.

0.0-0.5 Flat midnight navy. White saw-teeth tilt left, then right.
0.5-2.0 The saw-teeth are waves in a tilting horizon. Two red eyes rise into it, perfectly level. NO CUT: the horizon tips right over and the camera pulls back, she alone level in it.
2.0-4.0 Reveal hit: the gale hits the plaza, awnings and gulls thrown sideways. She walks through it bolt upright, hair a black banner, drink not even trembling. Full figure. Hold. EXIT: a gust rolls the whole frame.
4.0-6.6 The whole world rolls forty degrees one way, forty the other; cafe stools slide past behind her. She steps over one without looking down. NO CUT: the picture slams upright as a wave hits.
6.6-8.8 A wave smashes on the rail. Drops hang round her on the beat. She raises the scepter one inch; they fall. EXIT: the hanging drops fall and the camera falls through them to her face.
8.8-10.4 Close: for the first time she looks tired. She breathes in salt air, shuts her eyes one beat, opens them, and it is gone. She turns to the bench.
10.4-11.2 Her crimson ribbon and black hair sweep over the lens and cover the whole frame.
11.2-13.4 The hair streams off to screen left and she is seated at the centre of the bench, glass just touching the stone beside her, scepter coming upright at her shoulder. The camera steps back level and frontal; one leg finishes crossing the other, the skirt lies still, the wind loses its force, the drink's surface rocks and flattens. One small fish jumps far out; her eyes do not move from us.
13.4-15.0 Completely still, matching the end frame: Ikyeong frontal on the stone bench, legs crossed, glass on the bench at screen left, scepter upright at screen right, red eyes on us, lips closed; sea with one leaping fish and one ship. Only light moves: a glint running up the scepter.

AUDIO | 144 BPM surf breakbeat, instrumental: toms, tremolo guitar, sub, ship's bell. Timpani at 2.0, wind and bell only at 9.4, cymbal swell at 10.4, guitar and toms at 11.2, guitar chord from 13.4. Music stays at full level to 14.5; the last note still rings at 15.0.

AVOID | A tilted bench at the end, glass and scepter swapped, a second fish or ship, a flooding wave. The covering move shown any earlier, props vanishing from hands, camera close to legs or under skirts, a different place before the end, flat backgrounds after 0.5s, a frozen picture right after the cover, anyone fading in, crossfades, extra fingers, duplicate people, outfit changes, text, logos, frames, 3D look, strobing.
```

</details>

## 펜타클 / 약속을 지탱하는 일

지원금, 보수비, 연습에 쓴 시간을 별이 새겨진 원판으로 보여 줍니다. 원판에는 오각별이 하나씩 있고 나사와 바퀴에는 별이 없습니다.

### MC-037 펜타클 에이스 / Ace of Pentacles

**첫 원정비**　세나가 백합 아치 아래서 처음 받은 원정 지원 배지를 펼쳐 봅니다.

- 인물과 연기　윤세나 06 놀람
- 시점 인물 착장　커피색
- 렌즈와 구도　40 mm  손에서 산길로 이어지는 깊은 원근
- 빛　맑은 오후의 왼쪽 역광, 살구색 반사광과 청명한 파랑
- 필수 배치　흰 구름 소매와 손 위 별 동전 1개, 백합 뜰, 오솔길과 산
- 도상 색인　구름 속에서 뻗어 나온 손과 커다란 별 모양 동전 / 손 아래 잘 가꾸어진 뜰 / 아치를 두른 흰 백합 / 뜰 너머로 이어지는 오솔길과 먼 산
- 4초 연출　손이 펴지며 별 다섯 꼭짓점이 보임
- 검수 조건　원판 테두리와 다섯 꼭짓점이 전부 보이고 손이 길을 막지 않음
- 명패　A / [명패 SVG](frames/svg/ace-of-pentacles.svg) / [투명 PNG](frames/png/ace-of-pentacles.png) / 납품 파일 `art/ace-of-pentacles.webp`
- 15초 영상　백합길을 보드로 달리던 세나가 작은 남색 케이스를 발견합니다. 케이스 뚜껑이 화면을 덮었다 열리면 금화를 처음 확인하며 놀라는 원화로 이어집니다. 시작 단색은 [#9CE6BD](video/start/ace-of-pentacles.png)입니다.

<details><summary>MC-037 영상 프롬프트 05 / 9:16 / 15초</summary>

```text
15-second vertical 9:16 hand-drawn Japanese 2D anime film, funky first treasure, cut like a music video. Few cuts, long flowing takes, one clear action at a time. The flat graphic turns into the real object. NO CUT = the same take carries on. EXIT = this move sweeps at full speed into the next shot. From the first character shot to the last, use the same soft painterly shading, light and colour as the end frame. First image: flat #9CE6BD, no person, 0.0s only. Character images: face and hair reference only, never shown as frames. Approved key art: END frame only.

CHARACTER | adult woman, same outfit throughout, plain even teeth
- Sena, 24: lavender bob, one long strand, white bunny pin above a mint pin at her own left temple, blue-to-mint eyes. Oversized dark navy sweatshirt with purple piping, pale cream hood and mint drawstrings; khaki cargo shorts; grey elbow and knee pads with mint straps; white-and-purple skate sneakers with short dark socks, sheer coffee-brown tights, as light as in the end frame in every shot, even in shade.

WORLD | A sunlit stone path under an arch of white lilies by the sea: juice stand at left, low stone wall, flower-lined path, green hill and elevated train at right, dappled light. Until 10.6s the small navy case stays closed and no coin is seen.

0.0-0.5 Flat mint. Thin gold rings pulse outward.
0.5-2.4 The rings are skateboard wheels flashing in sun. Sena's eyes, calm, half hidden by wind-thrown lavender hair. NO CUT: the wheel rings spin out and the camera pulls back down the path.
2.4-4.4 Reveal hit: she carves out of the shade of the lilies into full light on her mint board, hood streaming, petals pulled along behind her. Full figure. Hold. EXIT: flying petals pull the camera along in her wake.
4.4-6.4 She threads the path: round a planter, under a branch, one hand trailing the flowers. She nearly misses it. She drags a foot. NO CUT: her dragged foot swings the view round to the wall.
6.4-8.4 On the low wall, a small navy-blue hinged case, alone. She looks left. She looks right. She leans her board upright on the wall. EXIT: the view whips left, right with her glances, then drops to the case.
8.4-10.6 She drops onto one knee in front of us and picks the case up as if it could bite. She shakes it by her ear. One soft clink; her eyes widen.
10.6-11.4 She lifts it to the lens; its navy lid covers the whole frame.
11.4-13.5 The lid rises on its hinge under her own right hand and gold light slides up her face. The camera draws back gently to a level full body; she lowers the open case to her chest, left hand under the base, turning it so we can see the one star coin in its cream lining. Her head tilts, brows go up, mouth opens a little; hair and drawstrings settle, a petal lands by her knee.
13.5-15.0 Completely still, matching the end frame: Sena half-kneeling under the lilies, open case at her chest with one gold star coin, wide eyes on us, small round O mouth, mint board upright at screen left. Only light moves: a glint on the star coin.

AUDIO | 126 BPM funk house, instrumental: clavinet, rubbery bass, kick, tambourine. Brass stab at 2.4, bass alone from 8.4, soft click at 10.6, full band with bells at 11.4, major chord from 13.5. Music stays at full level to 14.5; the last note still rings at 15.0.

AVOID | A second coin, the coin out of its case, her standing at the end, missing pads. The covering move shown any earlier, props vanishing from hands, camera close to legs or under skirts, a different place before the end, flat backgrounds after 0.5s, a frozen picture right after the cover, anyone fading in, crossfades, extra fingers, duplicate people, outfit changes, text, logos, frames, 3D look, strobing.
```

</details>

### MC-038 펜타클 2 / Two of Pentacles

**두 가지 일**　해온이 주문과 기차 시각을 번갈아 보며 양손 토큰의 높이를 바꿉니다.

- 인물과 연기　서해온 04 대표 표정
- 시점 인물 착장　커피색
- 렌즈와 구도　32 mm  수평선 아래 가벼운 스텝. 상체만 기울임
- 빛　맑은 오후의 왼쪽 역광, 살구색 반사광과 청명한 파랑
- 필수 배치　초록 무한대 끈의 양쪽 고리에 동전 각 1개, 뒤 파도 위 배 2척
- 도상 색인　두 동전을 이어 쥔 채 저글링하듯 균형 잡는 자세 / 두 동전을 감싼 초록빛 리본 / 뒤편에서 출렁이는 파도 위의 배 두 척 / 가벼운 춤사위 같은 발놀림
- 4초 연출　높았던 손이 내려가고 반대 발이 뜸
- 검수 조건　동전 2개가 서로 다른 고리에 있고 배 두 척의 돛이 구분됨
- 명패　2 / [명패 SVG](frames/svg/two-of-pentacles.svg) / [투명 PNG](frames/png/two-of-pentacles.png) / 납품 파일 `art/two-of-pentacles.webp`
- 15초 영상　파도치는 방파제에서 해온이 금화 두 개와 초록 리본으로 아슬아슬하게 균형을 잡습니다. 노란 우비가 화면을 덮었다 걷히면 두 손바닥에 금화를 나란히 올린 원화로 이어집니다. 시작 단색은 [#19A974](video/start/two-of-pentacles.png)입니다.

<details><summary>MC-038 영상 프롬프트 05 / 9:16 / 15초</summary>

```text
15-second vertical 9:16 hand-drawn Japanese 2D anime film, nautical juggling swagger, cut like a music video. Few cuts, long flowing takes, one clear action at a time. The flat graphic turns into the real object. NO CUT = the same take carries on. EXIT = this move sweeps at full speed into the next shot. From the first character shot to the last, use the same soft painterly shading, light and colour as the end frame. First image: flat #19A974, no person, 0.0s only. Character images: face and hair reference only, never shown as frames. Approved key art: END frame only.

CHARACTER | adult woman, same outfit throughout, plain even teeth
- Haeon, 26: pink low braids, red ribbons, ahoge, magenta-to-honey eyes. Open yellow hooded raincoat over a navy-and-white striped long-sleeve top, navy sailor shorts with gold buttons and white-striped hems, red fringed scarf, white deck shoes, sheer coffee-brown tights, as light as in the end frame in every shot, even in shade.

WORLD | A seaside promenade in strong wind and clear sun: granite steps, curving railing, breakwater blocks, rough white-capped sea with exactly two small sailboats, pink hydrangeas. Two gold star coins and one long green satin ribbon; from 2.8s she always has both coins.

0.0-0.5 Flat kelly green. Two white bands seesaw.
0.5-2.8 The green is satin ribbon snapping in wind. It pulls aside: Haeon's honey eyes, one shut, aiming, a daring grin. NO CUT: the ribbon cracks like a whip and the camera flies back.
2.8-4.8 Reveal hit: a wave explodes behind the railing and she springs up on the steps, raincoat wide as a sail, one coin high, one low. Hold. EXIT: the camera rides the rising coin into the sky.
4.8-6.8 She juggles the two coins while the two sailboats rise and dip behind her in the same rhythm: coin up, boat up. NO CUT: the gust tips the frame with her wobble.
6.8-8.6 A gust. She teeters on one foot, arms wheeling, the ribbon drawing big loops; both coins hang in the air at once. She catches them without looking, amazed. EXIT: both coins clap into her palms and the camera snaps in on her face.
8.6-10.8 She laughs, wipes spray off her nose, and threads the ribbon round both coins. Feet planted apart, she finds her balance; the wind is still there but she leans with it.
10.8-11.6 Her yellow raincoat blows over the lens and covers the whole frame.
11.6-13.6 The coat flaps away behind her. We are above her now, the camera still lifting as her two palms come up level before her, one coin landing flat on each, the green ribbon dropping into a sideways eight round both. Knees give once, shoulders even out, scarf cracks to screen right; her face tips up to us.
13.6-15.0 Completely still, matching the end frame: High front view: Haeon on the steps, feet apart, open grin, one coin on each level palm, green ribbon in a flat infinity round both, scarf to the right, two sailboats on rough sea. Only light moves: a glint on one coin, then the other.

AUDIO | 132 BPM UK garage, instrumental: skipping kick, rimshots, organ bass, steel pan. Organ stab and wave at 2.8, rimshot per catch, wind only at 10.8, full groove at 11.6, organ chord from 13.6. Music stays at full level to 14.5; the last note still rings at 15.0.

AVOID | A third coin or boat, coins at different heights at the end, a lifted foot at the end, spray hiding her face. The covering move shown any earlier, props vanishing from hands, camera close to legs or under skirts, a different place before the end, flat backgrounds after 0.5s, a frozen picture right after the cover, anyone fading in, crossfades, extra fingers, duplicate people, outfit changes, text, logos, frames, 3D look, strobing.
```

</details>

### MC-039 펜타클 3 / Three of Pentacles

**직접 만든 경사로**　이경이 아치에 새 표식을 달고 리오가 펼친 도면을 세나가 확인합니다.

- 인물과 연기　도이경 07 결심 / 한리오 02 사선 / 윤세나 02 사선
- 시점 인물 착장　살색
- 렌즈와 구도　28 mm  바닥에서 아치 안으로. 세 시선이 위로
- 빛　맑은 오후의 왼쪽 역광, 살구색 반사광과 청명한 파랑
- 필수 배치　아치 상단 동전 3개, 조립 공구와 평면도, 보조자 두 명
- 도상 색인　대성당 아치에 조각을 새기는 석공 / 설계도를 펼쳐 든 이와 지켜보는 수도사 / 기둥 위쪽에 새겨진 세 개의 동전
- 4초 연출　마지막 나사가 돌아가고 손이 빠짐
- 검수 조건　상단 세 문양 외 도면에 같은 동전이 복제되지 않음
- 명패　3 / [명패 SVG](frames/svg/three-of-pentacles.svg) / [투명 PNG](frames/png/three-of-pentacles.png) / 납품 파일 `art/three-of-pentacles.webp`
- 15초 영상　이경이 돌 아치의 마지막 나사를 조이는 동안 리오와 세나가 각자의 방식으로 돕습니다. 도면이 화면을 덮었다 내려가면 완성된 금화 세 개를 함께 올려다보는 원화로 이어집니다. 시작 단색은 [#1F3A5F](video/start/three-of-pentacles.png)입니다.
- 영상 상태　뮤즈가 만든 1편을 보관 중입니다. **합격이며 나머지 영상의 기준작입니다.** 작은 보완점은 [영상 검수](video/REVIEW.md#펜타클-3)에 있습니다.

<details><summary>MC-039 영상 프롬프트 05 / 9:16 / 15초</summary>

```text
15-second vertical 9:16 hand-drawn Japanese 2D anime film, workshop-team groove, cut like a music video. From the first character shot to the last, use the same soft painterly shading, light and colour as the end frame. First image: flat #1F3A5F, no person, 0.0s only. Character images: face and hair reference only, never shown as frames. Approved key art: END frame only.

CHARACTERS | adult women, same outfit throughout
- Ikyeong, 28: long black hime cut, crimson ribbon on her own left, mole under her own left eye, red eyes. Red track jacket with cream sleeve stripes, sleeves pushed to the elbow, over a black top; black pleated skirt; black flat shoes, sheer nude-tone tights with a soft sheen.
- Rio, 25: honey-blonde curly twin tails, black ribbons, violet eyes. White off-shoulder tee with a magenta chest panel and black straps, black star choker, white shorts with a black belt, black-striped white socks, navy-and-white platform sneakers, natural skin-tone legs.
- Sena, 24: lavender bob, one long strand, white bunny pin above a mint pin at her own left temple, blue-to-mint eyes. Dark navy hoodie with purple piping, cream hood and mint drawstrings, khaki cargo shorts, black knee pads, purple-striped white socks, navy-and-white sneakers, natural skin-tone legs.

WORLD | A seaside plaza in bright sun: pale stone arch draped in pink bougainvillea, stone steps, a small steel scaffold with rail, an open toolbox with hammer and wrench, sea and skate ramp beyond. Until 11.4s the crown of the arch stays above the frame; only gold glints fall from it.

0.0-0.5 Flat blueprint navy. White lines draw and snap square.
0.5-2.4 The lines are scaffold bars against sky. A screwdriver spins through Ikyeong's fingers and stops; one red eye sights along it.
2.4-4.4 Reveal hit: she pulls herself up onto the platform, jacket, hair and fallen petals whirling, sleeves pushed to the elbow, the sea far behind. Hold.
4.4-6.4 Rio strides in at screen left reading a mint floor plan, turns it upside down, turns it back, gives a thumbs up that convinces nobody.
6.4-8.4 Sena jogs in at screen right, looks at the arch, at Rio, at Ikyeong, puts her hands on her hips and points with her chin: left a bit. Ikyeong obeys without a word. All three grin separately.
8.4-10.6 Close on Ikyeong: last turn of the screw, slower, slower. It stops. She lowers the driver and holds her breath. Below, two faces hold theirs.
10.6-11.4 Rio throws the plan up in joy; mint paper covers the whole frame.
11.4-13.5 The paper drops back into Rio's two hands at screen left. We are low at the foot of the steps and the camera is tilting up with their three gazes, past the scaffold, to the crown of the arch, where three gold star coins catch the sun. Hair, ribbon and petals blow once across and fall; Ikyeong's free hand closes on the rail, her head tips back.
13.5-15.0 Completely still, matching the end frame: Low angle: Ikyeong on the scaffold at centre, driver low in her right hand, closed smile; Rio at left with the plan, laughing; Sena at right, hands on hips; all looking up at exactly three coins in a row.

AUDIO | 124 BPM funk breakbeat, instrumental: tight snare, wah guitar, baritone sax, cowbell. Sax hit at 2.4, ratchet clicks slowing to 10.4, paper snap at 10.6, whole band at 11.4, sax chord from 13.5. The last note rings to 15.0 without fading out.

AVOID | A fourth coin, drawings of coins on the plan, a tool in Sena's hands, a camera looking up a skirt. The covering move shown any earlier, props vanishing from hands, camera close to legs or under skirts, a different place before the end, flat backgrounds after 0.5s, a frozen picture right after the cover, anyone fading in, crossfades, extra fingers, duplicate people, outfit changes, text, logos, frames, 3D look, strobing.
```

</details>

### MC-040 펜타클 4 / Four of Pentacles

**놓지 못한 원본**　리오가 편집실 문턱에 앉아 백업 장치를 끌어안습니다.

- 인물과 연기　한리오 07 결심
- 시점 인물 착장　커피색
- 렌즈와 구도　45 mm  정면 전신. 등 뒤로 도시 불빛
- 빛　가로등의 꿀빛 측광, 남색 그림자와 따뜻한 피부
- 필수 배치　동전 총 4개를 이마 위 1개, 가슴 1개, 양발 아래 각 1개로 배치
- 도상 색인　동전 하나를 두 팔로 꼭 끌어안은 자세 / 발밑에 하나씩 눌러 밟은 두 개의 동전 / 이마 위에 올려 균형 잡은 동전 / 등 뒤로 펼쳐진 번화한 도시
- 4초 연출　발끝이 들리려다 다시 바닥을 누름
- 검수 조건　가슴과 머리의 동전이 각각 한 개이며 발판 두 개가 분리됨
- 명패　4 / [명패 SVG](frames/svg/four-of-pentacles.svg) / [투명 PNG](frames/png/four-of-pentacles.png) / 납품 파일 `art/four-of-pentacles.webp`
- 15초 영상　밤늦게 편집실을 나온 리오가 장비를 끌어안고 살금살금 걷다가 금화 두 닢을 떨어뜨립니다. 굴러가는 금화를 양발로 밟아 잡느라 꼼짝 못 하게 되고, 검은 장비 케이스가 화면을 덮었다 내려오면 문턱에 앉아 네 금화를 모두 지키는 원화로 이어집니다. 시작 단색은 [#14213D](video/start/four-of-pentacles.png)입니다.
- 영상 상태　뮤즈가 만든 1편을 보관 중입니다. **수정 후보**이며 이유는 [영상 검수](video/REVIEW.md#펜타클-4)에 있습니다. 다시 만들 때 아래 보완한 프롬프트를 씁니다.

<details><summary>MC-040 영상 프롬프트 05 / 9:16 / 15초</summary>

```text
15-second vertical 9:16 hand-drawn Japanese 2D anime film, guarded night funk, cut like a music video. One clear action per shot, close and wide alternating. No plain cuts: change shots on the beat with whip pans, match cuts, spins or zoom-throughs. From the first character shot to the last, use the same soft painterly shading, light and colour as the end frame. First image: flat #14213D, no person, 0.0s only. Character images: face and hair reference only, never shown as frames. Approved key art: END frame only.

CHARACTER | adult woman, same outfit throughout, plain even teeth
- Rio, 25: honey-blonde curly twin tails, black ribbons, violet eyes. White off-shoulder tee with a magenta chest panel and black straps, black choker with a silver star pendant, white shorts with a black belt, chunky white sneakers, sheer coffee-brown tights, as light as in the end frame in every shot, even in shade.

WORLD | The doorway of an editing room above a dusk bay: open door with glowing monitor at right, lit street lamp, elevated train, plaza below at left. Honey light against violet dusk. Two gold star coins are first seen at 6.6s on the ground; the two she wears on her hair and collar stay out of view until 11.2s.

0.0-0.5 Flat navy. Honey rectangles click across like film frames.
0.5-2.0 The rectangles are train windows sliding over Rio's face. Her violet eyes follow each one, suspicious.
2.0-4.0 Reveal hit: she backs out of the editing room, light bursting round her, rugged black device hugged to her chest, twin tails whipping as she checks both sides. Hold.
4.0-6.6 She crosses the porch by sneaking from shadow to shadow, on tiptoe. Her own reflection in the dark glass makes her jump; she gives it the same glare.
6.6-8.8 Clink. Two gold coins slip out from under the device and roll away over the stone, side by side. Panic. She stamps: left toe on one. Stamps: right toe on the other. Caught. She looks round. Nobody saw.
8.8-10.4 Now she cannot take a step without letting one go. One toe starts to lift, thinks better of it, presses down. She sits straight back onto the threshold behind her, knees together, both toes still pinning the coins.
10.4-11.2 She hugs the black device up against the lens; it covers the whole frame.
11.2-13.4 The device sinks to her chest and both arms lock across it, same seat, same two pinned coins. The camera eases back on the level of her chest to the whole doorway and shows the other two: gold on her parting, gold at her collarbone, each glinting as the train passes. Knees draw in; the brows lower last.
13.4-15.0 Completely still, matching the end frame: Rio on the threshold, knees together, sneakers on the pavement, arms crossed over the device, glaring at us, lips shut; exactly four star coins: hair parting, collarbone, one at each toe.

AUDIO | 128 BPM electro funk, instrumental: gated drum machine, squelching bass, claps. Synth stab at 2.0, two rolling clinks from 6.8, two stamps on the kick, muffled thump at 10.4, full bass at 11.2, dark synth chord from 13.4. Music stays at full level to 14.5; the last note still rings at 15.0.

AVOID | A fifth coin, a floating coin, a phone, kneeling, spread knees, darker tights before the cover, a smile at the end, a camera below her knees. The covering move shown any earlier, props vanishing from hands, camera close to legs or under skirts, a different place before the end, flat backgrounds after 0.5s, a frozen picture right after the cover, anyone fading in, crossfades, extra fingers, duplicate people, outfit changes, text, logos, frames, 3D look, strobing.
```

</details>

### MC-041 펜타클 5 / Five of Pentacles

**닫힌 줄 알았던 문**　겨울의 연습을 떠올립니다. 이경이 목발 짚은 세나와 담요를 나눕니다.

- 인물과 연기　윤세나 08 서운함 / 도이경 02 사선
- 시점 인물 착장　검정
- 렌즈와 구도　50 mm  눈길 옆 이동. 창은 머리 위에 배치
- 빛　가로등의 꿀빛 측광, 남색 그림자와 따뜻한 피부
- 필수 배치　빛나는 창 안 동전 5개를 위 2개 아래 3개로 배치, 목발과 담요
- 도상 색인　눈 내리는 밤길을 지나는 두 사람 / 목발을 짚고 담요를 두른 걸음 / 머리 위로 밝게 빛나는 창 / 창을 장식한 다섯 개의 동전 무늬
- 4초 연출　두 사람 뒤에서 문틈의 빛이 넓어짐
- 검수 조건　목발 끝이 지면에 닿고 창 속 별 다섯 개가 눈송이와 구별됨
- 명패　5 / [명패 SVG](frames/svg/five-of-pentacles.svg) / [투명 PNG](frames/png/five-of-pentacles.png) / 납품 파일 `art/five-of-pentacles.webp`
- 15초 영상　눈 덮인 계단을 세나가 목발에 의지해 혼자 오르고, 이경이 말없이 곁에 섭니다. 붉은 담요가 화면을 덮었다 두 사람의 어깨에 내려앉으며 함께 걷는 원화로 이어집니다. 시작 단색은 [#101A33](video/start/five-of-pentacles.png)입니다.

<details><summary>MC-041 영상 프롬프트 05 / 9:16 / 15초</summary>

```text
15-second vertical 9:16 hand-drawn Japanese 2D anime film, winter hope, quiet and steady, cut like a music video. One clear action per shot, close and wide alternating. No plain cuts: change shots on the beat with whip pans, match cuts, spins or zoom-throughs. From the first character shot to the last, use the same soft painterly shading, light and colour as the end frame. First image: flat #101A33, no person, 0.0s only. Character images: face and hair reference only, never shown as frames. Approved key art: END frame only.

CHARACTERS | adult women, same outfit throughout, plain even teeth
- Sena, 24: lavender bob, one long strand, white bunny pin above a mint pin at her own left temple, blue-to-mint eyes. Periwinkle-blue puffer jacket over a cream knit sweater, black pleated skirt, dark buckled ankle boots, a white knit glove on the hand that grips one aluminium underarm crutch, sheer black tights.
- Ikyeong, 28: long black hime cut, crimson ribbon on her own left, mole under her own left eye, red eyes. Long belted rust-brown wool coat over a cream turtleneck sweater, black ankle boots, sheer black tights.

WORLD | Snowy stone steps on a hillside by the sea: snow-capped bushes with red berries, handrail, a stone porch with blue eaves and one arched stained-glass window at the top. It begins under grey falling snow and clears to bright sun by 10s. Until 11.6s the window is only a warm light outside the frame.

0.0-0.5 Flat deep navy. White dots drift diagonally.
0.5-2.8 The dots are snow. Sena's face, eyes lowered, breath clouding. Her white-gloved hand tightens on a crutch grip.
2.8-4.8 Reveal hit: far view. One small blue figure on a huge white stair, snow rushing past. The camera flies in to her, full figure, jaw set. Hold.
4.8-6.8 Crutch, boot, crutch, boot, each on the beat. A step too high; she sways, catches herself, looks at the number of steps left.
6.8-8.6 Far above, a patch of coloured light falls on the snow. She reaches a glove toward it; it is still too many steps away. Her eyes shine and she blinks it away.
8.6-10.8 A second pair of black boots stops beside hers. Ikyeong, rust-brown coat, snow on her fringe, looks straight ahead as if she happened to be passing, and lifts one edge of a red tartan blanket. The snow stops.
10.8-11.6 The blanket swings up across the lens; red wool covers the whole frame.
11.6-13.6 The wool comes down over both their shoulders as they take the next step together toward us. Sunlight reaches them; the camera rises before them, looking down the steps, and the window above is glowing with five gold stars. Ikyeong's bare hand pulls the edge snug, Sena's lips part in surprise and turn into a small smile; fringe and breath drift, the crutch tip plants.
13.6-15.0 Completely still, matching the end frame: High front view: Ikyeong at left, half-lidded eyes on Sena, closed smile; Sena at right looking back, small smile, crutch planted; one blanket round both; stained glass with five star coins, two above three.

AUDIO | 120 BPM sparse two-step, instrumental: sub kick, brushed hats, music box, felt piano, cello. Piano chord at 2.8, crutch on the kicks, cello enters at 9.0, wool hush at 10.8, strings and beat open at 11.6, piano chord from 13.6. Music stays at full level to 14.5; the last note still rings at 15.0.

AVOID | Falling snow or night at the end, a sixth coin, a second crutch, swapped sides. The covering move shown any earlier, props vanishing from hands, camera close to legs or under skirts, a different place before the end, flat backgrounds after 0.5s, a frozen picture right after the cover, anyone fading in, crossfades, extra fingers, duplicate people, outfit changes, text, logos, frames, 3D look, strobing.
```

</details>

### MC-042 펜타클 6 / Six of Pentacles

**오늘의 몫**　해온이 재료 저울을 들고 낮은 벤치의 두 친구에게 식권을 나눕니다.

- 인물과 연기　서해온 02 사선 / 한리오 02 사선 / 윤세나 02 사선
- 시점 인물 착장　살색
- 렌즈와 구도　35 mm  손 위 사선 부감. 양쪽 손바닥 대칭
- 빛　유리창의 흰 사광, 크림색 벽과 짙은 남색 명암
- 필수 배치　나눌 동전 6개 중 왼쪽 2개, 오른쪽 3개, 해온 손 1개. 빈 양팔저울
- 도상 색인　저울을 든 손으로 동전을 나누어 주는 이 / 무릎 꿇고 손을 내미는 두 사람 / 손에 쥔 저울
- 4초 연출　남은 한 개가 왼쪽으로 내려감
- 검수 조건　저울 접시를 동전으로 세지 않고 전달 중에도 총 여섯 개임
- 명패　6 / [명패 SVG](frames/svg/six-of-pentacles.svg) / [투명 PNG](frames/png/six-of-pentacles.png) / 납품 파일 `art/six-of-pentacles.webp`
- 15초 영상　광장에서 해온이 작은 저울로 과일과 바람까지 재며 장난치다가 두 친구에게 금화를 나눠 줍니다. 저울 접시가 화면을 덮었다 내려가면 여섯 금화를 나눈 원화로 이어집니다. 시작 단색은 [#F6EBD3](video/start/six-of-pentacles.png)입니다.

<details><summary>MC-042 영상 프롬프트 05 / 9:16 / 15초</summary>

```text
15-second vertical 9:16 hand-drawn Japanese 2D anime film, sunny street-funk kindness, cut like a music video. One clear action per shot, close and wide alternating. No plain cuts: change shots on the beat with whip pans, match cuts, spins or zoom-throughs. From the first character shot to the last, use the same soft painterly shading, light and colour as the end frame. First image: flat #F6EBD3, no person, 0.0s only. Character images: face and hair reference only, never shown as frames. Approved key art: END frame only.

CHARACTERS | adult women, same outfit throughout, plain even teeth
- Haeon, 26: pink low braids, red ribbons, ahoge, magenta-to-honey eyes. Terracotta-red knee-length wrap pinafore dress with a waist bow over a cream blouse with puffed sleeves; cream block-heel Mary Jane shoes, sheer nude-tone tights with a soft sheen.
- Rio, 25: honey-blonde curly twin tails, black ribbons, violet eyes. Periwinkle-blue ruffled blouse, cream wide-leg trousers with a brown belt, white sneakers, cream shoulder bag, black star choker.
- Sena, 24: lavender bob, one long strand, white bunny pin above a mint pin at her own left temple, blue-to-mint eyes. Lavender short-sleeve shirt open over a white tee, cream wide-leg trousers, white sneakers, cream shoulder bag.

WORLD | A seaside plaza in dappled sun: leafy tree, fruit stall at left, low curved stone bench, terracotta paving, blue sea and bridge. One small brass two-pan scale with empty pans. Until 11.4s star coins are only a clinking pouch at Haeon's waist.

0.0-0.5 Flat cream. One navy bar tips left, then right.
0.5-2.4 The bar is the arm of a brass scale against sky. Haeon's eye follows it up and down, chin nodding.
2.4-4.4 Reveal hit: she swings round under the tree, terracotta dress opening like a bell, scale held high, leaf light all over her. Full figure. Hold.
4.4-6.4 She weighs an orange against a cherry, then a feather against her own breath, and bows very seriously to the winner.
6.4-8.4 Rio slides onto the bench at screen left, palm out, cheeky. Sena sits down at screen right, pretends not to want anything, then puts a palm out too.
8.4-10.6 Haeon looks left. Looks right. The laughter quiets into care. She opens the pouch, shuts her eyes, listens to the scale settle, and nods.
10.6-11.4 One round brass pan swings up to the lens and covers the whole frame in gold.
11.4-13.5 The pan swings back down to her waist, empty, and rocks beside its twin. The camera floats straight back to a level, balanced view: coins are dropping their last inch into both friends' palms, Rio's fingers closing round two, Sena's dipping under three. Haeon lifts the last one beside her head with a laugh; dress and braids swing to rest.
13.5-15.0 Completely still, matching the end frame: Haeon standing at centre, one coin raised in her own right hand, empty scale level in her left; Rio seated at left looking up, two coins in her palm; Sena seated at right looking up, three coins in hers.

AUDIO | 122 BPM street funk, instrumental: fat snare, slap bass, Rhodes, congas, triangle. Rhodes stab at 2.4, triangle per weighing, one-beat rest at 10.6, full band at 11.4, Rhodes chord from 13.5. Music stays at full level to 14.5; the last note still rings at 15.0.

AVOID | Coins in the pans, any total but six, Rio and Sena swapped or standing. The covering move shown any earlier, props vanishing from hands, camera close to legs or under skirts, a different place before the end, flat backgrounds after 0.5s, a frozen picture right after the cover, anyone fading in, crossfades, extra fingers, duplicate people, outfit changes, text, logos, frames, 3D look, strobing.
```

</details>

### MC-043 펜타클 7 / Seven of Pentacles

**얼마나 자랐을까**　이경이 빗자루 자루에 기대 파크 담쟁이에 걸린 후원 배지를 셉니다.

- 인물과 연기　도이경 03 측면
- 시점 인물 착장　검정
- 렌즈와 구도　55 mm  옆얼굴 뒤로 잎 벽. 아래쪽에 여백
- 빛　맑은 오후의 왼쪽 역광, 살구색 반사광과 청명한 파랑
- 필수 배치　덩굴 위 동전 6개와 발치 잎 위 1개로 총 7개
- 도상 색인　지팡이에 몸을 기댄 채 골똘히 바라보는 자세 / 덤불에 매달린 일곱 개의 동전 / 발치에 우거진 잎사귀
- 4초 연출　시선이 마지막 낮은 배지로 내려감
- 검수 조건　낮은 동전도 잎에 붙어 있고 자루에 기댄 팔꿈치가 보임
- 명패　7 / [명패 SVG](frames/svg/seven-of-pentacles.svg) / [투명 PNG](frames/png/seven-of-pentacles.png) / 납품 파일 `art/seven-of-pentacles.webp`
- 15초 영상　담쟁이 벽 앞에서 이경이 빗자루를 무기처럼 돌리며 낙엽을 쓸다가 잎 사이의 금화를 발견합니다. 담쟁이 잎이 화면을 덮었다 걷히면 가장 높은 금화에 손을 뻗은 원화로 이어집니다. 시작 단색은 [#2E8B57](video/start/seven-of-pentacles.png)입니다.

<details><summary>MC-043 영상 프롬프트 05 / 9:16 / 15초</summary>

```text
15-second vertical 9:16 hand-drawn Japanese 2D anime film, lazy autumn cool, cut like a music video. One clear action per shot, close and wide alternating. No plain cuts: change shots on the beat with whip pans, match cuts, spins or zoom-throughs. From the first character shot to the last, use the same soft painterly shading, light and colour as the end frame. First image: flat #2E8B57, no person, 0.0s only. Character images: face and hair reference only, never shown as frames. Approved key art: END frame only.

CHARACTER | adult woman, same outfit throughout, plain even teeth
- Ikyeong, 28: long black hime cut, crimson ribbon on her own left, mole under her own left eye, red eyes. Red track jacket with cream stripes worn open over a pale top, black choker, black pleated skirt, black ballet flats with small bows, sheer black tights.

WORLD | A seaside lane in clear afternoon sun: a tall wall of ivy turning red at screen left, juice bar counter with two stools, skate ramp, sea and a far train. One straw broom. Small gold coins are hidden under the ivy leaves; until 11.2s only a glint or two winks through.

0.0-0.5 Flat leaf green with a soft paper grain. Dots swell once.
0.5-2.0 The green is ivy, one leaf letting go. It lands on Ikyeong's fringe. She blows it off, eyes crossed for a moment, dignity intact.
2.0-4.0 Reveal hit: she kicks the broom up, spins it once behind her back and stops it dead; a circle of red leaves stands up round her. Full figure. Hold.
4.0-6.6 Three long strokes down the lane, each throwing a fan of leaves at us, her hair following the turn.
6.6-8.8 She looks back: the lane is covered again. Very slowly, one cheek puffs. She leans on the broom and glares at the ivy.
8.8-10.4 The ivy winks gold. Her cheek deflates. She plants the broom upright and lays her near arm over its tip, chin lifting, ankles crossing. Her eyes climb, counting without moving her lips.
10.4-11.2 Wind turns the ivy over; leaves sweep across the lens and cover the whole frame.
11.2-13.4 The leaves fall back against the wall at screen left, lying flatter now, and the coins among them show one by one up the vine as the sun comes round. The camera slides out to an exact side view. Her far arm is already reaching up past them all, fingertips arriving on the highest. Hair and ribbon drift to rest, one leaf lands by the bristles.
13.4-15.0 Completely still, matching the end frame: Ikyeong in profile facing left, near arm over the broom tip, far hand touching the top coin, eyes on it, lips closed, ankles crossed; seven small coins in all: six up the vine, one low by the bristles.

AUDIO | 130 BPM broken beat, instrumental: syncopated kick, woodblocks, upright bass, muted trumpet. Trumpet stab at 2.0, snare per sweep, woodblock count from 9.0, leaf rush at 10.4, full band at 11.2, trumpet chord from 13.4. Music stays at full level to 14.5; the last note still rings at 15.0.

AVOID | Any count but seven at the end, a picked coin, her facing right at the end. The covering move shown any earlier, props vanishing from hands, camera close to legs or under skirts, a different place before the end, flat backgrounds after 0.5s, a frozen picture right after the cover, anyone fading in, crossfades, extra fingers, duplicate people, outfit changes, text, logos, frames, 3D look, strobing.
```

</details>

### MC-044 펜타클 8 / Eight of Pentacles

**한 번 더 깎기**　세나가 작업실에서 보드용 황동 배지를 직접 새깁니다.

- 인물과 연기　윤세나 07 결심
- 시점 인물 착장　커피색
- 렌즈와 구도　60 mm  어깨 위에서 손끝을 내려다봄. 먼 항구는 작게
- 빛　유리창의 흰 사광, 크림색 벽과 짙은 남색 명암
- 필수 배치　판에 걸린 완성 동전 6개, 작업대에 1개, 발치 반제품 1개로 총 8개
- 도상 색인　작업대에 앉아 동전을 새기는 손길 / 나무에 나란히 걸어 둔 완성된 동전들 / 발치에 놓인 아직 다듬지 않은 동전 / 저 멀리 보이는 마을
- 4초 연출　도구가 짧은 획을 긋고 손이 물러남
- 검수 조건　반제품의 별 윤곽까지 보이고 작업 중인 것은 판 위 여섯 개와 분리됨
- 명패　8 / [명패 SVG](frames/svg/eight-of-pentacles.svg) / [투명 PNG](frames/png/eight-of-pentacles.png) / 납품 파일 `art/eight-of-pentacles.webp`
- 15초 영상　작업실에서 세나가 같은 동작을 수없이 반복하며 금화를 새깁니다. 작업용 천이 화면을 덮었다 걷히면 손끝에 온 정신을 모은 원화로 이어집니다. 시작 단색은 [#C9962B](video/start/eight-of-pentacles.png)입니다.

<details><summary>MC-044 영상 프롬프트 05 / 9:16 / 15초</summary>

```text
15-second vertical 9:16 hand-drawn Japanese 2D anime film, craft turned into fight choreography, cut like a music video. One clear action per shot, close and wide alternating. No plain cuts: change shots on the beat with whip pans, match cuts, spins or zoom-throughs. From the first character shot to the last, use the same soft painterly shading, light and colour as the end frame. First image: flat #C9962B, no person, 0.0s only. Character images: face and hair reference only, never shown as frames. Approved key art: END frame only.

CHARACTER | adult woman, same outfit throughout, plain even teeth
- Sena, 24: lavender bob, one long strand, white bunny pin above a mint pin at her own left temple, blue-to-mint eyes. Dark navy sweatshirt with purple piping, cream hood and mint drawstrings; charcoal work apron with brass buckles and a tool pocket; khaki cargo shorts; black elbow and knee pads; navy high-top sneakers with mint laces, sheer coffee-brown tights, as light as in the end frame in every shot, even in shade.

WORLD | A sunlit seaside workshop: big window with sea and hillside city, wooden bench at left, display board, steel punches, glass jar, brush, round wheeled stool, one brass graver. Before 11.4s the board is seen only from its edge and the coins only as gold dust and sparks.

0.0-0.5 Flat brass. Fine engraved lines ripple out.
0.5-2.4 The lines are scratches on brass under a graver's tip. A curl of gold rises past Sena's narrowed eye; she does not blink.
2.4-4.4 Reveal hit: she pushes back on the wheeled stool through slanting sun, gold dust spinning round her, apron and hood flying, graver between her fingers. Hold.
4.4-6.4 Rhythm of work: hammer, punch, brush, breath; hammer, punch, brush, breath. Light crosses the floor; hours go by in four beats.
6.4-8.4 The tool slips. A small wrong sound. She stares at it, ties her hair strand back, starts again. No anger at all.
8.4-10.6 Evening, then morning in the window; her hands get faster and quieter. She stops, flexes her aching fingers, and smiles at the finished coin, only with her eyes.
10.6-11.4 She shakes out her work cloth; cream linen covers the whole frame.
11.4-13.5 The cloth lands on the bench at left and she is rolling the last inch in on her stool, bending over the vise, both hands arriving: graver tip down on a gold star coin, left fingertips steadying its rim. The camera floats up to a high three-quarter view, over a board of finished coins. One coin rolls off across the floor, circles and lies flat. Hair swings forward, brow knits.
13.5-15.0 Completely still, matching the end frame: Sena on the stool at right, eyes lowered to the coin in the vise, lips shut, graver touching it; six star coins on the board in two rows, one under her tool, one on the floor: eight.

AUDIO | 138 BPM breakbeat, instrumental: chopped funk drums, acid bass, vibraphone, anvil ticks. Vibraphone at 2.4, anvil on every hammer, near silence at 10.0, cloth snap at 10.6, full drums at 11.4, vibraphone chord from 13.5. Music stays at full level to 14.5; the last note still rings at 15.0.

AVOID | Any count but eight at the end, the graver lifted at the end, a back view at the end. The covering move shown any earlier, props vanishing from hands, camera close to legs or under skirts, a different place before the end, flat backgrounds after 0.5s, a frozen picture right after the cover, anyone fading in, crossfades, extra fingers, duplicate people, outfit changes, text, logos, frames, 3D look, strobing.
```

</details>

### MC-045 펜타클 9 / Nine of Pentacles

**혼자 누리는 아침**　이경은 문을 열기 전 포도 뜰을 돌며 장갑 위에 새를 앉힙니다.

- 인물과 연기　도이경 04 대표 표정
- 시점 인물 착장　맨다리
- 렌즈와 구도　45 mm  세로 전신. 손은 하늘, 발은 돌길에 겹침
- 빛　낮은 해가 만드는 금빛 윤곽과 길게 뻗은 그림자
- 필수 배치　넝쿨에 동전 6개와 3개, 포도송이, 장갑 위 새와 발밑 달팽이
- 도상 색인　포도 넝쿨이 우거진 뜰에 홀로 선 인물 / 장갑 낀 손에 앉힌 새 / 발치를 천천히 지나는 달팽이 / 가지런히 자란 포도송이
- 4초 연출　새가 고개를 돌리자 손목이 균형을 잡음
- 검수 조건　별 동전 9개와 둥근 포도알이 구별되고 달팽이는 길 위에 있음
- 명패　9 / [명패 SVG](frames/svg/nine-of-pentacles.svg) / [투명 PNG](frames/png/nine-of-pentacles.png) / 납품 파일 `art/nine-of-pentacles.webp`
- 15초 영상　노을 든 포도밭을 이경이 혼자 느긋하게 거닐며 휘파람으로 새를 부릅니다. 작은 새의 날개가 화면을 덮었다 펼쳐지면 장갑 낀 손끝에 새를 앉힌 원화로 이어집니다. 시작 단색은 [#E8B84A](video/start/nine-of-pentacles.png)입니다.

<details><summary>MC-045 영상 프롬프트 05 / 9:16 / 15초</summary>

```text
15-second vertical 9:16 hand-drawn Japanese 2D anime film, golden-hour self-possession, cut like a music video. One clear action per shot, close and wide alternating. No plain cuts: change shots on the beat with whip pans, match cuts, spins or zoom-throughs. From the first character shot to the last, use the same soft painterly shading, light and colour as the end frame. First image: flat #E8B84A, no person, 0.0s only. Character images: face and hair reference only, never shown as frames. Approved key art: END frame only.

CHARACTER | adult woman, same outfit throughout, plain even teeth
- Ikyeong, 28: long black hime cut, crimson ribbon on her own left, mole under her own left eye, red eyes. Red track jacket with cream stripes, half-zipped over a cream top; black choker; black pleated skirt; black ballet flats with bows; one brown leather falconry glove with a wrist tassel on her right hand only, natural skin-tone legs.

WORLD | A seaside vineyard path at low sun: vine-wrapped wooden posts, purple grape clusters, flagstones, juice bar at right, bay and train. Long gold shadows. Until 11.2s the gold star coins among the vines are only blurred lights.

0.0-0.5 Flat gold. One long violet shadow sweeps across like a sundial.
0.5-2.0 The shadow passes over Ikyeong's face; one red eye opens on the sunlit side. Her teeth pull a brown leather glove tight on her own right hand.
2.0-4.0 Reveal hit: she steps out between the vines into blazing low sun, hair lit at every edge, jacket sliding in the wind. Waist up. Hold.
4.0-6.6 She strolls as if she owned the hill. A grape goes up, lands in her mouth. She nods at the vineyard like a queen.
6.6-8.8 A tremendous yawn. Half way through it she notices us. Her left hand flies to her mouth; she glares; her ears go red.
8.8-10.4 To recover she whistles, two notes. Far off, two notes come back. She forgets to be proud and looks up with a completely open face, raising the glove.
10.4-11.2 A small brown-and-white songbird dives past the lens; its wing covers the whole frame.
11.2-13.4 The wing folds out of the way at upper left and the bird is landing on her gloved fingertips, wings still lifted, her wrist dipping and steadying. The camera draws back along the path ahead of her as she finishes one slow step, one leg crossing before the other. Her eyes slide away to the right as if none of it had impressed her; vines swing, coins glint and hang still.
13.4-15.0 Completely still, matching the end frame: Ikyeong on the path, bird on the raised glove at screen left, bare left hand relaxed, eyes aside, small pout; nine star coins on cords, six on the left post, three at upper right; one snail at lower right.

AUDIO | 124 BPM electro swing, instrumental: swung kick, muted trumpet, clarinet, upright bass. Trumpet stab at 2.0, clarinet slide for the yawn, two piccolo notes near 9.4, feather rush at 10.4, full swing band at 11.2, trumpet chord from 13.4. Music stays at full level to 14.5; the last note still rings at 15.0.

AVOID | Tights, a glove on the left hand, any count but nine coins, a second bird. The covering move shown any earlier, props vanishing from hands, camera close to legs or under skirts, a different place before the end, flat backgrounds after 0.5s, a frozen picture right after the cover, anyone fading in, crossfades, extra fingers, duplicate people, outfit changes, text, logos, frames, 3D look, strobing.
```

</details>

### MC-046 펜타클 10 / Ten of Pentacles

**다음 사람에게**　이경이 옛 성문에 걸린 첫 운영자의 가족사진 옆에 넷의 사진을 붙입니다.

- 인물과 연기　도이경 05 웃음 / 서해온 05 웃음 / 한리오 04 대표 표정 / 윤세나 04 대표 표정
- 시점 인물 착장　살색
- 렌즈와 구도　30 mm  아치 안 정면. 사진 두 장과 실제 손 구분
- 빛　맑은 오후의 왼쪽 역광, 살구색 반사광과 청명한 파랑
- 필수 배치　문을 두른 동전 10개를 좌 3개 위 4개 우 3개로 배치, 옛 사진 속 세 세대와 개 2마리
- 도상 색인　아치문 아래 모인 노인과 부부, 아이 / 노인 곁을 맴도는 두 마리의 개 / 아치 위로 늘어선 열 개의 동전 / 성벽으로 둘러싸인 마을
- 4초 연출　손이 새 사진 모서리를 쓸고 내려감
- 검수 조건　가족은 옛 사진에만 있고 새 사진과 동전 테두리가 겹치지 않음
- 명패　10 / [명패 SVG](frames/svg/ten-of-pentacles.svg) / [투명 PNG](frames/png/ten-of-pentacles.png) / 납품 파일 `art/ten-of-pentacles.webp`
- 15초 영상　이경이 삼각대를 세워 놓고 친구들을 부르지만 다들 제멋대로 자리를 잡습니다. 수국 다발이 화면을 덮었다 내려가면 함께 무릎을 꿇고 활짝 웃는 원화로 이어집니다. 시작 단색은 [#F7C59F](video/start/ten-of-pentacles.png)입니다.

<details><summary>MC-046 영상 프롬프트 05 / 9:16 / 15초</summary>

```text
15-second vertical 9:16 hand-drawn Japanese 2D anime film, family-photo disco, cut like a music video. One clear action per shot, close and wide alternating. No plain cuts: change shots on the beat with whip pans, match cuts, spins or zoom-throughs. From the first character shot to the last, use the same soft painterly shading, light and colour as the end frame. First image: flat #F7C59F, no person, 0.0s only. Character images: face and hair reference only, never shown as frames. Approved key art: END frame only.

CHARACTERS | adult women, same outfit throughout, plain even teeth
- Ikyeong, 28: long black hime cut, crimson ribbon on her own left, mole under her own left eye, red eyes. Sage-green blouse printed with cream camellias, bow at the collar and ruffled cuffs; cream pleated knee-length skirt, sheer nude-tone tights with a soft sheen.
- Haeon, 26: pink low braids, red ribbons, ahoge, magenta-to-honey eyes. White sleeveless sundress with pink floral print, ruffled straps, red waist ribbon and eyelet hem; thin necklace and bead bracelet, natural skin-tone legs.
- Rio, 25: honey-blonde curly twin tails, black ribbons, violet eyes. Blue gingham sleeveless dress with white ruffle trim, black choker with a star charm.
- Sena, 24: lavender bob, one long strand, white bunny pin above a mint pin at her own left temple. White sleeveless lace dress with a pale blue waist ribbon, thin bracelet, natural skin-tone legs.

WORLD | A garden by the sea on a dappled afternoon: rose-topped stone wall, stone paving, blue hydrangeas, bridge beyond. A camera on a tripod, whose view is ours from 0.5s. Everyone framed from the knees up until the end. The wall behind stays out of focus until 11.4s.

0.0-0.5 Flat apricot. White photo borders pop outward.
0.5-2.4 The border is the viewfinder. Ikyeong's face fills it, upside down, too close, frowning; she straightens the lens and it comes into focus.
2.4-4.4 Reveal hit: she steps back into the garden light, sage blouse and long hair lifting, checks her ribbon in the lens and almost smiles at herself. Hold.
4.4-6.4 She waves the others in. Haeon arrives at a run and hugs her off her feet. Blur.
6.4-8.4 Rio pops up behind making a finger frame; Sena enters politely from the right and sits in the wrong place. They pose. The flash pops: every face is a disaster.
8.4-10.6 Ikyeong, hair ruined, tries to be strict. Her lips tremble. She breaks, and laughs out loud for the first time; the others stare, then fall about.
10.6-11.4 Haeon dumps an armful of blue hydrangeas at the lens; petals cover the whole frame.
11.4-13.5 The flowers sink to the bottom edge and stay. Above them the four are dropping to their knees together, leaning in, hands landing on their own laps, shoulders bumping, still laughing. The camera rises a little on its stand and the wall behind is sharp: ten gold star coins framing two old photographs. Hair and lace settle; every eye finds the lens.
13.5-15.0 Completely still, matching the end frame: High front view: Ikyeong front centre, Haeon left, Sena right, Rio behind between Haeon and Ikyeong, all kneeling, laughing, eyes on us; ten coins round two photos: three left, four top, three right.

AUDIO | 126 BPM disco funk, instrumental: kick, octave bass, strings, cowbell. String stab at 2.4, horn hit on the flash, all stops for her laugh at 9.4, shutter click at 10.6, full strings at 11.4, major chord from 13.5. Music stays at full level to 14.5; the last note still rings at 15.0.

AVOID | A fifth living person, any count but ten coins, anyone holding a photo, feet or shoes in view. The covering move shown any earlier, props vanishing from hands, camera close to legs or under skirts, a different place before the end, flat backgrounds after 0.5s, a frozen picture right after the cover, anyone fading in, crossfades, extra fingers, duplicate people, outfit changes, text, logos, frames, 3D look, strobing.
```

</details>

### MC-047 펜타클 페이지 / Page of Pentacles

**새로 배우는 값**　리오가 밭길에서 첫 촬영비로 만든 동전을 눈높이에 올립니다.

- 인물과 연기　한리오 02 사선
- 시점 인물 착장　살색
- 렌즈와 구도　65 mm  손 사이로 옆얼굴. 뒤로 밭고랑과 나무
- 빛　낮은 해가 만드는 금빛 윤곽과 길게 뻗은 그림자
- 필수 배치　동전 1개를 받친 양손, 새로 간 흙과 평행한 이랑
- 도상 색인　두 손으로 동전을 받쳐 든 채 들여다보는 자세 / 발밑에 펼쳐진 갓 갈아 놓은 밭 / 저 멀리 보이는 밭이랑과 나무
- 4초 연출　금속 테가 돌아가며 빛이 손에 비침
- 검수 조건　두 손이 한 원판 아래에 있고 눈은 먼 밭이 아닌 원판을 향함
- 명패　P / [명패 SVG](frames/svg/page-of-pentacles.svg) / [투명 PNG](frames/png/page-of-pentacles.png) / 납품 파일 `art/page-of-pentacles.webp`
- 15초 영상　노을 진 밭에서 리오가 첫 보수로 받은 금화 한 닢을 들고 신나게 뛰어갑니다. 햇빛을 받은 금화가 화면을 덮었다 물러나면 새싹 앞에서 가만히 들여다보는 원화로 이어집니다. 시작 단색은 [#6B4FD8](video/start/page-of-pentacles.png)입니다.

<details><summary>MC-047 영상 프롬프트 05 / 9:16 / 15초</summary>

```text
15-second vertical 9:16 hand-drawn Japanese 2D anime film, hopeful two-step, cut like a music video. One clear action per shot, close and wide alternating. No plain cuts: change shots on the beat with whip pans, match cuts, spins or zoom-throughs. From the first character shot to the last, use the same soft painterly shading, light and colour as the end frame. First image: flat #6B4FD8, no person, 0.0s only. Character images: face and hair reference only, never shown as frames. Approved key art: END frame only.

CHARACTER | adult woman, same outfit throughout, plain even teeth
- Rio, 25: honey-blonde curly twin tails, black ribbons, violet eyes. White off-shoulder tee with a magenta star-shaped print and black straps, black choker with a star pendant, white denim shorts with a black belt, white sneakers, sheer nude-tone tights with a soft sheen.

WORLD | A field by the bay at low sun: brown furrows with rows of green seedlings, a golden-leaved tree, juice terrace, elevated train, sun on the right horizon. Exactly one gold coin embossed with a sprout, always in Rio's hands or in the air above them.

0.0-0.5 Flat violet. A thin gold ring turns edge-on and back.
0.5-2.8 The ring is a coin spinning in the sky. Two hands clap shut on it; one violet eye peeks in between the thumbs.
2.8-4.8 Reveal hit: she throws both fists up and leaps off the terrace step into gold light, twin tails flying, the whole field behind her. Hold.
4.8-6.8 She runs along the edge of the furrows, bites the coin to test it, winces, and holds it up proudly to a scarecrow.
6.8-8.6 She holds it over one eye like a monocle and strikes a rich lady's pose. The train passes; its wind blows the pose away. She laughs alone.
8.6-10.8 The laugh thins out. She looks at the coin properly: a tiny sprout on it. Then at the seedlings by her shoes. She lowers herself to their height.
10.8-11.6 She lifts the coin to the lens; its gold face covers the whole frame.
11.6-13.6 The coin moves away from us in both her hands until it stands at eye level before her face, the low sun sliding once round its rim. The camera drifts back to an exact side view of her squat, heels down, knees together, elbows finding her knees. Wind passes through the seedlings and her hair in one wave and goes out over the bay.
13.6-15.0 Completely still, matching the end frame: Rio squatting in profile facing right, both hands holding one sprout coin at eye level, eyes on it, lips slightly parted; furrows and seedlings to the right, train, low sun.

AUDIO | 134 BPM two-step garage, instrumental: shuffled kick, rim, kalimba, warm sub. Kalimba chord at 2.8, finger snaps for the poses, kalimba alone from 8.8, one ping at 10.8, bass and chords bloom at 11.6, kalimba chord from 13.6. Music stays at full level to 14.5; the last note still rings at 15.0.

AVOID | A second coin, the coin leaving her at the end, her eyes on us or the horizon at the end. The covering move shown any earlier, props vanishing from hands, camera close to legs or under skirts, a different place before the end, flat backgrounds after 0.5s, a frozen picture right after the cover, anyone fading in, crossfades, extra fingers, duplicate people, outfit changes, text, logos, frames, 3D look, strobing.
```

</details>

### MC-048 펜타클 나이트 / Knight of Pentacles

**정지 연습**　세나가 검은 말 모양 흔들 놀이기구를 멈추고 토큰을 내려다봅니다.

- 인물과 연기　윤세나 07 결심
- 시점 인물 착장　커피색
- 렌즈와 구도　50 mm  완전 측면. 나란한 밭고랑과 수평 구도
- 빛　낮은 해가 만드는 금빛 윤곽과 길게 뻗은 그림자
- 필수 배치　검은 말의 네 발, 손에 동전 1개, 갈아 놓은 밭
- 도상 색인　멈춰 선 듯 무거운 걸음의 검은 말 / 손에 든 동전을 가만히 내려다보는 시선 / 갈아엎어진 밭고랑
- 4초 연출　마지막 흔들림이 잦아들며 손이 멈춤
- 검수 조건　발굽이 달리는 자세가 아니며 원판은 손에만 있음
- 명패　KN / [명패 SVG](frames/svg/knight-of-pentacles.svg) / [투명 PNG](frames/png/knight-of-pentacles.png) / 납품 파일 `art/knight-of-pentacles.webp`
- 15초 영상　정원의 검은 흔들목마에 앉은 세나 주위로 계절과 바람이 빠르게 지나갑니다. 라벤더 꽃이 화면을 덮었다 내려가면 금화를 볼 옆에 든 채 차분히 올려다보는 원화로 이어집니다. 시작 단색은 [#1B1B1F](video/start/knight-of-pentacles.png)입니다.

<details><summary>MC-048 영상 프롬프트 05 / 9:16 / 15초</summary>

```text
15-second vertical 9:16 hand-drawn Japanese 2D anime film, stillness with percussion, cut like a music video. One clear action per shot, close and wide alternating. No plain cuts: change shots on the beat with whip pans, match cuts, spins or zoom-throughs. From the first character shot to the last, use the same soft painterly shading, light and colour as the end frame. First image: flat #1B1B1F, no person, 0.0s only. Character images: face and hair reference only, never shown as frames. Approved key art: END frame only.

CHARACTER | adult woman, same outfit throughout, plain even teeth
- Sena, 24: lavender bob, one long strand, white bunny pin above a mint pin at her own left temple, blue-to-mint eyes. Yellow short-sleeve varsity jacket with cream sleeves and navy striped ribbing over a white shirt, navy pleated skirt, white sneakers, silver over-ear headphones resting around her neck, sheer coffee-brown tights, as light as in the end frame in every shot, even in shade.

WORLD | A garden above the sea: octagonal wooden deck, a black wooden rocking horse with red bridle, red saddle and gold hooves, white rail fence, ploughed field in curved furrows, lavender along the front. Sena is on the horse from 2.0s to the end.

0.0-0.5 Flat black. White horizontal lines rock like a level.
0.5-2.0 The black is the painted flank of a wooden horse tilting past. Over its mane, one steady blue-violet eye.
2.0-4.0 Reveal hit: she rides it hard, rockers thundering on the deck, hair and yellow jacket flying, field and sea swinging behind her. Then she leans back and stops it dead. Hold.
4.0-6.6 She does not move. Around her the light runs: cloud shadows race across the furrows, the field goes brown, green, gold on four beats, petals stream past.
6.6-8.8 The wind tries harder: the lavender lies flat, the fence rattles, her long strand of hair lands across her nose. She still does not move. One finger lifts the strand away.
8.8-10.4 Quiet. Her closed right fist lies on the saddle. She opens it one finger at a time: one gold star coin. She weighs it, unhurried, thinking years ahead.
10.4-11.2 Wind bends the lavender up over the lens; purple flowers cover the whole frame.
11.2-13.4 The stems swing back down to the bottom edge and we are looking steeply down at her from in front, camera still floating up. The horse gives its last two sways, smaller, smaller. Her left hand comes to rest on its head, her right brings the coin up beside her cheek; her face turns up to us, headphones sliding on her collar, hair falling back.
13.4-15.0 Completely still, matching the end frame: High view: Sena astride the still black rocking horse, coin beside her cheek at screen left, left hand on its head at right, eyes on us, lips closed; fence, furrows, sea, lavender below.

AUDIO | 120 BPM percussion house, instrumental: kick, congas, clave, low toms, organ. All drums but the kick cut at 2.0, conga rush from 4.6, single clave at 9.0, flower sweep at 10.4, full drums and organ at 11.2, organ chord from 13.4. Music stays at full level to 14.5; the last note still rings at 15.0.

AVOID | A living horse in close view, a second coin, headphones over her ears, the horse still rocking after 13.4s. The covering move shown any earlier, props vanishing from hands, camera close to legs or under skirts, a different place before the end, flat backgrounds after 0.5s, a frozen picture right after the cover, anyone fading in, crossfades, extra fingers, duplicate people, outfit changes, text, logos, frames, 3D look, strobing.
```

</details>

### MC-049 펜타클 퀸 / Queen of Pentacles

**돌보는 손**　해온이 넝쿨 의자에 앉아 무릎 위 가게 개업 배지를 닦습니다.

- 인물과 연기　서해온 02 사선
- 시점 인물 착장　커피색
- 렌즈와 구도　55 mm  앉은 높이 사선. 장미 사이로 들판
- 빛　맑은 오후의 왼쪽 역광, 살구색 반사광과 청명한 파랑
- 필수 배치　무릎의 동전 1개와 받친 두 손, 장미 덩굴, 발치 살아 있는 토끼
- 도상 색인　무릎 위에 두 손으로 받쳐 든 동전 / 장미와 넝쿨로 뒤덮인 옥좌 / 발치에 앉은 토끼 / 저 멀리 펼쳐진 무성한 들판
- 4초 연출　토끼 귀가 서고 닦던 손이 멎음
- 검수 조건　토끼가 핀이나 장식으로 보이지 않고 동전이 무릎과 맞닿음
- 명패　Q / [명패 SVG](frames/svg/queen-of-pentacles.svg) / [투명 PNG](frames/png/queen-of-pentacles.png) / 납품 파일 `art/queen-of-pentacles.webp`
- 15초 영상　장미 정원에서 해온이 커다란 금화를 정성껏 닦고, 흰 토끼가 살금살금 다가옵니다. 흰 천이 화면을 덮었다 무릎에 내려오면 토끼와 눈을 맞춘 원화로 이어집니다. 시작 단색은 [#F4A7B9](video/start/queen-of-pentacles.png)입니다.

<details><summary>MC-049 영상 프롬프트 05 / 9:16 / 15초</summary>

```text
15-second vertical 9:16 hand-drawn Japanese 2D anime film, tender garden swing, cut like a music video. One clear action per shot, close and wide alternating. No plain cuts: change shots on the beat with whip pans, match cuts, spins or zoom-throughs. From the first character shot to the last, use the same soft painterly shading, light and colour as the end frame. First image: flat #F4A7B9, no person, 0.0s only. Character images: face and hair reference only, never shown as frames. Approved key art: END frame only.

CHARACTER | adult woman, same outfit throughout, plain even teeth
- Haeon, 26: pink low braids, red ribbons, ahoge, magenta-to-honey eyes. Varsity jacket with a cream body and rose-pink sleeves with striped cuffs, open over a coral tee; cream shorts; pink-and-white sneakers, sheer coffee-brown tights, as light as in the end frame in every shot, even in shade.

WORLD | A seaside rose garden in afternoon sun: a chair woven of rose vines with a pale cushion, coral-pink roses, daisy meadow, skate ramp, sea and green hill at left, juice stall at right. One large gold coin embossed with a small shop in a laurel wreath, and one white cloth.

0.0-0.5 Flat rose pink. White arcs wipe circles through it.
0.5-2.4 The pink is a rose against the lens. Haeon's breath blows it aside; she checks her own eye in the coin's shine and gives it a wink.
2.4-4.4 Reveal hit: she turns under the rose arch hugging the great coin, jacket and braids swinging, petals circling her, sun flashing off the gold across the whole garden. Hold.
4.4-6.4 The patch of reflected light runs over leaves, chair, sea wall. She makes it dance with small tilts of the coin, delighted.
6.4-8.4 In the daisies two white ears follow the light. Haeon does not notice. The rabbit hops when the light hops.
8.4-10.6 She sits in the rose chair, coin on her lap, and begins to polish in small circles, humming. The rabbit comes nearer, one hop per bar.
10.6-11.4 She shakes out the white cloth; it covers the whole frame.
11.4-13.5 The cloth floats down into her right hand on the coin's face and the circle goes on, slower. The camera settles back to her seated eye level, and there on the paving at lower left the rabbit has just arrived and lifts its head. Her hand stops. Her face turns down to it and a soft smile comes; braids sway, the last petal lands, two noses twitch.
13.5-15.0 Completely still, matching the end frame: Haeon in the rose chair, knees together, right hand with the cloth on the coin in her lap, left hand on its rim, eyes toward lower left, closed smile; one white rabbit at lower left looking up at her.

AUDIO | 128 BPM electro swing, instrumental: swung kick, jazz guitar, clarinet, tuba. Clarinet rip at 2.4, pizzicato hop from 6.4, soft hush at 10.6, whole band gently at 11.4, guitar chord from 13.5. Music stays at full level to 14.5; the last note still rings at 15.0.

AVOID | A second coin or rabbit, the coin off her lap at the end, crossed legs, petals still falling after 13.5s. The covering move shown any earlier, props vanishing from hands, camera close to legs or under skirts, a different place before the end, flat backgrounds after 0.5s, a frozen picture right after the cover, anyone fading in, crossfades, extra fingers, duplicate people, outfit changes, text, logos, frames, 3D look, strobing.
```

</details>

### MC-050 펜타클 킹 / King of Pentacles

**오래 쓸 수 있게**　이경이 수확 축제 운영석에서 다음 해 보수비를 떼어 둡니다.

- 인물과 연기　도이경 01 정면
- 시점 인물 착장　커피색
- 렌즈와 구도　32 mm  낮은 정면. 양손 사이 멀리 성과 밭
- 빛　맑은 오후의 왼쪽 역광, 살구색 반사광과 청명한 파랑
- 필수 배치　황소 머리 좌석, 포도 넝쿨과 과일, 한 손에 홀 하나, 반대 손에 큰 동전 1개
- 도상 색인　황소 머리로 장식된 옥좌 / 한 손에 쥔 홀과 다른 손의 커다란 동전 / 옥좌를 두른 포도 넝쿨과 과실 / 저 멀리 보이는 성과 잘 가꾸어진 땅
- 4초 연출　포도 그늘이 지나가며 황소 뿔이 드러남
- 검수 조건　황소 뿔 두 쪽과 별 원판이 분리되고 홀에 두 번째 원판이 없음
- 명패　K / [명패 SVG](frames/svg/king-of-pentacles.svg) / [투명 PNG](frames/png/king-of-pentacles.png) / 납품 파일 `art/king-of-pentacles.webp`
- 15초 영상　포도 넝쿨 아래 책상에서 이경이 날아드는 종이와 유혹을 손짓 하나로 물리칩니다. 장부의 빈 페이지가 화면을 덮었다 내려가면 홀과 금화를 쥔 펜타클 왕 원화로 이어집니다. 시작 단색은 [#5B2A86](video/start/king-of-pentacles.png)입니다.

<details><summary>MC-050 영상 프롬프트 05 / 9:16 / 15초</summary>

```text
15-second vertical 9:16 hand-drawn Japanese 2D anime film, brass-funk sovereignty, cut like a music video. One clear action per shot, close and wide alternating. No plain cuts: change shots on the beat with whip pans, match cuts, spins or zoom-throughs. From the first character shot to the last, use the same soft painterly shading, light and colour as the end frame. First image: flat #5B2A86, no person, 0.0s only. Character images: face and hair reference only, never shown as frames. Approved key art: END frame only.

CHARACTER | adult woman, same outfit throughout, plain even teeth
- Ikyeong, 28: long black hime cut, crimson ribbon on her own left, mole under her own left eye, red eyes. Red track jacket with cream stripes worn open, both shoulders on, over a black top, black choker, black pleated knee-length skirt, glossy dark burgundy low-heel pumps with bows, sheer coffee-brown tights, as light as in the end frame in every shot, even in shade.

WORLD | A terrace above a bay city: grape vines overhead, red velvet throne with two gold bull horns, carved wooden desk with an open blank ledger, three short stacks of gold coins, an open gold chest, fruit basket, juice stall. One tall gold sceptre with an eight-point star disc; one gold coin with a bull's head.

0.0-0.5 Flat grape purple. Gold bands close and spring open.
0.5-2.8 The purple is grapes, sun inside them. A hand picks one. Ikyeong's red eyes come up through the leaves, chewing, unhurried.
2.8-4.8 Reveal hit: she walks down the terrace through shafts of sun, open jacket streaming off her back, sceptre striking the stone once a bar. Full figure. Hold.
4.8-6.8 Wind throws blank paper at her from all sides. The sceptre tips each sheet aside, left, right, left, without her looking.
6.8-8.6 A gust topples a stack of coins and they slide toward her across the desk. She picks out just one, with a bull's head, and pushes the rest away with one finger.
8.6-10.8 She sits. She rolls the coin over her knuckles, then stops it. For a moment it is only a small warm thing in a tired hand. She closes her fingers on it and lifts her chin.
10.8-11.6 A page of the ledger blows up across the lens; blank cream paper covers the whole frame.
11.6-13.6 The page turns over and falls flat on the open ledger at centre. Behind the desk she is settling back against the velvet, right hand drawing the sceptre upright at screen left, its foot knocking the floor, left hand bringing the coin up beside her shoulder. The camera glides back, slightly low, to the whole throne; under the desk one leg completes its cross; ribbon and vine shadows swing to rest.
13.6-15.0 Completely still, matching the end frame: Ikyeong enthroned behind the desk, legs crossed, sceptre upright at screen left, bull coin held up at right, level eyes on us, lips closed, two gold horns behind her.

AUDIO | 122 BPM brass funk, instrumental: sousaphone, tight snare, horns, timbales. Horn hit at 2.8, timbales for the paper, bass alone from 8.8, paper snap at 10.8, full horn section at 11.6, horn chord from 13.6. Music stays at full level to 14.5; the last note still rings at 15.0.

AVOID | A second coin in her hands, one horn, writing in the ledger, the sceptre off the floor at the end, a view under the skirt. The covering move shown any earlier, props vanishing from hands, camera close to legs or under skirts, a different place before the end, flat backgrounds after 0.5s, a frozen picture right after the cover, anyone fading in, crossfades, extra fingers, duplicate people, outfit changes, text, logos, frames, 3D look, strobing.
```

</details>

## 소드 / 무엇을 잘라 낼까

편집과 말의 날카로움을 칼 모양 표식에 담습니다. 가드와 손잡이를 분명히 그립니다. 관통과 추락은 종이, 그래픽이나 영상 안에서 일어납니다.

### MC-051 소드 에이스 / Ace of Swords

**결정을 내리는 선**　이경이 구름 모양 천막 사이로 첫 코스를 가르는 검 모양 표지판을 세웁니다.

- 인물과 연기　도이경 07 결심
- 시점 인물 착장　커피색
- 렌즈와 구도　28 mm  검 아래에서 하늘까지 수직으로
- 빛　맑은 오후의 왼쪽 역광, 살구색 반사광과 청명한 파랑
- 필수 배치　검 1자루 끝의 왕관, 좌우 종려와 올리브 가지, 구름에서 나온 손과 능선
- 도상 색인　구름 속에서 곧게 뻗은 손과 검 / 칼끝에 씌워진 관 / 관 아래로 늘어진 종려나무 가지와 올리브 가지 / 저 멀리 뻗은 험한 산줄기
- 4초 연출　흔들리던 표지판이 중앙에 고정됨
- 검수 조건　왕관 안으로 칼끝이 지나가고 두 종류의 가지가 다른 쪽에 매달림
- 명패　A / [명패 SVG](frames/svg/ace-of-swords.svg) / [투명 PNG](frames/png/ace-of-swords.png) / 납품 파일 `art/ace-of-swords.webp`
- 15초 영상　폭풍이 지나간 해안 코트에서 이경이 거대한 검 한 자루를 끌고 와 온 힘으로 세웁니다. 칼날의 반사광이 화면을 덮었다 걷히면 한쪽 무릎을 꿇고 왕관을 꿴 검을 받친 원화로 이어집니다. 시작 단색은 [#6A4CFF](video/start/ace-of-swords.png)입니다.

<details><summary>MC-051 영상 프롬프트 05 / 9:16 / 15초</summary>

```text
15-second vertical 9:16 hand-drawn Japanese 2D anime film, synth-rock resolve, cut like a music video. One clear action per shot, close and wide alternating. No plain cuts: change shots on the beat with whip pans, match cuts, spins or zoom-throughs. From the first character shot to the last, use the same soft painterly shading, light and colour as the end frame. First image: flat #6A4CFF, no person, 0.0s only. Character images: face and hair reference only, never shown as frames. Approved key art: END frame only.

CHARACTER | adult woman, same outfit throughout, plain even teeth
- Ikyeong, 28: long black hime cut, crimson ribbon on her own left, mole under her own left eye, red eyes. Crimson track jacket with cream sleeve stripes worn open over a cream high-neck top, thin black choker, black pleated skirt, black low-heeled pumps, sheer coffee-brown tights, as light as in the end frame in every shot, even in shade.

WORLD | A sunny seaside skate court: pink-and-white awnings snapping overhead, juice kiosk at right, skate ramp, sea and viaduct at left, towering white clouds. One very tall silver sword with a gold crossguard near its upper end. Until 11.2s that upper end stays above the frame.

0.0-0.5 Flat violet. One thin white line races up the centre.
0.5-2.0 The line is sun on a steel edge dragging over stone, sparks jumping. Behind it, two red eyes fixed on something far up.
2.0-4.0 Reveal hit: wind rips the awnings loose; she leans into it hauling the sword behind her, jacket and hair blown flat, full figure, tiny against the clouds. Hold.
4.0-6.6 She heaves it off the ground. It swings over her, too long, too heavy. She goes with it, one full turn, and plants her feet.
6.6-8.8 The sword sways left, right, left. Her shoes slide. She puts her forehead to the cold steel and shuts her eyes; the swaying slows.
8.8-10.4 She drives the lower end into the court floor. The ground cracks, dust jumps. Her right hand climbs the blade, her left stays low.
10.4-11.2 The broad blade turns and flashes; mirror-bright steel covers the whole frame.
11.2-13.4 The steel narrows back into one upright sword left of centre, still humming. She is sinking to one knee beside it, right knee up, hands just where they were. The camera drops low and tilts up the blade past the guard, a palm frond and an olive branch swinging from it, to a small gold crown ringing down to rest on the point and a pale hand drawing back into the cloud. Her face follows it up.
13.4-15.0 Completely still, matching the end frame: Low angle: Ikyeong kneeling at centre right, both hands on the vertical sword, face up, brows knit, lips shut; one crown on the point, palm at left, olive at right, one cloud hand just above, not touching.

AUDIO | 140 BPM synth-rock, instrumental: driving bass, violin stabs, big drums. Power chord at 2.0, drums drop to a heartbeat at 7.0, ground hit at 9.6, rising ring into 10.4, full band with bell at 11.2, violin chord from 13.4. Music stays at full level to 14.5; the last note still rings at 15.0.

AVOID | A second sword, the crown off the point, the hand gripping, her standing at the end, a view under the skirt. The covering move shown any earlier, props vanishing from hands, camera close to legs or under skirts, a different place before the end, flat backgrounds after 0.5s, a frozen picture right after the cover, anyone fading in, crossfades, extra fingers, duplicate people, outfit changes, text, logos, frames, 3D look, strobing.
```

</details>

### MC-052 소드 2 / Two of Swords

**보지 않기로 한 밤**　리오가 방파제 벤치에서 안대를 내리고 두 편집안 사이에 앉습니다.

- 인물과 연기　한리오 01 정면
- 시점 인물 착장　살색
- 렌즈와 구도　50 mm  가슴 위 정면. 왼쪽 위로 초승달
- 빛　가로등의 꿀빛 측광, 남색 그림자와 따뜻한 피부
- 필수 배치　어깨에 얹은 소품 검 2자루가 가슴에서 X자, 뒤에 물과 바위
- 도상 색인　눈가리개를 한 채 검 두 자루를 어깨에 얹은 자세 / 가지런히 엇갈려 놓인 두 자루의 검 / 떠 있는 초승달 / 등 뒤로 보이는 물과 바위
- 4초 연출　파도가 바위에 닿고 팔은 정지
- 검수 조건　안대가 양눈을 가리고 칼날 교차점은 얼굴 아래에 있음
- 명패　2 / [명패 SVG](frames/svg/two-of-swords.svg) / [투명 PNG](frames/png/two-of-swords.png) / 납품 파일 `art/two-of-swords.webp`
- 15초 영상　밤바다 앞에서 리오가 두 자루의 검을 저울질하며 어느 쪽도 고르지 못합니다. 검은 천이 화면을 덮었다 눈 위로 내려앉으면 가슴 앞에 두 검을 엇갈린 원화로 이어집니다. 시작 단색은 [#101A3C](video/start/two-of-swords.png)입니다.

<details><summary>MC-052 영상 프롬프트 05 / 9:16 / 15초</summary>

```text
15-second vertical 9:16 hand-drawn Japanese 2D anime film, minimal-electro dilemma, cut like a music video. One clear action per shot, close and wide alternating. No plain cuts: change shots on the beat with whip pans, match cuts, spins or zoom-throughs. From the first character shot to the last, use the same soft painterly shading, light and colour as the end frame. First image: flat #101A3C, no person, 0.0s only. Character images: face and hair reference only, never shown as frames. Approved key art: END frame only.

CHARACTER | adult woman, same outfit throughout, plain even teeth
- Rio, 25: honey-blonde curly twin tails, black ribbons, violet eyes. White off-shoulder tee with a magenta graphic over black shoulder straps, black choker with a silver star pendant, white shorts, black belt with a gold buckle; shoes never shown, sheer nude-tone tights with a soft sheen.

WORLD | A seaside promenade at dusk turning to night: wooden slat bench, lit street lamp and juice stall at left, railing, dark sea and viaduct at right, one thin crescent moon. Two identical swords, gold guards, black grips. Rio is framed from the knees up throughout.

0.0-0.5 Flat navy. A cream seam snaps down the centre.
0.5-2.4 The seam is lamplight on a blade's edge. A violet eye is mirrored in it; the blade turns; the other eye is mirrored in another.
2.4-4.4 Reveal hit: she whirls under the lamp, a sword in each hand, twin tails circling, sea wind in her tee, and stops with both points out to either side. Hold.
4.4-6.4 She weighs them. Left, warm lamp on her cheek, a grin. Right, cold moon on her cheek, a thinner grin. Left. Right. The bench waits in the middle.
6.4-8.4 Both lights strengthen until her face is split exactly in half, gold and blue. The grin is gone.
8.4-10.6 She sits down on the bench, crosses her legs, lays both swords over her chest so they cross and rest on her shoulders by themselves. She pulls a long black band from her pocket and looks at it.
10.6-11.4 She draws the band across the lens; black cloth covers the whole frame.
11.4-13.5 The band moves away from us and settles over her own eyes, ends still pinched in both her hands at her temples. The camera eases back, frontal: tails of the cloth flutter by her cheeks, the two swords shift once and lock in their X, waves go quiet behind her. Her breath lets go; a faint smile.
13.5-15.0 Completely still, matching the end frame: Rio frontal on the bench to just below her crossed knees, black band over both eyes, hands at both ends of it, exactly two swords crossed on her chest, crescent moon at upper left.

AUDIO | 126 BPM minimal electro, instrumental: dry kick, ticking hats, a two-note synth panned left and right. Clap at 2.4, one note per lean, two notes together from 6.8, muted thump at 10.6, deep full chord at 11.4, soft chord from 13.5. Music stays at full level to 14.5; the last note still rings at 15.0.

AVOID | A third sword, an uncovered eye at the end, the blades crossing over her face, shoes in frame. The covering move shown any earlier, props vanishing from hands, camera close to legs or under skirts, a different place before the end, flat backgrounds after 0.5s, a frozen picture right after the cover, anyone fading in, crossfades, extra fingers, duplicate people, outfit changes, text, logos, frames, 3D look, strobing.
```

</details>

### MC-053 소드 3 / Three of Swords

**잘려 나간 대답**　리오가 잘라 낸 네 초를 비 맞은 정류장의 하트 스티커 한 장으로 보여 줍니다.

- 인물과 연기　한리오 시점만 사용, 인물 없음
- 시점 인물 착장　살색
- 렌즈와 구도　85 mm  창유리 정면 근접. 사람은 화면 밖
- 빛　흐린 창의 확산광, 회청색 배경과 코랄색 볼
- 필수 배치　붉은 하트 1개를 관통하는 인쇄된 검 3자루, 먹구름과 빗줄기
- 도상 색인　심장을 꿰뚫은 세 자루의 검 / 그 뒤로 드리운 먹구름과 비 / 다른 장식 없이 심장 하나로만 이루어진 구도
- 4초 연출　빗물 한 줄이 가운데 검을 타고 흐름
- 검수 조건　하트 외 인물과 장식이 없고 세 자루 모두 하트 아래로 끝이 나옴
- 명패　3 / [명패 SVG](frames/svg/three-of-swords.svg) / [투명 PNG](frames/png/three-of-swords.png) / 납품 파일 `art/three-of-swords.webp`
- 15초 영상　사람 없는 비 오는 정거장에서 바람에 날린 하트 스티커가 유리창에 붙습니다. 흐르는 빗물이 화면을 덮었다 걷히면 세 검이 꽂힌 붉은 하트 원화로 이어집니다. 시작 단색은 [#7C86B8](video/start/three-of-swords.png)입니다.

<details><summary>MC-053 영상 프롬프트 05 / 9:16 / 15초</summary>

```text
15-second vertical 9:16 hand-drawn Japanese 2D anime film, a film with no people at all, cut like a music video. One clear action per shot, close and wide alternating. No plain cuts: change shots on the beat with whip pans, match cuts, spins or zoom-throughs. Use the same soft painterly shading, light and colour as the end frame throughout. First image: flat #7C86B8, 0.0s only. Approved key art: END frame only.

WORLD | One seaside platform shelter in heavy rain: large glass pane with a dark frame post at left and a beam above, wet paving with a yellow tactile strip, a lit juice stall, railing, grey sea, hillside town, storm clouds. One glossy red heart sticker with a white die-cut border and three printed swords with blue-and-white hilts.

0.0-0.5 Flat grey-blue. White rain lines rake across it.
0.5-2.8 The lines are real rain on an empty platform. A lamp flickers. Something small and red tumbles in on the wind along the wet floor.
2.8-4.8 Reveal hit: a gust hurls it up to us: one red heart sticker, spinning, rain bursting off its edges, the only colour in the whole grey world. Hold it in mid-air.
4.8-6.8 It is thrown about the shelter: against the post, under the bench, over a puddle that mirrors it upside down.
6.8-8.6 A train goes by without stopping. Its windows drag bars of light over the wet heart; in each bar we see the three printed swords clearer.
8.6-10.8 The wind drops for one beat. The heart hangs in the air before the pane. Very close: one drop runs down a printed blade.
10.8-11.6 It slaps on to the glass and a sheet of rainwater pours down the lens, covering the whole frame.
11.6-13.6 The water slides off and the heart is there on the pane, one corner lifting and pressing flat, beads racing down round it. The camera moves slowly back under the shelter beam; the world beyond the glass comes into focus, the juice stall's light, the sea. The last hard gust passes; drops slow.
13.6-15.0 Completely still, matching the end frame: The wet pane, frontal: one heart sticker at upper centre pierced by three printed swords, hilts above, points below; storm clouds, empty platform, lit juice stall at lower left.

AUDIO | 132 BPM glitch electro, instrumental: stuttered kick, crushed snare, chopped music box, real rain. Drop at 2.8, train rumble from 6.8, one beat of nothing at 10.4, slap at 10.8, full bass at 11.6, music-box chord from 13.6. Music stays at full level to 14.5; the last note still rings at 15.0.

AVOID | Any person, hand, face or shadow of one, also behind the glass, a real blade, blood, a fourth sword, lettering. The covering move shown any earlier, props vanishing from hands, camera close to legs or under skirts, a different place before the end, flat backgrounds after 0.5s, a frozen picture right after the cover, anyone fading in, crossfades, extra fingers, duplicate people, outfit changes, text, logos, frames, 3D look, strobing.
```

</details>

### MC-054 소드 4 / Four of Swords

**한 번 쉬어 가기**　세나가 오래된 대합실 긴 의자에서 두 손을 모으고 눈을 감습니다.

- 인물과 연기　윤세나 01 정면
- 시점 인물 착장　검정
- 렌즈와 구도　45 mm  의자와 수평인 측면. 채색 유리 빛은 뺨에만
- 빛　유리창의 흰 사광, 크림색 벽과 짙은 남색 명암
- 필수 배치　벽에 수직 검 3자루, 의자 아래 수평 검 1자루로 총 4자루
- 도상 색인　기도하듯 두 손을 모으고 누운 인물의 조각상 / 벽에 나란히 걸린 세 자루의 검 / 인물 아래 가로놓인 한 자루의 검 / 채색 유리창으로 스며드는 빛
- 4초 연출　색유리의 빛이 천천히 손등으로 이동
- 검수 조건　검 모두 장식으로 고정되고 수평 검이 몸에 닿지 않음
- 명패　4 / [명패 SVG](frames/svg/four-of-swords.svg) / [투명 PNG](frames/png/four-of-swords.png) / 납품 파일 `art/four-of-swords.webp`
- 15초 영상　쉬지 않고 달려온 세나가 텅 빈 대합실에 들어와 처음으로 멈춥니다. 네이비 후드가 화면을 덮었다 젖혀지면 눈을 감고 두 손을 모은 원화로 이어집니다. 시작 단색은 [#F2EAD8](video/start/four-of-swords.png)입니다.

<details><summary>MC-054 영상 프롬프트 05 / 9:16 / 15초</summary>

```text
15-second vertical 9:16 hand-drawn Japanese 2D anime film, breakbeat slowing into rest, cut like a music video. One clear action per shot, close and wide alternating. No plain cuts: change shots on the beat with whip pans, match cuts, spins or zoom-throughs. From the first character shot to the last, use the same soft painterly shading, light and colour as the end frame. First image: flat #F2EAD8, no person, 0.0s only. Character images: face and hair reference only, never shown as frames. Approved key art: END frame only.

CHARACTER | adult woman, same outfit throughout, plain even teeth
- Sena, 24: lavender bob, one long strand, white bunny pin above a mint pin at her own left temple, blue-to-mint eyes. Navy hoodie with a cream hood, mint drawstrings and violet piping, white elbow pads, cream cargo shorts, white knee pads, navy-and-white high-top sneakers with mint laces, sheer black tights.

WORLD | A bright waiting room by the sea: tall windows with blue sky, viaduct and juice counter at left, cream wall, glossy floor, a row of worn maroon seats with steel armrests. Three vertical swords hang on the wall at upper right, one lies on brackets under the seats. Sunlight in slow bars.

0.0-0.5 Flat cream. Shards of mint, rose and amber tumble through.
0.5-2.0 The shards are the city in a moving skate wheel. Sena's face, sweat flying, jaw set, eyes far ahead.
2.0-4.0 Reveal hit: she bursts through the open door on her board into the sunlit hall, papers and curtains lifted by her wind, full figure, low and fast. Hold.
4.0-6.6 She cannot stop: two laps round the hall, over the seats' shadow, under the swords, each turn tighter. Outside the windows the day runs at double speed.
6.6-8.8 The wheels slow by themselves. The sound goes out of the world, first drums, then wheels, then her breath. One bar of sun slides down the three swords on the wall and stops on her.
8.8-10.4 She leans the board outside the frame, sits down on the maroon seats, straight-backed, and only now notices that her hands are shaking. She looks at them.
10.4-11.2 She pulls her hood forward over the lens; dark navy cloth covers the whole frame.
11.2-13.4 The hood falls back off her lavender hair and her eyes are already closing. Her hands come together before her chest and the shaking stops. The camera drifts back to a level full view; knees together, sneakers side by side; dust rises through the light and the four swords gleam once and dim as a cloud passes. One long breath lifts and lowers her shoulders.
13.4-15.0 Completely still, matching the end frame: Sena seated upright right of centre, eyes closed, lips closed, hands clasped at her chest; three vertical swords on the wall at right, one horizontal under the seats; light bars from the left.

AUDIO | 120 BPM sparse electro, instrumental: kick, sixteenth hats, breakbeat fills. Break at 2.0, layers vanish from 6.6, single soft kick from 8.8, hush at 10.4, warm organ and kick bloom at 11.2, glass-harmonica chord from 13.4. Music stays at full level to 14.5; the last note still rings at 15.0.

AVOID | Her lying down, a fifth sword, a sword touching her, her board in the last shot, open eyes at the end. The covering move shown any earlier, props vanishing from hands, camera close to legs or under skirts, a different place before the end, flat backgrounds after 0.5s, a frozen picture right after the cover, anyone fading in, crossfades, extra fingers, duplicate people, outfit changes, text, logos, frames, 3D look, strobing.
```

</details>

### MC-055 소드 5 / Five of Swords

**이기고 남은 것**　이경이 모형 검을 거두며 웃다가 두 친구가 돌아서는 것을 봅니다.

- 인물과 연기　도이경 04 대표 표정 / 한리오 03 측면 / 윤세나 03 측면
- 시점 인물 착장　검정
- 렌즈와 구도　32 mm  앞쪽 반신과 먼 두 뒷모습. 거친 구름
- 빛　흐린 창의 확산광, 회청색 배경과 코랄색 볼
- 필수 배치　품 안의 검 3자루, 땅에 떨어진 검 2자루로 총 5자루
- 도상 색인　검 세 자루를 거두어 안은 인물의 옅은 웃음 / 등을 돌리고 멀어지는 두 사람 / 땅에 버려진 검들 / 거칠게 일렁이는 하늘
- 4초 연출　입꼬리가 풀리고 친구 사이가 벌어짐
- 검수 조건　세 자루는 한 사람 품에 있고 남은 두 자루는 바닥에 따로 놓임
- 명패　5 / [명패 SVG](frames/svg/five-of-swords.svg) / [투명 PNG](frames/png/five-of-swords.png) / 납품 파일 `art/five-of-swords.webp`
- 15초 영상　세 친구의 검 놀이에서 이경이 검을 모두 빼앗고 의기양양해합니다. 검은 재킷 자락이 화면을 덮었다 걷히면 승자를 남겨 두고 친구들이 멀어지는 원화로 이어집니다. 시작 단색은 [#5B5F8F](video/start/five-of-swords.png)입니다.

<details><summary>MC-055 영상 프롬프트 05 / 9:16 / 15초</summary>

```text
15-second vertical 9:16 hand-drawn Japanese 2D anime film, a bitter victory, cut like a music video. One clear action per shot, close and wide alternating. No plain cuts: change shots on the beat with whip pans, match cuts, spins or zoom-throughs. From the first character shot to the last, use the same soft painterly shading, light and colour as the end frame. First image: flat #5B5F8F, no person, 0.0s only. Character images: face and hair reference only, never shown as frames. Approved key art: END frame only.

CHARACTERS | adult women, same outfit throughout, plain even teeth
- Ikyeong, 28: long black hime cut, crimson ribbon on her own left, mole under her own left eye, red eyes. Black blazer with gold piping and gold cuff buttons over a cream collared shirt dress, black pointed-toe heels, sheer black tights.
- Rio, 25: honey-blonde curly twin tails, black ribbons, violet eyes. Yellow off-shoulder cropped jacket over a black strap top, black star choker, white shorts with a black belt, white crew socks with dark stripes, white sneakers, natural skin-tone legs.
- Sena, 24: lavender bob, one long strand, white bunny pin above a mint pin at her own left temple, blue-to-mint eyes. Blue hoodie with a white hood and white sleeve panels, white pleated skirt, loose white socks, white-and-blue sneakers, natural skin-tone legs.

WORLD | A sunlit seaside promenade: pale stone paving, curved railing with glittering sea at left, hibiscus, shopfronts, mosaic steps with lilies in front. Exactly five sheathed katana-style props: red, white and navy grips, a white scabbard with red tassel, a blue scabbard with blue tassel. None is ever drawn.

0.0-0.5 Flat storm violet. Three pale diagonal cuts cross it.
0.5-2.8 The cuts are scabbards clashing against the sun. Ikyeong's red eye between them, already smiling.
2.8-4.8 Reveal hit: she leaps back out of the tangle, black blazer flaring, lands on one heel, sheathed sword along her arm. Sun, sea, petals. Waist up. Hold.
4.8-6.8 Play fight, quick and beautiful: Rio lunges laughing, Sena ducks under; three shadows cross on the stone, taps on every beat.
6.8-8.6 Ikyeong stops playing. Two taps, too hard. Rio's and Sena's last props skid across the paving and lie still. She gathers the others up, one, two, three, into her arms, glowing.
8.6-10.8 She turns round for applause. Rio is rubbing her wrist. Sena is looking at the ground. Neither says anything. They turn and go. Ikyeong's smile stays a beat too long.
10.8-11.6 Her black blazer swings across the lens and covers the whole frame.
11.6-13.6 The cloth falls away and we are looking down at her from high above, the camera still climbing. She folds her arms tight round the three sheathed swords and her face comes up to us; behind her, small, two backs walk on step by step until they reach the far corner of the frame. The two dropped props lie at either side of her. Hair blows once round her and sinks.
13.6-15.0 Completely still, matching the end frame: High view: Ikyeong at centre, arms folded round three sheathed swords, faint cool smile, eyes on us; one white scabbard on the ground at left, one blue at right; Rio and Sena small at upper right, backs turned.

AUDIO | 150 BPM industrial breakbeat, instrumental: distorted kick, metal taps, saw bass. Hit at 2.8, taps on the blows, drums cut to bass alone at 8.6, cloth rush at 10.8, full weight at 11.6, low chord from 13.6. Music stays at full level to 14.5; the last note still rings at 15.0.

AVOID | A drawn blade, any count but five, injuries, friends facing us at the end, a storm sky. The covering move shown any earlier, props vanishing from hands, camera close to legs or under skirts, a different place before the end, flat backgrounds after 0.5s, a frozen picture right after the cover, anyone fading in, crossfades, extra fingers, duplicate people, outfit changes, text, logos, frames, 3D look, strobing.
```

</details>

### MC-056 소드 6 / Six of Swords

**조용한 건너편**　해온이 삿대를 밀어 세나와 작은 토끼 인형을 건너편 부두로 데려갑니다.

- 인물과 연기　서해온 03 측면 / 윤세나 08 서운함
- 시점 인물 착장　맨다리
- 렌즈와 구도　35 mm  고물 뒤에서 뱃머리 쪽. 양쪽 물결 대비
- 빛　수면의 청록 반사광, 피부는 모래빛 중간색 유지
- 필수 배치　뱃전에 세운 검 6자루를 좌우 3개씩, 삿대 1개, 웅크린 세나와 인형
- 도상 색인　삿대를 저어 배를 미는 뱃사공 / 배 안에 세워 둔 여섯 자루의 검 / 웅크려 앉은 사람과 아이
- 4초 연출　배가 잔물결에서 잔잔한 수면으로 나감
- 검수 조건　삿대에는 가드가 없고 뱃전 검은 여섯 자루만 보임
- 명패　6 / [명패 SVG](frames/svg/six-of-swords.svg) / [투명 PNG](frames/png/six-of-swords.png) / 납품 파일 `art/six-of-swords.webp`
- 15초 영상　거친 물결 위에서 해온이 긴 장대로 배를 밀고, 세나는 토끼 인형을 안은 채 웅크려 있습니다. 파도의 물보라가 화면을 덮었다 걷히면 잔잔한 쪽으로 나아가는 원화로 이어집니다. 시작 단색은 [#2B9C97](video/start/six-of-swords.png)입니다.

<details><summary>MC-056 영상 프롬프트 05 / 9:16 / 15초</summary>

```text
15-second vertical 9:16 hand-drawn Japanese 2D anime film, a crossing from rough water to calm, cut like a music video. One clear action per shot, close and wide alternating. No plain cuts: change shots on the beat with whip pans, match cuts, spins or zoom-throughs. From the first character shot to the last, use the same soft painterly shading, light and colour as the end frame. First image: flat #2B9C97, no person, 0.0s only. Character images: face and hair reference only, never shown as frames. Approved key art: END frame only.

CHARACTERS | adult women, same outfit throughout, plain even teeth
- Haeon, 26: pink low braids, red ribbons, ahoge, magenta-to-honey eyes. Cream varsity jacket with pink sleeves and striped cuffs worn open over a coral tee, coral crossbody bag, cream shorts, white-and-pink sneakers, natural skin-tone legs.
- Sena, 24: lavender bob, one long strand, white bunny pin above a mint pin at her own left temple, blue-to-mint eyes. Navy hoodie with a cream hood, mint drawstrings and violet piping, dark elbow pads, khaki cargo shorts, dark knee pads, white socks, navy-and-mint sneakers, natural skin-tone legs.

WORLD | A wooden boat on teal harbour water: choppy on the left, calm and glittering on the right, viaduct, stone pier, juice stall. Six swords stand upright in the gunwales, hilts up, three on each side, from the first view of the boat. One long plain wooden pole.

0.0-0.5 Flat teal. Bands slide across, rough below, smooth above.
0.5-2.4 The bands are waves. Between them, low by the planks, a small white rabbit plush and two arms holding it tight; Sena's lowered eyes, wet lashes.
2.4-4.4 Reveal hit: the bow smashes through a wave and behind her Haeon rises to full height, pole overhead, jacket and loose hair streaming, laughing into the wind. Hold.
4.4-6.4 She plants the pole and pushes with her whole body. The boat slides; plants it again. Three strokes, three beats, the swords flashing like a fence.
6.4-8.4 A cross wave tips them. Haeon's shoe slips; for a moment her laugh is gone and she looks very scared. She glances down at Sena. She grins wider than before and digs in.
8.4-10.6 Sena has seen it. She says nothing. She shifts an inch back until her shoulder touches Haeon's shin, and holds the plush tighter.
10.6-11.4 One big wave breaks over the bow; white spray covers the whole frame.
11.4-13.5 The spray blows off to the left and light comes in from the right. From the bow we look back along the deck: Sena squatting at centre foreground in the same place, Haeon astride behind her finishing the same long stroke, pole bending, water folding from rough to smooth under them. Her face turns to the pier and lights up. Drops run off six blades; the rocking eases.
13.5-15.0 Completely still, matching the end frame: Sena at centre foreground hugging the plush, eyes lowered to the left, mouth closed; Haeon behind, feet wide, both hands on the slanting pole, laughing toward screen right; six swords, three left, three right.

AUDIO | 124 BPM electro, instrumental: muted kick, shakers, kalimba arpeggio, bowed bass. Low strings at 2.4, pole strokes on the kick, bass alone at 8.6, wave rush at 10.6, kalimba and strings wide at 11.4, kalimba chord from 13.5. Music stays at full level to 14.5; the last note still rings at 15.0.

AVOID | Any count but six swords, a sword in anyone's hand, the pole turning into a sword, Sena smiling, anyone falling in. The covering move shown any earlier, props vanishing from hands, camera close to legs or under skirts, a different place before the end, flat backgrounds after 0.5s, a frozen picture right after the cover, anyone fading in, crossfades, extra fingers, duplicate people, outfit changes, text, logos, frames, 3D look, strobing.
```

</details>

### MC-057 소드 7 / Seven of Swords

**몰래 뺀 다섯 컷**　리오가 시사회 천막 뒤로 검 모양 편집 표식을 안고 빠져나옵니다.

- 인물과 연기　한리오 04 대표 표정
- 시점 인물 착장　살색
- 렌즈와 구도　40 mm  골목 모서리에서 역방향 시선. 발과 얼굴은 반대
- 빛　맑은 오후의 왼쪽 역광, 살구색 반사광과 청명한 파랑
- 필수 배치　안고 가는 검 5자루, 천막 앞 세워 둔 검 2자루로 총 7자루
- 도상 색인　다섯 자루의 검을 안고 조용히 벗어나는 걸음 / 뒤를 살피는 곁눈질 / 땅에 그대로 남겨진 두 자루의 검 / 멀지 않은 곳에 보이는 진영의 천막들
- 4초 연출　발이 돌아선 뒤 눈만 뒤를 확인함
- 검수 조건　움직이는 다섯 자루와 고정된 두 자루가 한 묶음처럼 붙지 않음
- 명패　7 / [명패 SVG](frames/svg/seven-of-swords.svg) / [투명 PNG](frames/png/seven-of-swords.png) / 납품 파일 `art/seven-of-swords.webp`
- 15초 영상　천막 옆에 놓인 소품용 검 일곱 자루를 본 리오가 살금살금 다섯 자루를 챙깁니다. 흰 천막 자락이 화면을 덮었다 젖혀지면 달아나며 돌아보고 웃는 원화로 이어집니다. 시작 단색은 [#FFC79A](video/start/seven-of-swords.png)입니다.

<details><summary>MC-057 영상 프롬프트 05 / 9:16 / 15초</summary>

```text
15-second vertical 9:16 hand-drawn Japanese 2D anime film, a jungle-speed prank heist, cut like a music video. One clear action per shot, close and wide alternating. No plain cuts: change shots on the beat with whip pans, match cuts, spins or zoom-throughs. From the first character shot to the last, use the same soft painterly shading, light and colour as the end frame. First image: flat #FFC79A, no person, 0.0s only. Character images: face and hair reference only, never shown as frames. Approved key art: END frame only.

CHARACTER | adult woman, same outfit throughout, plain even teeth
- Rio, 25: honey-blonde curly twin tails, black ribbons, violet eyes. White off-shoulder tee with a magenta graphic over black shoulder straps, black choker, white shorts with a black belt, white sneakers, sheer nude-tone tights with a soft sheen.

WORLD | A seaside skate plaza in clear afternoon sun: one white tent at left, a low wooden rack beside it, railing, blue sea, viaduct, juice stall, ramp. Seven identical prop swords with gold hilts and navy grips: all in the rack until 6.4s; afterwards always five in Rio's arms and two in the rack.

0.0-0.5 Flat apricot. A white strip zips down it.
0.5-2.0 The strip is a gap in the tent cloth. One violet eye fills it, looks left, looks right, narrows with delight.
2.0-4.0 Reveal hit: she rolls out of the tent and pops up on tiptoe in full sun, twin tails bouncing, finger at her lips. Full figure. Hold.
4.0-6.6 She crosses the plaza like a cartoon spy, freezing every time a gull cries. Her own shadow tiptoes a beat behind.
6.6-8.8 The rack. She takes one. Then one more. She cannot help herself: five, in one armful, hilts knocking her chin. Two are left. She considers them. No more arms.
8.8-10.4 A clang. Everything stops. Her eyes grow enormous. Slowly, slowly, she turns to us and grins. Then she bolts for the tent.
10.4-11.2 She charges through the hanging tent flap; white canvas covers the whole frame.
11.2-13.4 The canvas whips back to screen left where the tent stands and she is already past us, running away to the right at full stretch, five hilts above her shoulder. The camera skids in low behind her and holds wide; the two swords left in the rack are still rattling. Trailing sneaker pushing off, other foot kicking up, she throws her face back over her shoulder; twin tails swing after it.
13.4-15.0 Completely still, matching the end frame: Wide low back view: Rio mid-run toward the right, looking back at us with an open grin, five swords hugged upright; tent at left, two swords in the rack beside it: seven.

AUDIO | 172 BPM jungle, instrumental: chopped amen break, sub bass, pizzicato spy strings. Trumpet stab at 2.0, pizzicato on tiptoe, dead stop at 9.0, canvas snap at 10.4, full break at 11.2, string chord from 13.4. Music stays at full level to 14.5; the last note still rings at 15.0.

AVOID | Any split but five and two, close framing of hips, running to the left, police or a chase. The covering move shown any earlier, props vanishing from hands, camera close to legs or under skirts, a different place before the end, flat backgrounds after 0.5s, a frozen picture right after the cover, anyone fading in, crossfades, extra fingers, duplicate people, outfit changes, text, logos, frames, 3D look, strobing.
```

</details>

### MC-058 소드 8 / Eight of Swords

**나갈 틈**　세나가 젖은 촬영장 한가운데서 막힌 줄 알았던 길을 더듬습니다.

- 인물과 연기　윤세나 08 서운함
- 시점 인물 착장　맨다리
- 렌즈와 구도　35 mm  위쪽 사선. 관객에게만 앞쪽 틈을 보여 줌
- 빛　흐린 창의 확산광, 회청색 배경과 코랄색 볼
- 필수 배치　눈가리개와 느슨한 천, 검 표지 좌 3 우 5로 총 8자루, 진흙과 먼 성
- 도상 색인　눈이 가려지고 몸이 묶인 인물 / 인물을 둘러싼 여덟 자루의 검 / 발밑의 질척한 땅 / 저 멀리 보이는 성
- 4초 연출　헐거운 천 끝이 미끄러지고 발이 틈을 찾음
- 검수 조건　검이 원을 닫지 않으며 천이 손목에 매듭으로 고정되지 않음
- 명패　8 / [명패 SVG](frames/svg/eight-of-swords.svg) / [투명 PNG](frames/png/eight-of-swords.png) / 납품 파일 `art/eight-of-swords.webp`
- 15초 영상　비 내리는 광장에서 눈이 가려진 세나가 소리와 손끝으로 길을 찾습니다. 흩날리는 흰 거즈가 화면을 덮었다 가라앉으면 열린 틈을 향해 손을 뻗은 원화로 이어집니다. 시작 단색은 [#241F3D](video/start/eight-of-swords.png)입니다.

<details><summary>MC-058 영상 프롬프트 05 / 9:16 / 15초</summary>

```text
15-second vertical 9:16 hand-drawn Japanese 2D anime film, blindfolded, and finding the way, cut like a music video. One clear action per shot, close and wide alternating. No plain cuts: change shots on the beat with whip pans, match cuts, spins or zoom-throughs. From the first character shot to the last, use the same soft painterly shading, light and colour as the end frame. First image: flat #241F3D, no person, 0.0s only. Character images: face and hair reference only, never shown as frames. Approved key art: END frame only.

CHARACTER | adult woman, same outfit throughout, plain even teeth
- Sena, 24: lavender bob, one long strand, white bunny pin above a mint pin at her own left temple, blue-to-mint eyes. Navy hoodie with a cream hood, mint drawstrings and violet piping, dark elbow pads, khaki cargo shorts, dark knee pads with violet rims, white socks, navy sneakers, white gauze band over her eyes, natural skin-tone legs.

WORLD | A rain-wet stone plaza under heavy cloud: lit juice bar at upper left, skate bowl at upper right, grey sea, viaduct, cracked paving. Eight rain-streaked swords stand point-down in fixed places, three at left, five at right, with an open gap toward the camera. Loose white gauze over her eyes and trailing from her sleeves, tied to nothing.

0.0-0.5 Flat ink violet. Thin upright slits of light open and close like bars.
0.5-2.8 The slits are the gaps between standing blades. In one of them Sena's hand comes out of the rain, fingers spread, feeling the air.
2.8-4.8 Reveal hit: from above, she stands alone among the swords, gauze over her eyes, long white strips blowing from her arms like wings, rain bouncing off everything. Hold.
4.8-6.8 She turns left: her fingertip meets cold steel and jumps back. Right: steel again. Thunder. Her breath gets quick.
6.8-8.6 She stops turning. She lets her arms hang. She listens: rain on steel sounds sharp; rain on stone sounds soft. Her head tilts toward the soft.
8.6-10.8 She kneels, then puts both palms on the wet ground and feels forward, inch by inch. Her fingers find the edge of a cracked slab, and beyond it nothing in the way.
10.8-11.6 The wind lifts the loose gauze over the lens; white cloth covers the whole frame.
11.6-13.6 The gauze slides down and settles in the puddles at either side. The camera hangs high in front of her: she is on hands and knees in the same spot and her right arm is stretching out toward us through the open gap, fingers spreading on the slab's edge, sleeve dripping. Rings run out from her hand, hair drops forward, the rain thins to a few last drops.
13.6-15.0 Completely still, matching the end frame: High front view: Sena on hands and knees, right hand reaching toward us on the cracked slab, gauze over her eyes, lips closed; eight swords, three left, five right, open ground in front.

AUDIO | 138 BPM glitch breakbeat, instrumental: stuttering snare, sub pulses, muffled lead. Full hit at 2.8, thunder at 5.8, only rain and two tones from 6.8, gust at 10.8, the lead suddenly clear over full drums at 11.6, lead chord from 13.6. Music stays at full level to 14.5; the last note still rings at 15.0.

AVOID | Any count but eight, a closed ring of swords, knots or binding on her body, blood, her standing at the end. The covering move shown any earlier, props vanishing from hands, camera close to legs or under skirts, a different place before the end, flat backgrounds after 0.5s, a frozen picture right after the cover, anyone fading in, crossfades, extra fingers, duplicate people, outfit changes, text, logos, frames, 3D look, strobing.
```

</details>

### MC-059 소드 9 / Nine of Swords

**다시 듣는 밤**　리오가 새벽에 제 웃음소리를 꿈에서 듣고 두 손에 얼굴을 묻습니다.

- 인물과 연기　한리오 08 서운함
- 시점 인물 착장　검정
- 렌즈와 구도　50 mm  침대 옆 고정. 벽을 넓게 비움
- 빛　가로등의 꿀빛 측광, 남색 그림자와 따뜻한 피부
- 필수 배치　벽에 수평 검 9자루를 세 줄씩 세 묶음, 짙은 붉은 격자 이불, 침상 부조
- 도상 색인　손에 얼굴을 묻고 일어나 앉은 인물 / 벽에 가지런히 걸린 아홉 자루의 검 / 이불에 새겨진 촘촘한 무늬 / 짙은 붉은빛으로 물든 이불 / 침대 아래 새겨진 작은 장식
- 4초 연출　한 번 숨을 들이쉬며 이불 주름이 당겨짐
- 검수 조건　손과 머리가 아홉 날의 끝을 가리지 않고 검은 모두 벽에 있음
- 명패　9 / [명패 SVG](frames/svg/nine-of-swords.svg) / [투명 PNG](frames/png/nine-of-swords.png) / 납품 파일 `art/nine-of-swords.webp`
- 15초 영상　한밤중에 잠에서 깬 리오의 방에 낮의 말들이 그림자가 되어 밀려듭니다. 두 손바닥이 화면을 덮었다 얼굴로 돌아가면 침대 끝에 앉아 고개를 묻은 원화로 이어집니다. 시작 단색은 [#3B1030](video/start/nine-of-swords.png)입니다.

<details><summary>MC-059 영상 프롬프트 05 / 9:16 / 15초</summary>

```text
15-second vertical 9:16 hand-drawn Japanese 2D anime film, a nightmare with a steady pulse, cut like a music video. One clear action per shot, close and wide alternating. No plain cuts: change shots on the beat with whip pans, match cuts, spins or zoom-throughs. From the first character shot to the last, use the same soft painterly shading, light and colour as the end frame. First image: flat #3B1030, no person, 0.0s only. Character images: face and hair reference only, never shown as frames. Approved key art: END frame only.

CHARACTER | adult woman, same outfit throughout, plain even teeth
- Rio, 25: honey-blonde curly twin tails, black ribbons, violet eyes. White off-shoulder tee with a magenta graphic over black shoulder straps, black choker with a silver star pendant, white shorts with a black belt, white sneakers, sheer black tights.

WORLD | A seaside bedroom from deep night to dusk-blue dawn: bed with a red plaid quilt, white carved headboard, tall window with the coast and a viaduct at left, blue-grey wall. Nine swords are mounted on that wall in three rows of three, points left; until 11.4s they are only faint lines of light above her.

0.0-0.5 Flat dark plum. A honey line spikes three times.
0.5-2.4 The line is light under a door. Rio's violet eyes snap open on the pillow, breath caught.
2.4-4.4 Reveal hit: she sits bolt upright, quilt flying, twin tails thrown forward, moonlight exploding through the curtains. Waist up. Hold on her wide eyes.
4.4-6.4 Train light sweeps the room and her own shadow on the wall is laughing, mouth open, though she is not. It sweeps again; more shadows, all laughing.
6.4-8.4 She pulls the quilt over her ears. The lines of light on the wall brighten one by one on the beat. She shakes her head.
8.4-10.6 She throws the quilt off, swings her legs over the bed's edge, sneakers to the floor. Elbows on her knees. The room goes silent and that is worse. Her lips tremble.
10.6-11.4 Both her palms come up over the lens and cover the whole frame.
11.4-13.5 The palms turn away from us and close over her own face. The camera draws back slowly to a level full view of the bed; her shoulders rise, catch, and come down. The shadows have gone; the wall holds only nine still swords in three rows, with warm light creeping in from the window. Curtain and hair sink to rest.
13.5-15.0 Completely still, matching the end frame: Rio on the bed's edge, knees together, elbows on her thighs, face hidden in both palms; red quilt, white headboard at right, nine swords on the wall in three rows of three, dusk coast in the window.

AUDIO | 128 BPM strings over breakbeat, instrumental: tremolo strings, solo cello, sub kick. String stab at 2.4, one string hit per light from 6.4, silence with heartbeat at 9.0, muffled thud at 10.6, cello and full strings at 11.4, cello chord from 13.5. Music stays at full level to 14.5; the last note still rings at 15.0.

AVOID | Any count but nine, a sword near her body, a monster, streaming tears, red flicker. The covering move shown any earlier, props vanishing from hands, camera close to legs or under skirts, a different place before the end, flat backgrounds after 0.5s, a frozen picture right after the cover, anyone fading in, crossfades, extra fingers, duplicate people, outfit changes, text, logos, frames, 3D look, strobing.
```

</details>

### MC-060 소드 10 / Ten of Swords

**마지막 삭제**　리오가 빈 편집대에 엎드립니다. 벽에 걸린 옛 포스터가 등 뒤로 접힙니다.

- 인물과 연기　한리오 08 서운함
- 시점 인물 착장　살색
- 렌즈와 구도　40 mm  옆에서 낮게. 바다 위 노란 수평선
- 빛　낮은 해가 만드는 금빛 윤곽과 길게 뻗은 그림자
- 필수 배치　검은 하늘 아래 붉은 겉옷, 등 뒤 포스터에 아래 향한 검 10자루를 5개씩 두 묶음
- 도상 색인　엎드린 채 등에 열 자루의 검을 맞은 인물 / 몸을 덮은 붉은 망토 / 먹구름으로 뒤덮인 검은 하늘 / 지평선 너머로 밝아 오는 노란빛
- 4초 연출　접힌 종이 끝이 들리며 새벽빛이 샘
- 검수 조건　열 자루가 모두 종이 면에 있고 실제 몸과 날 사이 여백이 남음
- 명패　10 / [명패 SVG](frames/svg/ten-of-swords.svg) / [투명 PNG](frames/png/ten-of-swords.png) / 납품 파일 `art/ten-of-swords.webp`
- 15초 영상　밤새 편집하던 리오가 마지막 작업까지 지우고 책상에 엎드립니다. 빨간 소매가 화면을 덮었다 걷히면 낮은 해를 등지고 팔에 기댄 원화로 이어집니다. 시작 단색은 [#0B0B14](video/start/ten-of-swords.png)입니다.

<details><summary>MC-060 영상 프롬프트 05 / 9:16 / 15초</summary>

```text
15-second vertical 9:16 hand-drawn Japanese 2D anime film, the last block of the timeline, cut like a music video. One clear action per shot, close and wide alternating. No plain cuts: change shots on the beat with whip pans, match cuts, spins or zoom-throughs. From the first character shot to the last, use the same soft painterly shading, light and colour as the end frame. First image: flat #0B0B14, no person, 0.0s only. Character images: face and hair reference only, never shown as frames. Approved key art: END frame only.

CHARACTER | adult woman, same outfit throughout, plain even teeth
- Rio, 25: honey-blonde curly twin tails, black ribbons, violet eyes. Red knit varsity cardigan with cream stripes and buttons, cream mid-calf pleated skirt, black choker with a silver star pendant, red high-top canvas sneakers with cream laces, sheer nude-tone tights with a soft sheen.

WORLD | An open editing room on a balcony over a bay: dark wall, desk with laptop, red mug, pen cup, headphones and tablet, black chair, railing, city skyline and bridge. It goes from black night to one low orange sun on the horizon. Ten small sword ornaments hang on a black wall panel in two rows of five.

0.0-0.5 Flat black. A row of violet blocks crosses it; one blinks out.
0.5-2.8 The blocks are a timeline mirrored in Rio's violet eyes. One goes dark. She does not react.
2.8-4.8 Reveal hit: she spins her chair round and stands to the balcony rail, red cardigan and cream skirt flying in the night wind, the whole lit city below. Full figure. Hold.
4.8-6.8 City lights go off behind her, one block per beat, as her finger comes down on the desk, again, again. With each, one small sword on the wall panel loses its gleam.
6.8-8.6 One block left. Its small light on her face: four tiny friends laughing in it. Her lips move with them. She presses. Dark.
8.6-10.8 She does not cry. She puts the mug straight, the pen straight, the headphones straight. Then she has nothing left to straighten. She sits.
10.8-11.6 Her red knit sleeve slides across the lens and covers the whole frame.
11.6-13.6 The sleeve moves off and folds under her other arm on the desk edge; her cheek is sinking onto both, face toward us. The camera drifts out sideways to a level full view of chair and desk. Behind her, at left, a thread of orange opens along the horizon and lays its light on her back. Hair slides off her shoulder; her eyes sink to half; one long breath.
13.6-15.0 Completely still, matching the end frame: Rio at the desk in side view, cheek on folded arms, face to us, violet eyes half open and lowered, lips closed; ten small swords on the wall panel, five and five; laptop and mug; low orange sun at left.

AUDIO | 122 BPM dark electro, instrumental: sidechained bass, ticking hat, cello drone. Bass drop at 2.8, rim shot per light, only the pulse from 8.6, soft rustle at 10.8, warm low strings and full kick at 11.6, piano chord from 13.6. Music stays at full level to 14.5; the last note still rings at 15.0.

AVOID | Any count but ten swords, a sword near her, blood, readable text, a body on the floor. The covering move shown any earlier, props vanishing from hands, camera close to legs or under skirts, a different place before the end, flat backgrounds after 0.5s, a frozen picture right after the cover, anyone fading in, crossfades, extra fingers, duplicate people, outfit changes, text, logos, frames, 3D look, strobing.
```

</details>

### MC-061 소드 페이지 / Page of Swords

**먼저 들은 바람**　해온이 해변에서 검 모양 풍향계를 들어 돌풍의 출처를 찾습니다.

- 인물과 연기　서해온 06 놀람
- 시점 인물 착장　살색
- 렌즈와 구도　28 mm  아래에서 대각선. 머리카락과 구름은 같은 쪽
- 빛　흐린 창의 확산광, 회청색 배경과 코랄색 볼
- 필수 배치　높이 든 검 1자루, 바람에 날리는 머리와 먼 새 떼
- 도상 색인　검을 치켜든 채 사방을 살피는 자세 / 거세게 흩날리는 머리카락과 구름 / 저 멀리 흩어져 날아가는 새들
- 4초 연출　풍향계가 꺾이고 고개가 따라 돌아감
- 검수 조건　날은 하나이고 눈길과 몸이 서로 다른 방향을 향함
- 명패　P / [명패 SVG](frames/svg/page-of-swords.svg) / [투명 PNG](frames/png/page-of-swords.png) / 납품 파일 `art/page-of-swords.webp`
- 15초 영상　해변에서 해온이 바람에 날아가는 검 모양 풍향계를 붙잡으려 달립니다. 모래와 물보라가 화면을 덮었다 걷히면 풍향계를 높이 들고 반대쪽을 바라보는 원화로 이어집니다. 시작 단색은 [#A9B8D6](video/start/page-of-swords.png)입니다.

<details><summary>MC-061 영상 프롬프트 05 / 9:16 / 15초</summary>

```text
15-second vertical 9:16 hand-drawn Japanese 2D anime film, a fresh-wind chase, cut like a music video. One clear action per shot, close and wide alternating. No plain cuts: change shots on the beat with whip pans, match cuts, spins or zoom-throughs. From the first character shot to the last, use the same soft painterly shading, light and colour as the end frame. First image: flat #A9B8D6, no person, 0.0s only. Character images: face and hair reference only, never shown as frames. Approved key art: END frame only.

CHARACTER | adult woman, same outfit throughout, plain even teeth
- Haeon, 26: pink low braids, red ribbons, ahoge, magenta-to-honey eyes. Cream varsity jacket with pink sleeves and striped cuffs worn open over a coral tee, coral crossbody bag, cream shorts, white-and-pink sneakers, sheer nude-tone tights with a soft sheen.

WORLD | A beach under fast grey clouds: wet sand, breaking waves, viaduct, breakwater at right, juice stall above a skate ramp at left, a flock of small birds. Wind always blows toward screen right. One sword-shaped weather vane with a red grip, clear blade and gold arrow.

0.0-0.5 Flat pale grey-blue. White streaks rip left to right.
0.5-2.0 The streaks are blown spray. Haeon's face snaps round through her own loose hair, honey eyes wide, mouth a small o.
2.0-4.0 Reveal hit: the weather vane spins off the stall roof into the sky and she jumps after it, jacket ballooning, both arms up, whole beach below. Hold.
4.0-6.6 She chases it along the surf, sand flying, laughing; it swerves, she swerves; paper scraps and birds race past them both.
6.6-8.8 It dives. She slides on both knees and catches it by the grip. It drags her up again, arrow whirling, pulling her round in a circle like a dance partner.
8.8-10.4 The arrow stops dead, pointing. She stops laughing. She smells the air, wets a finger, turns her head very slowly. Something is coming.
10.4-11.2 A wall of wind hits; sand and spray cover the whole frame.
11.2-13.4 The spray tears off to the right and she is standing in it, feet wide on the wet sand, not moved an inch, right arm shoving the vane high to the upper left, left arm flung low to the right for balance. The camera skids back low to see her whole. Arrow trembling, hair and braids straining toward screen right; her face turns the other way from her arm and her eyes find it, whatever it is.
13.4-15.0 Completely still, matching the end frame: Haeon braced wide, weather vane high in her right hand at upper left, left arm low at right, face and wide eyes to screen right, small round o mouth; clouds and hair streaming right, birds at upper right.

AUDIO | 160 BPM spiccato strings over breakbeat with slap bass, instrumental: string hit at 2.0, bass slides for every swerve, one held high note from 8.8, snare roll into 10.4, full strings and drums at 11.2, bright string chord from 13.4. Music stays at full level to 14.5; the last note still rings at 15.0.

AVOID | A second vane or sword, wind changing direction, a grin at the end, the threat being shown. The covering move shown any earlier, props vanishing from hands, camera close to legs or under skirts, a different place before the end, flat backgrounds after 0.5s, a frozen picture right after the cover, anyone fading in, crossfades, extra fingers, duplicate people, outfit changes, text, logos, frames, 3D look, strobing.
```

</details>

### MC-062 소드 나이트 / Knight of Swords

**생각보다 빠른 말**　세나가 백마 벽화 앞을 질주하며 전할 말을 입안에서 고릅니다.

- 인물과 연기　윤세나 07 결심
- 시점 인물 착장　검정
- 렌즈와 구도　22 mm  바퀴 높이 평행 추적. 말의 몸통과 보드를 정렬
- 빛　맑은 오후의 왼쪽 역광, 살구색 반사광과 청명한 파랑
- 필수 배치　달리는 말 벽화와 치켜든 검 1자루의 그림, 깃털 장식, 흩어지는 새
- 도상 색인　전속력으로 내달리는 말 / 치켜든 검과 휘날리는 깃털 장식 / 흩어져 달아나는 새들과 몰아치는 구름
- 4초 연출　카메라가 속도를 맞춰 벽화와 인물이 한 박자 겹침
- 검수 조건　손에 실제 검이 없고 벽화의 칼끝과 새가 분리됨
- 명패　KN / [명패 SVG](frames/svg/knight-of-swords.svg) / [투명 PNG](frames/png/knight-of-swords.png) / 납품 파일 `art/knight-of-swords.webp`
- 15초 영상　세나가 전할 말을 품고 해안 코트를 전속력으로 달립니다. 꽃 덩굴 그림자가 화면을 덮고 지나가면 흰 말 벽화 앞에서 낮게 코너를 도는 원화로 이어집니다. 시작 단색은 [#3D7BFF](video/start/knight-of-swords.png)입니다.

<details><summary>MC-062 영상 프롬프트 05 / 9:16 / 15초</summary>

```text
15-second vertical 9:16 hand-drawn Japanese 2D anime film, drum-and-bass at full speed, cut like a music video. One clear action per shot, close and wide alternating. No plain cuts: change shots on the beat with whip pans, match cuts, spins or zoom-throughs. From the first character shot to the last, use the same soft painterly shading, light and colour as the end frame. First image: flat #3D7BFF, no person, 0.0s only. Character images: face and hair reference only, never shown as frames. Approved key art: END frame only.

CHARACTER | adult woman, same outfit throughout, plain even teeth
- Sena, 24: lavender bob, one long strand, white bunny pin above a mint pin at her own left temple, blue-to-mint eyes. Cropped red-and-cream track jacket with a white feather emblem on the chest, black athletic shorts with cream trim, red padded gloves, black knee pads, grey running sneakers, sheer black tights.

WORLD | A blue seaside court with a big white painted arrow curling to lower left: railing, sea and beach city at left, curved concrete wall with pink flowers at right. On the wall a blue oval mural of one white horse, one upright sword and four white birds, flat paint. Until 11.4s the mural only flashes by in streaks of white.

0.0-0.5 Flat sky blue. White streaks fire across it, faster and faster.
0.5-2.4 The streaks are lane paint under a red-and-cream board. Sena's eyes over her glove, narrowed, unblinking.
2.4-4.4 Reveal hit: she launches off the top of the slope into open sky, red jacket flattened by wind, the whole bay under her wheels. Hold at the peak.
4.4-6.4 Landing, push, push, push. The camera flies in front of her and cannot get away. Her hair streams; white flashes run along the wall beside her like a galloping horse.
6.4-8.4 She carves wall to rail to wall, glove skimming the floor, each turn lower and quicker, shadow and rider almost one.
8.4-10.6 Close on her face inside the roar: her lips try a sentence, drop it, try another. The wind takes it. She bites her lip. Then she knows. Her eyes lock.
10.6-11.4 She shoots through the thick shade of the flowering wall; dark leaves cover the whole frame.
11.4-13.5 She breaks out of the shade on the same line and the camera lifts high before her. She drops into one last deep carve along the painted arrow, both red fists held out for balance, wheels biting, board slanting to lower left; behind her the painted horse leaps along the wall with its sword and birds. Jacket and hair catch up; her face rises to us.
13.5-15.0 Completely still, matching the end frame: High front view: Sena in a deep crouch on the board, nose to lower left, empty red-gloved fists, eyes on us, lips closed; mural at upper right, white arrow curling below.

AUDIO | 176 BPM drum and bass with guitar, instrumental: rolling break, reese bass. Drop at 2.4, guitar slides on the carves, muffled underwater from 8.6, whoosh at 10.6, loudest drop at 11.4, guitar chord from 13.5. Music stays at full level to 14.5; the last note still rings at 15.0.

AVOID | A real horse or real sword, the painting moving at the end, a carve to the right at the end, speech balloons or letters. The covering move shown any earlier, props vanishing from hands, camera close to legs or under skirts, a different place before the end, flat backgrounds after 0.5s, a frozen picture right after the cover, anyone fading in, crossfades, extra fingers, duplicate people, outfit changes, text, logos, frames, 3D look, strobing.
```

</details>

### MC-063 소드 퀸 / Queen of Swords

**먼저 들어 볼게**　이경이 나비 등받이에서 한 손을 펴 상대에게 발언을 청합니다.

- 인물과 연기　도이경 02 사선
- 시점 인물 착장　커피색
- 렌즈와 구도　65 mm  옆얼굴과 펼친 손 사이 여백. 멀리 새 한 마리
- 빛　흐린 창의 확산광, 회청색 배경과 코랄색 볼
- 필수 배치　한 손의 수직 검 1자루, 다른 손의 열린 손바닥, 나비, 홀로 나는 새
- 도상 색인　곧게 세워 든 검 / 앞으로 내민 다른 한 손 / 옥좌에 새겨진 나비 / 홀로 하늘을 가로지르는 새 한 마리
- 4초 연출　손바닥이 위로 돌아가고 눈썹이 풀림
- 검수 조건　옆얼굴과 한 마리 새가 보이며 소드 킹의 정면 자세와 구별됨
- 명패　Q / [명패 SVG](frames/svg/queen-of-swords.svg) / [투명 PNG](frames/png/queen-of-swords.png) / 납품 파일 `art/queen-of-swords.webp`
- 15초 영상　비 갠 광장에서 이경이 상대의 말을 끊으려 검을 세웠다가 마음을 바꿉니다. 푸른 나비의 날개가 화면을 덮었다 걷히면 손바닥을 내밀고 귀를 기울이는 원화로 이어집니다. 시작 단색은 [#CFC4F7](video/start/queen-of-swords.png)입니다.

<details><summary>MC-063 영상 프롬프트 05 / 9:16 / 15초</summary>

```text
15-second vertical 9:16 hand-drawn Japanese 2D anime film, a duel that becomes a conversation, cut like a music video. One clear action per shot, close and wide alternating. No plain cuts: change shots on the beat with whip pans, match cuts, spins or zoom-throughs. From the first character shot to the last, use the same soft painterly shading, light and colour as the end frame. First image: flat #CFC4F7, no person, 0.0s only. Character images: face and hair reference only, never shown as frames. Approved key art: END frame only.

CHARACTER | adult woman, same outfit throughout, plain even teeth
- Ikyeong, 28: long black hime cut, crimson ribbon on her own left, mole under her own left eye, red eyes. Crimson track jacket with cream sleeve stripes worn open over a cream high-neck top with thin black lines, black choker, dark pleated skirt, black flats, sheer coffee-brown tights, as light as in the end frame in every shot, even in shade.

WORLD | A wet seaside skate plaza under soft grey cloud: a chair built like butterfly wings in violet-blue glass and gold at screen right, ramps, grey sea, viaduct, juice bar. One sword. The person she speaks to is never seen; the left side of the frame belongs to them and stays empty.

0.0-0.5 Flat pale lilac. Two ivory triangles open and shut, twice.
0.5-2.0 The triangles are a small blue butterfly's wings on the edge of a blade. Past it, one red eye in profile, cold.
2.0-4.0 Reveal hit: she draws a circle in the standing water with the sword's point and it rises round her as a ring of drops, jacket and hair turning, full figure. Hold.
4.0-6.6 She walks toward the unseen other, blade low, each step ringing the puddles. Her shadow reaches them first.
6.6-8.8 Words come at her from the left as gusts; her hair jumps with each one. She answers every gust with a small exact turn of the blade.
8.8-10.4 She sits, sword upright before her, and lifts one finger to have the last word. Her lips part. The gust from the left is very weak this time. She hears that. The finger stays in the air.
10.4-11.2 The blue butterfly flies at the lens; its wings cover the whole frame.
11.2-13.4 The wings open and it flutters off to the top of the chair. Her finger is unfolding into an open palm, turning up, her arm travelling out to screen left at shoulder height. The camera settles back, level, to the whole chair and the empty half of the plaza; her left hand eases on the sword's grip, its point resting on the floor, one leg crossed. Her brow smooths; the ribbon falls.
13.4-15.0 Completely still, matching the end frame: Ikyeong seated at right in profile facing left, open palm held out to the empty left side, sword upright, point down, in her left hand, lips barely parted; one blue butterfly on the chair, one gull far off.

AUDIO | 124 BPM electro chamber, instrumental: pizzicato strings, tight 808 kick, finger snaps. Chord at 2.0, pizzicato parries from 6.6, full stop at 10.2, wing flutter at 10.4, strings open wide at 11.2, viola chord from 13.4. Music stays at full level to 14.5; the last note still rings at 15.0.

AVOID | The other person in view, a second sword, gull or butterfly, her facing right, the sword pointed at anyone at the end. The covering move shown any earlier, props vanishing from hands, camera close to legs or under skirts, a different place before the end, flat backgrounds after 0.5s, a frozen picture right after the cover, anyone fading in, crossfades, extra fingers, duplicate people, outfit changes, text, logos, frames, 3D look, strobing.
```

</details>

### MC-064 소드 킹 / King of Swords

**모두에게 같은 선**　이경이 정면을 보고 내일의 운영 원칙을 결정합니다.

- 인물과 연기　도이경 07 결심
- 시점 인물 착장　살색
- 렌즈와 구도　50 mm  눈높이 정중앙. 검을 얼굴 옆에 수직 배치
- 빛　맑은 오후의 왼쪽 역광, 살구색 반사광과 청명한 파랑
- 필수 배치　세운 검 1자루, 나비가 새겨진 의자, 배경의 새 2마리, 다문 입
- 도상 색인　정면을 향해 곧게 세운 검 / 옥좌에 새겨진 나비 문양 / 하늘을 가로지르는 두 마리의 새 / 곧게 다문 입매와 정면을 향한 시선
- 4초 연출　두 새가 양옆으로 갈라지고 정면 시선 유지
- 검수 조건　두 눈 사이를 날이 가리지 않고 새가 정확히 두 마리임
- 명패　K / [명패 SVG](frames/svg/king-of-swords.svg) / [투명 PNG](frames/png/king-of-swords.png) / 납품 파일 `art/king-of-swords.webp`
- 15초 영상　거센 햇빛 아래 이경이 광장의 중심선을 똑바로 걸어와 검을 짚고 자리를 잡습니다. 재킷의 붉은 등판이 화면을 덮었다 돌아서면 정면을 응시하는 소드 왕 원화로 이어집니다. 시작 단색은 [#F4EFE6](video/start/king-of-swords.png)입니다.

<details><summary>MC-064 영상 프롬프트 05 / 9:16 / 15초</summary>

```text
15-second vertical 9:16 hand-drawn Japanese 2D anime film, an iron rule, spoken without words, cut like a music video. One clear action per shot, close and wide alternating. No plain cuts: change shots on the beat with whip pans, match cuts, spins or zoom-throughs. From the first character shot to the last, use the same soft painterly shading, light and colour as the end frame. First image: flat #F4EFE6, no person, 0.0s only. Character images: face and hair reference only, never shown as frames. Approved key art: END frame only.

CHARACTER | adult woman, same outfit throughout, plain even teeth
- Ikyeong, 28: long black hime cut, crimson ribbon on her own left, mole under her own left eye, red eyes. Crimson track jacket with cream sleeve stripes worn open over a cream high-neck top with thin black lines, black choker, dark pleated skirt, black low-heeled pumps, sheer nude-tone tights with a soft sheen.

WORLD | A seaside plaza in clear afternoon sun, always seen dead frontal and symmetrical: bronze openwork chair with a butterfly in its back and a red cushion on the centre line, pink hibiscus and skate ramp at left, sea, viaduct, juice bar with red awning at right. One long sword.

0.0-0.5 Flat ivory. Violet lines draw a perfect grid.
0.5-2.8 The lines are the plaza's paving joints running to one point. At that point, two red eyes, level, dead centre.
2.8-4.8 Reveal hit: gulls explode upward on both sides and she walks straight at us down the centre line, open jacket streaming, sword carried low. Full figure. Hold.
4.8-6.8 Nothing turns her aside. The wind rolls a loose umbrella across her way; the sword moves a hand's width and it spins off behind her. She has not slowed down.
6.8-8.6 She stops one step from the lens. Her face fills it. She looks us over, for a long beat, and something like pity comes and is put back.
8.6-10.8 She shuts her eyes for one beat, opens them, and turns round toward the chair.
10.8-11.6 Her back fills the lens; crimson cloth covers the whole frame.
11.6-13.6 The crimson moves away from us as she walks the last step, turns and sits in one line with the chair's centre. The sword comes down at her side at screen left, point knocking the stone, her right hand sliding up to the grip at head height. The camera has not left the axis, only drifted back. One leg crosses; her left hand settles on the chair arm; ribbon, skirt and two gulls find their places; her brows draw down.
13.6-15.0 Completely still, matching the end frame: Ikyeong frontal in the bronze chair, legs crossed, right hand on the upright sword's grip, pommel up, point on the ground, red eyes on us, lips closed; exactly two gulls at upper left.

AUDIO | 134 BPM industrial march, instrumental: hard kick, low brass synth, anvil. Brass chord at 2.8, anvil on the parry, silence at 8.0, one cloth swing at 10.8, biggest hit as the point lands at 11.6, brass chord from 13.6. Music stays at full level to 14.5; the last note still rings at 15.0.

AVOID | A tilted or side view, a raised sword at the end, a second sword, more than two gulls at the end, a view under the skirt. The covering move shown any earlier, props vanishing from hands, camera close to legs or under skirts, a different place before the end, flat backgrounds after 0.5s, a frozen picture right after the cover, anyone fading in, crossfades, extra fingers, duplicate people, outfit changes, text, logos, frames, 3D look, strobing.
```

</details>

## 완드 / 다시 움직이는 순간

출발봉이 길을 열거나 막는 방향으로 추진력과 부담을 구분합니다. 굵은 나무 몸통과 끝의 새순을 한 단위로 세고 난간은 금속으로 그립니다.

### MC-065 완드 에이스 / Ace of Wands

**처음 잡은 불씨**　세나가 강변 촬영장에 도착해 처음으로 출발봉을 넘겨받습니다.

- 인물과 연기　윤세나 06 놀람
- 시점 인물 착장　검정
- 렌즈와 구도　30 mm  손 아래에서 새순을 올려다봄
- 빛　수면의 청록 반사광, 피부는 모래빛 중간색 유지
- 필수 배치　구름 같은 소매에서 나온 손, 새순 돋은 완드 1개, 강과 먼 성
- 도상 색인　구름 속에서 뻗어 나온 손 / 잎이 돋아나는 지팡이 / 멀리 보이는 성과 강
- 4초 연출　손이 봉을 쥐고 새순이 한 번 휘어짐
- 검수 조건　가지가 갈라져도 밑동이 한 개이며 새순이 배경과 구별됨
- 명패　A / [명패 SVG](frames/svg/ace-of-wands.svg) / [투명 PNG](frames/png/ace-of-wands.png) / 납품 파일 `art/ace-of-wands.webp`
- 15초 영상　꽃 핀 강가 성곽길을 달리던 세나에게 구름 소매의 손이 새순 돋은 나뭇가지를 내밉니다. 구름이 화면을 덮었다 걷히면 함께 가지를 맞잡은 원화로 이어집니다. 시작 단색은 [#FF6B4A](video/start/ace-of-wands.png)입니다.

<details><summary>MC-065 영상 프롬프트 05 / 9:16 / 15초</summary>

```text
15-second vertical 9:16 hand-drawn Japanese 2D anime film, a spark offered and taken, cut like a music video. One clear action per shot, close and wide alternating. No plain cuts: change shots on the beat with whip pans, match cuts, spins or zoom-throughs. From the first character shot to the last, use the same soft painterly shading, light and colour as the end frame. First image: flat #FF6B4A, no person, 0.0s only. Character images: face and hair reference only, never shown as frames. Approved key art: END frame only.

CHARACTER | adult woman, same outfit throughout, plain even teeth
- Sena, 24: lavender bob, one long strand, white bunny pin above a mint pin at her own left temple, blue-to-mint eyes. Lavender zip-up track jacket with white sleeve stripes and a stand collar, white tee, lime-green crossbody strap, navy pleated skirt with white hem stripes, black low-top sneakers with white laces, sheer black tights.

WORLD | A sunlit stone rampart high above a river: pink blossoms, ivy, hydrangeas and hibiscus, an arched stone bridge, a white castle on the hill, terracotta roofs. One rough branch wand with green leaf shoots. One hand in a cloud-puffed white sleeve, its owner never seen.

0.0-0.5 Flat coral. One white diagonal slash zips up.
0.5-2.4 The slash is sunlight through blossom. Sena's blue-violet eye, chin up, unimpressed by everything.
2.4-4.4 Reveal hit: she vaults a gap in the rampart, lavender jacket and one long strand streaming, castle and river far below. Hold in mid-air.
4.4-6.4 She runs the wall, touching each blossom branch; petals spin behind her. She does not look at the view once.
6.4-8.4 At the end of the wall there is no more road. She stops, hands in pockets, and scuffs one shoe. For a moment she only looks tired.
8.4-10.6 Something green nudges into frame from the lower left: a bare branch with one small shoot, held out by a hand in a cloud-white sleeve. She looks at it, behind her, at it again. The shoot uncurls.
10.6-11.4 The white sleeve swells like a cloud and covers the whole frame.
11.4-13.5 The cloud shrinks back to the lower left edge and we are high above her. She is settling down on the parapet, knees together, sneakers finding two small carved pedestals, as her own right hand closes round the branch above the other hand. Leaves open along it with a tremble. The camera drifts up and stops; she tilts her head and looks at us, all the toughness gone from her eyes.
13.5-15.0 Completely still, matching the end frame: High view: Sena seated on the parapet, knees drawn up together, right hand at screen left on the one leafy branch, cloud-sleeved hand lower on it, left hand on her knee, calm eyes on us, lips closed; castle and bridge at upper right, flowers below.

AUDIO | 150 BPM garage-rock big beat, instrumental: fuzz guitar, floor toms, tambourine, claps. Guitar stab at 2.4, drums stop at 8.4 for one plucked string, soft whoosh at 10.6, full band at 11.4, ringing guitar chord from 13.5. Music stays at full level to 14.5; the last note still rings at 15.0.

AVOID | A second branch, a body attached to the sleeve, a third hand on the branch, a view under the skirt. The covering move shown any earlier, props vanishing from hands, camera close to legs or under skirts, a different place before the end, flat backgrounds after 0.5s, a frozen picture right after the cover, anyone fading in, crossfades, extra fingers, duplicate people, outfit changes, text, logos, frames, 3D look, strobing.
```

</details>

### MC-066 완드 2 / Two of Wands

**다음 촬영지**　리오가 방파제 성벽에 서서 손안의 작은 지구본과 수평선을 번갈아 봅니다.

- 인물과 연기　한리오 02 사선
- 시점 인물 착장　맨다리
- 렌즈와 구도　45 mm  등 너머. 오른쪽 바다에 시선 여백
- 빛　맑은 오후의 왼쪽 역광, 살구색 반사광과 청명한 파랑
- 필수 배치　벽에 고정한 완드 1개와 손에 든 1개로 총 2개, 다른 손에 지구본
- 도상 색인　손안의 지구본 / 성벽 위의 조망 / 두 개의 지팡이
- 4초 연출　엄지로 지구본을 반 바퀴 굴림
- 검수 조건　두 완드 중 하나만 벽에 묶이고 남은 손에는 지구본이 있음
- 명패　2 / [명패 SVG](frames/svg/two-of-wands.svg) / [투명 PNG](frames/png/two-of-wands.png) / 납품 파일 `art/two-of-wands.webp`
- 15초 영상　바닷가 방파제에서 리오가 작은 지구본을 돌리며 다음에 갈 곳을 고릅니다. 파도 물보라가 화면을 덮었다 걷히면 먼 바다를 바라보는 뒷모습의 원화로 이어집니다. 시작 단색은 [#1F7BFF](video/start/two-of-wands.png)입니다.

<details><summary>MC-066 영상 프롬프트 05 / 9:16 / 15초</summary>

```text
15-second vertical 9:16 hand-drawn Japanese 2D anime film, a surf-rock horizon, cut like a music video. One clear action per shot, close and wide alternating. No plain cuts: change shots on the beat with whip pans, match cuts, spins or zoom-throughs. From the first character shot to the last, use the same soft painterly shading, light and colour as the end frame. First image: flat #1F7BFF, no person, 0.0s only. Character images: face and hair reference only, never shown as frames. Approved key art: END frame only.

CHARACTER | adult woman, same outfit throughout, plain even teeth
- Rio, 25: honey-blonde curly twin tails, black ribbons, violet eyes. White off-shoulder short-sleeve tee with a magenta mark on the back, black shoulder straps, black choker with a silver star pendant, white cuffed shorts, black belt, white sneakers, natural skin-tone legs.

WORLD | A seaside road in bright sun: waist-high concrete seawall, tetrapods and breaking waves, city along the bay, juice stand and elevated train at left. One small globe on a gold stand; two identical dark-red wands with gold star heads, one in Rio's hand, one clamped upright to the wall.

0.0-0.5 Flat cerulean. A thin apricot line snaps across and tilts.
0.5-2.0 The line is the horizon, seen through a small glass-blue globe. Behind the globe, a huge violet eye, delighted.
2.0-4.0 Reveal hit: she spins on the seawall walk with the star wand flung out, gold star drawing a ring of sunlight, sea bursting white behind her. Full figure. Hold.
4.0-6.6 She spins the globe and stabs a finger on it: there! Her face falls: she is already there. She spins it again.
6.6-8.8 Pure play, one beat each: the star wand is a telescope, a microphone, a ship's wheel. The train answers with a long horn far off and she waves at it.
8.8-10.4 The horn fades. She follows the train with her eyes until it is gone along the coast. The globe in her hand suddenly looks very small. She turns toward the open sea.
10.4-11.2 A great wave breaks on the wall; white spray covers the whole frame.
11.2-13.4 The spray drops away and we are behind her at eye level as she leans on the seawall, one foot sliding back onto its toe, left of centre. The camera eases back and left until wall, sea and city are all in view. She stands the star wand on top of the wall with one hand and lifts the globe on the open palm of the other; her face turns in profile to the right, the grin going quiet. Twin tails stream and fall.
13.4-15.0 Completely still, matching the end frame: Rio from behind at three-quarter angle, leaning on the seawall, profile to the right, lips softly closed, globe raised on one palm, star wand upright on the wall; a second identical wand clamped to the wall at lower right; waves and city beyond.

AUDIO | 160 BPM surf-rock breakbeat, instrumental: twangy reverb guitar, driving bass, bongos. Guitar stab at 2.0, a lick per pose, drums thin to bongos from 8.8, wave crash at 10.4, full band at 11.2, open guitar chord from 13.4. Music stays at full level to 14.5; the last note still rings at 15.0.

AVOID | A third wand, globe and wand in one hand, her facing us at the end, the camera lingering on her back or hips. The covering move shown any earlier, props vanishing from hands, camera close to legs or under skirts, a different place before the end, flat backgrounds after 0.5s, a frozen picture right after the cover, anyone fading in, crossfades, extra fingers, duplicate people, outfit changes, text, logos, frames, 3D look, strobing.
```

</details>

### MC-067 완드 3 / Three of Wands

**먼저 보낸 영상**　세나가 지원 영상을 보낸 뒤 항구에서 답장을 기다립니다.

- 인물과 연기　윤세나 03 측면
- 시점 인물 착장　커피색
- 렌즈와 구도　55 mm  등을 크게 두고 세로 틈 사이에 배 배치
- 빛　수면의 청록 반사광, 피부는 모래빛 중간색 유지
- 필수 배치　총 3개 중 1개에 기대고 좌우 바깥 2개는 고정, 먼 배 2척
- 도상 색인　돌아선 채 바다를 보는 뒷모습 / 세 개의 지팡이 중 기대어 선 하나 / 먼바다를 지나는 배들
- 4초 연출　배가 봉 사이를 지나며 어깨가 내려감
- 검수 조건　인물이 기댄 완드와 독립한 두 완드의 밑동이 모두 보임
- 명패　3 / [명패 SVG](frames/svg/three-of-wands.svg) / [투명 PNG](frames/png/three-of-wands.png) / 납품 파일 `art/three-of-wands.webp`
- 15초 영상　메시지를 보낸 세나가 해 좋은 바닷가에서 답을 기다리며 안절부절못합니다. 지나가는 기둥의 꽃 덩굴이 화면을 덮었다 걷히면 휴대폰 너머 바다를 바라보는 원화로 이어집니다. 시작 단색은 [#12B5A6](video/start/three-of-wands.png)입니다.

<details><summary>MC-067 영상 프롬프트 05 / 9:16 / 15초</summary>

```text
15-second vertical 9:16 hand-drawn Japanese 2D anime film, waiting with a steady pulse, cut like a music video. One clear action per shot, close and wide alternating. No plain cuts: change shots on the beat with whip pans, match cuts, spins or zoom-throughs. From the first character shot to the last, use the same soft painterly shading, light and colour as the end frame. First image: flat #12B5A6, no person, 0.0s only. Character images: face and hair reference only, never shown as frames. Approved key art: END frame only.

CHARACTER | adult woman, same outfit throughout, plain even teeth
- Sena, 24: lavender bob, one long strand, white bunny pin above a mint pin at her own left temple, blue-to-mint eyes. Oversized navy hoodie with lavender piping, cream hood and mint drawstrings, beige cargo shorts with a lavender strap, black knee pads and elbow pads, white-and-purple high-top sneakers, sheer coffee-brown tights, as light as in the end frame in every shot, even in shade.

WORLD | A seaside skate park under tall white clouds: curved concrete ramps, railing, teal sea with exactly two far ships, juice bar, elevated train. Three upright wooden poles with gold ball caps and brass bases, wound with coral hibiscus. One lavender phone.

0.0-0.5 Flat teal. One white ripple ring spreads.
0.5-2.8 The ripple is light on a dark phone screen. Sena's thumb hangs over it, her eyes reflected, not blinking. She taps.
2.8-4.8 Reveal hit: she kicks off down the ramp on her board at the same instant, hoodie and hair flying, phone clenched to her chest, sea and clouds opening behind her. Hold.
4.8-6.8 She skates to make time pass: round a flowered pole, look at the phone; up the ramp, look at the phone. Nothing.
6.8-8.6 Shadows of the poles swing over the ground like clock hands. She sits. Stands. Sits. Ties a lace that is already tied.
8.6-10.8 She sits down on the lip of the ramp, the board put away out of view, both hands round the phone. Its light comes on and her whole face opens. It goes dark again. She breathes out through her nose and almost laughs.
10.8-11.6 The camera slides behind a flowered pole; hibiscus and leaves cover the whole frame.
11.6-13.6 It slides out on the far side and goes on drifting back, level, to an exact side view: the pole stands behind her, another at far left, another near us at right. She has not moved from the spot, knees together. Her head comes up from the phone; her eyes go over the top of it and out, past the two ships, to the line of the sea. Wind lifts her hood strings; her shoulders drop.
13.6-15.0 Completely still, matching the end frame: Sena seated in profile facing left on the ramp's lip, phone in both hands at her chest, eyes on the far sea, lips closed; exactly three flowered poles and two far ships.

AUDIO | 122 BPM city-pop house, instrumental: dry kick, rim clicks, fretless bass, electric piano, muted horn. Piano stab at 2.8, rim like a clock from 6.8, two-note buzz near 9.6, swish at 10.8, warm full chords at 11.6, horn note from 13.6. Music stays at full level to 14.5; the last note still rings at 15.0.

AVOID | A fourth pole, a third ship, a pole in her hands, readable phone text, her facing us at the end. The covering move shown any earlier, props vanishing from hands, camera close to legs or under skirts, a different place before the end, flat backgrounds after 0.5s, a frozen picture right after the cover, anyone fading in, crossfades, extra fingers, duplicate people, outfit changes, text, logos, frames, 3D look, strobing.
```

</details>

### MC-068 완드 4 / Four of Wands

**돌아올 문**　해온과 이경이 파크 입구에 꽃을 걸어 두고 세나를 맞습니다.

- 인물과 연기　서해온 05 웃음 / 도이경 05 웃음
- 시점 인물 착장　커피색
- 렌즈와 구도　26 mm  문 안에서 바깥을 봄. 뒤로 주택
- 빛　맑은 오후의 왼쪽 역광, 살구색 반사광과 청명한 파랑
- 필수 배치　완드 좌우 각 2개로 총 4개, 잇는 꽃줄, 두 사람 손에 꽃다발 하나씩
- 도상 색인　네 개의 지팡이가 이루는 문 / 기둥 사이에 걸린 꽃 장식 / 꽃다발을 든 두 사람과 저 멀리 저택
- 4초 연출　꽃줄 아래로 둘이 동시에 손을 듦
- 검수 조건　네 기둥 사이 통로가 열려 있고 꽃다발 줄기는 완드보다 짧음
- 명패　4 / [명패 SVG](frames/svg/four-of-wands.svg) / [투명 PNG](frames/png/four-of-wands.png) / 납품 파일 `art/four-of-wands.webp`
- 15초 영상　축제 준비가 한창인 바닷가 문 앞에서 해온이 웃음을 참는 이경을 기어이 웃게 만듭니다. 꽃다발이 화면을 덮었다 걷히면 활짝 팔을 벌려 맞이하는 원화로 이어집니다. 시작 단색은 [#FF7F6E](video/start/four-of-wands.png)입니다.

<details><summary>MC-068 영상 프롬프트 05 / 9:16 / 15초</summary>

```text
15-second vertical 9:16 hand-drawn Japanese 2D anime film, a ska-punk welcome, cut like a music video. One clear action per shot, close and wide alternating. No plain cuts: change shots on the beat with whip pans, match cuts, spins or zoom-throughs. From the first character shot to the last, use the same soft painterly shading, light and colour as the end frame. First image: flat #FF7F6E, no person, 0.0s only. Character images: face and hair reference only, never shown as frames. Approved key art: END frame only.

CHARACTERS | adult women, same outfit throughout, plain even teeth
- Haeon, 26: pink low braids, red ribbons, ahoge, magenta-to-honey eyes. Pink-sleeved cream varsity jacket, coral top, cream cuffed shorts, coral-red crossbody bag, pink-and-white sneakers, red bows on her braid ends, sheer coffee-brown tights, as light as in the end frame in every shot, even in shade.
- Ikyeong, 28: long black hime cut, crimson ribbon on her own left, mole under her own left eye, red eyes. Crimson track jacket with white sleeve stripes, pale grey high-neck top, black choker, black pleated skirt, black low-heeled pumps with small bows, natural skin-tone legs.

WORLD | A seaside terrace at low warm sun, seen through open glass doors: exactly four wooden posts with gold ball caps, one flower garland swagged across them with a coral bow on each, sea, elevated train, juice stand at right. Two bouquets: Haeon's peach and coral roses, Ikyeong's red roses and white lilies.

0.0-0.5 Flat coral. Yellow dots pulse once.
0.5-2.0 The dots are petals tossed at the sun. Haeon's face bursts up through them, already laughing.
2.0-4.0 Reveal hit: she leaps to hook the last bow of the garland on its post, the whole rope of flowers bouncing open across the sky. Full figure. Hold.
4.0-6.6 Cut on the beat: Ikyeong at the other end, arms folded round her bouquet, being very serious about it. One cheek twitches.
6.6-8.8 Haeon puts a rose behind her own ear, behind a post's ear, behind Ikyeong's. Ikyeong's cheek puffs. She looks at the ceiling, the floor, the sea.
8.8-10.4 Silence between them. Haeon does nothing at all, only looks. That does it: Ikyeong snorts, then throws her head back and laughs. Haeon is so proud she hops.
10.4-11.2 They hear us at the door; both bouquets are thrust at the lens, roses covering the whole frame.
11.2-13.4 The flowers part to left and right and are hugged back to two chests. We are just inside the glass doors and the camera rolls back one last step as the two lean in from either side, Haeon left, Ikyeong right, inner arms swinging out to the middle, palms up, still laughing. The garland sways above, ribbons fly, the sunlit way between them is open.
13.4-15.0 Completely still, matching the end frame: Haeon at screen left and Ikyeong at screen right leaning toward the centre, laughing, eyes on us, each hugging a bouquet with the outer arm, inner palm open toward the middle; four posts, one garland, glass doors at both edges.

AUDIO | 164 BPM ska-punk, instrumental: upstroke guitar, walking bass, trumpets, trombone, fast snare. Trumpet rip at 2.0, trombone for Ikyeong, full stop at 8.8 until she laughs, snare fill at 10.4, whole band at 11.2, brass chord from 13.4. Music stays at full level to 14.5; the last note still rings at 15.0.

AVOID | A fifth post, a third person, swapped sides, a hand thrown overhead at the end. The covering move shown any earlier, props vanishing from hands, camera close to legs or under skirts, a different place before the end, flat backgrounds after 0.5s, a frozen picture right after the cover, anyone fading in, crossfades, extra fingers, duplicate people, outfit changes, text, logos, frames, 3D look, strobing.
```

</details>

### MC-069 완드 5 / Five of Wands

**서로 다른 출발선**　네 친구가 제각각 코스를 그리며 꽂혀 있던 기준봉에 각자의 봉을 댑니다.

- 인물과 연기　윤세나 07 결심 / 한리오 07 결심 / 도이경 04 대표 표정 / 서해온 04 대표 표정
- 시점 인물 착장　커피색
- 렌즈와 구도　24 mm  원 위에서 비스듬히 내려봄. 손잡이는 바깥으로
- 빛　맑은 오후의 왼쪽 역광, 살구색 반사광과 청명한 파랑
- 필수 배치　각자 완드 1개와 고정한 기준봉 1개로 총 5개, 서로 다른 네 자세
- 도상 색인　엇갈려 부딪히는 다섯 개의 지팡이 / 맞붙은 듯 보이는 자세 / 저마다 다른 자세로 선 인물들
- 4초 연출　네 끝이 부딪혔다가 다른 방향으로 튕김
- 검수 조건　다섯 번째 봉은 바닥 소켓에 있고 소유자 없는 손이 생기지 않음
- 명패　5 / [명패 SVG](frames/svg/five-of-wands.svg) / [투명 PNG](frames/png/five-of-wands.png) / 납품 파일 `art/five-of-wands.webp`
- 15초 영상　햇빛이 드는 옥상 코트에 네 친구가 서로 다른 동작으로 뛰어드는 영상입니다. 금빛 기준봉 위에서 네 봉이 부딪히는 순간 흰빛이 화면을 덮고, 같은 자리의 기준봉에서 카메라가 물러나며 원화로 이어집니다. 시작 단색은 [#FFC531](video/start/five-of-wands.png)입니다.

- 영상 상태　04 프롬프트로 만든 샘플 1편을 보관 중입니다. **수정 후보**이며 이유는 [영상 검수](video/REVIEW.md#완드-5)에 있습니다. 다시 만들 때 아래 05 프롬프트를 씁니다.

<details><summary>MC-069 영상 프롬프트 05 / 9:16 / 15초</summary>

```text
15-second vertical 9:16 hand-drawn Japanese 2D anime film, designed music video energy. From the first character shot to the last, use the same soft painterly shading, sunlight and colour as the end frame. First image: flat yellow #FFC531, no person, 0.0s only. Character images: face and hair reference only, never shown as frames. Approved key art: END frame only.

CHARACTERS | same outfit throughout, white sports gloves, short baton in her own right hand
- Sena, 24: lavender bob, one long strand, white bunny pin above a mint pin at her own left temple, blue-to-mint eyes. Navy hoodie, cream hood, mint drawstrings, khaki cargo shorts, black knee pads, sheer coffee-brown tights, white sneakers. Green baton.
- Rio, 25: honey-blonde curly twin tails, black ribbons, violet eyes, star choker. White off-shoulder tee with magenta zigzag, black straps, white shorts, black belt, striped white socks, white sneakers. Blue baton.
- Ikyeong, 28: long black hime cut, crimson ribbon on her own left, mole under her left eye, red eyes. Crimson track jacket with cream stripes open over a black top, black choker, black pleated skirt, striped white socks, white sneakers. Red baton.
- Haeon, 26: pink low braids, red ribbons, ahoge. Cream varsity jacket with pink sleeves, both shoulders on, coral top, cream shorts, coral bag, pink-striped white socks, white sneakers. Pink baton.

WORLD | One real place from 0.5s on: a sunlit blue rooftop court with one big white painted circle, a grey railing, blue sea, coastal city and white clouds. Long shadows slide over the floor. Bold yellow, green, blue, red and pink colour slabs cut across this place as graphic wipes and never replace it.

0.0-0.5 Flat yellow. Four coloured wedges stab in from the corners.
0.5-2.6 The wedges fly open like shutters onto the court. Low to the ground, Sena skids in along the white line, one glove on the floor, hoodie and hair whipping, and snaps her eyes up to the lens. Hold.
2.6-4.4 A blue slab wipes. Rio vaults in front of the railing with the sea behind her, spins the baton in a closed fist, lands on tiptoe, laughing.
4.4-6.2 A red slab wipes. Ikyeong walks straight at us through the wind, hair and ribbon streaming. One flick of the wrist stops her baton dead at the lens. A cool sidelong glance.
6.2-8.0 A pink slab wipes. From high above, Haeon slides across the white circle onto her right knee, braids flying, baton up, laughing at us.
8.0-10.2 Music drops to a heartbeat. Four quick eye close-ups: green, blue, red, pink light. Then all four lunge toward the centre at once, seen from above, shadows racing inward.
10.2-11.2 Macro on one round gold post cap, at 46% across and 44% down the frame. Four baton tips slam onto it together. White impact light fills the whole frame once.
11.2-13.6 The white clears with the gold cap in exactly the same screen position. The camera pulls straight up and back to the key art view. Everyone and everything is already there, still moving from the hit: tips just bounced a hand's width off the cap, hair, braids and jackets swinging, Rio and Haeon laughing. They push back in; the tips strike the cap a second time with weight, shoulders absorb it, and all settle into the key art pose.
13.6-15.0 Completely still, matching the end frame: Rio rear left, Ikyeong rear right, Haeon front left on her right knee, Sena front right in a low squat; each left hand on her own left knee or thigh.

AUDIO | 172 BPM drumline breakbeat, instrumental. A new percussion voice for each friend, near silence at 8.0, the loudest hit at 10.8, a second solid hit at 13.0, a ringing chord to 15.0.

AVOID | More than four batons and one post, left-hand or shared batons, open palms on a baton, ball-shaped tips, a baton covering a face, fused or extra fingers, duplicate people, swapped places or colours, outfit changes, empty flat backgrounds after 0.5s, crossfades, leftover white shapes, text, logos, frames, 3D look, upskirt or lingering body angles, strobing.
```

</details>

### MC-070 완드 6 / Six of Wands

**축하를 받는 쪽**　세나가 말 그림 보드에 올라 관중 대신 뒤따라오는 친구들을 봅니다.

- 인물과 연기　윤세나 05 웃음 / 한리오 05 웃음 / 서해온 05 웃음 / 도이경 04 대표 표정
- 시점 인물 착장　커피색
- 렌즈와 구도　30 mm  후진 추적. 인물을 상단 중앙에 둠
- 빛　맑은 오후의 왼쪽 역광, 살구색 반사광과 청명한 파랑
- 필수 배치　머리와 주봉에 월계관 각 1개, 세나의 완드 1개와 길가 5개로 총 6개
- 도상 색인　월계관을 쓴 기수 / 지팡이를 감은 또 하나의 월계관 / 뒤따르는 이들의 걸음
- 4초 연출　세나가 뒤를 돌아보고 셋이 보폭을 맞춤
- 검수 조건　월계관 두 개가 따로 보이고 친구 손에 여분의 봉이 없음
- 명패　6 / [명패 SVG](frames/svg/six-of-wands.svg) / [투명 PNG](frames/png/six-of-wands.png) / 납품 파일 `art/six-of-wands.webp`
- 15초 영상　대회를 마친 세나가 월계관 봉을 들고 보드를 달리자 친구들이 하나씩 뛰어듭니다. 흩날리는 금빛 색종이가 화면을 덮었다 걷히면 함께 환호하는 원화로 이어집니다. 시작 단색은 [#FFC83D](video/start/six-of-wands.png)입니다.

<details><summary>MC-070 영상 프롬프트 05 / 9:16 / 15초</summary>

```text
15-second vertical 9:16 hand-drawn Japanese 2D anime film, a brass-band victory, cut like a music video. No plain cuts: change shots on the beat with whip pans, match cuts, spins or zoom-throughs. Soft painterly shading, light and colour of the end frame throughout. First image: flat #FFC83D, no person, 0.0s only. Character images: face and hair reference only, never shown as frames. Approved key art: END frame only.

CHARACTERS | adult women, same outfit throughout, plain even teeth
- Sena, 24: lavender bob, one long strand, white bunny pin above a mint pin at her own left temple. Royal-blue and cream varsity jacket with a gold horse-and-laurel emblem, white V-neck top, orange track shorts, navy fingerless gloves, black-and-white knee pads, white high-top sneakers, gold laurel wreath on her head, sheer coffee-brown tights, as light as in the end frame in every shot, even in shade.
- Rio, 25: honey-blonde curly twin tails, black ribbons, violet eyes. White track jacket with magenta chevron panels worn open over a white top, black choker with a star pendant.
- Haeon, 26: pink low braids, red ribbons, ahoge, magenta-to-honey eyes. Pink-sleeved cream varsity jacket, coral top, cream long trousers, white sneakers.
- Ikyeong, 28: long black hime cut, crimson ribbon on her own left, mole under her own left eye, red eyes. Crimson track jacket with cream stripes over a cream top, short dark skirt, natural skin-tone legs.

WORLD | A seaside skate court at the end of a contest, bright sun: white painted ring on the ground, exactly five gold bollards with blue caps, yellow chevrons, railing, sea, hydrangeas. One gold sceptre topped with a laurel wreath, only in Sena's hands.

0.0-0.5 Flat gold. Two coral rings spread out.
0.5-2.0 The ring is a laurel wreath coming down over the sun and on to lavender hair. Sena peers up from under it; slowly, disbelief turns into a grin.
2.0-4.0 Reveal hit: she drops in from the top of the ramp with the sceptre high, gold confetti exploding round her, jacket and hair streaming, the whole bay below. Hold in mid-air.
4.0-6.6 She lands and carves the white ring, and Rio comes running alongside, framing her with both hands, shouting.
6.6-8.8 Haeon jumps the railing with both fists up; Ikyeong walks in, claps exactly twice, and then cannot stop clapping. The three close round the board.
8.8-10.4 Sena stops in the middle. Sound drops away. She looks at each face in turn, Rio, Haeon, Ikyeong, and her chin shakes. Nobody tells her to hurry.
10.4-11.2 They all throw the confetti; gold paper covers the whole frame.
11.2-13.4 The gold falls past and is swept away at the edges, and we are high above them, camera still rising on a crane. Sena on her board at the centre thrusts the sceptre up toward us, left fist at her chest; the others press in tight, Rio behind at left punching the air, Haeon dropping to her knees at lower left, Ikyeong crouching at right with both hands at her cheeks and one eye shut. Hair bounces, shoulders knock, laughter lands.
13.4-15.0 Completely still, matching the end frame: High view: Sena front centre on the board, sceptre raised to us in her right hand, laughing; Rio rear left, Haeon kneeling lower left, Ikyeong rear right, all empty-handed, all eyes up; five bollards, three left, two right.

AUDIO | 138 BPM brass band, instrumental: sousaphone, snare drumline, trumpets, crashes. Fanfare at 2.0, rimshot per friend, band drops to one soft horn at 8.8, snare roll into 10.4, full band at 11.2, brass chord from 13.4. Music stays at full level to 14.5.

AVOID | A sceptre in a friend's hand, a second one, a sixth bollard, a fifth person, confetti left in the last image. The covering move shown any earlier, props vanishing from hands, camera close to legs or under skirts, a different place before the end, flat backgrounds after 0.5s, a frozen picture right after the cover, anyone fading in, crossfades, extra fingers, duplicate people, outfit changes, text, logos, frames, 3D look, strobing.
```

</details>

### MC-071 완드 7 / Seven of Wands

**지켜야 할 자리**　이경이 코스 꼭대기에서 아래로 쏠린 연습용 봉을 받아 냅니다.

- 인물과 연기　도이경 07 결심
- 시점 인물 착장　검정
- 렌즈와 구도　20 mm  아래에서 위로. 여섯 봉 끝을 부채꼴 배치
- 빛　맑은 오후의 왼쪽 역광, 살구색 반사광과 청명한 파랑
- 필수 배치　위쪽에서 내민 완드 1개와 아래 좌우 3개씩 총 7개, 짝이 다른 운동화
- 도상 색인　높은 자리에 선 채 지팡이를 내려찌르는 자세 / 아래에서 솟아오르는 여섯 개의 지팡이 / 짝이 맞지 않는 신발
- 4초 연출　내려온 봉이 여섯 봉 끝의 진행을 막음
- 검수 조건　위아래 힘의 방향이 반대이고 신발 두 짝의 색이 다름
- 명패　7 / [명패 SVG](frames/svg/seven-of-wands.svg) / [투명 PNG](frames/png/seven-of-wands.png) / 납품 파일 `art/seven-of-wands.webp`
- 15초 영상　바닷가 스케이트 코스를 혼자 지키는 이경이 화면 밖에서 들어오는 봉을 무심하게 쳐내는 액션 영상입니다. 운동화 밑창이 렌즈를 밟아 화면을 덮고, 그 발이 원화 속 자리에 내려서며 여섯 봉을 막아선 자세로 이어집니다. 시작 단색은 [#14141C](video/start/seven-of-wands.png)입니다.
- 영상 상태　샘플 1편을 보관 중입니다. **수정 후보**이며 이유는 [영상 검수](video/REVIEW.md#완드-7)에 있습니다. 다시 만들 때 아래 보완한 프롬프트를 씁니다.

<details><summary>MC-071 영상 프롬프트 05 / 9:16 / 15초</summary>

```text
15-second vertical 9:16 hand-drawn Japanese 2D anime film, stylish action cut like a music video. From the first character shot to the last, use the same soft painterly shading, sunlight and colour as the end frame. First image: flat near-black #14141C, no person, 0.0s only. Character image: face and hair reference only, never shown as a frame. Approved key art: END frame only.

CHARACTER | same outfit throughout
- Ikyeong, adult woman, 28: long black hime cut with straight bangs, crimson ribbon on her own left side, mole under her own left eye, red eyes. Crimson track jacket with cream sleeve stripes worn open, black mock-neck top, black pleated skirt, sheer black tights with skin showing through. One white sneaker on her own right foot, one coral-red sneaker on her own left foot.

PROP | Her weapon is one polished steel bar with a red grip cap. Rival bars look the same and are pushed in from outside the frame.
WORLD | One real place from 0.5s on: a sunlit seaside skatepark, pale concrete ramp, red rails, blue sea and hillside city at left, elevated train and red-awning juice stand at right, huge blue sky. Black and coral diagonal slabs cut across it as wipes and never replace it.

0.0-0.5 Flat near-black. One thin white diagonal line slices the frame in two.
0.5-2.4 The black splits open along the line into blazing daylight. Extreme close-up: wind lifts black hair off one red eye, which slides to the lens. Her mouth stays shut.
2.4-4.4 Reveal hit: wide low side view. She stands alone on the lip of the ramp against the sky, jacket and ribbon streaming, rolls the steel bar once round her wrist and stops it dead under her arm. Hold.
4.4-6.2 A rival bar shoots in from the left edge. She leans back a hand's width, it passes her cheek, and she knocks it out of frame with one lazy backhand. Sparks fly low, clear of her face. One held pose.
6.2-8.4 Two more from the right. Waist-up, level camera: she turns once, hair and jacket drawing a full circle, and parries both at arm's length on one beat. The bars never touch her. The force pushes her back a step along the ramp, farther from us; she stays upright.
8.4-10.4 Quiet beat. Close on her face: one strand across her lips, a tiny smirk she swallows. Her grip closes on the bar, hand over hand. The scrape of many bars off screen; her eyes harden.
10.4-11.2 She steps at us. The sole of her white sneaker comes straight down over the lens and covers the whole frame. First time a sole is seen.
11.2-13.5 The foot lifts off and plants at lower screen left, exactly where it stands in the key art. In the same motion her red sneaker plants wide at lower right and she drives her bar up overhead in both hands. Six rival bars are already there, three from lower left and three from lower right, all jolting to a stop around her waist as her stance locks. Dust kicks, hair and ribbon whip past and swing back, the jacket settles last. The camera rocks back once and is still drifting into the key art view until 13.5.
13.5-15.0 Completely still, matching the end frame: full body, wide stance, both hands on her raised bar, brows drawn, lips pressed, red eyes on us, six bars held off below. Seven bars in all.

AUDIO | 160 BPM rock breakbeat, instrumental: palm-muted guitar, breakbeat kit, big snare. Power chord at 2.4, metal hits exactly on each parry, guitar drops to one muted string at 8.4, a heavy stomp at 10.8, the loudest clang at 12.2, feedback chord from 13.5, ringing to 15.0 without fading out.

AVOID | A shoe sole or low leg view before 10.4, visible opponents, more than three rival bars before 11.2, any count but seven at the end, her bar pointing down at the end, matching shoes, swapped shoe colours, bars touching her, a bar or sparks over her face, empty flat backgrounds after 0.5s, a frozen picture right after the cover, crossfades, views under the skirt, lingering body angles, extra fingers, outfit changes, text, logos, frames, 3D look, strobing.
```

</details>

### MC-072 완드 8 / Eight of Wands

**소식이 날아든 순간**　세나의 합격 소식이 닿는 순간을 강 위로 날아가는 여덟 줄의 움직임으로 전합니다.

- 인물과 연기　윤세나 시점만 사용, 인물 없음
- 시점 인물 착장　살색
- 렌즈와 구도　35 mm  무인 풍경. 낮은 지평선, 왼쪽 위에서 오른쪽 아래로
- 빛　맑은 오후의 왼쪽 역광, 살구색 반사광과 청명한 파랑
- 필수 배치　잎 달린 완드 8개가 평행하게 비행, 들판과 굽은 강
- 도상 색인　가지런히 날아가는 여덟 개의 지팡이 / 사람 없이 펼쳐진 들판과 강 / 낮게 드리운 지평선
- 4초 연출　옆으로 따라가며 여덟 개가 동시에 화면 안에 머묾
- 검수 조건　사람과 손이 없고 여덟 몸통이 교차하거나 하나로 합쳐지지 않음
- 명패　8 / [명패 SVG](frames/svg/eight-of-wands.svg) / [투명 PNG](frames/png/eight-of-wands.png) / 납품 파일 `art/eight-of-wands.webp`
- 15초 영상　사람 없이 여덟 개의 봉이 두 편대로 구름을 뚫고 노을 속을 질주합니다. 구름이 화면을 덮었다 열리면 강과 돌다리 위를 나란히 나는 원화로 이어집니다. 시작 단색은 [#2D8CFF](video/start/eight-of-wands.png)입니다.

<details><summary>MC-072 영상 프롬프트 05 / 9:16 / 15초</summary>

```text
15-second vertical 9:16 hand-drawn Japanese 2D anime film, pure speed, no people, cut like a music video. One clear action per shot, close and wide alternating. No plain cuts: change shots on the beat with whip pans, match cuts, spins or zoom-throughs. Use the same soft painterly shading, light and colour as the end frame throughout. First image: flat #2D8CFF, 0.0s only. Approved key art: END frame only.

WORLD | One sky above one valley, late day turning to sunset: towering clouds, a winding river, fields, pink blossom trees, stone arch bridge, city and sea. Exactly eight smooth pale wooden wands with two green leaves at each tail, always two flights of four, parallel, never touching.

0.0-0.5 Flat sky blue. Thin white lines flick across.
0.5-2.8 The lines are wind over a pale wooden shaft, two leaves at its tail whipping madly. Beside it another. And another.
2.8-4.8 Reveal hit: eight wands burst up out of the cloud sea into gold light in two flights of four, cloud torn open behind them. The camera hangs with them. Hold.
4.8-6.8 Dive: straight down a wall of cloud, then level over the river, eight reflections racing eight wands, spray rising in two lines.
6.8-8.6 Under the stone bridge, four and four, through the dark of the arches and out; blossom petals are sucked up in their wake.
8.6-10.8 They climb. The noise falls away. At the top, against the low sun, all eight hang weightless for one beat, leaves gone still, wood glowing.
10.8-11.6 They tip over and plunge into a cloud; white mist covers the whole frame.
11.6-13.6 The mist opens and the whole valley is there at sunset. We stay behind on a hillside as the two flights sweep on ahead of us down the same slant, one at upper left, one lower to the right, spacing out evenly, slowing as if the light were thick. A train crosses the bridge; leaves flutter, trees and river settle.
13.6-15.0 Completely still, matching the end frame: Eight parallel wands in the upper sky in two flights of four, slanting from upper left to lower right, leafy ends at upper left, each clearly apart; below, river, blossom trees, arch bridge with a red-and-white train, low sun over the sea at right.

AUDIO | 176 BPM synthwave, instrumental: racing arpeggio, side-chained pads, kick, risers. Drop at 2.8, snare roll over the river, arpeggio alone at 9.2, reverse cymbal into 10.8, widest chords at 11.6, synth chord from 13.6. Music stays at full level to 14.5; the last note still rings at 15.0.

AVOID | Any person, hand or bird, any count but eight, crossed or merging wands, wands touching the ground. The covering move shown any earlier, props vanishing from hands, camera close to legs or under skirts, a different place before the end, flat backgrounds after 0.5s, a frozen picture right after the cover, anyone fading in, crossfades, extra fingers, duplicate people, outfit changes, text, logos, frames, 3D look, strobing.
```

</details>

### MC-073 완드 9 / Nine of Wands

**마지막 시도 전**　세나가 이마에 붕대를 두르고 남은 시도 횟수를 곁눈으로 확인합니다.

- 인물과 연기　윤세나 07 결심
- 시점 인물 착장　검정
- 렌즈와 구도　60 mm  반신. 어깨 뒤로 일정한 간격의 세로선
- 빛　흐린 창의 확산광, 회청색 배경과 코랄색 볼
- 필수 배치　기댄 완드 1개와 뒤에 선 8개로 총 9개, 이마 붕대
- 도상 색인　머리에 붕대를 감은 채 지팡이에 기댄 자세 / 가지런히 늘어선 여덟 개의 지팡이 / 곁눈으로 살피는 시선
- 4초 연출　손아귀를 고쳐 잡고 시선만 옆으로 옮김
- 검수 조건　붕대가 토끼 핀을 덮지 않고 뒤 여덟 개의 끝이 따로 보임
- 명패　9 / [명패 SVG](frames/svg/nine-of-wands.svg) / [투명 PNG](frames/png/nine-of-wands.png) / 납품 파일 `art/nine-of-wands.webp`
- 15초 영상　비 갠 옥상 스케이트장에서 세나가 넘어지고 또 일어나며 마지막 한 번을 준비합니다. 네이비 소매가 화면을 덮었다 내려가면 봉을 쥔 채 주위를 살피는 원화로 이어집니다. 시작 단색은 [#6F8AA6](video/start/nine-of-wands.png)입니다.

<details><summary>MC-073 영상 프롬프트 05 / 9:16 / 15초</summary>

```text
15-second vertical 9:16 hand-drawn Japanese 2D anime film, a boxing-gym last stand, cut like a music video. One clear action per shot, close and wide alternating. No plain cuts: change shots on the beat with whip pans, match cuts, spins or zoom-throughs. From the first character shot to the last, use the same soft painterly shading, light and colour as the end frame. First image: flat #6F8AA6, no person, 0.0s only. Character images: face and hair reference only, never shown as frames. Approved key art: END frame only.

CHARACTER | adult woman, same outfit throughout, plain even teeth
- Sena, 24: lavender bob, one long strand, white bunny pin above a mint pin at her own left temple, blue-to-mint eyes. Oversized navy hoodie with lavender piping, cream hood and mint drawstrings, grey cargo shorts, navy fingerless gloves, white-and-lavender elbow and knee pads, a dark lit band on her left wrist, white forehead bandage with two small faint reddish-brown marks, sheer black tights.

WORLD | A wet rooftop skate park under dark cloud: puddles, curved ramps, railing, grey sea and city at right, juice bar at left. Nine tape-wrapped wooden wands: eight standing upright in one even row behind, one in Sena's hand. The small faint marks on her bandage are old and dry.

0.0-0.5 Flat grey-blue. One coral stripe slides in and stops.
0.5-2.4 The stripe is the last light under the clouds in a puddle. A wheel cuts through it. Sena's eyes under the bandage, not giving up.
2.4-4.4 Reveal hit: she flies off the ramp, wand in her fist, water fanning off the wheels, hoodie spread against the storm sky. Hold in mid-air.
4.4-6.4 The landing goes wrong: we see only the board shoot away, the splash, and then her hand on the wand, pushing herself up. Again: splash, hand, up.
6.4-8.4 Third time. She stands swaying in front of the row of poles and wipes rain from her chin with her sleeve. Her legs want to sit. She does not let them.
8.4-10.6 She winds fresh tape round the wand, tight, pulls it with her teeth, tries her grip. Her breath slows to the beat. Somewhere a door bangs; her eyes jump.
10.6-11.4 She throws up her forearm; navy sleeve covers the whole frame.
11.4-13.5 The arm comes down and locks level across her chest, fist closed, wrist band lit. The camera backs off a little and stops close, at her height: she is sitting low, knees up, right hand sliding to its place on the wand against her shoulder. Behind her the row of eight stands like a fence. Wet hair swings and sticks; her eyes slide off to screen left; her jaw sets.
13.5-15.0 Completely still, matching the end frame: Close half body: Sena seated low, wand against her right shoulder in her right hand at screen left, left forearm across her chest, brows drawn, lips pressed, eyes to the left; eight more wands in a row behind: nine.

AUDIO | 140 BPM boxing-gym beat, instrumental: heavy-bag thud as kick, skipping-rope hats, sub bass. Bass slide at 2.4, thud per fall, only rope and breath from 8.4, cloth snap at 10.6, all drums at 11.4, low bass note from 13.5. Music stays at full level to 14.5; the last note still rings at 15.0.

AVOID | Any count but nine, fresh or running blood, an injury shown, the bandage over her bunny pin, readable digits. The covering move shown any earlier, props vanishing from hands, camera close to legs or under skirts, a different place before the end, flat backgrounds after 0.5s, a frozen picture right after the cover, anyone fading in, crossfades, extra fingers, duplicate people, outfit changes, text, logos, frames, 3D look, strobing.
```

</details>

### MC-074 완드 10 / Ten of Wands

**다 들고 가려다**　리오가 철수 장비를 혼자 옮기느라 주스 바 입구를 지나칩니다.

- 인물과 연기　한리오 08 서운함
- 시점 인물 착장　커피색
- 렌즈와 구도　35 mm  길가 측면. 짐 위로 간판 없는 집을 남김
- 빛　낮은 해가 만드는 금빛 윤곽과 길게 뻗은 그림자
- 필수 배치　완드 10개를 5개씩 두 다발로 묶어 양팔에, 숙인 고개와 먼 집
- 도상 색인　몸을 가릴 만큼 짊어진 열 개의 지팡이 / 고개를 숙인 채 걷는 걸음 / 저 멀리 보이는 집
- 4초 연출　앞 다발이 처지자 무게중심이 앞으로 이동
- 검수 조건　열 개의 끝이 보이고 두 묶음이 몸통 일부를 가리되 고개 방향은 읽힘
- 명패　10 / [명패 SVG](frames/svg/ten-of-wands.svg) / [투명 PNG](frames/png/ten-of-wands.png) / 납품 파일 `art/ten-of-wands.webp`
- 15초 영상　리오가 도움을 마다하고 열 개의 나무 막대를 혼자 나르며 언덕길을 오릅니다. 붉은 파라솔 천막이 화면을 덮었다 지나가면 무게에 고개를 숙인 원화로 이어집니다. 시작 단색은 [#F2A93B](video/start/ten-of-wands.png)입니다.

<details><summary>MC-074 영상 프롬프트 05 / 9:16 / 15초</summary>

```text
15-second vertical 9:16 hand-drawn Japanese 2D anime film, a blues-rock overload, cut like a music video. One clear action per shot, close and wide alternating. No plain cuts: change shots on the beat with whip pans, match cuts, spins or zoom-throughs. From the first character shot to the last, use the same soft painterly shading, light and colour as the end frame. First image: flat #F2A93B, no person, 0.0s only. Character images: face and hair reference only, never shown as frames. Approved key art: END frame only.

CHARACTER | adult woman, same outfit throughout, plain even teeth
- Rio, 25: honey-blonde curly twin tails, black ribbons, violet eyes. White short-sleeve tee under red-brown short overalls with a front zip, metal strap buckles and a belt, black choker with a silver star pendant, black ribbons on her twin tails, sheer coffee-brown tights, as light as in the end frame in every shot, even in shade.

WORLD | A hillside cafe terrace in strong sun: stone paving with leaf shadow, red-checked table, wicker chairs, striped awning, pink hydrangeas, terracotta roof, sea far below. Ten wooden poles in two rope-tied bundles of five, one red-painted end in each. Rio is framed from the thighs up throughout.

0.0-0.5 Flat honey gold. Long navy stripes slide across.
0.5-2.8 The stripes are shadows of poles. Between them Rio's face, a rope end in her teeth, eyes shining: easy.
2.8-4.8 Reveal hit: she heaves both bundles up into her arms and turns in the sun, curls flying, petals scattering off the table, smile far too bright. Hold.
4.8-6.8 She climbs the terrace with a swagger, almost dancing. A lavender-sleeved hand reaches in to help; she swings past it. A crimson sleeve; past it. A pink one; past it.
6.8-8.6 The same steps go on and on. Her rhythm slips behind the beat. One bundle slides; she hitches it with her knee and laughs, alone.
8.6-10.8 She stops where nobody can see. First the smile goes. Then the shoulders. A drop of sweat falls on the stone. She looks at the next step, and takes a breath, and walks.
10.8-11.6 She passes under the striped awning; red-and-white cloth sweeps across and covers the whole frame.
11.6-13.6 The awning slides off the top of the frame and we are above and in front of her, the camera backing away at her pace. One step, one more, slower; the bundles sink against her chest, the one at screen left a little higher; her head bows under them, curls tumbling forward, a small tired breath leaving her lips. The last step lands and she stops.
13.6-15.0 Completely still, matching the end frame: High front view to just above the knees: Rio bent forward, head bowed, eyes half closed and lowered, lips parted, hugging two bundles of five poles; ten top ends in view, one red in each; table at left, hydrangeas at right.

AUDIO | 126 BPM blues-rock, instrumental: tuba on every beat, kick, tambourine, slide guitar, ukulele. Slide hit at 2.8, cut-off guitar lick per refused hand, tuba alone from 8.6, cloth swish at 10.8, full stomp at 11.6, unresolved slide chord from 13.6. Music stays at full level to 14.5; the last note still rings at 15.0.

AVOID | Any count but ten, loose poles, a third bundle, friends' faces, a view down her neckline, her smiling at the end. The covering move shown any earlier, props vanishing from hands, camera close to legs or under skirts, a different place before the end, flat backgrounds after 0.5s, a frozen picture right after the cover, anyone fading in, crossfades, extra fingers, duplicate people, outfit changes, text, logos, frames, 3D look, strobing.
```

</details>

### MC-075 완드 페이지 / Page of Wands

**처음 맡은 출발 신호**　해온이 모래 코스에 혼자 서서 처음 맡은 신호봉을 살핍니다.

- 인물과 연기　서해온 06 놀람
- 시점 인물 착장　맨다리
- 렌즈와 구도　50 mm  허리 아래에서 위로. 멀리 삼각 모래 언덕
- 빛　맑은 오후의 왼쪽 역광, 살구색 반사광과 청명한 파랑
- 필수 배치　양손에 세운 완드 1개, 도마뱀 자수, 피라미드 모양 언덕
- 도상 색인　도마뱀 무늬가 새겨진 옷 / 두 손으로 살피듯 든 지팡이 / 메마른 사막과 먼 피라미드
- 4초 연출　새순이 흔들리자 눈동자가 위로 따라감
- 검수 조건　양손이 한 봉을 잡고 자수는 머리카락에 숨지 않음
- 명패　P / [명패 SVG](frames/svg/page-of-wands.svg) / [투명 PNG](frames/png/page-of-wands.png) / 납품 파일 `art/page-of-wands.webp`
- 15초 영상　모래 코스의 신호수를 맡은 해온이 켜지지도 않은 신호봉으로 신나게 지휘합니다. 모래바람이 화면을 덮었다 걷히면 붉게 켜진 봉을 놀라 올려다보는 원화로 이어집니다. 시작 단색은 [#F4C27A](video/start/page-of-wands.png)입니다.

<details><summary>MC-075 영상 프롬프트 05 / 9:16 / 15초</summary>

```text
15-second vertical 9:16 hand-drawn Japanese 2D anime film, an afro-house first day at work, cut like a music video. One clear action per shot, close and wide alternating. No plain cuts: change shots on the beat with whip pans, match cuts, spins or zoom-throughs. From the first character shot to the last, use the same soft painterly shading, light and colour as the end frame. First image: flat #F4C27A, no person, 0.0s only. Character images: face and hair reference only, never shown as frames. Approved key art: END frame only.

CHARACTER | adult woman, same outfit throughout, plain even teeth
- Haeon, 26: pink low braids, red ribbons, ahoge, magenta-to-honey eyes. Pink-sleeved cream varsity jacket with a small coral-red lizard embroidered on the left chest, coral top, cream cuffed shorts, pink-and-white sneakers, red bows on her braid ends, natural skin-tone legs.

WORLD | A sand course by the sea in clear sun: rippled sand, pyramid-shaped hill at left, exactly two striped cones, two yellow-striped ramps, rope fence, juice stand and elevated train at right. One signal baton: black handle, wrist strap, clear tube, unlit until 11.4s.

0.0-0.5 Flat sand colour. One coral triangle turns a quarter.
0.5-2.4 The triangle is the sandy hill, upside down: we are looking from between Haeon's braids as she bends over, waves at us, beaming.
2.4-4.4 Reveal hit: she springs up off a ramp against the blue sky, baton high, jacket and braids flying, sand glittering off her shoes. Hold at the top.
4.4-6.4 She directs everything: the train, stop. A gull, go. The waves, come in, go out. They obey. She can hardly believe her power.
6.4-8.4 A small coral-red lizard darts across the sand. She gives it the right of way with a deep bow. It looks at her, and goes.
8.4-10.6 Nothing left to direct. The course is empty and enormous. She shakes the baton by her ear, thumps it, squints into the dark tube with one eye, finger resting on the switch. Click?
10.6-11.4 The train's wind throws sand at the lens; gold sand covers the whole frame.
11.4-13.5 The sand drops and red light comes through it. She has jerked the baton up and away from her face in both hands, at screen left, feet jumping apart. The camera slides back, just below her eyes, to her whole figure alone on the sand. The glow runs up the tube and onto her cheek; her mouth goes small and round, her eyes go wide and climb to its tip. Braids swing, strap swings, stop.
13.5-15.0 Completely still, matching the end frame: Haeon full body, feet apart on the sand, both hands on one upright baton glowing steady red at screen left, face turned up to it, wide eyes, small round o mouth; hill at left, two cones, two ramps, juice stand and train at right.

AUDIO | 122 BPM afro-house, instrumental: kick, shekere, congas, clean guitars, organ. Conga slap at 2.4, organ answers per signal, shekere alone from 8.8, sand hiss at 10.6, full band with bright guitars at 11.4, guitar harmonic from 13.5. Music stays at full level to 14.5; the last note still rings at 15.0.

AVOID | A second baton, leaves or flowers on it, a hand off it at the end, braids over the lizard badge on her chest, the glow strobing. The covering move shown any earlier, props vanishing from hands, camera close to legs or under skirts, a different place before the end, flat backgrounds after 0.5s, a frozen picture right after the cover, anyone fading in, crossfades, extra fingers, duplicate people, outfit changes, text, logos, frames, 3D look, strobing.
```

</details>

### MC-076 완드 나이트 / Knight of Wands

**도약 직전**　세나가 치솟은 말 그림 앞에서 보드 앞바퀴를 세웁니다.

- 인물과 연기　윤세나 04 대표 표정
- 시점 인물 착장　커피색
- 렌즈와 구도　18 mm  지면 근접. 상승 대각선과 착지 여백
- 빛　낮은 해가 만드는 금빛 윤곽과 길게 뻗은 그림자
- 필수 배치　앞발 든 말 벽화, 도마뱀 재킷, 붉은 깃털과 짧게 잡은 완드 1개
- 도상 색인　앞발을 치켜든 말 / 도마뱀 무늬 겉옷과 붉은 깃털 장식 / 짧게 쥔 지팡이
- 4초 연출　데크 코가 올라가 말발굽과 한순간 나란해짐
- 검수 조건　말 뒷발은 벽화 바닥에 남고 완드와 깃털이 따로 보임
- 명패　KN / [명패 SVG](frames/svg/knight-of-wands.svg) / [투명 PNG](frames/png/knight-of-wands.png) / 납품 파일 `art/knight-of-wands.webp`
- 15초 영상　파도 같은 콘크리트 그릇을 세나가 말처럼 질주하며 붉은 깃털 봉을 휘두릅니다. 붉은 깃털이 화면을 덮었다 스쳐 가면 흰 말 벽화 앞에서 코너를 도는 원화로 이어집니다. 시작 단색은 [#FF5A3C](video/start/knight-of-wands.png)입니다.

<details><summary>MC-076 영상 프롬프트 05 / 9:16 / 15초</summary>

```text
15-second vertical 9:16 hand-drawn Japanese 2D anime film, a flamenco-rock charge, cut like a music video. One clear action per shot, close and wide alternating. No plain cuts: change shots on the beat with whip pans, match cuts, spins or zoom-throughs. From the first character shot to the last, use the same soft painterly shading, light and colour as the end frame. First image: flat #FF5A3C, no person, 0.0s only. Character images: face and hair reference only, never shown as frames. Approved key art: END frame only.

CHARACTER | adult woman, same outfit throughout, plain even teeth
- Sena, 24: lavender bob, one long strand, white bunny pin above a mint pin at her own left temple, blue-to-mint eyes. Cropped royal-blue biker jacket with silver zips and a gold lizard embroidered on the right sleeve, cream hoodie with mint drawstrings, khaki cargo shorts, black knee pads, white gloves, chunky white sneakers, sheer coffee-brown tights, as light as in the end frame in every shot, even in shade.

WORLD | A seaside concrete skate bowl in hard sun and leaf shadow: pink flowers on the rim, city and sea at upper left, gold swoosh curves and white chevrons painted on the floor. On the wall a blue disc mural of one rearing white horse, flat paint. One short dark wand with one large red feather. Until 11.6s the mural passes only as a white blur.

0.0-0.5 Flat coral. A white slash rises to the upper right.
0.5-2.8 The slash is the rim of the bowl in glare. Over it come a red feather, then lavender hair, then Sena's eyes, burning, happy.
2.8-4.8 Reveal hit: she rockets out over the rim, board under her, wand thrown back like a rider's arm, blue jacket cracking, city and sea beneath. Hold at the peak.
4.8-6.8 Down the wall, across, up the other wall, her wheels drumming like hooves; dust jumps on every push; the white blur keeps pace along the concrete.
6.8-8.6 She rides straight at us and swerves at the last inch. The wind of it knocks the camera half round. She laughs out loud.
8.6-10.8 On the rim she balances, board half over the drop, everything silent, wind only in the feather. She looks down. She looks at us. One eyebrow: ready? She tips in.
10.8-11.6 She flicks the wand past the lens; the red feather covers the whole frame.
11.6-13.6 The feather streams away to the upper left and she is under it, crouched low, leaning into the bend of the bowl, all four wheels gripping. The camera swings up and diagonal, racing back ahead of her, then slows with her. Behind her at upper right the painted horse rears on its blue disc. Hair and drawstrings catch up; her left fist trails low; her grin turns to us.
13.6-15.0 Completely still, matching the end frame: High diagonal view: Sena crouched on the tilted board in the curve, feathered wand raised in her right hand at screen left, left fist low at right, smiling with teeth, eyes on us; white horse mural at upper right, gold curves on the floor.

AUDIO | 170 BPM flamenco rock, instrumental: nylon guitar rasgueado, cajon, palmas, bass. Stamp and chord at 2.8, cajon gallop, one held silence at 9.4, guitar run into 10.8, everyone in at 11.6, stamped chord from 13.6. Music stays at full level to 14.5; the last note still rings at 15.0.

AVOID | A second wand, a feather on her hood, a real horse, the mural moving, the board's nose lifted at the end. The covering move shown any earlier, props vanishing from hands, camera close to legs or under skirts, a different place before the end, flat backgrounds after 0.5s, a frozen picture right after the cover, anyone fading in, crossfades, extra fingers, duplicate people, outfit changes, text, logos, frames, 3D look, strobing.
```

</details>

### MC-077 완드 퀸 / Queen of Wands

**내 잔도 같이**　해온이 문을 닫고 손님 쪽에 앉아 이번에는 자기 자리를 가리킵니다.

- 인물과 연기　서해온 04 대표 표정
- 시점 인물 착장　살색
- 렌즈와 구도　45 mm  좌석 정면. 발까지 넣고 아래를 비움
- 빛　유리창의 흰 사광, 크림색 벽과 짙은 남색 명암
- 필수 배치　한 손의 완드 1개와 반대 손의 해바라기, 사자 등받이와 검은 고양이
- 도상 색인　해바라기를 든 손 / 사자가 새겨진 옥좌 / 발치에 앉은 검은 고양이
- 4초 연출　꼬리가 발목을 스치자 해온이 옆자리를 봄
- 검수 조건　꽃대와 완드의 굵기가 다르고 검은 고양이가 발밑에 온전히 보임
- 명패　Q / [명패 SVG](frames/svg/queen-of-wands.svg) / [투명 PNG](frames/png/queen-of-wands.png) / 납품 파일 `art/queen-of-wands.webp`
- 15초 영상　햇살 드는 카페에서 해온이 해바라기를 나눠 주고는 처음으로 자기 몫을 챙깁니다. 해바라기 꽃이 화면을 덮었다 물러나면 사자 의자에 앉아 활짝 웃는 원화로 이어집니다. 시작 단색은 [#FFC72C](video/start/queen-of-wands.png)입니다.

<details><summary>MC-077 영상 프롬프트 05 / 9:16 / 15초</summary>

```text
15-second vertical 9:16 hand-drawn Japanese 2D anime film, a French-touch spotlight, cut like a music video. One clear action per shot, close and wide alternating. No plain cuts: change shots on the beat with whip pans, match cuts, spins or zoom-throughs. From the first character shot to the last, use the same soft painterly shading, light and colour as the end frame. First image: flat #FFC72C, no person, 0.0s only. Character images: face and hair reference only, never shown as frames. Approved key art: END frame only.

CHARACTER | adult woman, same outfit throughout, plain even teeth
- Haeon, 26: pink low braids, red ribbons, ahoge, magenta-to-honey eyes. Pink-sleeved cream varsity jacket, coral top, cream cuffed shorts, coral crossbody bag, pink-and-white sneakers, red bows on her braid ends, sheer nude-tone tights with a soft sheen.

WORLD | A bright seaside cafe: tall windows with sea and a lighthouse at left, golden wooden armchair with a lion head on its back, blue counter, fruit jars, stool at right, hanging ivy, pale tiles. One tall branch wand with green shoots, and sunflowers; from 8.8s only one sunflower is left. One black cat with yellow eyes.

0.0-0.5 Flat sunflower yellow. Coral rays spin out.
0.5-2.0 The rays are petals. Haeon's face pops through the middle of an armful of sunflowers, eyes wide open.
2.0-4.0 Reveal hit: she twirls into the sunlit room, branch wand swinging overhead, flowers held wide, jacket and braids flying, light through every window. Full figure. Hold.
4.0-6.6 She deals out flowers like cards: one to a jar, one to the lamp, one to a stool, one to a customer we do not see. Each gets a bow.
6.6-8.8 The cat watches from the counter. She offers it one. It looks away. She offers again, kneeling. It sniffs, and decides to follow her.
8.8-10.4 One flower left. She looks round for someone to give it to. Everyone has one. She looks at the flower. Points at herself: me? Her grin goes small and real.
10.4-11.2 She buries us in it: the sunflower's face covers the whole frame.
11.2-13.4 The flower pulls back from the lens in her left hand to shoulder height. She is dropping into the lion chair, knees together, feet landing side by side, branch wand thumping the floor upright in her right hand. The camera glides straight back, level, to the whole throne. The cat walks in and sits down at her feet at screen right; braids bounce, her head tips, and she laughs at us with her whole face.
13.4-15.0 Completely still, matching the end frame: Haeon frontal in the golden lion chair, knees together, branch wand upright at screen left, one sunflower at shoulder height at right, laughing, eyes open on us; one black cat at her feet at right; lighthouse window at left.

AUDIO | 126 BPM French-touch disco house, instrumental: filtered strings, round bass, claps, brass. Filter opens at 2.0, brass stab per flower, bass only at 9.0, soft thump at 10.4, full strings at 11.2, bright string chord from 13.4. Music stays at full level to 14.5; the last note still rings at 15.0.

AVOID | A second wand or cat, a second sunflower in view at the end, crossed legs at the end, her looking away at the end. The covering move shown any earlier, props vanishing from hands, camera close to legs or under skirts, a different place before the end, flat backgrounds after 0.5s, a frozen picture right after the cover, anyone fading in, crossfades, extra fingers, duplicate people, outfit changes, text, logos, frames, 3D look, strobing.
```

</details>

### MC-078 완드 킹 / King of Wands

**다음 장면의 감독**　리오가 첫 공동 상영회 감독석에서 다음 차례를 세나에게 넘깁니다.

- 인물과 연기　한리오 04 대표 표정
- 시점 인물 착장　검정
- 렌즈와 구도　35 mm  살짝 낮은 사선. 시선 끝에 빈 감독석
- 빛　가로등의 꿀빛 측광, 남색 그림자와 따뜻한 피부
- 필수 배치　꽃 핀 완드 1개, 사자와 도마뱀 새김, 캡 모자 위 왕관
- 도상 색인　꽃 핀 지팡이를 곧게 쥔 자세 / 사자와 도마뱀이 새겨진 옥좌 / 관 아래 받쳐 쓴 모자
- 4초 연출　완드를 수직으로 세우고 빈자리 쪽으로 고개를 돌림
- 검수 조건　꽃은 같은 완드 끝에서 피고 왕관 아래 모자챙과 두 문양이 보임
- 명패　K / [명패 SVG](frames/svg/king-of-wands.svg) / [투명 PNG](frames/png/king-of-wands.png) / 납품 파일 `art/king-of-wands.webp`
- 15초 영상　감독처럼 렌즈를 부리던 리오가 화면 밖의 세나를 보고 꽃 핀 봉을 내미는 영상입니다. 슬레이트가 지나가도 리오는 같은 자리에 있고, 세나가 봉을 맞잡으며 둘이 함께 웃는 원화로 이어집니다. 시작 단색은 [#14204A](video/start/king-of-wands.png)입니다.

- 영상 상태　04 프롬프트로 만든 샘플 1편을 보관 중입니다. **수정 후보**이며 이유는 [영상 검수](video/REVIEW.md#완드-킹)에 있습니다. 다시 만들 때 아래 05 프롬프트를 씁니다.

<details><summary>MC-078 영상 프롬프트 05 / 9:16 / 15초</summary>

```text
15-second vertical 9:16 hand-drawn Japanese 2D anime film, designed music video energy. From the first character shot to the last, use the same soft painterly shading and colour as the end frame. First image: flat navy #14204A, no person, 0.0s only. Character images: face and hair reference only, never shown as frames. Approved key art: END frame only.

CHARACTERS | same outfit throughout
- Rio, 25: honey-blonde curly high twin tails, black ribbons, violet eyes, black choker with a silver star. White cap with a small gold crown on top, fitted red jacket with gold piping, black lapels and a layered gold-piped red cape, white shirt, black ribbon tie, white cuffed shorts, black belt, sheer black tights, black loafers with gold bits.
- Sena, 24: lavender bob, one long strand, white bunny pin above a mint pin at her own left temple, blue-to-mint eyes. Mint cardigan with white striped trim open over a dark purple tiered knee-length dress, legs in natural skin tone, white ballet flats.

PROP | One wand of twisted dark wood, brass cap at the base, coral hibiscus at the tip. From 2.4s it never leaves Rio's hand.
WORLD | Navy and honey-gold graphic fields that slowly become the key art's place: string bulbs from 4.4s, a red carpet under her feet from 6.4s, a pink and violet sunset sea from 8.4s.

0.0-0.5 Flat navy. A honey-gold beam sweeps across.
0.5-1.5 Rio frames the lens with her fingers; inside, one violet eye and a tilted grin under the cap brim.
1.5-2.4 Her clean gold silhouette strides across navy, cape flaring, edges sharp.
2.4-4.4 Reveal hit: colour floods her. Full figure, flowering wand on her shoulder, one hand on her hip, cape billowing. Hold.
4.4-6.4 She directs the camera: points left and it whips left, points right and it whips right, in drawn smear lines. String bulbs streak past.
6.4-8.4 Her laughing face up close, two fingers half hiding it, then open. She spins the wand once and stops it. Red carpet underfoot.
8.4-10.6 The bridge. Sunset light rises behind her. Rio stands at screen left, turned three-quarters to screen right, head to knees, the same size and place she has in the key art. She sees someone beyond the right edge. The showy grin softens into a warm, real smile. She lowers the wand and offers it toward screen right on a diagonal, brass cap low, flowers high.
10.6-11.4 A blank black clapperboard swings up from the bottom foreground, very close to the lens, no hand visible. It snaps shut and its black face covers the whole frame for a few frames only.
11.4-13.5 The board drops straight out of frame. Match cut: Rio is in the same place, size and pose, still offering the same wand. Sena now stands facing her at screen right, and the whole key art world is there. Everything is mid-movement: Rio's cape and curls still settling, Sena's one hand open under the wand, her other hand reaching. Her fingers close on the shaft below the flowers, the wand dips slightly with the shared weight, they look at each other and both burst out laughing. The camera eases back a little and settles into the key art pose.
13.5-15.0 Completely still, matching the end frame: both full body, eyes on each other, one wand held between them, the empty director's chair with a gold lion above a gold lizard behind them, sunset sea, film lamps, hydrangeas, red carpet steps.

AUDIO | 120 BPM cinematic funk, instrumental: wah guitar, horns, kick and snare. Horn stab at 2.4, stabs on both whips, the band thins to one warm guitar line at 8.4, a dry slate crack at 11.0, the full band returns at 11.4, a held horn chord from 13.5.

AVOID | Rio looking at the lens from 8.4s on, the wand vanishing, a second wand, Sena in frame before 11.4, anyone in the chair, long black holds, crossfades, a frozen picture right after the slate, ragged silhouettes, duplicate people, extra fingers, outfit changes, text on slate or chair, logos, frames, 3D look, low shots centred on hips, strobing.
```

</details>
