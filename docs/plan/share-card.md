# Version A — 공유 카드 (바이럴)

## 목표
essay + message를 합친 "오늘의 위로 카드"를 이미지로 저장·공유.
사용자가 직접 SNS에 올릴 수 있는 아름다운 카드 생성.

---

## 카드 스펙
- 비율: 9:16 (Instagram Story / 모바일 전용)
- 구성: 상단 날짜 + 페르소나 아바타 / 중앙 essay 본문 / 하단 emotionTags + mongle 워터마크
- 배경: 현재 앱 그라디언트 팔레트 그대로 사용

---

## 구현 방식
`html2canvas` 또는 `dom-to-image-more` 라이브러리 사용.

```
ShareCard 컴포넌트 (hidden div, fixed 크기)
  → "카드 저장" 버튼 탭 시 html2canvas로 캡처
  → Web Share API or 이미지 다운로드
```

---

## 변경 파일

| 파일 | 내용 |
|------|------|
| `src/components/pages/result/ShareCard.tsx` | 신규: 카드 레이아웃 컴포넌트 |
| `src/components/pages/result/ResultPage.tsx` | "저장하기" 버튼 + ShareCard 마운트 |
| `package.json` | `html2canvas` 또는 `dom-to-image-more` 추가 |

---

## 검증
1. 결과 페이지 하단 "저장하기" 버튼 탭
2. 이미지 저장 또는 공유 시트 등장
3. 저장된 이미지 레이아웃·텍스트 깨짐 없는지 확인
