# 우아한형제들 채용시스템 구축 — Portfolio

Figma 시안을 **1:1로 퍼블리싱**한 포트폴리오 상세 페이지입니다.

- **1920px 기준** — 1920 × 5380 스테이지를 화면 너비에 맞춰 비율 그대로 확대·축소합니다.
- **요소 단위 코딩** — 각 디바이스/브라우저 화면은 **그림자를 포함한 개별 PNG**로, Figma 좌표에 그대로 절대배치했습니다. 타이틀·소개 문구·캡션은 **텍스트**로 코딩했습니다.
- **민트 밴드 위 화면** — Figma 내보내기에 들어간 배경을 투명 처리해, 그림자가 민트·회색 배경 어디서든 자연스럽게 겹칩니다.

## 모션

- 히어로 목업: 로드 시 살짝 확대된 상태에서 제자리로 페이드인
- 나머지 요소: `IntersectionObserver`로 화면에 들어올 때 opacity 0→1, 60px→0
- `prefers-reduced-motion` 사용자에게는 모션 없이 바로 보입니다.

## 로컬 실행

```bash
python -m http.server 8000
# http://localhost:8000
```

## 구조

```
.
├── index.html      # 마크업 — 요소를 Figma 좌표로 배치
├── css/style.css   # 1920 스테이지 · 타이포 · 리빌 모션
├── js/main.js      # 화면 맞춤 스케일(--s) · 스크롤 리빌
└── assets/
    ├── logo.svg
    ├── hero-mockup.png              # 메인 노트북 목업
    ├── web-list.png / web-careers.png   # PC 화면
    └── mo-*.png                     # 모바일 화면
```

## 글꼴

- **Pretendard** (CDN) — Figma와 동일

---

본 페이지는 포트폴리오 목적의 작업물이며 실제 서비스와 무관합니다.
