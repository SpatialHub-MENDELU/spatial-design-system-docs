import * as ROUTES from "../constants/routes";
import { SidebarLink } from "../types/sidebar";

export const sidebarData: SidebarLink[] = [
    {
        text: "Editor",
        route: ROUTES.EDITOR,
        icon: "code",
    },
    {
        text: "Settings",
        route: ROUTES.SETTINGS,
        icon: "cog",
    },
    {
        text: "Courses",
        route: ROUTES.COURSE_MAIN,
        icon: "box",
    },
    {
        text: "Projects",
        route: ROUTES.ACCOUNT,
        icon: "th-large",
    },
];
