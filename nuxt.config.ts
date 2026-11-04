// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  runtimeConfig: {
    public: {
      firebaseApiKey: "",
      firebaseAuthDomain: "",
      firebaseProjectId: "",
      firebaseAppId: "",
      geminiModel: "",
    },
  },
  modules: ["vuetify-nuxt-module"],
  compatibilityDate: "2025-07-15",
  devtools: { enabled: true },
});
