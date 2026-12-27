# CHUer 校园导航

[下载 Windows 桌面版](https://aoji1999.github.io/chuer-campus/CHUer.exe) · [在线打开](https://aoji1999.github.io/chuer-campus/) · [下载 ZIP](https://github.com/AOJI1999/chuer-campus/archive/refs/heads/main.zip)

长安大学校园常用入口的个人整理版。网页收录 12 个常用网站和 1 份校园指南，另列 13 项软件与小程序、20 个微信及 QQ 公众平台。信息来自[长安大学校园频道](https://pd.qq.com/g/j9vmj3t6qp)于 2024 年 7 月 30 日发布的《CHUer常用软件、网址及公众平台》。请以学校最新通知为准。

## Windows 桌面图标

将 [CHUer.exe](https://aoji1999.github.io/chuer-campus/CHUer.exe) 保存到桌面，文件本身就有蓝色钟楼图标。也可以下载 ZIP 解压后，将其中的 CHUer.exe 单独放到桌面。无需另存图标、安装软件或使用管理员权限。

双击后，程序将内置的导航页写入 `%LOCALAPPDATA%\CHUer\CampusNavigation\index.html`，用系统默认浏览器打开。每次启动都会刷新该网页文件，个人设置由浏览器保存。独立 HTML 文件在资源管理器中的图标由默认浏览器决定。

桌面版适用于装有 .NET Framework 4.x 的 Windows 系统，未进行代码签名。如果系统阻止运行，可直接使用在线版。桌面版不会自动更新，需要时可重新下载。

## 使用

- 在手机上左右滑动分类栏，点星标收藏。输入“课表”“查分”等关键词即可筛选。
- 点击整行打开网站，点右侧的“···”编辑、复制链接或删除。可在“添加网站”里新建分类。
- 开启“应用内浏览”后，支持嵌入的网站会在导航内打开。如果页面空白或登录异常，请点“新标签页打开”。部分校园服务可能需要校园网或学校授权。原帖使用 HTTP 的入口优先尝试 HTTPS，原链接保留在“···”菜单中。
- 点击网页顶部的“下载应用”可选择 Windows 桌面版或独立 HTML，也可解压 ZIP 后用浏览器打开 index.html。离线可查看目录，访问外站仍需联网。
- 修改和收藏仅保存在当前浏览器，清除网站数据会使其丢失。下载的是初始目录，不包含个人收藏。页面不收集学校账号或密码。

## 维护

页面、样式、图标和插图均内嵌于 index.html，网页版无需构建。Windows 桌面版源码为 Launcher.cs。在 Windows 上运行 build.cmd 可将 index.html 和 CHUer.ico 重新编译进 CHUer.exe。维护默认网站可查找 const seeds，维护应用和账号可查找 addGroup。已有本地修改的浏览器会优先读取已保存的目录。
