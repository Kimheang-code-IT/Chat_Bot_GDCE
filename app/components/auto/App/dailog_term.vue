<script setup lang="ts">
import { useDisplay } from 'vuetify'

const props = defineProps<{
  modelValue: boolean
}>()

const emit = defineEmits<{
  'update:modelValue': [value: boolean]
}>()

const { mobile } = useDisplay()

function close() {
  emit('update:modelValue', false)
}
</script>
<template>
  <v-dialog
    :model-value="modelValue"
    :max-width="mobile ? undefined : 610"
    :fullscreen="mobile"
    persistent
    content-class=" mx-2 my-2 sm:mx-auto sm:my-4 max-h-[calc(100dvh-1rem)] sm:max-h-[90vh] flex flex-col"
    scrollable
    transition="dialog-bottom-transition"
    @update:model-value="emit('update:modelValue', $event)"
  >
    <v-card class="flex max-h-full flex-1 flex-col overflow-hidden rounded-xs! border border-slate-200/60  sm:max-h-none">
      <div class="shrink-0 border-b border-slate-200/70 px-3 py-3 sm:px-4 sm:py-4">
        <h2 class="moul-regular text-center text-base font-semibold text-primary sm:text-lg">
          លក្ខខណ្ឌការប្រើ
        </h2>
      </div>
      <v-card-text class="siemreap-regular flex-1 overflow-y-auto text-slate-900 px-3 py-3 text-sm! sm:px-4 sm:py-4 sm:text-base!">
        <p class="mb-4 border-b border-slate-200/70 pb-3 font-semibold sm:mb-6">
          សូមអាននិងយល់ព្រមតាមលក្ខខណ្ឌការប្រើប្រាស់របស់យើង។
        </p>
        <p class="mb-2"><strong>1. </strong> អ្នកត្រូវតែយល់ព្រមទៅតាមគោលការណ៍នៃការប្រើប្រាស់ដែលបានកំណត់។</p>
        <p class="mb-2"><strong>2. </strong> សូមប្រុងប្រយ័ត្នក្នុងការប្រើប្រាស់សេវាកម្មរបស់យើង។</p>
        <p class="mb-2"><strong>3. </strong> ការប្រើប្រាស់សេវាកម្មនេះត្រូវបានគ្រប់គ្រងដោយច្បាប់ដែលមានប្រសិទ្ធិភាព។</p>
        <p class="mb-2"><strong>4. </strong> អ្នកមានកិច្ចប្រឹងប្រែងក្នុងការប្រើប្រាស់សេវាកម្មយ៉ាងមានសុវត្ថិភាព។</p>
        <p class="mb-2"><strong>5. </strong> សូមមិនប្រើសេវាកម្មក្នុងការបង្កើតការបំពានច្បាប់ណាមួយ។</p>
        <p class="mb-2"><strong>6. </strong> ការប្រើប្រាស់សេវាកម្មនេះគួរត្រូវបានធ្វើឱ្យត្រឹមត្រូវតាមគោលការណ៍លើកនេះ។</p>
        <p class="mb-2"><strong>7. </strong> គ្រប់ការប្រើប្រាស់ត្រូវតែនៅក្នុងលក្ខខណ្ឌដ៏សុវត្ថិភាពនៃប្រព័ន្ធ។</p>
        <p class="mb-2"><strong>8. </strong> អ្នកត្រូវសម្របសម្រួលការប្រើប្រាស់ទិន្នន័យរបស់អ្នកដោយផ្អែកលើការបញ្ជូនត្រឹមត្រូវ។</p>
        <p class="mb-2"><strong>9. </strong> គ្រប់សេវាកម្មទាំងអស់នឹងត្រូវបានគ្រប់គ្រងនិងប្រើប្រាស់តាមគោលការណ៍សុវត្ថិភាព។</p>
        <p><strong>10. </strong> យើងរក្សាសិទិ្ធបញ្ចប់ក្នុងការផ្លាស់ប្តូរឬកែប្រែការប្រើប្រាស់ទាំងនេះ។</p>
      </v-card-text>
      <v-card-actions class="shrink-0 flex justify-end gap-2 px-3 pb-3 pt-2 sm:px-4 sm:pb-4 sm:pt-2">
        <v-btn
          color="primary"
          class="siemreap-regular w-full rounded-xl font-semibold px-4 sm:w-auto"
          @click="close"
        >
          យល់ព្រម
        </v-btn>
      </v-card-actions>
    </v-card>
  </v-dialog>
</template>


