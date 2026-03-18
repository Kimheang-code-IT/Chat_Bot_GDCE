<script setup lang="ts">
/**
 * BaseDialog — fully reusable modal dialog.
 * Uses v-model for open/close, slots for body and actions.
 *
 * @example
 *   <AppBaseDialog v-model="open" title="Confirm">
 *     <p>Are you sure?</p>
 *     <template #actions>
 *       <v-btn @click="open = false">Cancel</v-btn>
 *       <v-btn color="primary" @click="onConfirm">OK</v-btn>
 *     </template>
 *   </AppBaseDialog>
 */
import { useDisplay } from 'vuetify'
import { DIALOG_BREAKPOINT_PX } from '~/utils'

withDefaults(
    defineProps<{
        /** Controls dialog open state (v-model) */
        modelValue: boolean
        /** Dialog title shown in the header */
        title?: string
        /** Whether to prevent closing by clicking backdrop */
        persistent?: boolean
        /** Maximum width in pixels (desktop). Mobile is always fullscreen. */
        maxWidth?: number
    }>(),
    {
        title: '',
        persistent: true,
        maxWidth: DIALOG_BREAKPOINT_PX,
    },
)

const emit = defineEmits<{
    'update:modelValue': [value: boolean]
}>()

const { mobile } = useDisplay()

function close() {
    emit('update:modelValue', false)
}
</script>

<template>
    <v-dialog :model-value="modelValue" :max-width="mobile ? undefined : maxWidth" :fullscreen="mobile"
        :persistent="persistent"
        content-class="mx-2 my-2 sm:mx-auto sm:my-4 max-h-[calc(100dvh-1rem)] sm:max-h-[90vh] flex flex-col" scrollable
        transition="dialog-bottom-transition" @update:model-value="emit('update:modelValue', $event)">
        <v-card
            class="flex max-h-full flex-1 flex-col overflow-hidden rounded-xs! border border-slate-200/60 sm:max-h-none">
            <!-- Header -->
            <div v-if="title" class="shrink-0 border-b border-slate-200/70 px-3 py-3 sm:px-4 sm:py-4">
                <h2 class="moul-regular text-center text-base font-semibold text-primary sm:text-lg">
                    {{ title }}
                </h2>
            </div>

            <!-- Body slot -->
            <v-card-text class="flex-1 overflow-y-auto text-slate-900 px-3 py-3 text-sm! sm:px-4 sm:py-4 sm:text-base!">
                <slot />
            </v-card-text>

            <!-- Actions slot — defaults to a single close button -->
            <v-card-actions class="shrink-0 flex justify-end gap-2 px-3 pb-3 pt-2 sm:px-4 sm:pb-4 sm:pt-2">
                <slot name="actions">
                    <v-btn color="primary" class="w-full rounded-xl font-semibold px-4 sm:w-auto" @click="close">
                        OK
                    </v-btn>
                </slot>
            </v-card-actions>
        </v-card>
    </v-dialog>
</template>