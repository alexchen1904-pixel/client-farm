var navite_bridge = (function () {
    var t = {};
    t.isInApk = function () {
        if (typeof G_JavaObject4H5 === 'undefined') {
            console.log("isInApk false")
            return false
        } else {
            console.log("isInApk true")
            return true
        }
    }

    t.openUrl = function (url) {
        G_JavaObject4H5?.openUrl(url);
    }

    t.copyTextToClipboard = function (txt) {
        G_JavaObject4H5?.copyText2Clipboard(txt);
    }

    t.setSaveScreenshot = function (pictureName, base64Str) {
        G_JavaObject4H5?.setSaveScreenshot(pictureName, base64Str);
    }

    t.navigateToPage = function (eventType) {
        G_JavaObject4H5?.navigateToPage(eventType);
    }

    return t;
}())

export { navite_bridge };
