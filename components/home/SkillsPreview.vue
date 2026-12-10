<template>
    <HomeSection :title="t('skills.title')" :accent="3">
        <div class="skills-grid">
            <div
                v-for="(tech, index) in featured"
                :key="tech.id"
                class="tech-card fade-in-on-scroll"
                :style="{ '--animation-delay': (index * 0.1 + 0.1) + 's' }"
            >
                <img :src="tech.image" alt="" loading="lazy" decoding="async">
                <h3 class="h6">{{ tech.title }}</h3>
            </div>
            <NuxtLink
                :to="localePath('tech')"
                class="see-all fade-in-on-scroll"
                :style="{ '--animation-delay': (featured.length * 0.1 + 0.1) + 's' }"
            >
                <span class="count" aria-hidden="true">+{{ techData.length - featured.length }}</span>
                <span class="label">{{ t('home.preview.skillsLink') }} <span aria-hidden="true">→</span></span>
            </NuxtLink>
        </div>
    </HomeSection>
</template>

<script setup>
import techData from '@/data/tech.json'

const { t } = useI18n()
const localePath = useLocalePath()

// The ones marked "featured" in data/tech.json; the Skills page shows all of them
const featured = techData.filter(tech => tech.featured)
</script>

<style lang="scss" scoped>
@use '@/assets/style/main.scss' as v;

.skills-grid {
    display: grid;
    grid-template-columns: repeat(4, minmax(0, 1fr));
    gap: 25px;

    @include v.media('1050px') {
        grid-template-columns: repeat(3, minmax(0, 1fr));
        gap: 20px;
    }

    @include v.media('500px') {
        grid-template-columns: repeat(2, minmax(0, 1fr));
    }

    .tech-card {
        display: flex;
        flex-direction: column;
        align-items: center;
        justify-content: center;
        gap: 20px;
        padding: 30px 20px;
        border-radius: var(--border-radius);
        background-color: var(--dark-color);
        box-shadow: var(--card-shadow);

        img {
            width: 70px;
            height: 70px;
            object-fit: contain;

            @include v.media('700px') {
                width: 50px;
                height: 50px;
            }
        }

        h3 {
            font-size: var(--text-medium);
            color: var(--text-color);
            text-align: center;
        }
    }

    .see-all {
        grid-column: span 2;
        display: flex;
        flex-direction: column;
        justify-content: center;
        gap: 10px;
        padding: 30px 40px;
        border-radius: var(--border-radius);
        background-color: var(--highlight-color-3);
        color: var(--on-highlight-color);
        transition: var(--transition);

        @include v.media('1050px') {
            grid-column: span 3;
        }

        @include v.media('500px') {
            grid-column: span 2;
        }

        &:hover {
            background-color: var(--highlight-color-2);
        }

        .count {
            font-family: var(--font-family-bold);
            font-size: var(--subtitle-big);
            line-height: 1;
        }

        .label {
            font-family: var(--font-family-semi-bold);
            font-size: var(--text-medium);
        }
    }
}
</style>
