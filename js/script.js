$(function () {
    //메뉴
    $("nav>ul>li").on("mouseover focusin", function () {
        $(".sub, .bg").stop().slideDown();
    });
    $("nav>ul>li").on("mouseout focusout", function () {
        $(".sub, .bg").stop().slideUp();
    });

    //슬라이드(페이드)
    $(".slide a:gt(0)").hide() //첫번째 이미지 빼고 숨기고 3초 반복 시작
    setInterval(function () {
        $(".slide a:first")
            .fadeOut(1000) //첫번째 이미지 서서히 사라짐
            .next("a").fadeIn(1000) //다음 이미지 서서히 나타남
            .end().appendTo(".slide"); //끝내고 이미지를 슬라이드 뒤로 이동
    }, 3000);

    //팝업
    $(".notice>ul>li:first").click(function () {
        $(".popup").show()
    });
    $("button").click(function () {
        $(".popup").hide();
    });
});