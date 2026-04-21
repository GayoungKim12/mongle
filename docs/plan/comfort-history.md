# Version E — 위로 히스토리 (리텐션)

> 우선순위 5번. 스토리지·새 페이지 설계 필요. 앱 완성 후 추가.

## 목표
결과를 localStorage에 저장해 언제든 "지난 위로" 열람 가능.
날짜별 감정 흐름을 확인하며 앱 재방문 이유 생성.

---

## 저장 스키마

```ts
interface ComfortRecord {
  id: string          // uuid 또는 timestamp
  date: string        // 'YYYY-MM-DD'
  persona: string     // customPersonaText
  emotionTags: string[] // highlight 태그 라벨만
  essayTitle: string
  essayBody: string
  message: string
}
```

---

## 변경 파일

| 파일 | 변경 내용 |
|------|----------|
| `src/lib/comfortHistory.ts` | 신규: save / getAll / clear 유틸 |
| `src/components/pages/result/ResultPage.tsx` | `status === 'done'` 시점에 `saveComfortRecord()` 호출 |
| `src/app/history/page.tsx` | 신규: 히스토리 라우트 |
| `src/components/pages/history/HistoryPage.tsx` | 신규: 날짜별 카드 리스트 |
| `src/components/layout/BottomNav.tsx` | 히스토리 탭 추가 |

---

## 화면 구성 (`/history`)

- 날짜 내림차순 카드 리스트
- 카드: 날짜 + 페르소나 이름 + emotionTags + essay 제목
- 탭: 감정 태그 dot 흐름 (간단한 시각화)

---

## 검증
1. 결과 페이지 완료 후 `/history` 진입 → 기록 저장 확인
2. 여러 번 저장 후 날짜 순 정렬 확인
3. localStorage 용량 초과 시 오래된 기록 자동 삭제 (최대 30개) 확인
