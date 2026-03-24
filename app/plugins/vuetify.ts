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
          variables: {
            'font-family': "'Khmer OS Siemreap', 'Khmer OS', sans-serif",
            'font-weight': 700,
          },
        },
      },
    },
    defaults: {
      global: {
        style: {
          fontFamily: "'Khmer OS Siemreap', 'Khmer OS', sans-serif",
          fontWeight: 700,
        },
      },
    },
  });
  app.vueApp.use(vuetify);
});
