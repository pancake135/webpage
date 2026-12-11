// ===== 1. 로딩 화면 =====
// 페이지가 다 열리면 0.8초 뒤에 로딩 화면을 숨긴다
window.addEventListener("load", function () {
    setTimeout(function () {
        document.getElementById("loading").classList.add("hide");
    }, 800);
});


// ===== 2. 햄버거 메뉴 =====
let menuIcon = document.getElementById("menu-icon");
let sideMenu = document.getElementById("side-menu");

// 버튼을 누르면 메뉴가 열리고, 다시 누르면 닫힌다
menuIcon.addEventListener("click", function () {
    menuIcon.classList.toggle("open");
    sideMenu.classList.toggle("open");
});


// ===== 3. 프로젝트 분류 필터 (Projects.html에만 있음) =====
let filterBtns = document.querySelectorAll(".filter-btn");
let cards = document.querySelectorAll(".project-card");

for (let i = 0; i < filterBtns.length; i++) {
    filterBtns[i].addEventListener("click", function () {
        let tag = filterBtns[i].dataset.tag;

        // 누른 버튼만 빨간색으로
        for (let j = 0; j < filterBtns.length; j++) {
            filterBtns[j].classList.remove("selected");
        }
        filterBtns[i].classList.add("selected");

        // 카드 보이기 / 숨기기
        for (let k = 0; k < cards.length; k++) {
            // "markup javascript" → ["markup", "javascript"] 로 나눠서 비교
            let cardTags = cards[k].dataset.tags.split(" ");

            if (tag == "all" || cardTags.includes(tag)) {
                cards[k].style.display = "block";
            } else {
                cards[k].style.display = "none";
            }
        }
    });
}