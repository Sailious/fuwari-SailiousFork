import type {
	ExpressiveCodeConfig,
	LicenseConfig,
	NavBarConfig,
	ProfileConfig,
	SiteConfig,
} from "./types/config";
import { LinkPreset } from "./types/config";

export const siteConfig: SiteConfig = {
	title: "",
	subtitle: "年年岁岁花相似 岁岁年年人不同",
	lang: "zh_CN", // 语言代码，例如 'en', 'zh_CN', 'ja' 等
	themeColor: {
		hue: 235, // 主题色的默认色调，从 0 到 360。例如：红色: 0, 青色: 200, 蓝绿色: 250, 粉色: 345
		fixed: true,// 隐藏访客的主题颜色选择器
	},
	banner: {
		enable: false,
		src: "", // 相对于 /src 目录的路径。如果以 '/' 开头，则相对于 /public 目录
		position: "center", // 等同于 object-position，仅支持 'top', 'center', 'bottom'。默认为 'center'
		credit: {
			enable: false, // 显示横幅图片的署名文本
			text: "", // 要显示的署名文本
			url: "", // （可选）指向原作品或艺术家页面的 URL 链接
		},
	},
	toc: {
		enable: true, // 在文章右侧显示目录
		depth: 2, // 目录中显示的最大标题深度，从 1 到 3
	},
	favicon: [
		// 将此数组留空以使用默认网站图标
		// {
		//   src: '/favicon/icon.png',    // 网站图标路径，相对于 /public 目录
		//   theme: 'light',              // （可选）'light' 或 'dark'，仅当您为明暗模式设置了不同的网站图标时才设置
		//   sizes: '32x32',              // （可选）网站图标大小，仅当您有不同大小的网站图标时才设置
		// }
	],
};

export const navBarConfig: NavBarConfig = {
	links: [
		LinkPreset.Home,
		LinkPreset.Archive,
		LinkPreset.About,
		{
			name: "GitHub",
			url: "https://github.com/Sailious", // 内部链接不应包含基础路径，因为它会自动添加
			external: true, // 显示外部链接图标，将在新标签页中打开
		},
	],
};

export const profileConfig: ProfileConfig = {
	avatar: "https://img.sailwertech.top/141443273_p0.png", // 相对于 /src 目录的路径。如果以 '/' 开头，则相对于 /public 目录
	name: "Sailious",
	bio: "年年岁岁花相似 岁岁年年人不同",
	links: [
		{
			name: "bilibili",
			icon: "fa6-brands:bilibili", // 访问 https://icones.js.org/ 获取图标代码
			// 如果尚未包含相应的图标集，您将需要安装它
			// `pnpm add @iconify-json/<icon-set-name>`
			url: "https://space.bilibili.com/231719026",
		},
		{
			name: "Steam",
			icon: "fa6-brands:steam",
			url: "https://steamcommunity.com/profiles/76561198954517956/",
		},
		{
			name: "GitHub",
			icon: "fa6-brands:github",
			url: "https://github.com/Sailious",
		},
	],
};

export const licenseConfig: LicenseConfig = {
	enable: true,
	name: "CC BY-NC-SA 4.0",
	url: "https://creativecommons.org/licenses/by-nc-sa/4.0/",
};

export const expressiveCodeConfig: ExpressiveCodeConfig = {
	// 注意：某些样式（如背景色）正在被覆盖，请参见 astro.config.mjs 文件。
	// 请选择深色主题，因为此博客主题目前仅支持深色背景色
	theme: "github-dark",
};
