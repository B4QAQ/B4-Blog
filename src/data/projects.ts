// Project data configuration file
// Used to manage data for the project display page

export interface Project {
	id: string;
	title: string;
	description: string;
	image: string;
	category: "API" | "web" | "mobile" | "desktop" | "other";
	techStack: string[];
	status: "completed" | "in-progress" | "planned";
	liveDemo?: string;
	sourceCode?: string;
	startDate: string;
	endDate?: string;
	featured?: boolean;
	tags?: string[];
	visitUrl?: string; // 添加前往项目链接字段
}

export const projectsData: Project[] = [
	{
		id: "MingChengAPI",
		title: "MingChengAPI",
		description:
			"提供Vela验证和自定义API请求，简单的授权管理与API请求封装的API",
		image: "",
		category: "API",
		techStack: ["Node.js", "Axios"],
		status: "completed",
		liveDemo: "https://api.b4qaq.cn",
		visitUrl: "https://api.b4qaq.cn", // 添加前往项目链接
		startDate: "2025-12-10",
		endDate: "2026-03-19",
		featured: true,
		tags: ["Vite", "Node.js", "API"],
	},
	{
		id: "MingChengAPI-Manager",
		title: "MingChengAPI-管理面板",
		description:
			"MingChengAPI配套管理面板",
		image: "",
		category: "web",
		techStack: ["Vite", "TDesign", "ECharts", "Express"],
		status: "completed",
		liveDemo: "https://dev.b4qaq.cn",
		visitUrl: "https://dev.b4qaq.cn", // 添加前往项目链接
		startDate: "2025-12-10",
		endDate: "2026-03-19",
		featured: true,
		tags: ["Vite", "Node.js", "WEB"],
	},
];

// Get project statistics
export const getProjectStats = () => {
	const total = projectsData.length;
	const completed = projectsData.filter(
		(p) => p.status === "completed",
	).length;
	const inProgress = projectsData.filter(
		(p) => p.status === "in-progress",
	).length;
	const planned = projectsData.filter((p) => p.status === "planned").length;

	return {
		total,
		byStatus: {
			completed,
			inProgress,
			planned,
		},
	};
};

// Get projects by category
export const getProjectsByCategory = (category?: string) => {
	if (!category || category === "all") {
		return projectsData;
	}
	return projectsData.filter((p) => p.category === category);
};

// Get featured projects
export const getFeaturedProjects = () => {
	return projectsData.filter((p) => p.featured);
};

// Get all tech stacks
export const getAllTechStack = () => {
	const techSet = new Set<string>();
	projectsData.forEach((project) => {
		project.techStack.forEach((tech) => {
			techSet.add(tech);
		});
	});
	return Array.from(techSet).sort();
};
