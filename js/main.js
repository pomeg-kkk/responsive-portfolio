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
const typingText = document.querySelector("#typing-text");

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
    selectedLanguage: "all",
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
   4. 다크 모드 및 시스템 테마 감지
========================================= */

const systemTheme = window.matchMedia(
    "(prefers-color-scheme: dark)"
);

let hasManualTheme = false;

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

// 기본 시스템 테마 확인
state.theme = systemTheme.matches ? "dark" : "light";

// 저장된 사용자 설정 확인
try {

    const savedTheme = localStorage.getItem("theme");

    if (savedTheme === "dark" || savedTheme === "light") {

        state.theme = savedTheme;

        hasManualTheme = true;

    }

} catch (error) {

    console.warn("테마 설정을 불러올 수 없습니다.", error);

}

renderTheme();

// 사용자 테마 변경
themeToggle.addEventListener("click", () => {

    state.theme =
        state.theme === "light" ? "dark" : "light";

    hasManualTheme = true;

    renderTheme();

    try {

        localStorage.setItem("theme", state.theme);

    } catch (error) {

        console.warn("테마 설정을 저장할 수 없습니다.", error);

    }

});

// 시스템 테마 변경 감지
systemTheme.addEventListener("change", (event) => {

    if (!hasManualTheme) {

        state.theme = event.matches ? "dark" : "light";

        renderTheme();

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
   8. Hero 타이핑 애니메이션
========================================= */

const startTyping = () => {

    const reduceMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
    ).matches;

    if (reduceMotion) {

        return;

    }

    const originalText = typingText.textContent.trim();

    const characters = [...originalText];

    let index = 0;

    typingText.textContent = "";

    const typeCharacter = () => {

        if (index < characters.length) {

            typingText.textContent += characters[index];

            index += 1;

            setTimeout(typeCharacter, 60);

        }

    };

    typeCharacter();

};


/* =========================================
   9. 이메일 검사용 정규표현식
========================================= */

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;


/* =========================================
   10. 입력 필드 렌더링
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
   11. 입력값 유효성 검사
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
   12. 성공 메시지 렌더링
========================================= */

const renderFormSuccess = () => {

    formSuccess.textContent = formState.success

        ? "입력 검증에 성공했습니다. 테스트용 폼으로 실제 전송되지는 않습니다."

        : "";

};


/* =========================================
   13. 실시간 입력값 검사
========================================= */

formFields.forEach((field) => {

    field.addEventListener("input", () => {

        formState.success = false;

        renderFormSuccess();

        validateField(field);

    });

});


/* =========================================
   14. Contact 폼 제출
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
   15. GitHub API 설정
========================================= */

const GITHUB_USERNAME = "pomeg-kkk";

const GITHUB_API =
    `https://api.github.com/users/${GITHUB_USERNAME}/repos`;


/* =========================================
   16. HTML 특수문자 처리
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
   17. 프로젝트 카드 생성
========================================= */

const createProjectCard = (repo) => {

    const {
        name,
        description,
        language,
        stargazers_count,
        forks_count
    } = repo;

    const repoUrl =
        `https://github.com/${GITHUB_USERNAME}/${encodeURIComponent(name)}`;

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
   18. 언어별 필터 버튼 생성
========================================= */

const renderFilterButtons = () => {

    // 저장소 언어 목록 추출
    const languages = projectState.repos.map(
        (repo) => repo.language || "기타"
    );

    // Set으로 중복 언어 제거
    const uniqueLanguages = [...new Set(languages)].sort();

    const filterOptions = ["all", ...uniqueLanguages];

    filterButtons.innerHTML = "";

    filterOptions.forEach((language) => {

        const button = document.createElement("button");

        button.type = "button";

        button.dataset.language = language;

        button.textContent =
            language === "all" ? "전체" : language;

        filterButtons.appendChild(button);

    });

};


/* =========================================
   19. 프로젝트 필터링
========================================= */

const getFilteredProjects = () => {

    const { repos, selectedLanguage } = projectState;

    if (selectedLanguage === "all") {

        return repos;

    }

    return repos.filter((repo) => {

        return (repo.language || "기타") === selectedLanguage;

    });

};


/* =========================================
   20. 프로젝트 상태별 렌더링
========================================= */

const renderProjects = () => {

    const {
        status,
        errorMessage,
        selectedLanguage
    } = projectState;

    projectList.innerHTML = "";
    projectStatus.textContent = "";
    retryButton.hidden = true;
    filterButtons.hidden = true;

    projectList.setAttribute(
        "aria-busy",
        String(status === "loading")
    );

    switch (status) {

        case "loading":

            projectStatus.textContent =
                "프로젝트를 불러오는 중...";

            break;


        case "success":

            filterButtons.hidden = false;

            // 선택된 필터 버튼 스타일 변경
            filterButtons.querySelectorAll("button").forEach(
                (button) => {

                    const isActive =
                        button.dataset.language === selectedLanguage;

                    button.classList.toggle("active", isActive);

                    button.setAttribute(
                        "aria-pressed",
                        String(isActive)
                    );

                }
            );

            // 선택된 언어의 저장소 목록
            const filteredProjects = getFilteredProjects();

            if (filteredProjects.length === 0) {

                projectStatus.textContent =
                    "표시할 프로젝트가 없습니다.";

            } else {

                projectList.innerHTML = filteredProjects

                    .map(createProjectCard)

                    .join("");

            }

            break;


        case "empty":

            projectStatus.textContent =
                "표시할 프로젝트가 없습니다.";

            break;


        case "error":

            projectStatus.textContent =
                `프로젝트를 불러올 수 없습니다. ${errorMessage}`;

            retryButton.hidden = false;

            break;

    }

};


/* =========================================
   21. 필터 버튼 클릭 이벤트
========================================= */

filterButtons.addEventListener("click", (event) => {

    const button = event.target.closest(
        "button[data-language]"
    );

    if (!button || projectState.status !== "success") {

        return;

    }

    // 필터 상태 변경
    projectState.selectedLanguage = button.dataset.language;

    // 화면 업데이트
    renderProjects();

});


/* =========================================
   22. GitHub API 비동기 호출
========================================= */

const loadProjects = async () => {

    if (projectState.status === "loading") {

        return;

    }

    projectState.status = "loading";
    projectState.repos = [];
    projectState.selectedLanguage = "all";
    projectState.errorMessage = "";

    renderProjects();

    try {

        let repositories = [];
        let page = 1;

        const perPage = 100;

        while (true) {

            const requestUrl =
                `${GITHUB_API}?sort=updated&direction=desc&per_page=${perPage}&page=${page}`;

            const response = await fetch(requestUrl);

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

            const data = await response.json();

            if (!Array.isArray(data)) {

                throw new Error(
                    "올바르지 않은 응답 데이터입니다."
                );

            }

            repositories = repositories.concat(data);

            if (data.length < perPage) {

                break;

            }

            page += 1;

        }

        projectState.repos = repositories;

        projectState.status =
            repositories.length === 0 ? "empty" : "success";

        if (projectState.status === "success") {

            renderFilterButtons();

        }

        renderProjects();

        console.log(
            `GitHub 저장소 ${repositories.length}개 로딩 완료`
        );

    } catch (error) {

        projectState.status = "error";

        projectState.errorMessage = error.message;

        renderProjects();

        console.error("GitHub API 오류:", error);

    }

};


/* =========================================
   23. API 재시도 이벤트
========================================= */

retryButton.addEventListener("click", () => {

    loadProjects();

});


/* =========================================
   24. 애플리케이션 초기화
========================================= */

startTyping();

loadProjects();

console.log("포트폴리오 JavaScript 연결 완료");