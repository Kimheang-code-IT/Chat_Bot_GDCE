<script setup lang="ts">
/**
 * TermsDialog — renders the Terms of Use dialog (Khmer content).
 * Uses the reusable AppBaseDialog as its shell.
 */
const model = defineModel<boolean>({ default: false })
</script>

<template>
    <AppBaseDialog v-model="model" title="លក្ខខណ្ឌការប្រើ">
        <p class="mb-4 border-b border-slate-200/70 pb-3 font-semibold sm:mb-6 siemreap-regular">
            សូមអាននិងយល់ព្រមតាមលក្ខខណ្ឌការប្រើប្រាស់របស់យើង។
        </p>
        <div class="siemreap-regular space-y-2 text-slate-900">
            <p><strong>1. </strong> អ្នកត្រូវតែយល់ព្រមទៅតាមគោលការណ៍នៃការប្រើប្រាស់ដែលបានកំណត់។</p>
            <p><strong>2. </strong> សូមប្រុងប្រយ័ត្នក្នុងការប្រើប្រាស់សេវាកម្មរបស់យើង។</p>
            <p><strong>3. </strong> ការប្រើប្រាស់សេវាកម្មនេះត្រូវបានគ្រប់គ្រងដោយច្បាប់ដែលមានប្រសិទ្ធិភាព។</p>
            <p><strong>4. </strong> អ្នកមានកិច្ចប្រឹងប្រែងក្នុងការប្រើប្រាស់សេវាកម្មយ៉ាងមានសុវត្ថិភាព។</p>
            <p><strong>5. </strong> សូមមិនប្រើសេវាកម្មក្នុងការបង្កើតការបំពានច្បាប់ណាមួយ។</p>
            <p><strong>6. </strong> ការប្រើប្រាស់សេវាកម្មនេះគួរត្រូវបានធ្វើឱ្យត្រឹមត្រូវតាមគោលការណ៍លើកនេះ។</p>
            <p><strong>7. </strong> គ្រប់ការប្រើប្រាស់ត្រូវតែនៅក្នុងលក្ខខណ្ឌដ៏សុវត្ថិភាពនៃប្រព័ន្ធ។</p>
            <p><strong>8. </strong> អ្នកត្រូវសម្របសម្រួលការប្រើប្រាស់ទិន្នន័យរបស់អ្នកដោយផ្អែកលើការបញ្ជូនត្រឹមត្រូវ។</p>
            <p><strong>9. </strong> គ្រប់សេវាកម្មទាំងអស់នឹងត្រូវបានគ្រប់គ្រងនិងប្រើប្រាស់តាមគោលការណ៍សុវត្ថិភាព។</p>
            <p><strong>10. </strong> យើងរក្សាសិទិ្ធបញ្ចប់ក្នុងការផ្លាស់ប្តូរឬកែប្រែការប្រើប្រាស់ទាំងនេះ។</p>
        </div>

        <template #actions>
            <v-btn color="primary" class="siemreap-regular w-full rounded-xl font-semibold px-4 sm:w-auto"
                @click="model = false">
                យល់ព្រម
            </v-btn>
        </template>
    </AppBaseDialog>
</template>
