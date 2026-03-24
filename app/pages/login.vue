<script setup lang="ts">
definePageMeta({ layout: "login" });
import AppDailogterm from "~/components/App/TermsDialog.vue";
// Logo from public folder: add your logo at public/image/logo.png
import logoImage from "../assets/image/logo.png";

const router = useRouter();
const authStore = useAuthStore();
const email = ref("");
const password = ref("");
const agreeTerms = ref(false);
const error = ref("");
const showPassword = ref(false);
const termsDialogOpen = ref(false);

function submit() {
  error.value = "";
  const e = email.value?.trim();
  if (!e) {
    error.value = "Please enter your email.";
    return;
  }
  if (!agreeTerms.value) {
    error.value = "Please agree to the terms and conditions.";
    return;
  }
  authStore.login(e, password.value);
  router.push("/");
}

onMounted(() => {
  if (authStore.user) {
    router.replace("/");
  }
});
</script>

<template>
  <div
    class="flex min-h-screen flex-1 flex-col items-center justify-center bg-primary px-4 py-6 sm:px-6 sm:py-8"
  >
    <div class="w-full max-w-md">
      <div class="mb-4 flex justify-center sm:mb-6">
        <div
          class="flex h-20 w-20 items-center justify-center overflow-hidden rounded-2xl sm:h-28 sm:w-28"
        >
          <img
            :src="logoImage"
            alt="GDCE"
            class="h-20 w-20 object-contain sm:h-28 sm:w-28"
          />
        </div>
      </div>

      <v-card
        class="overflow-hidden rounded-sm border border-white/10 shadow-xl"
        elevation="0"
      >
        <div
          class="border-t-4 border-secondary2"
          style="border-top-width: 4px"
        />
        <v-card-text class="pa-4 sm:pa-6">
          <h1
            class="mb-6 mt-3 text-center font-bold text-primary sm:mb-10 sm:mt-4 sm:text-lg"
          >
            អគ្គនាយកដ្ឋានគយនិងរដ្ឋាករកម្ពុជា
          </h1>
          <v-form @submit.prevent="submit" class="flex flex-col gap-4">
            <v-text-field
              v-model="email"
              type="email"
              label="Email"
              placeholder="you@example.com"
              autocomplete="email"
              density="comfortable"
              hide-details="auto"
              color="primary"
            />
            <v-text-field
              v-model="password"
              :type="showPassword ? 'text' : 'password'"
              label="Password"
              placeholder="••••••••"
              autocomplete="current-password"
              density="comfortable"
              hide-details="auto"
              color="primary"
              :append-inner-icon="showPassword ? 'mdi-eye-off' : 'mdi-eye'"
              @click:append-inner="showPassword = !showPassword"
            />
            <v-checkbox
              v-model="agreeTerms"
              hide-details
              density="compact"
              color="primary"
              class="shrink-0"
            >
              <template #label>
                <span
                  class="text-[14px] font-bold text-slate-700"
                >
                  យល់ព្រមនឹង
                  <a
                    href="#"
                    class="text-primary underline!"
                    @click.prevent="termsDialogOpen = true"
                  >
                    លក្ខខណ្ឌការប្រើ
                  </a>
                </span>
              </template>
            </v-checkbox>
            <v-alert
              v-if="error"
              type="error"
              variant="tonal"
              density="comfortable"
              class="rounded-xl"
              closable
            >
              {{ error }}
            </v-alert>
            <v-btn
              type="submit"
              block
              size="large"
              color="primary"
              rounded="sm"
              class="font-semibold"
            >
              Sign in
            </v-btn>
          </v-form>
        </v-card-text>
      </v-card>
    </div>
    <p
      class="mt-4 px-2 text-center text-sm! font-normal text-white sm:mt-6 sm:text-[16px]!"
    >
      © General Department of Customs and Excise of Cambodia
    </p>
    <AppDailogterm v-model="termsDialogOpen" />
  </div>
</template>
