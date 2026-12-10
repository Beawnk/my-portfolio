<template>
    <section class="container home-section" :class="`accent-${accent}`">
        <div class="fade-in-on-scroll">
            <h2 class="h3">{{ title }}</h2>
        </div>
        <slot />
    </section>
</template>

<script setup>
// One preview block of the home page: the title, in the color of the page it previews,
// and the mosaic passed in the slot.
defineProps({
    title: { type: String, required: true },
    // 2 blue (Sobre) · 3 pink (Competências) · 4 green (Projetos) · 5 lilac (Contato)
    accent: { type: Number, required: true },
})
</script>

<style lang="scss" scoped>
@use '@/assets/style/main.scss' as v;

.home-section {
    h2 {
        margin-bottom: 50px;
        text-align: center;

        @include v.media('700px') {
            margin-bottom: 30px;
        }
    }

    &.accent-2 h2 { color: var(--highlight-title-2); }
    &.accent-3 h2 { color: var(--highlight-title-3); }
    &.accent-4 h2 { color: var(--highlight-title-4); }
    &.accent-5 h2 { color: var(--highlight-title-5); }
}
</style>
