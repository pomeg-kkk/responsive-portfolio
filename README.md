# Responsive Portfolio

## 1. 프로젝트 소개

AI/SW 도구학습 1-1 미션으로 제작한 반응형 개발자 포트폴리오 웹사이트입니다.

외부 프레임워크 및 라이브러리 없이 순수 HTML, CSS, JavaScript를 사용하여 구현했습니다.

사용자 이벤트, 상태 변경, DOM 업데이트의 흐름을 이해하고 GitHub API를 활용한 비동기 처리 및 예외 처리를 학습하는 것을 목표로 합니다.

## 2. 프로젝트 URL

- GitHub 저장소: https://github.com/pomeg-kkk/responsive-portfolio
- GitHub Pages 배포 주소: https://pomeg-kkk.github.io/responsive-portfolio/

## 3. 개발 환경

| 항목 | 사용 기술 |
|---|---|
| 운영체제 | Windows |
| 개발 도구 | Visual Studio Code |
| 마크업 | HTML5 |
| 스타일 | CSS3 |
| 프로그래밍 | JavaScript ES6+ |
| 외부 API | GitHub REST API |
| 개발 서버 | Live Server |
| 버전 관리 | Git, GitHub |
| 배포 | GitHub Pages |

## 4. 프로젝트 구조

```text
responsive-portfolio/
├── css/
│   └── style.css
├── js/
│   └── main.js
├── images/
│   └── profile.png
├── evidence/
├── index.html
├── README.md
└── .gitignore
```
## 시맨틱 HTML 구조 및 태그 선택 기준

페이지를 단순한 div의 집합으로 구성하지 않고,
각 영역의 의미와 역할에 따라 시맨틱 태그를 사용했다.

| 태그 | 사용 위치 | 선택 이유 |
|---|---|---|
| `<header>` | 상단 헤더 | 로고와 네비게이션을 포함하는 페이지 상단 영역을 구분하기 위해 사용했다. |
| `<nav>` | 네비게이션 | 각 섹션으로 이동하는 주요 탐색 링크를 그룹화하기 위해 사용했다. |
| `<main>` | 본문 | 페이지의 핵심 콘텐츠를 헤더 및 푸터와 구분하기 위해 사용했다. |
| `<section>` | Hero, About, Skills, Projects, Contact | 콘텐츠를 주제와 목적에 따라 독립적인 영역으로 구분하기 위해 사용했다. |
| `<article>` | 프로젝트 카드 | 각 GitHub 저장소가 독립적인 콘텐츠이므로 사용했다. |
| `<footer>` | 하단 영역 | 저작권 정보와 소셜 링크를 구분하기 위해 사용했다. |

### 구조 설계 원칙

- 시각적인 모양보다 콘텐츠의 의미와 역할을 우선했다.
- 페이지의 핵심 콘텐츠는 main 내부에 배치했다.
- 주제별 콘텐츠는 section으로 분리했다.
- 독립적으로 의미를 가지는 프로젝트 카드는 article로 구성했다.
- 단순한 스타일링과 레이아웃 그룹화에는 div를 사용했다.

### 시맨틱 태그 사용 효과

- 웹 접근성 향상
- 검색 엔진의 콘텐츠 구조 이해 지원
- 코드 가독성 향상
- 유지보수 편의성 향상
- 페이지 영역별 역할 명확화

## 5. 주요 기능

### HTML 시맨틱 구조

- header, nav, main, section, article, footer 사용
- Hero, About, Skills, Projects, Contact, Footer 구성
- 앵커 링크를 활용한 섹션 이동
- 이미지 alt 속성 및 폼 label 연결

### CSS 반응형 디자인

- CSS 변수를 활용한 색상 및 테마 관리
- Flexbox 기반 네비게이션
- Grid 기반 프로젝트 카드 배치
- auto-fit 및 minmax 활용
- 모바일 퍼스트 디자인
- hover, transition, box-shadow 적용

### JavaScript 인터랙션

- 모바일 햄버거 메뉴
- 부드러운 스크롤
- 스크롤 탑 버튼
- 스크롤에 따른 네비게이션 스타일 변경
- Intersection Observer 기반 스크롤 애니메이션
- 다크 모드 전환
- localStorage를 활용한 테마 상태 유지

### Contact 폼

- 필수 입력값 검사
- 공백 입력 검사
- 이메일 형식 검사
- 실시간 유효성 검사
- 입력 필드별 오류 메시지 표시
- 정상 입력 시 성공 메시지 표시
- event.preventDefault()를 활용한 기본 제출 방지

문의 폼은 유효성 검사 학습용이며 실제 이메일을 전송하지 않습니다.

## 6. GitHub API 연동

사용 API:

```text
https://api.github.com/users/pomeg-kkk/repos
```

fetch와 async/await를 사용하여 공개 저장소 목록을 가져옵니다.

가져온 데이터를 map과 템플릿 리터럴을 이용해 HTML 카드로 변환합니다.

### API 상태 관리

| 상태 | 화면 처리 |
|---|---|
| loading | 로딩 메시지 표시 |
| success | 프로젝트 카드 렌더링 |
| empty | 표시할 프로젝트가 없다는 메시지 |
| error | 오류 메시지 및 재시도 버튼 표시 |

try/catch와 response.ok를 활용해 네트워크 및 HTTP 응답 오류를 처리합니다.

403 및 429 응답에 대한 예외 처리도 구현했습니다.

## 7. 상태 관리 구조

```text
사용자 이벤트
      ↓
상태 변경
      ↓
렌더링 함수 실행
      ↓
DOM 업데이트
      ↓
화면 변화
```

### 다크 모드

버튼 클릭 → 테마 상태 변경 → renderTheme() 실행 → CSS 테마 변경 및 localStorage 저장

### GitHub API

API 호출 → 프로젝트 상태 변경 → renderProjects() 실행 → 상태별 UI 표시

### 폼 유효성 검사

입력 또는 제출 → 유효성 상태 변경 → renderField() 실행 → 오류 메시지 표시 및 제거

### 프로젝트 필터링

필터 선택 → selectedLanguage 변경 → filter() 실행 → 프로젝트 카드 갱신

## 8. 반응형 및 애니메이션 설정

| 항목 | 설정값 |
|---|---|
| 모바일 | 768px 미만 |
| 태블릿 | 768px 이상 |
| 데스크톱 | 1024px 이상 |
| 네비게이션 배경 변경 | 스크롤 60px 이상 |
| 스크롤 탑 버튼 표시 | 스크롤 300px 이상 |
| Intersection Observer threshold | 0.2 |
| 타이핑 효과 | 60ms 간격 |

모바일에서는 스크롤 탑 버튼을 상단에 배치하여 콘텐츠와 버튼이 겹치는 문제를 개선했습니다.

## 9. 보너스 과제

- [x] GitHub 프로젝트 언어별 필터링
- [x] Hero 타이핑 애니메이션
- [x] 시스템 다크 모드 자동 감지
- [ ] 외부 서비스를 활용한 실제 이메일 전송

사용자가 선택한 테마가 localStorage에 저장된 경우 시스템 테마보다 우선 적용합니다.

## 10. 실행 방법

### 로컬 실행

```bash
git clone https://github.com/pomeg-kkk/responsive-portfolio.git
cd responsive-portfolio
code .
```

VS Code에서 Live Server 확장 프로그램을 설치한 후 index.html을 열고 Go Live를 실행합니다.

## 11. 테스트 항목

| 번호 | 테스트 항목 | 예상 결과 |
|---|---|---|
| TC01 | 데스크톱 화면 | 일반 네비게이션 및 반응형 카드 |
| TC02 | 모바일 화면 | 햄버거 메뉴 및 단일 열 카드 |
| TC03 | 다크 모드 | 테마 전환 |
| TC04 | 새로고침 | 테마 설정 유지 |
| TC05 | 햄버거 메뉴 | 메뉴 열기 및 닫기 |
| TC06 | 스크롤 탑 버튼 | 페이지 최상단 이동 |
| TC07 | 빈 폼 제출 | 필수값 오류 표시 |
| TC08 | 잘못된 이메일 | 이메일 형식 오류 표시 |
| TC09 | 정상 폼 제출 | 검증 성공 메시지 |
| TC10 | API 로딩 | 로딩 메시지 표시 |
| TC11 | API 성공 | 프로젝트 카드 표시 |
| TC12 | API 실패 | 오류 및 재시도 버튼 표시 |
| TC13 | API 빈 데이터 | 빈 상태 메시지 표시 |
| TC14 | 프로젝트 필터링 | 선택한 언어의 저장소 표시 |
| TC15 | 타이핑 효과 | 글자 단위 애니메이션 |
| TC16 | 시스템 테마 | 시스템 색상 설정 반영 |

API 로딩, 빈 상태 및 403 오류 테스트는 개발자 도구에서 모의 응답을 활용할 수 있습니다.

## 12. 실행 화면

### 데스크톱

| 화면 1 | 화면 2 |
|---|---|
| ![Desktop 01](evidence/01_desktop_01.png) | ![Desktop 02](evidence/01_desktop_02.png) |
| ![Desktop 03](evidence/01_desktop_03.png) | ![Desktop 04](evidence/01_desktop_04.png) |
| ![Desktop 05](evidence/01_desktop_05.png) | |

### 모바일

| 화면 1 | 화면 2 | 화면 3 |
|---|---|---|
| ![Mobile 01](evidence/03_mobile_01.png) | ![Mobile 02](evidence/03_mobile_02.png) | ![Mobile 03](evidence/03_mobile_03.png) |
| ![Mobile 04](evidence/03_mobile_04.png) | ![Mobile 05](evidence/03_mobile_05.png) | |

### 다크 모드

| 화면 1 | 화면 2 |
|---|---|
| ![Dark Mode 01](evidence/04_dark_mode_01.png) | ![Dark Mode 02](evidence/04_dark_mode_02.png) |
| ![Dark Mode 03](evidence/04_dark_mode_03.png) | ![Dark Mode 04](evidence/04_dark_mode_04.png) |
| ![Dark Mode 05](evidence/04_dark_mode_05.png) | |

### API 로딩 상태

![API Loading](evidence/09_api_loading.png)

### API 성공 상태

![API Success](evidence/10_api_success.png)

### API 빈 상태

![API Empty](evidence/12_api_empty.png)

## 13. 문제 해결 및 개선 사항

### 모바일 UI 겹침 문제

스크롤 탑 버튼이 문의 폼 또는 프로젝트 카드와 겹치는 현상을 확인했습니다.

모바일 환경에서 버튼을 상단 헤더 영역으로 이동하여 콘텐츠와 겹치는 문제를 개선했습니다.

### 프로필 이미지 로딩 문제

HTML에서 참조하는 이미지 경로에 파일이 없어 이미지가 표시되지 않았습니다.

images 폴더에 profile.png를 추가하여 이미지가 정상적으로 표시되도록 수정했습니다.

### API 요청 실패

response.ok 확인과 try/catch를 활용하여 API 요청 실패 상황을 처리했습니다.

오류 발생 시 사용자가 다시 시도할 수 있도록 재시도 버튼을 구현했습니다.

## 14. 학습 내용 및 소감

이번 미션을 통해 HTML 시맨틱 태그와 CSS 반응형 레이아웃의 개념을 학습했습니다.

JavaScript의 DOM 선택, 이벤트 처리, 상태 관리, 비동기 API 호출을 직접 구현하면서 웹페이지가 동적으로 변경되는 원리를 이해할 수 있었습니다.

특히 사용자 이벤트에서 상태가 변경되고 렌더링 함수를 통해 화면이 갱신되는 구조를 경험했습니다.

이는 이후 React에서 학습할 컴포넌트, 이벤트 및 상태 관리 개념의 기초가 됩니다.

## 이벤트 처리 방식 및 설계 근거

### addEventListener를 선택한 이유

본 프로젝트에서는 HTML의 인라인 이벤트 속성인 onclick을
사용하지 않고 JavaScript의 addEventListener를 사용했다.

HTML은 문서의 구조, CSS는 화면의 스타일,
JavaScript는 동작을 담당하도록 역할을 분리하기 위해서이다.

addEventListener를 사용한 이유는 다음과 같다.

- HTML과 JavaScript의 관심사를 분리할 수 있다.
- HTML을 수정하지 않고 JavaScript에서 이벤트를 관리할 수 있다.
- 하나의 요소에 여러 이벤트 리스너를 등록할 수 있다.
- removeEventListener를 통해 등록한 이벤트를 제거할 수 있다.
- 이벤트 처리 로직을 재사용하기 쉽다.
- 코드 가독성, 확장성, 유지보수성을 높일 수 있다.

### 이벤트 적용 사례

| 기능 | 이벤트 | 동작 |
|---|---|---|
| 햄버거 메뉴 | click | 모바일 메뉴 열기 및 닫기 |
| 다크 모드 | click | 테마 상태 변경 |
| 프로젝트 필터 | click | 선택한 언어에 따라 프로젝트 필터링 |
| 문의 폼 | submit | 기본 제출 방지 및 유효성 검사 |
| 입력값 검사 | input | 입력값 변경에 따른 에러 표시 |
| 스크롤 감지 | scroll | 헤더 스타일 및 스크롤 탑 버튼 변경 |

### 이벤트 위임

프로젝트 필터 버튼에는 이벤트 위임 방식을 사용했다.

각 필터 버튼에 개별적으로 이벤트 리스너를 등록하는 대신,
부모 요소에 하나의 이벤트 리스너를 등록하고
이벤트 버블링을 이용해 클릭한 버튼을 확인한다.

이를 통해 동적으로 생성된 필터 버튼도 처리할 수 있으며,
불필요한 이벤트 리스너 등록을 줄이고 유지보수성을 높였다.

### 이벤트 처리 흐름

사용자 이벤트 발생
→ addEventListener를 통한 이벤트 감지
→ 상태 변경
→ DOM 업데이트
→ 화면 렌더링


## 모바일 퍼스트 설계 및 선택 근거

### 모바일 퍼스트를 선택한 이유

본 프로젝트는 작은 모바일 화면을 기본으로 설계한 후,
화면 크기가 증가함에 따라 레이아웃을 점진적으로 확장하는
모바일 퍼스트 방식을 적용했다.

모바일 환경은 화면 크기와 네트워크 환경,
기기 성능 등에 제약이 있을 수 있으므로
핵심 콘텐츠와 필수 기능을 우선하여 구현했다.

### 모바일 퍼스트의 장점

1. 핵심 콘텐츠 우선 설계
   - 작은 화면에서 필요한 콘텐츠와 기능을 먼저 배치한다.
   - 불필요하게 복잡한 화면 구성을 줄일 수 있다.

2. 점진적 확장
   - 모바일 기본 스타일을 유지하면서 태블릿과 데스크톱에서
     추가적인 레이아웃을 적용한다.
   - 화면 크기별 스타일 중복과 불필요한 재정의를 줄일 수 있다.

3. 성능 중심 설계
   - 모바일 환경의 제한된 자원을 고려하여
     단순한 레이아웃과 핵심 기능을 우선 구현할 수 있다.
   - 불필요한 시각 효과와 복잡한 화면 구성을 줄이는 데 유리하다.
   - 모바일 퍼스트 방식 자체가 다운로드 용량 감소나
     성능 향상을 자동으로 보장하는 것은 아니다.

4. 유지보수성 향상
   - 공통 스타일을 기본으로 정의하고
     화면 크기별 변경 사항만 미디어 쿼리로 관리할 수 있다.
   - 새로운 화면 크기에 대응하기 쉽다.

### 반응형 브레이크포인트

| 환경 | 화면 너비 | 적용 방식 |
|---|---|---|
| 모바일 | 768px 미만 | 기본 스타일 및 햄버거 메뉴 |
| 태블릿 | 768px 이상 | 화면 크기에 따른 레이아웃 확장 |
| 데스크톱 | 1024px 이상 | 넓은 화면에 최적화된 레이아웃 |

CSS의 min-width 미디어 쿼리를 사용하여
작은 화면에서 큰 화면으로 스타일을 점진적으로 확장했다.

네비게이션은 Flexbox를 사용하고,
프로젝트 카드에는 CSS Grid의 auto-fit과 minmax를 사용하여
화면 너비에 따라 카드 배치가 유연하게 변경되도록 구현했다.

