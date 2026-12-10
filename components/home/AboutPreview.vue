<template>
    <HomeSection v-if="about" :title="about.title" :accent="2">
        <div class="about-grid">
            <div class="intro card fade-in-on-scroll" style="--animation-delay: 0.1s;">
                <!-- same text as the first paragraph of the About page (written by Bea, may hold <strong>) -->
                <p v-html="about.meta.intro[0]" />
                <NuxtLink :to="localePath('about')" class="btn">
                    {{ t('home.preview.aboutLink') }} <span aria-hidden="true">→</span>
                </NuxtLink>
            </div>
            <div class="photo fade-in-on-scroll" style="--animation-delay: 0.25s;">
                <img :src="about.meta.image" :alt="t('home.photoAlt')" loading="lazy" decoding="async">
            </div>
            <div class="block block-1 fade-in-on-scroll" style="--animation-delay: 0.4s;"></div>
            <div class="block block-2 fade-in-on-scroll" style="--animation-delay: 0.55s;"></div>
        </div>
    </HomeSection>
</template>

<script setup>
const { t, locale } = useI18n()
const localePath = useLocalePath()

// Same key and query as pages/about.vue, so Nuxt reuses the data between the two
const { data: about } = await useAsyncData(
    () => `about-${locale.value}`,
    () => queryCollection('content').path(`/${locale.value}/about`).first(),
    { watch: [locale] }
)
</script>

<style lang="scss" scoped>
@use '@/assets/style/main.scss' as v;

.about-grid {
    display: grid;
    grid-template-columns: repeat(6, minmax(0, 1fr));
    grid-template-rows: repeat(2, minmax(170px, auto));
    gap: 25px;

    @include v.media('1050px') {
        grid-template-columns: repeat(3, minmax(0, 1fr));
        grid-template-rows: auto repeat(2, 160px);
        gap: 20px;
    }

    > div {
        border-radius: var(--border-radius);
        overflow: hidden;
    }

    .intro {
        grid-column: span 3;
        grid-row: span 2;
        display: flex;
        flex-direction: column;
        justify-content: center;
        align-items: flex-start;
        gap: 40px;
        padding: 60px;
        background-color: var(--dark-color);
        box-shadow: var(--card-shadow);

        @include v.media('1366px') {
            padding: 50px;
        }

        @include v.media('1050px') {
            grid-column: span 3;
            grid-row: auto;
        }

        @include v.media('500px') {
            padding: 30px;
            gap: 30px;
        }

        p {
            font-size: var(--text-medium);
            line-height: 1.6;
            color: var(--text-color);

            :deep(strong) {
                color: var(--highlight-text-3);
            }
        }

        .btn {
            background-color: var(--highlight-color-2);

            &:hover {
                background-color: var(--highlight-color-3);
            }
        }
    }

    .photo {
        grid-column: span 2;
        grid-row: span 2;

        img {
            width: 100%;
            height: 100%;
            object-fit: cover;
        }
    }

    .block-1 {
        background-color: var(--highlight-color-2);
    }

    .block-2 {
        background-color: var(--highlight-color);
    }
}
</style>
