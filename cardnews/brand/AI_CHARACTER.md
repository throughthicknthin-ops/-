# AI 실사 캐릭터 만들기

추천 동물: **아시아 작은발톱수달** (Asian small-clawed otter)
- 앞발을 손처럼 써서 표정과 몸짓이 풍부하고, 리액션 사진에 잘 맞습니다.
- 햄스터는 이미 비슷한 계정이 많아서 차별화가 어렵습니다.
- 다른 동물로 하려면 프롬프트의 `Asian small-clawed otter` 부분만 바꾸면 됩니다.

## 쓸 수 있는 서비스
ChatGPT(이미지 생성), Gemini, 미드저니 등.
⚠️ 상업적 이용(수익 계정) 조건은 서비스마다 다르니 쓰기 전에 이용약관을 확인하세요.

## 1단계: 기준 이미지 만들기 (가장 중요)
아래 프롬프트로 여러 장 뽑아서 **가장 마음에 드는 한 마리**를 고릅니다. 이 사진이 앞으로 모든 표정의 기준이 됩니다.

```
Ultra-realistic photo of a baby Asian small-clawed otter, fluffy light-brown fur,
cream-colored face and chest, big round shiny black eyes, small pink nose,
sitting upright and looking straight at the camera with a curious expression,
tiny front paws held together at its chest.
Solid pure black background, soft studio lighting from the front,
the otter fills most of the square frame, centered, sharp focus, 85mm photo, 1:1.
No text, no watermark.
```

→ 이 이미지가 **프로필 사진**이 됩니다. 검정 배경, 화면 꽉 채우기 조건이 들어 있습니다.

## 2단계: 같은 캐릭터로 표정 만들기
기준 이미지를 **첨부한 상태**에서 아래 프롬프트를 하나씩 보냅니다. 첨부해야 같은 수달로 나옵니다.

공통 앞부분:
```
Using the attached otter as the exact same character (same fur color, face markings, eye shape),
create an ultra-realistic photo on a solid pure black background, square 1:1, the otter fills the frame.
```

뒤에 붙일 표정 (카드에서 리액션으로 사용):
| # | 용도 | 뒤에 붙일 문장 |
|---|---|---|
| 1 | 놀람 "헐" | `Mouth wide open, eyes wide, both paws raised to its cheeks in shock.` |
| 2 | 공감 "인정" | `Nodding with eyes half closed, one paw raised like giving a thumbs up.` |
| 3 | 의심 "진짜?" | `Head tilted, one eye squinting suspiciously.` |
| 4 | 슬픔 "억울해" | `Teary eyes, lower lip trembling, paws clasped together.` |
| 5 | 설렘 | `Blushing cheeks, shy smile, paws covering half of its face.` |
| 6 | 생각 중 | `Looking up and to the side, one paw on its chin, thinking.` |
| 7 | 화남 | `Puffed cheeks, frowning, arms crossed.` |
| 8 | 꿀팁 | `Pointing to the side with one paw, confident smile.` |
| 9 | 저장 유도 | `Hugging a small bookmark-shaped cushion, happy expression.` |
| 10 | 인사 | `Waving one paw, cheerful smile.` |

## 3단계: 저에게 보내기
- 마음에 드는 사진을 채팅에 올려주세요.
- 프로필 사진, 카드 로고, 슬라이드 리액션에 바로 적용하겠습니다.
- 배경이 순수한 검정이라 따로 배경을 지울 필요가 없습니다.

## 팁
- 얼굴 무늬나 털 색이 조금씩 달라지면 "same face markings as the attached image"를 한 번 더 강조하세요.
- 손가락이 이상하게 나오면 다시 생성하세요. AI가 자주 틀리는 부분입니다.
- 실존하는 유명 동물(예: 유명 수족관 동물)을 닮게 만들지 마세요.
