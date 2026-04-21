# 배경 감정 색조 전환 (overlay 방식)

> 기존 워터컬러·blob 요소는 유지하고, 색조만 감정에 맞게 tint.

## 현재 문제
`ResultPage`의 `motion.div`에 `animate={{ background: gradient }}`로 배경 전체를 교체 중.
→ layout의 FloatingDecorations, 워터컬러 blob이 가려짐.

## 해결 방식
- `ResultPage` `motion.div`에서 `background` 애니메이션 제거
- 대신 `absolute inset-0 pointer-events-none` overlay `motion.div`로 단색 tint만 적용

```tsx
<motion.div
  className="absolute inset-0 pointer-events-none z-0"
  animate={{ backgroundColor: emotionColor }}
  transition={{ duration: 3.5, ease: 'easeInOut' }}
/>
```

## 감정-색상 매핑 (단색 rgba)

| 감정 | 색상 |
|------|------|
| 슬픔·외로움 | `rgba(181, 203, 232, 0.15)` |
| 불안·걱정   | `rgba(205, 191, 227, 0.18)` |
| 기쁨·안도   | `rgba(236, 174, 187, 0.15)` |
| 분노·답답   | `rgba(180, 160, 220, 0.15)` |
| 기본값      | `rgba(236, 174, 187, 0.08)` |

## 변경 파일

| 파일 | 변경 내용 |
|------|----------|
| `src/constants/emotionColors.ts` | 그라디언트 → 단색 rgba 값으로 교체, 함수 반환 타입 변경 |
| `src/components/pages/result/ResultPage.tsx` | `motion.div` background 제거 + overlay div 추가 |