<template>
  <section id="tech" class="container">
    <div class="fade-in-on-scroll" style="--animation-delay: 0.1s;">
        <h1 class="h3">{{ t('skills.title') }}</h1>
    </div>
    <div class="tech-grid">
        <div v-for="(tech, index) in techs"
             :key="tech.id"
             class="tech-card fade-in-on-scroll"
             :class="tech.className"
             :style="{ '--animation-delay': (index * 0.15 + 0.2) + 's' }">
            <div class="tech-image">
                <img :src="tech.image" :alt="tech.title">
            </div>
            <h2 class="h4">{{ tech.title }}</h2>
        </div>
    </div>
  </section>
</template>

<script setup>
import techData from '@/data/tech.json';

const { t } = useI18n()

const techs = techData;

usePageSeo('skills');
useAnimateOnScroll('.fade-in-on-scroll');
</script>

<style lang="scss" scoped>
@use '@/assets/style/main.scss' as v;

#tech {

    h1 {
        margin-bottom: 50px;
        text-align: center;
        color: var(--highlight-title-3);

        @include v.media('700px') {
            margin-bottom: 30px;
        }
    }

    .tech-grid {
        display: grid;
        grid-template-columns: repeat(3, minmax(0, 1fr));
        grid-template-rows: repeat(2, auto);
        gap: 30px;
        align-items: center;

        @include v.media('1050px') {
            grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
            gap: 30px;
            align-items: center;
        }

        @include v.media('700px') {
            gap: 20px;
        }

        .tech-card {
            display: flex;
            flex-direction: column;
            align-items: center;
            text-align: center;
            padding: 30px;
            background-color: var(--dark-color);
            box-shadow: var(--card-shadow);
            border-radius: var(--border-radius);

            .tech-image {
                display: flex;
                justify-content: center;
                align-items: center;
                width: 150px;
                height: 150px;
                margin-bottom: 30px;

                @include v.media('700px') {
                    width: 80px;
                    height: 80px;
                }

                img {
                    max-width: 100%;
                    max-height: 100%;
                    object-fit: contain;
                }
            }

            h2 {
                font-size: var(--text-medium);
                color: var(--text-color);
            }
        }
    }
}
</style>