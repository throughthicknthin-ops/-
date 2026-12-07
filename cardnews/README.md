# 카드뉴스 한·일 동시 제작기

해외 화제 게시물 캡처 → 한국어/일본어 후킹 제목 + 본문 + 캡션 + 카드 이미지(1080×1350) 자동 생성.

## 사용 흐름 (Claude Code 세션에서)
1. `input/`에 해외 게시물 캡처(사진 부분)를 넣거나 채팅에 이미지를 올린다.
2. Claude에게 "카드뉴스 만들어줘"라고 요청 → Claude가 이미지를 읽고 `posts.json`에 한·일 제목/슬라이드/캡션/해시태그를 작성한다.
3. `npm install` (최초 1회) 후 `node render.mjs` 실행.
4. 결과: `output/<id>/<ko|ja>/slide_N.png` + `caption.txt` → 각 계정에 업로드.

## 설정 (`posts.json`)
- `accounts.ko/ja.handle`: 카드 좌상단에 표시될 계정명
- `accounts.ko/ja.logo`: 로고 PNG 경로 (파일이 있으면 계정명 대신 로고 표시)
- 제목 안 `<span class="accent">…</span>` = 노란색 강조, `<br>` = 줄바꿈, `titleSize` = 제목 글자 크기
- 폰트: 한국어 Black Han Sans / Noto Sans KR, 일본어 Dela Gothic One / Noto Sans JP

## 주의
- 원본 이미지를 그대로 쓰면 인스타그램 독창성 기준에 걸릴 수 있음 → 출처 표기, 가능하면 이미지 교체/편집.
- 사실관계(연구 결과 등)는 업로드 전 한 번 확인할 것.
