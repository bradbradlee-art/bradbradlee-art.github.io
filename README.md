# 비플러스팩토리 (BPLUS FACTORY) 홈페이지

정적 사이트입니다. 빌드 도구 없이 `index.html`을 브라우저에서 바로 열면 됩니다.

```
bplusfactory-site/
├── index.html                    전체 페이지 (한 페이지 구성)
├── styles.css                    디자인·반응형
├── script.js                     헤더, 모바일 메뉴, 스크롤 등장, 문의 폼, 유튜브 임베드
├── robots.txt                    검색 로봇 정책
├── sitemap.xml                   사이트맵 (네이버·구글 제출용)
├── assets/
│   ├── favicon.svg               파비콘 (로고 심볼 벡터로 재작성)
│   ├── logo-official.jpg         받은 공식 로고 원본
│   ├── logo-symbol.png           심볼만 잘라낸 것 (헤더·푸터용)
│   ├── logo-lockup.png           심볼 + 워드마크 (회사 소개용)
│   ├── og-image.jpg              SNS 공유 미리보기 (1200×630)
│   ├── thumb-mirae-ep1.jpg       웹드라마 EP.1 작품 스틸 (대표작 영역, 1280×720)
│   ├── thumb-mirae-ep1-call.jpg  웹드라마 EP.1 카드 썸네일 (1152×720)
│   └── gallery/on-set-0N.jpg     현장 스케치 4장
└── README.md
```

## 섹션 구성

1. **Hero** — 대표 문구 + 핵심 수치(웹드라마 11.3만, 콘텐츠 288만, 단편 13편, 대표 3인)
2. **제작 분야** — 웹드라마 / 광고·홍보영상 / 유튜브 콘텐츠 / 단편영화 / 축제·공연 촬영
3. **주요 작업** — 대표작 〈나는 미래를 보았다〉 스틸 + 유튜브 임베드, 작업 카드 6개(1번은 실제 스틸, 2~6번은 크레딧 중심 텍스트 카드), 대표진 참여 크레딧
4. **현장 스케치** — 실제 촬영 현장 사진 4장
5. **진행 방식** — 5단계 프로세스 + 장비·납품 포맷
6. **제작 원칙** — 리서치 기반 메시지 설계, 메인+숏폼 동시 설계, 6단계 품질 검수, 직접 수행 체계
7. **회사 소개** — 로고 락업 + 팀 소개
8. **대표진** — 이준표 / 민세훈 / 김민성 프로필과 필모그래피 (사진 없이 텍스트 레이아웃)
9. **보유 자격** — 비디오물제작업 신고, 직접생산확인증명서, 중소기업확인서, 사업자 정보
10. **문의** — 이메일 + 메일 앱 연동 문의 양식

## 자주 고칠 곳

| 바꾸고 싶은 것 | 위치 |
| --- | --- |
| 대표작 스틸 교체 | `assets/thumb-mirae-ep1.jpg` (대표작 영역, 03:50 장면), `assets/thumb-mirae-ep1-call.jpg` (카드 1, 10:00 장면) |
| 대표작 영상 교체 | `index.html`의 `<!-- FEATURED -->` 블록 — `data-video`에 유튜브 ID, `href`에 링크 |
| 작업 카드 추가·수정 | `index.html`의 `<div class="work-grid">` 안 `<article class="work-card">` |
| 작업 카드에 스틸 넣기 | `<div class="thumb thumb-photo">` 안에 `<img>` 추가 (지금은 카드 1만 사용) |
| 문의 이메일 | `index.html`(문의·푸터) + `script.js`의 `MAIL` 상수 |
| 색상 | `styles.css` 상단 `:root` — `--ink`(차콜), `--paper`(오프화이트), `--accent`(레드) |
| 현장 사진 | `assets/gallery/` 파일을 같은 이름으로 덮어쓰기 |

## 배포

- GitHub Pages(무료 호스팅)로 공개합니다: 저장소 `bradbradlee-art/bradbradlee-art.github.io`, 주소 `https://bradbradlee-art.github.io`
- 웹 루트에 `index.html`이 오도록 이 폴더의 파일을 그대로 올립니다.

## 검색 수집 설정

- `37aa629b2376ef61f435407cf4e9b31d.txt` — IndexNow 키 파일입니다. **지우지 마세요.** 이 파일이 있어야 Bing·네이버·Yandex에 변경 URL을 바로 알릴 수 있습니다.
  - 알림 보내기(예시): `curl "https://www.bing.com/indexnow?url=https://bradbradlee-art.github.io/&key=37aa629b2376ef61f435407cf4e9b31d"`
  - 페이지가 바뀌면 위 주소의 `url=` 값만 바꿔 보내면 됩니다(네이버: `https://searchadvisor.naver.com/indexnow`, 공용: `https://api.indexnow.org/indexnow`).
- `google10402e59d977cbbe.html`은 구글 서치 콘솔 소유확인 파일, `naver-site-verification` 메타태그는 네이버 서치어드바이저 소유확인 값입니다. 둘 다 삭제하면 소유확인이 풀립니다.

## 참고

- 사업장 주소, 개인 휴대폰 번호, 생년월일은 사이트에 넣지 않았습니다. 공개 정보는 상호·대표·사업자등록번호·이메일(`bplus24@naver.com`)뿐입니다.
- 외부 라이브러리 없이 동작하며, 웹폰트(Noto Serif KR)를 못 불러오면 시스템 폰트로 대체됩니다.
- 작품 스틸은 유튜브 공개본(플레이타임 〈나는 미래를 보았다〉 EP.1)에서 추출했습니다. 저작권은 원 제작사에 있습니다.
