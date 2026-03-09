
/**
 * 许可  即将到期 - Jira 顶部红条提示
 * (许可  无效/已过期  不提示)
 *
 * 注意：此 js 的作用域很广，涉及到 Jira 的所有页面！！！！！！一定要谨慎，先 getElementById，再做具体操作！！！！！！
 */
!(function ($, contextPath) {
    $(function () {
        if (document.getElementById('header')) {
            const artifactId = document.getElementById('artifactId')
            if (artifactId && artifactId.value) {

                $.ajax({
                    type: "get",
                    url: contextPath + "/rest/" + artifactId.value + "/latest/userPermission/havePermission",
                    contentType: "application/json; charset=utf-8",
                    dataType: "json",
                    async:false,
                    success: function (data) {
                        if (!data.havePermission) {
                                // Jira 顶部需要显示许可过期提示
                                // 即将过期
                                var content = AJS.I18n.getText('com.shdsd.plugin.connector.license.haveAdminPermission')
                                $('#content').html("");
                                AJS.messages.warning("#content", {
                                    title: AJS.I18n.getText('com.shdsd.plugin.connector.license.noPermission'),
                                    body: '<p> ' + content +'</p>'
                                });
                            // window.location.href = '../login.jsp?permissionViolation=true&user_role=ADMIN';
                        }
                    }
                })
            }
        }

    })
}(AJS.$, AJS.contextPath()));