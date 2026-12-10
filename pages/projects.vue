<template>
  <section id="projects" class="container">
    <div class="fade-in-on-scroll" style="--animation-delay: 0.1s;">
        <h1 class="h3">{{ t('projects.title') }}</h1>
    </div>

    <div v-if="projectList.length" class="projects-grid">
        <a v-for="(project, index) in projectList"
           :key="project.id"
           :href="project.projectUrl"
           target="_blank"
           rel="noopener noreferrer"
           class="project-card fade-in-on-scroll"
           :class="project.className"
           :style="{ '--animation-delay': (index * 0.15 + 0.2) + 's' }">

            <div class="project-image">
                <img :src="project.imageUrl" :alt="project.title" loading="lazy" decoding="async">
            </div>
            <div class="project-info">
                <h2 class="h4">{{ project.title }}</h2>
                <p>{{ project.description }}</p>
                <p class="tech">{{ project.tech }}</p>
            </div>
        </a>
    </div>
  </section>
</template>

<script setup>
import projectsData from '@/data/projects.json';

const { t, locale } = useI18n()

// Translated title and description, from content/<locale>/projects.md
const { data: projects } = await useAsyncData(
    () => `projects-${locale.value}`,
    () => queryCollection('content').path(`/${locale.value}/projects`).first(),
    {
    watch: [locale]
    }
)

// Link, image, tech and layout live once in data/projects.json; the text comes
// from the current language. A project without text in this language is skipped.
const projectList = computed(() => {
    const texts = projects.value?.meta.projectsData ?? []

    return projectsData
        .map(project => ({ ...project, ...texts.find(text => text.id === project.id) }))
        .filter(project => project.title)
})

usePageSeo('projects');
useAnimateOnScroll('.fade-in-on-scroll');
</script>

<style lang="scss" scoped>
@use '@/assets/style/main.scss' as v;

#projects {
    
    h1 {
        margin-bottom: 50px;
        text-align: center;
        color: var(--highlight-title-4);
    }

    .projects-grid {
        display: grid;
        grid-template-columns: repeat(6, minmax(0, 1fr));
        grid-template-rows: repeat(4, 1fr);
        gap: 40px;

        @include v.media('1480px') {
            gap: 30px;
            grid-template-columns: repeat(4, minmax(0, 1fr));
            grid-template-rows: repeat(8, minmax(0, 300px));
        }

        @include v.media('1051px') {
            display: flex;
            flex-direction: column;
            align-items: center;
        }

        .project-card {
            display: block;
            border-radius: var(--border-radius);
            overflow: hidden;
            background-color: var(--dark-color);
            box-shadow: var(--card-shadow);
            color: var(--text-color);

            &:hover {
                transform: scale(1.03);

                h2, p, .tech {
                    color: var(--on-highlight-color) !important;
                }
            }

            @include v.media('1480px') {
                width: 100%;
            }
            
            .project-image img {
                width: 100%;
                height: 100%;
                object-fit: cover;
            }

            .tech {
                font-size: var(--text-small);
                font-family: var(--font-family-bold);
                margin-bottom: 0;
                transition: var(--transition);
            }

            .project-info {
                padding: 30px;
                h2 {
                    font-size: var(--text-medium);
                    margin-bottom: 10px;
                    transition: var(--transition);
                }
                p {
                    font-size: var(--text-small);
                    margin-bottom: 15px;
                    line-height: normal;
                    transition: var(--transition);
                }

                @include v.media('1051px') {
                    padding: 20px;
                }
            }

            &.type-1 {
                display: flex;
                align-items: center;
                flex-direction: row-reverse;

                .project-image {
                    // width: 30%;
                    margin: 30px;
                    margin-left: 0;
                    border-radius: 20px;
                    width: 150px;
                    height: 150px;
                    overflow: hidden;
                }

                .project-info {
                    width: calc(100% - 180px);
                }

                @include v.media('1051px') {
                    display: block;

                    .project-image {
                        width: 100%;
                        height: 30vh;
                        margin: 0;
                        border-radius: 0;
                    }

                    .project-info {
                        width: 100%;
                        text-align: center;
                    }
                }
            }

            &.type-3 {

                .project-image {
                    height: 400px;
                }

                @include v.media('1051px') {

                    .project-image {
                        height: 30vh;
                        border-radius: 0;
                    }

                    .project-info {
                        text-align: center;
                    }
                }
            }

            &.type-4 {

                .project-image {
                    height: 600px;

                    @include v.media('1480px') {
                        height: 280px;
                    }

                    @include v.media('1051px') {
                        height: 30vh;
                    }
                }

                @include v.media('1051px') {

                    .project-image {
                        height: 30vh;
                    }

                    .project-info {
                        text-align: center;
                    }
                }
            }

            &.one {
                grid-area: 1 / 1 / 4 / 3;

                .tech {
                    color: var(--highlight-text-4);
                }

                &:hover {
                    background-color: var(--highlight-color-4);
                }

                @include v.media('1480px') {
                    grid-area: 3 / 3 / 5 / 5;
                }
            }

            &.two {
                grid-area: 4 / 1 / 5 / 3;

                .tech {
                    color: var(--highlight-text);
                }

                &:hover {
                    background-color: var(--highlight-color);
                }
            }

            &.three {
                grid-area: 1 / 3 / 2 / 5;

                .tech {
                    color: var(--highlight-text-2);
                }

                &:hover {
                    background-color: var(--highlight-color-2);
                }
            }

            &.four {
                grid-area: 2 / 3 / 3 / 5;

                .tech {
                    color: var(--highlight-text-3);
                }

                &:hover {
                    background-color: var(--highlight-color-3);
                }
            }

            &.five {
                grid-area: 3 / 3 / 5 / 5;

                .tech {
                    color: var(--highlight-text);
                }

                &:hover {
                    background-color: var(--highlight-color);
                }

                @include v.media('1480px') {
                    grid-area: 3 / 1 / 4 / 3;

                    display: flex;
                    align-items: center;
                    flex-direction: row-reverse;

                    .project-image {
                        margin: 30px;
                        margin-left: 0;
                        border-radius: 20px;
                        width: 150px;
                        height: 150px;
                        overflow: hidden;
                    }

                    .project-info {
                        width: calc(100% - 180px);
                    }
                }

                @include v.media('1051px') {
                    display: block;

                    .project-image {
                        height: 30vh;
                        border-radius: 0;
                        width: 100%;
                        margin: 0;
                    }

                    .project-info {
                        text-align: center;
                        width: 100%;
                        
                    }
                }
            }

            &.six {
                grid-area: 1 / 5 / 5 / 7;

                .tech {
                    color: var(--highlight-text-5);
                }

                &:hover {
                    background-color: var(--highlight-color-5);
                }

                @include v.media('1480px') {
                    grid-area: 1 / 1 / span 2 / span 2;
                }
            }
        }
    }
}
</style>