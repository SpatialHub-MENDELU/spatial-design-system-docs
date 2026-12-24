import DefaultTheme from "vitepress/theme";
import "./custom.css";
import "./tailwind.css";
import PrimeVue from "primevue/config";
import '@fortawesome/fontawesome-free/css/all.min.css';
import Aura from '@primeuix/themes/aura';

import { WebContainerService } from "../../src/vue/playground/services/webContainersService";
import { FileSystemService } from "../../src/vue/playground/services/fileSystemService";
import { SessionService } from "../../src/vue/playground/services/sessionService";
import { ProjectService } from "../../src/vue/playground/services/projectService";
import { updatePlaygroundPageClass } from "../../src/vue/playground/utils/HandlePlaygroundPageClass";
import playgroundStore from "../../src/vue/playground/stores/PlaygroundStore";
import ConfirmationService from 'primevue/confirmationservice';

import Tooltip from 'primevue/tooltip';
import ToastService from 'primevue/toastservice';

/** @type {import('vitepress').Theme} */
export default {
    extends: DefaultTheme,
    async enhanceApp({ app, router }) {
        if (typeof window !== "undefined") {
            for (const key in window) {
                if (window[key] && typeof window[key] === "object" && "env" in window[key]) {
                    window[key].env.NODE_ENV = import.meta.env.MODE || "production";
                }
            }
        }

        // A-Frame needs a browser. Its elements must be registered before a page with a scene is
        // mounted. The physics for games is loaded only by their pages.
        if (!import.meta.env.SSR) await import("aframe");

        if (!import.meta.env.SSR) router.onAfterRouteChange = updatePlaygroundPageClass;

        app.component("ComponentExample");
        app.use(PrimeVue, {
            theme: {
                preset: Aura,
                options: {
                    prefix: 'p',
                    darkModeSelector: 'system',
                    cssLayer: false
                }
            }}
        );
        app.use(ConfirmationService)
        const webContainersService = new WebContainerService();
        app.provide("webContainersService", webContainersService);
        app.provide("projectService", new ProjectService(webContainersService));
        app.provide("fileSystemService", new FileSystemService());
        app.provide("sessionService", new SessionService())
        app.use(ToastService)
        app.use(playgroundStore)
        app.directive('tooltip', Tooltip);
    },
};
