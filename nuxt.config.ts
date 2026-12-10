// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  runtimeConfig: {
    public: {
      firebaseApiKey: "",
      firebaseAuthDomain: "",
      firebaseProjectId: "",
      firebaseAppId: "",
      geminiModel: "",
      recaptchaSiteKey: "",
    },
  },
  modules: ["vuetify-nuxt-module"],
  css: ["~/assets/main.css"],
  app: {
    head: {
      link: [
        {
          rel: "stylesheet",
          href: "https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;600;700&display=swap",
        },
      ],
    },
  },
  vuetify: {
    vuetifyOptions: {
      theme: {
        defaultTheme: "light",
        themes: {
          light: {
            colors: {
              background: "#F6F7F9",
              surface: "#FFFFFF",
              primary: "#1B263B",
              secondary: "#4B6B7C",
              info: "#3D5A80",
            },
          },
        },
      },
    },
  },
  compatibilityDate: "2025-07-15",
  devtools: { enabled: true },
});
