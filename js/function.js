
/************* ハンバーガー ***************/
$(function () {

    // 最初は必ず閉じた状態にする
    $('.toggle').removeClass('active');
    $('.rpMenu').removeClass('active');
    $('.toggle').attr('aria-expanded', 'false');

    // ボタンクリックで開閉
    $('.toggle').on('click', function () {

        var isOpen = $(this).hasClass('active');

        $(this).toggleClass('active', !isOpen);
        $('.rpMenu').toggleClass('active', !isOpen);

        $(this).attr('aria-expanded', !isOpen ? 'true' : 'false');

    });

    // メニュー内のリンクをクリックしたら閉じる
    $('.rpMenu a').on('click', function () {

        $('.toggle').removeClass('active').attr('aria-expanded', 'false');
        $('.rpMenu').removeClass('active');

    });

});

/************* colorbox ***************/

// イラスト画像のモーダル
$(function(){

    if ($.fn.colorbox && $('.modal').length) {

        $('.modal').colorbox({
			current: false,
			close: "×",
            rel: 'illust',
            maxWidth: '60%',
            maxHeight: '60%',
            scalePhotos: true
        });

    }

});



/** 青線を消す **/
jQuery(document).on('cbox_closed', function(){

    var reloadOnClosedSettings = jQuery.colorbox.reloadOnClosedSettings;

    if (
        reloadOnClosedSettings &&
        reloadOnClosedSettings.needReloadParent === true &&
        reloadOnClosedSettings.reloadFunc &&
        typeof reloadOnClosedSettings.reloadFunc === "function"
    ) {
        reloadOnClosedSettings.reloadFunc();
    }

});


/************* scroll / topbtn ***************/

$(function(){

    // TOPへ戻るスムーススクロール
    $('#page_top').on('click', function(){

        $('html, body').animate({
            scrollTop: 0
        }, 1200, 'swing');

        return false;

    });

});

/************* topbtn ***************/
$(function(){
	var topBtn = $('#page_top');
	topBtn.hide();	
	$(window).scroll(function(){
		if ($(this).scrollTop() > 400) {
			topBtn.fadeIn();
		} else {
			topBtn.fadeOut();	
		}
	});
	
});

