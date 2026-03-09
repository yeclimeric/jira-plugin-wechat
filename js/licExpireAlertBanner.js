/**
 * 许可  即将到期 - Jira 顶部红条提示 或者 您已多次试用插件请购买正版许可
 * (许可  无效/已过期  不提示)
 *
 * 注意：此 js 的作用域很广，涉及到 Jira 的所有页面！！！！！！一定要谨慎，先 getElementById，再做具体操作！！！！！！
 */
!(function ($, contextPath) {
    $(function () {
        // var artifactId = null;
        // $.ajax({
        //     type: "get",
        //     url: contextPath + "/rest/weChat-jira/latest/license/getArtifactId",
        //     contentType: "application/json; charset=utf-8",
        //     dataType: "text",
        //     async: false,
        //     success: function (data) {
        //         artifactId = data
        //     }
        // })
        // $.ajax({
        //     type: "get",
        //     url: contextPath + "/rest/dingding-jira/latest/license/getArtifactId",
        //     contentType: "application/json; charset=utf-8",
        //     dataType: "text",
        //     async: false,
        //     success: function (data) {
        //         artifactId = data
        //     }
        // })

        if (document.getElementById('header') ) {
            const artifactId = document.getElementById('artifactId')
            $.ajax({
                type: "get",
                url: contextPath + "/rest/" + artifactId + "/latest/license/isShowLicExpireAlert",
                contentType: "application/json; charset=utf-8",
                dataType: "json",
                success: function (data) {
                    //线上版评估）（试用）许可的前提下，当同时满足插件试用次数大于3和插件的许可快要到期时，优先提示前者。
                    if (data.isLimitUseNumber === 0 && data.isOverThreeOrExpired === true) {

                        var contentValue =(data.licenseExpireAlertBanner)?data.licenseExpireAlertBanner:
                            AJS.I18n.getText('com.shdsd.plugin.connector.license.isOverThreeCounts1');
                        // 显示顶部 许可过期提示
                        require(['aui/banner'], function (banner) {
                            banner({body: '<span>' + contentValue + '</span><span class="aui-icon aui-icon-small aui-iconfont-cross" id="exit" style="float: right; cursor: pointer"></span>'});
                            $("#exit").click(function () {
                                $("#header").find('div:eq(0)').css("display","none");
                            })
                        })
                    } else {
                        if (data.isShowLicExpireAlert === 1) {
                            // Jira 顶部需要显示许可过期提示
                            // 即将过期
                            var content =(data.licenseExpireAlertBanner)?data.licenseExpireAlertBanner:
                                AJS.I18n.getText('com.shdsd.plugin.connector.license.licenseExpireAlertBanner1');
                            // 显示顶部 许可过期提示
                            require(['aui/banner'], function (banner) {
                                banner({body: '<span>' + content + '</span><span class="aui-icon aui-icon-small aui-iconfont-cross" id="exit" style="float: right; cursor: pointer"></span>'});
                                $("#exit").click(function () {
                                    $("#header").find('div:eq(0)').css("display","none");
                                })
                            })
                        }
                    }
                }
            })
        }
    })
}(AJS.$, AJS.contextPath()));