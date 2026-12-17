/* =========================================
   1. DOM 요소 선택
========================================= */

const header = document.querySelector("#header");
const hamburger = document.querySelector("#hamburger");
const navMenu = document.querySelector("#nav-menu");
const navLinks = document.querySelectorAll(".nav-menu a");
const themeToggle = document.querySelector("#theme-toggle");
const scrollTopButton = document.querySelector("#scroll-top");
const revealElements = document.querySelectorAll(".reveal");

const contactForm = document.querySelector("#contact-form");
const formFields = contactForm.querySelectorAll("input, textarea");
const formSuccess = document.querySelector("#form-success");

const projectList = document.querySelector("#project-list");
const projectStatus = document.querySelector("#project-status");
const retryButton = document.querySelector("#retry-btn");
const filterButtons = document.querySelector("#filter-buttons");


/* =========================================
   2. 상태 관리
========================================= */

const state = {
    theme: "light",
    menuOpen: false
};

const formState = {
    errors: {
        name: "",
        email: "",
        message: ""
    },
    success: false
};

const projectState = {
    status: "idle",
    repos: [],
    errorMessage: ""
};


/* =========================================
   3. 햄버거 메뉴
========================================= */

const renderMenu = () => {

    navMenu.classList.toggle("active", state.menuOpen);

    hamburger.textContent = state.menuOpen ? "✕" : "☰";

    hamburger.setAttribute(
        "aria-expanded",
        String(state.menuOpen)
    );

    hamburger.setAttribute(
        "aria-label",
        state.menuOpen ? "메뉴 닫기" : "메뉴 열기"
    );

};

hamburger.addEventListener("click", () => {

    state.menuOpen = !state.menuOpen;

    renderMenu();

});

navLinks.forEach((link) => {

    link.addEventListener("click", () => {

        state.menuOpen = false;

        renderMenu();

    });

});

const desktopMedia = window.matchMedia("(min-width: 768px)");

desktopMedia.addEventListener("change", (event) => {

    if (event.matches) {

        state.menuOpen = false;

        renderMenu();

    }

});


/* =========================================
   4. 다크 모드
========================================= */

const renderTheme = () => {

    document.documentElement.dataset.theme = state.theme;

    themeToggle.textContent =
        state.theme === "dark" ? "☀️" : "🌙";

    themeToggle.setAttribute(
        "aria-label",
        state.theme === "dark"
            ? "라이트 모드 전환"
            : "다크 모드 전환"
    );

    themeToggle.setAttribute(
        "aria-pressed",
        String(state.theme === "dark")
    );

};

try {

    const savedTheme = localStorage.getItem("theme");

    if (savedTheme === "dark" || savedTheme === "light") {

        state.theme = savedTheme;

    }

} catch (error) {

    console.warn("테마 설정을 불러올 수 없습니다.", error);

}

renderTheme();

themeToggle.addEventListener("click", () => {

    state.theme =
        state.theme === "light" ? "dark" : "light";

    renderTheme();

    try {

        localStorage.setItem("theme", state.theme);

    } catch (error) {

        console.warn("테마 설정을 저장할 수 없습니다.", error);

    }

});


/* =========================================
   5. 스크롤 이벤트
========================================= */

const handleScroll = () => {

    const scrollPosition = window.scrollY;

    // 60px 이상에서 헤더 스타일 변경
    if (scrollPosition >= 60) {

        header.classList.add("scrolled");

    } else {

        header.classList.remove("scrolled");

    }

    // 300px 이상에서 스크롤 탑 버튼 표시
    scrollTopButton.hidden = scrollPosition < 300;

};

window.addEventListener("scroll", handleScroll, {
    passive: true
});

handleScroll();


/* =========================================
   6. 스크롤 탑 버튼
========================================= */

scrollTopButton.addEventListener("click", () => {

    const reduceMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
    ).matches;

    window.scrollTo({
        top: 0,
        behavior: reduceMotion ? "auto" : "smooth"
    });

});


/* =========================================
   7. 스크롤 애니메이션
========================================= */

if ("IntersectionObserver" in window) {

    const observer = new IntersectionObserver(

        (entries) => {

            entries.forEach((entry) => {

                if (entry.isIntersecting) {

                    entry.target.classList.remove("pending");
                    entry.target.classList.add("visible");

                    observer.unobserve(entry.target);

                }

            });

        },

        {
            threshold: 0.2
        }

    );

    revealElements.forEach((element) => {

        element.classList.add("pending");

        observer.observe(element);

    });

}


/* =========================================
   8. 이메일 검사용 정규표현식
========================================= */

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;


/* =========================================
   9. 입력 필드 렌더링
========================================= */

const renderField = (field) => {

    const errorElement = document.querySelector(
        `#${field.id}-error`
    );

    const errorMessage = formState.errors[field.id];

    errorElement.textContent = errorMessage;

    field.classList.toggle(
        "invalid",
        errorMessage !== ""
    );

    field.setAttribute(
        "aria-invalid",
        String(errorMessage !== "")
    );

};


/* =========================================
   10. 입력값 유효성 검사
========================================= */

const validateField = (field) => {

    const { id, value } = field;

    const trimmedValue = value.trim();

    let errorMessage = "";

    if (trimmedValue === "") {

        switch (id) {

            case "name":
                errorMessage = "이름을 입력해 주세요.";
                break;

            case "email":
                errorMessage = "이메일을 입력해 주세요.";
                break;

            case "message":
                errorMessage = "메시지를 입력해 주세요.";
                break;

        }

    } else if (
        id === "email" &&
        !emailPattern.test(trimmedValue)
    ) {

        errorMessage = "올바른 이메일 형식을 입력해 주세요.";

    }

    formState.errors[id] = errorMessage;

    renderField(field);

    return errorMessage === "";

};


/* =========================================
   11. 성공 메시지 렌더링
========================================= */

const renderFormSuccess = () => {

    formSuccess.textContent = formState.success

        ? "입력 검증에 성공했습니다. 테스트용 폼으로 실제 전송되지는 않습니다."

        : "";

};


/* =========================================
   12. 실시간 입력값 검사
========================================= */

formFields.forEach((field) => {

    field.addEventListener("input", () => {

        formState.success = false;

        renderFormSuccess();

        validateField(field);

    });

});


/* =========================================
   13. Contact 폼 제출
========================================= */

contactForm.addEventListener("submit", (event) => {

    event.preventDefault();

    formState.success = false;

    renderFormSuccess();

    let isValid = true;

    formFields.forEach((field) => {

        if (!validateField(field)) {

            isValid = false;

        }

    });

    if (!isValid) {

        const firstInvalid = contactForm.querySelector(
            ".invalid"
        );

        firstInvalid?.focus();

        return;

    }

    contactForm.reset();

    formState.success = true;

    renderFormSuccess();

    console.log("폼 유효성 검사 성공");

});


/* =========================================
   14. GitHub API 설정
========================================= */

const GITHUB_USERNAME = "pomeg-kkk";

const GITHUB_API =
    `https://api.github.com/users/${GITHUB_USERNAME}/repos`;


/* =========================================
   15. HTML 특수문자 처리
========================================= */

const escapeHTML = (value) => {

    const characters = {
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#39;"
    };

    return String(value).replace(
        /[&<>"']/g,
        (character) => characters[character]
    );

};


/* =========================================
   16. 프로젝트 카드 생성
========================================= */

const createProjectCard = (repo) => {

    // 구조분해 할당
    const {
        name,
        description,
        language,
        stargazers_count,
        forks_count
    } = repo;

    const repoUrl =
        `https://github.com/${GITHUB_USERNAME}/${encodeURIComponent(name)}`;

    // 템플릿 리터럴로 HTML 생성
    return `

        <article class="project-card">

            <h3>${escapeHTML(name)}</h3>

            <p>
                ${escapeHTML(description || "프로젝트 설명이 없습니다.")}
            </p>

            <div class="project-info">

                <span>
                    💻 ${escapeHTML(language || "기타")}
                </span>

                <span>
                    ⭐ ${escapeHTML(stargazers_count)}
                </span>

                <span>
                    🍴 ${escapeHTML(forks_count)}
                </span>

            </div>

            <a href="${escapeHTML(repoUrl)}"
               target="_blank"
               rel="noopener noreferrer">

                GitHub에서 보기 →

            </a>

        </article>

    `;

};


/* =========================================
   17. 프로젝트 상태에 따른 렌더링
========================================= */

const renderProjects = () => {

    const { status, repos, errorMessage } = projectState;

    // 기존 화면 초기화
    projectList.innerHTML = "";
    projectStatus.textContent = "";
    retryButton.hidden = true;
    filterButtons.hidden = true;

    projectList.setAttribute(
        "aria-busy",
        String(status === "loading")
    );

    switch (status) {

        // 로딩 상태
        case "loading":

            projectStatus.textContent =
                "프로젝트를 불러오는 중...";

            break;


        // 성공 상태
        case "success":

            filterButtons.hidden = false;

            filterButtons
                .querySelector('[data-language="all"]')
                .classList.add("active");

            projectList.innerHTML = repos

                .map(createProjectCard)

                .join("");

            break;


        // 빈 데이터 상태
        case "empty":

            projectStatus.textContent =
                "표시할 프로젝트가 없습니다.";

            break;


        // 에러 상태
        case "error":

            projectStatus.textContent =
                `프로젝트를 불러올 수 없습니다. ${errorMessage}`;

            retryButton.hidden = false;

            break;

    }

};


/* =========================================
   18. GitHub API 비동기 호출
========================================= */

const loadProjects = async () => {

    // 중복 요청 방지
    if (projectState.status === "loading") {
        return;
    }

    // 로딩 상태로 변경
    projectState.status = "loading";
    projectState.repos = [];
    projectState.errorMessage = "";

    renderProjects();

    try {

        let repositories = [];
        let page = 1;

        const perPage = 100;

        // 저장소 목록을 페이지 단위로 가져오기
        while (true) {

            const requestUrl =
                `${GITHUB_API}?sort=updated&direction=desc&per_page=${perPage}&page=${page}`;

            const response = await fetch(requestUrl);

            // HTTP 응답 상태 확인
            if (!response.ok) {

                if (
                    response.status === 403 ||
                    response.status === 429
                ) {

                    throw new Error(
                        "API 접근이 제한되었습니다. 잠시 후 다시 시도해 주세요."
                    );

                }

                throw new Error(
                    `HTTP 오류: ${response.status}`
                );

            }

            // JSON 데이터 변환
            const data = await response.json();

            if (!Array.isArray(data)) {

                throw new Error(
                    "올바르지 않은 응답 데이터입니다."
                );

            }

            repositories = repositories.concat(data);

            // 마지막 페이지인지 확인
            if (data.length < perPage) {

                break;

            }

            page += 1;

        }

        projectState.repos = repositories;

        // 성공 또는 빈 상태로 변경
        projectState.status =
            repositories.length === 0 ? "empty" : "success";

        renderProjects();

        console.log(
            `GitHub 저장소 ${repositories.length}개 로딩 완료`
        );

    } catch (error) {

        // 실패 상태로 변경
        projectState.status = "error";

        projectState.errorMessage = error.message;

        renderProjects();

        console.error("GitHub API 오류:", error);

    }

};


/* =========================================
   19. API 재시도 이벤트
========================================= */

retryButton.addEventListener("click", () => {

    loadProjects();

});


/* =========================================
   20. 애플리케이션 초기화
========================================= */

loadProjects();

console.log("포트폴리오 JavaScript 연결 완료");