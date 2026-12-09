// Nut len dau trang. Khung cuon la <body> chu khong phai cua so (style.css dat
// html,body{height:100%} + overflow-x:hidden) -> window.scrollTo khong an gi.
(function () {
    function khungCuon() {
        var ds = [document.scrollingElement, document.documentElement, document.body], i;
        for (i = 0; i < ds.length; i++) {
            if (ds[i] && ds[i].scrollHeight > ds[i].clientHeight + 5) return ds[i];
        }
        return document.scrollingElement || document.documentElement;
    }
    function bind() {
        var el = document.querySelector('.backtop');
        if (!el) return;
        el.addEventListener('click', function (e) {
            e.preventDefault();
            var t = khungCuon();
            if ('scrollBehavior' in document.documentElement.style && t.scrollTo) {
                t.scrollTo({ top: 0, behavior: 'smooth' });
            } else {
                t.scrollTop = 0;
            }
        });
    }
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', bind);
    } else {
        bind();
    }
})();

$(function () {
    var isMobile = screen.width <= 768;

    makeAjaxSearch($('#hot-genre-select'), $('#intro-index').find('.index-intro'), 'hot');
    makeAjaxSearch($('#new-genre-select'), $('#list-index').find('.index-intro'), 'latest');

    function makeAjaxSearch($select, $el, type) {
        $select.on('change', function () {
            var url = ajaxSearchUrl;
            var val = $(this).val();
            $.ajax({
                method: "GET",
                url: url,
                data: {
                    type: type,
                    genre: val
                }
            }).done(function (rs) {
                $el.fadeOut(50, function () {
                    $el.html('');
                    $el.fadeIn(50, function () {
                        $el.html(rs);
                        reShowChapterText();
                    });
                });
            });
        });
    }

    function reShowChapterText() {
        $('.chapter-text').each(function (k, v) {
            if (isMobile) {
                var chapterText = $(this).html();
                chapterText = chapterText.replace('Chapter ', 'C');
                chapterText = chapterText.replace('Volume ', 'V');
                $(this).html(chapterText);
            }
        });
    }

    reShowChapterText();

    $('#page_jump').bind('click', function (e) { e.stopPropagation() });
});

function chapterJump(novelId, currentChapterId, currentChapterSlug) {
    $(".chapter-nav").on("click", "button.chapter_jump", function () {
        $("button.chapter_jump").attr("disabled", !0);
        $.get(ajaxChapterOptionUrl, {
            novelId: novelId,
            currentChapterId: currentChapterId,
        }).done(function (a) {
            $(".chapter_jump").replaceWith(a);
            $('.chapter_jump').val(currentChapterSlug);
            $('.chapter_jump').on('change', function () {
                window.location = $(this).val();
            });
        })
    });
}