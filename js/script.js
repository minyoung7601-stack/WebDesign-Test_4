$(function(){
    $("nav>ul>li").on("mouseover focusin", function(){
        $(".sub, .bg").stop().slideDown();
    });
    $("nav>ul>li").on("mouseout focusout", function(){
        $(".sub, .bg").stop().slideUp();
    });
});