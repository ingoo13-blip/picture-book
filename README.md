# 오늘의 이야기 그림책

날마다 역사 인물, 신화, 유명한 이야기의 인물을 만나 아이가 그 이야기에 들어가는 한국어 그림책 웹 앱입니다. 글자를 익히는 아이가 스스로 읽고, 어려우면 단추를 눌러 듣습니다.

## 아이패드에서 쓰기

1. Safari로 https://ingoo13-blip.github.io/picture-book/ 를 엽니다.
2. 공유 단추를 누르고 "홈 화면에 추가"를 고릅니다.
3. 처음 한 번은 와이파이에서 1~2분 열어 두면 그림과 목소리(약 30MB)가 저장되어, 그다음부터는 인터넷 없이도 열립니다.

주인공 이름은 "내 모습 꾸미기"에서 바꿀 수 있습니다. 이름과 만든 책은 그 기기에만 저장됩니다. 이름을 바꾸면 이름이 들어간 문장은 기기의 목소리로 읽습니다.

## 파일

빌드가 필요 없는 정적 웹 앱입니다. `python3 -m http.server`로도 열 수 있습니다.

- `app.js`: 진행과 화면. `art.js`, `people-art.js`, `img/`: 그림
- `people.js`, `more-people.js`: 인물. `plots.js`, `star-plots.js`: 줄거리. `plays.js`: 날마다 바뀌는 놀이
- `lines.js`, `voices.js`, `audio/`: 읽어 줄 문장과 목소리
- `offline.js`, `sw.js`: 인터넷 없이 열기

목소리는 사람이 아니라 [Supertonic 3](https://huggingface.co/Supertone/supertonic-3)로 만든 AI 음성입니다. 글꼴은 Jua(SIL Open Font License, `fonts/LICENSE.txt`)입니다.
