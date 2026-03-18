<script setup lang="ts">
/**
 * ModuleStatusChip — reusable status badge for module response cards.
 */
withDefaults(
    defineProps<{
        status?: string | null
        size?: 'x-small' | 'small' | 'default'
    }>(),
    { status: null, size: 'x-small' },
)

function statusColor(status: string | null | undefined) {
    if (status === 'success') return 'success'
    if (status === 'error') return 'error'
    if (status === 'pending') return 'warning'
    return 'default'
}
</script>

<template>
    <v-chip v-if="status" :size="size" :color="statusColor(status)" variant="flat" class="font-medium">
        {{ status }}
    </v-chip>
</template>
