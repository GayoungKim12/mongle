# Next.js 폴더 구조 가이드

## 전체 구조

```
src/
├── app/                    # 라우팅만 (page.tsx는 import & export만)
├── components/
│   ├── ui/                 # 순수 UI (도메인 몰라야 함)
│   ├── layout/             # 레이아웃 (Header, Footer 등)
│   ├── features/           # 2곳 이상 재사용되는 기능 컴포넌트
│   └── pages/              # 특정 페이지 전용 컴포넌트 (개발 시작점)
├── apis/                   # API 레이어
├── store/                  # 클라이언트 전역 상태 (Zustand)
├── types/
│   ├── models/             # 도메인 모델 (Product, Order, User)
│   └── common.ts           # 공통 유틸 타입
├── hooks/                  # 도메인별 커스텀 훅 (API 훅 제외)
├── lib/                    # 도메인별 순수 유틸 함수
├── config/                 # 환경변수 & 앱 설정
└── constants/              # 도메인별 상수
```

---

## 폴더별 핵심 규칙

### `app/` — 라우팅 전용

```tsx
// ✅ page.tsx는 이것만
import { ProductListPage } from '@/components/pages/product-list/ProductListPage'
export default function Page() { return <ProductListPage /> }
```

---

### `components/ui/` — 순수 UI

- **도메인(Product, Order 등)을 알면 안 됨**
- props만으로 동작, 어디서든 재사용 가능
- Button, Input, Modal, Badge 등

```
ui/
├── Button/
│   ├── Button.tsx
│   └── Button.types.ts
└── Badge/
    ├── Badge.tsx
    ├── StatusBadge.tsx
    └── CountBadge.tsx
```

---

### `components/pages/` — 페이지 전용

- 개발 시작점, 한 페이지에서만 사용
- 300줄 이상이면 분리

```
pages/product-list/
├── ProductListPage.tsx       # 조합만 (50줄)
├── sections/                 # 큰 영역 단위
│   ├── FilterSection.tsx
│   └── ProductGridSection.tsx
└── components/               # 작은 전용 컴포넌트
    └── FilterChip.tsx
```

---

### `components/features/` — 재사용 기능 컴포넌트

- **`pages/`에 있던 컴포넌트가 2곳 이상에서 필요할 때 승격**

```
features/product-catalog/
├── ProductList/
│   ├── index.tsx
│   └── ProductItem.tsx
└── ProductCard/
    └── index.tsx
```

**승격 플로우**:
```
pages/product-list/ProductCard.tsx (1곳)
  → pages/cart/에서도 필요 발생
  → features/product-catalog/ProductCard/ (2곳+)
```

---

### `apis/` — API 레이어

**원칙**: Response 타입 export 금지 / `select`로 snake_case → camelCase 변환

| 규모 | 방식 |
|------|------|
| 10~20페이지 | `apis/product.ts` (API + 훅 통합) |
| 20페이지+ | `apis/product/api.ts` + `queries.ts` + `mutations.ts` |

```tsx
// apis/product.ts (통합 방식)
// ❌ export 안 함
interface ProductListResponse { items: Product[]; total_count: number }

export const useProducts = (params) => useQuery({
  queryFn: () => productApi.getList(params),
  select: (res) => ({
    products: res.data.items,          // camelCase 변환
    totalCount: res.data.total_count,
  }),
})
```

---

### `store/` — 클라이언트 상태

- **서버 상태(API 데이터)는 React Query, 클라이언트 상태만 여기**

```
store/
├── cartStore.ts    # 장바구니
├── authStore.ts    # 인증
├── uiStore.ts      # modal, toast
└── index.ts        # re-export
```

---

### `types/models/` — 도메인 모델

- 모든 레이어에서 공유하는 비즈니스 엔티티
- **TypeScript `enum` 금지** → Union Type 사용

```tsx
// ✅
export type OrderStatus = 'pending' | 'confirmed' | 'shipped' | 'delivered' | 'cancelled'

// ❌
export enum OrderStatus { PENDING = 'pending', ... }
```

---

### `constants/` — 상수

- 타입은 `types/models/`, 상수값은 `constants/`로 분리

```tsx
// constants/order/status.ts
import type { OrderStatus } from '@/types/models/order'

export const ORDER_STATUS = {
  PENDING: 'pending',
  CONFIRMED: 'confirmed',
} as const satisfies Record<string, OrderStatus>
```

---

## 컴포넌트 배치 의사결정

```
비즈니스 로직 있나요?
  NO  → components/ui/
  YES → 어디서 사용?
          한 페이지만  → components/pages/[페이지명]/
          여러 페이지  → components/features/[기능명]/

페이지 컴포넌트 300줄 이상?
  YES → sections/ 또는 기능별 폴더로 분리

서브 컴포넌트 많나요?
  YES → 폴더 생성 후 내부에 배치
```

---

## UI 다양성 처리

| 차이 정도 | 전략 |
|---------|------|
| 작음 (색상, 크기) | `variant` props |
| 중간 (내용물 다름) | Composition 패턴 |
| 큼 (구조 자체 다름) | 별도 컴포넌트 (`CartProductCard`, `SearchProductCard`) |

---

## import 규칙

```tsx
// ✅ 허용
import { Product } from '@/types/models/product'
import { useProducts } from '@/apis/product'
import { Button } from '@/components/ui/Button'
import { useCartStore } from '@/store'
import { formatCurrency } from '@/lib/common/format'
import { ROUTES } from '@/constants/common/routes'

// ❌ 금지
import { ProductListResponse } from '@/apis/product'  // API Response 타입
import { productApi } from '@/apis/product'            // 컴포넌트에서 API 직접
import { Product } from '@/types/models/product'       // ui/ 컴포넌트에서 도메인
```

---

## 파일 크기 기준

| 줄 수 | 조치 |
|------|------|
| ~200줄 | 유지 |
| 200~300줄 | 리팩토링 검토 |
| 300줄+ | 반드시 분리 |

---

## 핵심 원칙 요약

1. `app/` — 라우팅만, 비즈니스 로직 금지
2. `ui/` — 도메인 무관, 순수 UI만
3. `pages/` — 개발 시작점, 한 페이지 전용
4. `features/` — 2곳 이상 사용 시 승격
5. `store/` — 클라이언트 상태만
6. `apis/` — Response 타입 export 금지, select로 변환
7. `types/models/` — 도메인 모델, 모든 레이어 공유
8. Enum — Union Type 사용, TypeScript enum 금지