////#header gnb 이동하기
$(function () {
    let headerH = $('header').outerHeight();

    $('.nav a').on('click', function (e) {
        e.preventDefault();

        let target = $(this).attr('href');
        let offsetTop = $(target).offset().top - headerH;

        $('html, body').animate({ scrollTop: offsetTop }, 600);
    });
});



// 메인 슬라이드 
window.addEventListener('load', function () {
    const mainSwiper1 = new Swiper('.main-swiper', {
        loop: true,
        slidesPerView: 1,
        autoplay: {
            delay: 4000,
            disableOnInteraction: false
        },
        navigation: {
            nextEl: '.main-swiper .swiper-button-next',
            prevEl: '.main-swiper .swiper-button-prev',
        },
        pagination: {
            el: '.main-swiper .swiper-pagination',
            clickable: true,
        },
        speed: 700
    });
});

// 카드 슬라이드 
// 먼저 카드 스와이퍼를 초기화
var cardSwiper = new Swiper(".card", {
    effect: "cards",
    grabCursor: true,
});

// 정보 스와이퍼를 초기화하고 카드 스와이퍼와 연동
var infoSwiper = new Swiper(".card_info", {
    pagination: {
        el: ".swiper-pagination",
        clickable: true,
    },
});

// 두 스와이퍼를 서로 제어하도록 설정
cardSwiper.controller.control = infoSwiper;
infoSwiper.controller.control = cardSwiper;


//굿즈
var goodsSwiper = new Swiper('#container4 .swiper-container', {

    // 한 화면에 보여줄 슬라이드 개수
    slidesPerView: 5,

    // 슬라이드 사이 간격
    // 음수 값 → 카드가 서로 겹쳐 보이는 효과
    spaceBetween: -10,

    // 활성 슬라이드를 항상 가운데로 정렬
    centeredSlides: true,

    // 무한 루프 설정
    // 처음과 끝이 자연스럽게 이어짐
    loop: true,

    // 자동 재생 설정
    autoplay: {
        delay: 3000,                // 3초마다 슬라이드 이동
        disableOnInteraction: false // 사용자 조작 후에도 자동 재생 유지
    },

    // 좌우 네비게이션 버튼 설정
    navigation: {
        nextEl: '#container4 .swiper-button-next', // 다음 버튼
        prevEl: '#container4 .swiper-button-prev', // 이전 버튼
    },

    // 하단 페이지네이션(점) 설정
    pagination: {
        el: '#container4 .swiper-pagination', // 페이지네이션 요소
        clickable: true,                       // 클릭 시 해당 슬라이드로 이동
    },

});


// 이벤트 베너 스와이퍼

var swiper = new Swiper(".event_swiper", {
    pagination: {
        el: ".swiper-pagination",
    },
});





new Swiper("#container7 .voice_swiper", {
  slidesPerView: "auto",   // (이미 CSS에서 slide 320px 고정이라 이게 정답)
  spaceBetween: 10,
  loop: true,
  loopAdditionalSlides: 4, // ✅ 4개 반복 안정화

  speed: 3000,             // ✅ 흐르는 속도(원하면 2500~6000 조절)

  freeMode: true,          // ✅ “멈춤 없이” 흘러가게
  freeModeMomentum: false, // ✅ 관성으로 멈칫하는 것 방지

  autoplay: {
    delay: 0,                 // ✅ 딜레이 0 = 연속 흐름
    disableOnInteraction: false, // ✅ 화살표 눌러도 계속 자동재생
  },

  navigation: {
    prevEl: "#container7 .voice_prev",
    nextEl: "#container7 .voice_next",
  },
});


//aside top 버튼 
$(function () {
    //맨 위 부드럽게 이동
    $(".aside button").click(function () {
        $("html,body").animate({
            // 세로위치 0
            scrollTop: '0'
            //1초동안
        }, 1000);
    });

    //일정 구간부터 버튼 나타나게 하기
    $(".aside button").hide();
    // 스크롤하면,
    $(window).scroll(function () {
        // 100보다 크면 보이고, 100보다 작으면 사라진다.
        if ($(this).scrollTop() > 100) {
            $(".aside button").fadeIn()
        } else {
            $(".aside botton").fadeOut()
        }
    });
});
