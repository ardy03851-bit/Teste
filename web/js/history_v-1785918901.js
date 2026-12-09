/**
 * Khoi "Your novel reading" o trang chu.
 *
 * Doc cookie 'novels_history' (do reader.js ghi khi doc chuong) roi dung hai khoi:
 * mot o cot chinh, mot o cot ben — dung cau truc the va class cua ban cu
 * (_index/_script.php) de CSS hien co ap dung y nguyen.
 *
 * Ten cookie va dinh dang giu nguyen, nen nguoi doc cu mo trang chu la thay ngay
 * lich su cu cua ho, khong mat gi.
 */
(function () {
    'use strict';

    function readCookie(name) {
        var parts = document.cookie.split('; ');
        for (var i = 0; i < parts.length; i++) {
            var kv = parts[i].split('=');
            if (kv[0] === name) {
                try { return decodeURIComponent(kv.slice(1).join('=')); } catch (e) { return ''; }
            }
        }
        return '';
    }

    /*
     * Ten truyen trong CSDL da o dang DA MA HOA HTML san tu he cu:
     * "Don&#039;t Call Me Auntie". Chuoi do di thang vao cookie, roi esc() ma hoa
     * them lan nua -> "&amp;#039;" -> nguoi doc thay chu "Don&#039;t" tren trang chu.
     *
     * Nen phai GIAI MA truoc roi moi MA HOA lai — dung thu tu ma View::e() ben PHP
     * dang lam. Chi giai dung sau ky hieu htmlspecialchars() sinh ra, khong dung
     * innerHTML de giai, nen khong mo them duong cho ma la vao.
     *
     * Lam o day (khong chi sua cho ghi cookie) vi cookie cu tren may nguoi doc
     * van dang chua chuoi da ma hoa — sua moi cho ghi thi ho phai doc lai tung
     * truyen moi het loi.
     */
    function decode(s) {
        return String(s == null ? '' : s)
            .replace(/&#0*39;|&apos;/g, "'")
            .replace(/&quot;/g, '"')
            .replace(/&lt;/g, '<')
            .replace(/&gt;/g, '>')
            .replace(/&amp;/g, '&');
    }

    function esc(s) {
        return decode(s)
            .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
            .replace(/"/g, '&quot;').replace(/'/g, '&#39;');
    }

    /*
     * Dia chi cho thuoc tinh href — CHI nhan duong dan noi bo.
     *
     * esc() lo phan ky tu dac biet, nhung khong chan duoc "javascript:...".
     * Dia chi o day lay tu COOKIE, ma cookie thi nguoi dung tu sua duoc, va
     * mot loi XSS o bat ky dau khac cung ghi duoc vao no. Luc do moi muc trong
     * khoi "Your novel reading" thanh mot lien ket chay ma.
     *
     * Chi nhan chuoi bat dau bang MOT dau gach cheo. Loai luon "//..." (dia chi
     * sang ten mien khac) va "/\..." (trinh duyet doi \ thanh / khi doc).
     * Khong hop le -> tra ve "/" thay vi bo lien ket, de bo cuc khong vo.
     */
    function safeUrl(s) {
        var u = decode(s == null ? '' : String(s));
        if (u.charAt(0) !== '/' || u.charAt(1) === '/' || u.charAt(1) === '\\') {
            return '/';
        }
        return esc(u);
    }

    var main = document.getElementById('novel-history-main');
    var side = document.getElementById('novel-history-sidebar');
    if (!main && !side) return;

    var raw = readCookie('novels_history');
    if (!raw) return;

    var list;
    try { list = JSON.parse(raw); } catch (e) { return; }
    if (!Array.isArray(list) || list.length === 0) return;

    list = list.slice(0, 5);

    function build(target, titleCls, chapCls) {
        if (!target) return;

        var html = '<div class="title-list"><h2>Your novel reading</h2></div>';

        for (var i = 0; i < list.length; i++) {
            var n = list[i];
            if (!n || !n.url || !n.chapter) continue;

            html += '<div class="row">'
                  +   '<div class="' + titleCls + '">'
                  +     '<span class="glyphicon glyphicon-chevron-right"></span>'
                  +     '<h3><a href="' + safeUrl(n.url) + '">' + esc(n.name) + '</a></h3>'
                  +   '</div>'
                  +   '<div class="' + chapCls + ' text-info">&nbsp;&nbsp;'
                  +     '<a href="' + safeUrl(n.chapter.url) + '"><span class="chapter-text">'
                  +       esc(n.chapter.name) + '</span></a>'
                  +   '</div>'
                  + '</div>';
        }

        target.innerHTML = html;
    }

    build(main, 'col-xs-7 col-sm-6 col-md-8 col-title-history', 'col-xs-5 col-sm-6 col-md-4');
    build(side, 'col-md-5 col-lg-7', 'col-md-7 col-lg-5');
})();
