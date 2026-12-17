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


/* =========================================
   2. 상태 관리
========================================= */

const state = {
    theme: "light",
    menuOpen: false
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

// 메뉴 선택 시 모바일 메뉴 닫기
navLinks.forEach((link) => {

    link.addEventListener("click", () => {

        state.menuOpen = false;

        renderMenu();

    });

});

// 데스크톱 전환 시 메뉴 상태 초기화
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

// 저장된 테마 불러오기
try {

    const savedTheme = localStorage.getItem("theme");

    if (savedTheme === "dark" || savedTheme === "light") {

        state.theme = savedTheme;

    }

} catch (error) {

    console.warn("테마 설정을 불러올 수 없습니다.", error);

}

renderTheme();

// 테마 변경 이벤트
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

    // 60px 이상 스크롤하면 헤더 스타일 변경
    if (scrollPosition >= 60) {

        header.classList.add("scrolled");

    } else {

        header.classList.remove("scrolled");

    }

    // 300px 이상 스크롤하면 버튼 표시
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
   8. Contact 폼 요소 및 상태 관리
========================================= */

const formFields = contactForm.querySelectorAll(
    "input, textarea"
);

const formSuccess = document.querySelector("#form-success");

const formState = {

    errors: {
        name: "",
        email: "",
        message: ""
    },

    success: false

};

// 이메일 형식 검사용 정규표현식
const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;


/* =========================================
   9. 입력 필드 렌더링
========================================= */

const renderField = (field) => {

    const errorElement = document.querySelector(
        `#${field.id}-error`
    );

    const errorMessage = formState.errors[field.id];

    // 오류 메시지 화면 표시
    errorElement.textContent = errorMessage;

    // 오류 상태에 따라 클래스 변경
    field.classList.toggle(
        "invalid",
        errorMessage !== ""
    );

    // 웹 접근성 속성 변경
    field.setAttribute(
        "aria-invalid",
        String(errorMessage !== "")
    );

};


/* =========================================
   10. 입력값 유효성 검사
========================================= */

const validateField = (field) => {

    // 구조분해 할당
    const { id, value } = field;

    // 문자열 앞뒤 공백 제거
    const trimmedValue = value.trim();

    let errorMessage = "";

    // 필수 입력값 검사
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

    // 상태 변경
    formState.errors[id] = errorMessage;

    // 화면 업데이트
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
   13. Contact 폼 제출 이벤트
========================================= */

contactForm.addEventListener("submit", (event) => {

    // 기본 제출 동작 방지
    event.preventDefault();

    formState.success = false;

    renderFormSuccess();

    let isValid = true;

    // 모든 입력 필드 검증
    formFields.forEach((field) => {

        if (!validateField(field)) {

            isValid = false;

        }

    });

    // 입력값 오류 처리
    if (!isValid) {

        const firstInvalid = contactForm.querySelector(
            ".invalid"
        );

        firstInvalid?.focus();

        return;

    }

    // 정상 입력 시 폼 초기화
    contactForm.reset();

    // 성공 상태 변경
    formState.success = true;

    // 화면 업데이트
    renderFormSuccess();

    console.log("폼 유효성 검사 성공");

});


/* =========================================
   14. JavaScript 초기화 확인
========================================= */

console.log("포트폴리오 JavaScript 연결 완료");