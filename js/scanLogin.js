var defaultConfig = {
    // 企业微信配置
    agentId: '',//企业微信内自行获取
    appId: "",//企业微信内自行获取
    callbackUrl: "",//企业微信内自行配置获取
    state: "State",//企业微信内自行配置获取
    appTypeId: "",//
    sourceUrl: "",//
    qrCodeAppId: "",
    qrCodeAppSecret: "",
    externalProxyUrl: "", // 外部代理
};
//定时器id
var timeId = null;
var interval = null;

// var defaultConfig = {}


/**
 * 初始化 界面
 * @param height    界面高度设置
 */
function extracted(height) {
    if ($('#scan-login-div').length <= 0) {
        !(function ($, contextPath) {
            $(function () {
                if (document.getElementById('header')) {

                    $.ajax({
                        type: "get",
                        url: contextPath + "/plugins/servlet/scanLogged?defaultInit=-1",
                        dataType: "json",
                        success: function (data) {

                            if (data != null && data.isLogin && $('#scan-login-div').length <= 0) {
                                if (height) {
                                    $('#gadget-0').css('height', height);
                                }
                                //根据url参数提示是否有权限扫码登录
                                var urlParameters = unescape(location.search);
                                //声明并初始化接收请求参数的对象
                                var requestParameters = {};
                                //如果该求青中有请求的参数，则获取请求的参数，否则打印提示此请求没有请求的参数
                                if (urlParameters.indexOf('?') !== -1) {
                                    //获取请求参数的字符串
                                    var parameters = decodeURI(urlParameters.substr(1));
                                    //将请求的参数以&分割中字符串数组
                                    var parameterArray = parameters.split('&');
                                    //循环遍历，将请求的参数封装到请求参数的对象之中
                                    for (var i = 0; i < parameterArray.length; i++) {
                                        requestParameters[parameterArray[i].split('=')[0]] = (parameterArray[i].split('=')[1]);
                                    }
                                    if (requestParameters.scanError) {
                                        var msgObjError = document.createElement("div")
                                        msgObjError.id = "scan-login-div-error"
                                        msgObjError.className = "aui-message aui-message-error"

                                        msgObjError.style.marginTop = 30;
                                        msgObjError.style.height = 30;
                                        $('.aui-page-header-main').append(msgObjError);
                                    }
                                }
                                if (data.appTypeId === "weChat") {
                                    if (requestParameters.scanError) {
                                        msgObjError.innerHTML = language.UnboundWc
                                    }
                                    //获取当前地址
                                    defaultConfig.sourceUrl = data.baseUrl
                                    defaultConfig.agentId = data.agentId
                                    defaultConfig.appId = data.corpId
                                    defaultConfig.callbackUrl = defaultConfig.sourceUrl + "/plugins/servlet/scanLogged?defaultInit=0"
                                    defaultConfig.appTypeId = data.appTypeId
                                    initQRCode(data.appTypeId)
                                } else if (data.appTypeId === "ding") {
                                    if (requestParameters.scanError) {
                                        msgObjError.innerHTML = language.UnboundDd
                                    }

                                    defaultConfig.appId = data.appId
                                    defaultConfig.sourceUrl = data.baseUrl
                                    defaultConfig.appTypeId = data.appTypeId
                                    defaultConfig.qrCodeAppId = data.qrCodeAppId
                                    defaultConfig.qrCodeAppSecret = data.qrCodeAppSecret
                                    defaultConfig.externalProxyUrl = data.externalProxyUrl
                                    initQRCode(data.appTypeId)

                                } else if (data.appTypeId === "feiShu") {
                                    if (data.qrCodeDisabled !== 1) {
                                        if (requestParameters.scanError) {
                                            msgObjError.innerHTML = language.UnboundFs
                                            if (interval) {
                                                clearInterval(interval);
                                            }
                                        }
                                        defaultConfig.appId = data.agentId
                                        defaultConfig.sourceUrl = data.baseUrl
                                        defaultConfig.appTypeId = data.appTypeId
                                        initQRCode(data.appTypeId)
                                    } else {
                                        if (interval) {
                                            clearInterval(interval);
                                        }
                                    }
                                }
                            } else {
                                if (interval) {
                                    clearInterval(interval);
                                }
                            }
                        },
                        error: function (data) {

                        }
                    })
                }

            })
        }(AJS.$, AJS.contextPath()));
    }
}

function pluginOnloadFunc() {

    /**
     * 处理国际化
     */
    handleLanguage()

    extracted();
    /**
     * 因为提交登录会重置登录界面  所以需要设置定时器定时检查是否错误的点击了登录按钮
     */
    interval = setInterval(function () {
        extracted()
    }, 1000)
}

addLoadListener(pluginOnloadFunc);

//不直接覆盖onload，而是追加处理方法
function addLoadListener(fn) {
    if (typeof window.addEventListener != 'undefined') {
        window.addEventListener('load', fn, false);
    } else if (typeof document.addEventListener != 'undefined') {
        document.addEventListener('load', fn, false);
    } else if (typeof window.attachEvent != 'undefined') {
        window.attachEvent('onload', fn);
    } else {
        var oldfn = window.onload;
        if (typeof window.onload != 'function') {
            window.onload = fn;
        } else {
            window.onload = function () {
                oldfn();
                fn();
            };
        }
    }
}

addLoadListener(pluginOnloadFunc);

var language = {
    scanLogin: "扫码登录",
    AccountLogin: "帐号登录",
    UnboundWc: "您尚未绑定企业微信不能进行扫码登录,请联系管理员!",
    UnboundDd: "您尚未绑定钉钉不能进行扫码登录,请联系管理员!",
    UnboundFs: "您尚未绑定飞书不能进行扫码登录,请联系管理员!",
}

function handleLanguage() {
    var lan = getLocal();
    if (lan === "en") {
        //英文
        language.scanLogin = "Scan code login";
        language.AccountLogin = "Account login";
        language.UnboundWc = "Unbound enterprise WeChat can not scan code login, please contact the administrator!";
        language.UnboundDd = "Unbound enterprise DingTalk can not scan code login, please contact the administrator!";
        language.UnboundFs = "Unbound enterprise FeiShu can not scan code login, please contact the administrator!";

    }
}


function loadScriptDing(callback) {
    var s = document.createElement("script");
    s.setAttribute(
        "src",
        "https://g.alicdn.com/dingding/dinglogin/0.0.5/ddLogin.js"
    );
    document.head.appendChild(s);
    s.onload = function () {
        callback();
    };
}

function loadScriptWeChat(callback) {
    var s = document.createElement("script");
    s.setAttribute(
        "src",
        "https://rescdn.qqmail.com/node/ww/wwopenmng/js/sso/wwLogin-1.0.0.js"
    );
    document.head.appendChild(s);
    s.onload = function () {
        callback();
    };
}

function loadScriptFeiShu(callback) {
    var s = document.createElement("script");
    s.setAttribute(
        "src",
        // "https://sf3-cn.feishucdn.com/obj/static/lark/passport/qrcode/LarkSSOSDKWebQRCode-1.0.1.js"
        "https://lf-package-cn.feishucdn.com/obj/feishu-static/lark/passport/qrcode/LarkSSOSDKWebQRCode-1.0.3.js"
    );
    document.head.appendChild(s);
    s.onload = function () {
        callback();
    };
}


function addScript(url) {
    var script = document.createElement('script');
    script.setAttribute('type', 'text/javascript');
    script.setAttribute('src', url);
    document.getElementsByTagName('head')[0].appendChild(script);
}

//初始化二维码
function initQRCode(key) {
    var ct = document.getElementsByName('loginform');
    var lf = document.getElementById('login-form');
    var msgObj = document.createElement("div")
    msgObj.id = "scan-login-div"
    msgObj.className = "scan-login-div"
    msgObj.style.width = "auto"
    msgObj.style.marginLeft = "15px"
    msgObj.style.display = "block"
    msgObj.style.position = "absolute"


    var msgObjView = document.createElement("div")
    msgObjView.id = "scan-login-div-view-scan"
    msgObjView.className = "scan-login-div-view-scan"
    msgObjView.style.width = "100%"
    msgObjView.style.display = "none"

    var msgObjViewXf = document.createElement("div")
    msgObjViewXf.id = "scan-login-div-view-scan-xf"
    msgObjViewXf.className = "scan-login-div-view-scan-xf"
    msgObjViewXf.style.width = "100%"
    msgObjViewXf.style.display = "none"
    msgObjViewXf.onmouseout = mOut;

    if (ct.length) {
        ct[0].append(msgObj);
        ct[0].append(msgObjView);
        document.getElementById("page").append(msgObjViewXf)
    }
    if (lf) {
        lf.append(msgObj);
        lf.append(msgObjView);
        document.getElementById("page").append(msgObjViewXf)
    }
    //调整‘扫码登录位置’
    changePosition();
    if (key === "weChat") {
        // 查询问题

        $.ajax({
            type: "get",
            cache: "false",
            url: "https://rescdn.qqmail.com/node/ww/wwopenmng/js/sso/wwLogin-1.0.0.js",
            data: "",
            dataType: "jsonp",
            complete: function (data) {
                if (data.status === 200) {
                    msgObj.innerHTML = '<a href="javascript:void(0);" class="aui-button aui-style aui-button-link" onmouseover="mOver(this)" onmouseout="mOut(this)"  onclick="openQRCode()">' + language.scanLogin + '</a>';
                    if ($('#scan-login-div-view-scan-xf').length > 0)
                        viewQRCode(key, "scan-login-div-view-scan-xf", 120, "block", "none")
                } else {
                    console.log("网络异常")
                }
            }
        })
    }
    if (key === "ding") {
        //钉钉不支持更改二维码尺寸   所以无法实现鼠标放上移除事件功能
        $.ajax({
            type: "get",
            cache: "false",
            url: "https://g.alicdn.com/dingding/dinglogin/0.0.5/ddLogin.js",
            data: "",
            dataType: "jsonp",
            complete: function (data) {
                if (data.status === 200) {
                    msgObj.innerHTML = '<a href="javascript:void(0);" class="aui-button aui-style aui-button-link"  onmouseover="mOver(this)" onmouseout="mOut(this)" onclick="openQRCode()">' + language.scanLogin + '</a>';
                    if ($('#scan-login-div-view-scan-xf').length > 0)
                        viewQRCode(key, "scan-login-div-view-scan-xf", 310)
                } else {
                    console.log("网络异常")
                }
            }
        })


    }
    if (key === "feiShu") {
        //飞书
        $.ajax({
            type: "get",
            cache: "false",
            url: "https://sf3-cn.feishucdn.com/obj/static/lark/passport/qrcode/LarkSSOSDKWebQRCode-1.0.1.js",
            data: "",
            dataType: "jsonp",
            complete: function (data) {
                if (data.status === 200) {
                    if ($('#scan-login-div-view-scan-xf').length > 0)
                        viewQRCode(key, "scan-login-div-view-scan-xf", 310)

                    msgObj.innerHTML = '<a href="javascript:void(0);" class="aui-button aui-style aui-button-link"  onmouseover="mOver(this)" onmouseout="mOut(this)" onclick="openQRCode()">' + language.scanLogin + '</a>';
                } else {
                    console.log("网络异常")
                }
            }
        })


    }
    if ($('#scan-login-div-view-scan').length > 0) {
        viewQRCode(key, "scan-login-div-view-scan", key === "ding" ? null : 200)
    }
}

/**
 * 展示二维码界面
 * @param key
 */
function openQRCode() {
    $('#scan-login-div-view-scan-xf').css("display", "none")
    $('#scan-login-div-out').css("display", "block")
    // $('#scan-login-div-out').css("margin-top", "-85px")
    $('#scan-login-div-view-scan').css("display", "block")
    $('.scan-login-div').css("display", "none")
    $('#loginform .buttons-container').css("display", "none")
    $('#loginform .field-group').css("display", "none")
    $('#loginform .group').css("display", "none")
    $('#gadget-0').css('height', 380);
    if ($('#usernameerror').length > 0) {
        $('#main').css('min-height', 638);
        $('#gadget-0').css('height', 440);
    }
    $('#login-form .form-body').css("display", "none")
    $('#login-form .form-footer').css("display", "none")
}


/**
 * 绘制二维码
 * @param id        二维码展示的div的id
 * @param size          二维码大小
 * @param viewTitle     是否展示头信息         block  /  none.updateIssue(
 * @param viewInfo      是否展示info信息      block  /  none
 */
function viewQRCode(key, id, size, viewTitle, viewInfo) {
    if (key === "ding") {
        var url = defaultConfig.sourceUrl + "/plugins/servlet/scanLoggedDd?defaultInit=0";//'http://wechat.vip3gz.idcfengye.com/jira'
        loadScriptDing(function () {
            var ddConf = {
                id: id,
                style: "border:none;background-color:#FFFFFF;",
                width: size ? size : "365",
                height: size ? size : "290"
            }
            //'dingoaxzyv8w3ltjqn5qre'
            ddConf["goto"] = encodeURIComponent(defaultConfig.externalProxyUrl + 'connect/oauth2/sns_authorize?appid=' + defaultConfig.qrCodeAppId + '&response_type=code&scope=snsapi_login&state=STATE&redirect_uri=' + url) //请参考注释里的方式
            var obj = DDLogin(ddConf);
            //通过展示二维码的div   调整二维码的宽高
            var vsx = document.getElementById("scan-login-div-view-scan-xf").getElementsByTagName("iframe");
            var vs = document.getElementById("scan-login-div-view-scan").getElementsByTagName("iframe");

            if (vsx.length > 0) {
                vsx[0].style.width = '100%'
                vsx[0].style.align = 'middle'
            }
            if (vs.length > 0) {
                vs[0].style.width = '100%'
                vs[0].style.align = 'middle'
            }
        });

        var handleMessage = function (event) {
            var origin = event.origin;

            if (origin === defaultConfig.externalProxyUrl) { //判断是否来自ddLogin扫码事件。
                var loginTmpCode = event.data; //拿到loginTmpCode后就可以在这里构造跳转链接进行跳转了

                window.location.href =
                    defaultConfig.externalProxyUrl + "oauth2/sns_authorize?appid=" + defaultConfig.qrCodeAppId + "&response_type=code&scope=snsapi_login&state=STATE&redirect_uri=" + url + "&loginTmpCode=" +
                    loginTmpCode;
            }
        };
        if (typeof window.addEventListener != 'undefined') {
            window.addEventListener('message', handleMessage, false);
        } else if (typeof window.attachEvent != 'undefined') {
            window.attachEvent('onmessage', handleMessage);
        }
    }
    if (key === "weChat") {
        var content =
            ".impowerBox .qrcode {width: " + size + "px;}" +
            ".impowerBox .title {display: " + viewTitle + ";margin-top:20px}" +
            ".impowerBox .info {display:  " + viewInfo + ";}" +
            ".status_icon {display: none  !important}" +
            ".impowerBox .status {text-align:center;}";

        var blob = new Blob([content], {type: "text/css;"});
        var reader = new FileReader();
        reader.readAsDataURL(blob);

        loadScriptWeChat(function () {
            var w = defaultConfig;
            if (size && size <= 120) {
                window.WwLogin({
                    id: id,
                    appid: w.appId,
                    agentid: w.agentId,
                    redirect_uri: w.callbackUrl,
                    state: w.state,
                    href: "data:text/css;base64,LmltcG93ZXJCb3ggLnFyY29kZSB7d2lkdGg6IDEyMHB4O30uaW1wb3dlckJveCAudGl0bGUge2Rpc3BsYXk6IGJsb2NrO21hcmdpbi10b3A6MjBweH0uaW1wb3dlckJveCAuaW5mbyB7ZGlzcGxheTogIG5vbmU7fS5zdGF0dXNfaWNvbiB7ZGlzcGxheTogbm9uZSAgIWltcG9ydGFudH0uaW1wb3dlckJveCAuc3RhdHVzIHt0ZXh0LWFsaWduOmNlbnRlcjt9"
                });
            } else {
                window.WwLogin({
                    id: id,
                    appid: w.appId,
                    agentid: w.agentId,
                    redirect_uri: w.callbackUrl,
                    state: w.state,
                    href: "data:text/css;base64,LmltcG93ZXJCb3ggLnFyY29kZSB7d2lkdGg6IDIwMHB4O30uaW1wb3dlckJveCAudGl0bGUge2Rpc3BsYXk6IHRydWU7bWFyZ2luLXRvcDo4cHh9LmltcG93ZXJCb3ggLmluZm8ge2Rpc3BsYXk6ICB0cnVlO30uc3RhdHVzX2ljb24ge2Rpc3BsYXk6IG5vbmUgICFpbXBvcnRhbnR9LmltcG93ZXJCb3ggLnN0YXR1cyB7dGV4dC1hbGlnbjpjZW50ZXI7fQ=="
                });
            }
            //通过展示二维码的div   调整二维码的宽高
            var vsx = document.getElementById("scan-login-div-view-scan-xf").getElementsByTagName("iframe");
            var vs = document.getElementById("scan-login-div-view-scan").getElementsByTagName("iframe");
            if (vsx.length > 0) {
                vsx[0].style.width = '100%'
                vsx[0].style.height = '200px'
            }
            if (vs.length > 0) {
                vs[0].style.width = '100%'
                vs[0].style.height = '300px'
            }
        });
    }
    if (key === "feiShu") {
        var url = defaultConfig.sourceUrl + "/plugins/servlet/scanLogged?defaultInit=0";
        var gotoUrl = "https://passport.feishu.cn/suite/passport/oauth/authorize?client_id=" + defaultConfig.appId + "&response_type=code&state=STATE&redirect_uri=" + url;
        // var gotoUrl = "https://passport.feishu.cn/suite/passport/oauth/authorize?client_id=CLIENT_ID&redirect_uri=REDIRECT_URI&response_type=code&state=STATE"

        var QRLoginObj;

        loadScriptFeiShu(function () {
            var feiShuConf = {
                id: id,
                width: "250",
                height: "250",
                style: "border:none;background-color:#FFFFFF;",
            }
            feiShuConf["goto"] = gotoUrl;

            QRLoginObj = window.QRLogin(feiShuConf);
            //通过展示二维码的div   调整二维码的宽高
            var vsx = document.getElementById("scan-login-div-view-scan-xf").getElementsByTagName("iframe");
            var vs = document.getElementById("scan-login-div-view-scan").getElementsByTagName("iframe");

            if (vsx.length > 0) {
                vsx[0].style.width = '100%'
                vsx[0].style.height = '300px'
            }
            if (vs.length > 0) {
                vs[0].style.width = '100%'
                vs[0].style.height = '300px'
            }

        });
        var handleMessage = function (event) {
            var origin = event.origin;
            try {
                if (QRLoginObj.matchOrigin(event.origin) && QRLoginObj.matchData(event.data)) { //判断是否来自feiShu扫码事件。
                    var loginTmpCode = event.data; //拿到loginTmpCode后就可以在这里构造跳转链接进行跳转了
                    window.location.href = gotoUrl + "&loginTmpCode=" + loginTmpCode;
                }
            } catch (e) {
                console.log(e)
            }
        };

        if (typeof window.addEventListener != 'undefined') {
            window.addEventListener('message', handleMessage, false);
        } else if (typeof window.attachEvent != 'undefined') {
            window.attachEvent('onmessage', handleMessage);
        }
    }

    var ct1 = document.getElementById('login-container');
    var lf = document.getElementById('login-form');
    var msgObjOut = document.createElement("div")
    msgObjOut.id = "scan-login-div-out"
    msgObjOut.className = "scan-login-div-out"
    msgObjOut.style.display = "none"

    msgObjOut.innerHTML = '<a href="javascript:void(0);" class="aui-button aui-style aui-button-link" onclick="closeQRCode()">' + language.AccountLogin + '</a>';
    if (ct1) {
        ct1.appendChild(msgObjOut);
    }
    if (lf) {
        lf.append(msgObjOut);
    }

};

//关闭二维码  打开帐号密码界面
var closeQRCode = function () {
    $('#scan-login-div').css("display", " initial")
    $('#scan-login-div-out').css("display", "none")
    $('#scan-login-div-view-scan').css("display", "none")
    $('#loginform .buttons-container').css("display", "block")
    $('#loginform .field-group').css("display", "block")
    $('#loginform .group').css("display", "block")
    var height = 216;
    if ($("#login-container").length > 0) {
        if ($("#login-container")[0].offsetWidth - $(".buttons")[0].offsetWidth <= 30) {
            height = 260
        }
    }
    $('#gadget-0').css('height', height);
    if ($('#usernameerror').length > 0) {
        $('#gadget-0').css('height', 319);
    }
    $('#login-form .form-body').css("display", "block")
    $('#login-form .form-footer').css("display", "block")
}

//鼠标移动到当前对象的事件
function mOver() {
    if (null != timeId) {
        clearTimeout(timeId);
    }
    var msgObj1 = document.getElementById("scan-login-div-view-scan-xf")

    msgObj1.style.display = "block"
    msgObj1.style.position = "absolute";/*这里一定要设置*/
    msgObj1.style.zIndex = 9999;/*这里是该元素与显示屏的距离，据说越大越好，因为没有它也是可以的*/
    var bc = document.getElementById("scan-login-div").getBoundingClientRect()

    //获取页面滚动条位置（x轴）
    var left = document.documentElement.scrollLeft
    //获取页面滚动条位置（y轴）
    var top = document.documentElement.scrollTop
    var bcLeft = bc.left + left

    var bcTop = bc.top - 315 + top
    if (defaultConfig.appTypeId === "ding") {
        msgObj1.style.width = "250px"
        msgObj1.style.height = "310px";
    } else if (defaultConfig.appTypeId === "feiShu") {
        bcTop = bc.top - 315 + top
        msgObj1.style.width = "300px"
        msgObj1.style.height = "300px";
    } else {
        bcTop = bc.top - 205 + top
        msgObj1.style.width = "200px"
        msgObj1.style.height = "200px";
    }
    msgObj1.style.top = bcTop + "px";
    msgObj1.style.left = bcLeft + "px";
    msgObj1.style.border = "1px solid #cccccc";
    msgObj1.style.backgroundColor = "#F8F8F8";
    msgObj1.style.borderRadius = "5px"

}

var $ = AJS.$
//全局变量
var x, y;
$(document).mousemove(function (e) {
    x = e.pageX;
    y = e.pageY;
});

//页面大小监听
window.addEventListener('resize', function () {
    changePosition();
})

//如果div宽度小于最小值，调整‘扫码登录’位置
function changePosition() {
    // 变化后需要做的事
    var ct = document.getElementsByName('loginform');
    var lf = document.getElementById('login-form');
    var msgObj = document.getElementById("scan-login-div");

    if (ct.length) {
        if ($("#login-container")[0].offsetWidth - $(".buttons")[0].offsetWidth <= 30) {
            msgObj.style.bottom = "-11px"
            msgObj.style.marginLeft = "63px"
        } else {
            msgObj.style.bottom = "16px"
        }
    }
    if (lf) {
        var pagePanel = $('.aui-page-panel');
        if (pagePanel[0].offsetWidth < 576) {
            msgObj.style.bottom = "-20px"
        } else {
            msgObj.style.bottom = "3px"
        }
    }
}


//鼠标y移除事件
function mOut() {
    timeId = setTimeout(function (event) {
        var div = $('#scan-login-div-view-scan-xf');//获取你想要的DIV
        if (div.length > 0) {
            var y1 = div.offset().top;  //div上面两个的点的y值
            var y2 = y1 + div.height();//div下面两个点的y值
            var x1 = div.offset().left;  //div左边两个的点的x值
            var x2 = x1 + div.width();  //div右边两个点的x的值
            var showFlag = false;
            if (x < x1 || x > x2 || y < y1 || y > y2) {
                var textDiv = $('#scan-login-div');
                if (textDiv.length > 0) {
                    var yy1 = textDiv.offset().top;  //div上面两个的点的y值
                    var yy2 = yy1 + textDiv.height();//div下面两个点的y值
                    var xx1 = textDiv.offset().left;  //div左边两个的点的x值
                    var xx2 = xx1 + textDiv.width();  //div右边两个点的x的值
                    if (x < xx1 || x > xx2 || y < yy1 || y > yy2) {
                        // 鼠标不在该DIV中
                        showFlag = true;
                    }
                }
                if (showFlag) {
                    // 鼠标不在该DIV中
                    $('#scan-login-div-view-scan-xf').css("display", "none")
                }
            }
        }
    }, 500);
}

/**
 * 获取系统语言
 */
function getLocal() {
    var result = 'en';
    $.ajax({
        url: AJS.contextPath() + '/rest/activity-stream/latest/i18n/key/com.shdsd.plugin.connector.jira.language',
        type: 'get',
        async: false,
        success: function (data) {
            if (data) {
                result = data;
            }
        },
        error: function (data) {
            console.log(data);
        }
    })
    return result;
}
