function toggleFullScreen(iframeId) {
    var iframeElement = document.getElementById(iframeId) || document.getElementById(iframeId.replace("iframe","iframe_"));
    if (!document.mozFullScreen && !document.webkitFullScreen) {
        if (iframeElement.mozRequestFullScreen) {
            iframeElement.mozRequestFullScreen();
        } else {
            iframeElement.webkitRequestFullScreen(Element.ALLOW_KEYBOARD_INPUT);
        }
    } else {
        if (document.mozCancelFullScreen) {
            document.mozCancelFullScreen();
        } else {
            document.webkitCancelFullScreen();
        }
    }
}


