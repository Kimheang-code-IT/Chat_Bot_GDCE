import { md3 } from "vuetify/blueprints";
import { createVuetify } from "vuetify";
import { h } from "vue";

export default defineNuxtPlugin((app) => {
  const vuetify = createVuetify({
    blueprint: md3,
    display: {
      mobileBreakpoint: "md",
    },
    icons: {
      defaultSet: "mdi",
      sets: {
        fa: {
          component: (props) => {
            return h("i", { class: `fa ${props.icon}` });
          },
        },
      },
    },
    theme: {
      defaultTheme: "light",
      themes: {
        light: {
          colors: {
            ...themeColors,
          },
        },
      },
    },
  });
  app.vueApp.use(vuetify);
});
