# App UI Components

Reusable components for consistent page layout and styling across the app (theme colors, fonts, Vuetify + Tailwind).

## Page layout

| Component | Use |
|-----------|-----|
| **AppPageLayout** | Wraps a page with `max-w-*` and padding. Props: `maxWidth` (default `'4xl'`), `class`. |
| **AppPageSection** | Card-style block with optional top accent border. Props: `accent`, `class`. Use with `v-card-text` inside. |
| **AppPageTitle** | Centered title + optional subtitle. Props: `title`, `subtitle`, `useMoul` (Moul font + secondary2 color). |
| **AppEmptyState** | Centered empty state: PageTitle + slot for content (e.g. input + chips). Props: `title`, `subtitle`. |

## UI building blocks

| Component | Use |
|-----------|-----|
| **AppPromptChip** | Pill button for example prompts. Props: `label`. Emits: `click`. |
| **AppErrorMessage** | Error alert (Vuetify v-alert). Props: `message`. |
| **AppDailogTerm** | Terms dialog. Use with `v-model` for open/close. |

## Example: content page (e.g. demo)

```vue
<template>
  <AppPageLayout>
    <AppPageSection accent>
      <v-card-text class="pa-6">
        <AppPageTitle title="My title" subtitle="Optional subtitle" use-moul />
        <!-- content -->
      </v-card-text>
    </AppPageSection>
  </AppPageLayout>
</template>
```

## Example: empty state (e.g. chat index)

```vue
<AppEmptyState title="How can I help?" subtitle="Try an example below.">
  <ChatInput @send="onSend" />
  <div class="flex flex-wrap gap-2 justify-center">
    <AppPromptChip v-for="p in prompts" :key="p" :label="p" @click="onSend({ text: p })" />
  </div>
</AppEmptyState>
```

Theme uses Tailwind theme colors: `primary`, `primary2`, `secondary`, `secondary2`, `moul`, `base-font-sans`, etc. (see `app/assets/styles/tailwind.css`).
