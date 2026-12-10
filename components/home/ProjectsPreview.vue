<template>
    <HomeSection :title="t('projects.title')" :accent="4">
        <div v-if="featured.length" class="projects-grid">
            <a
                v-for="(project, index) in featured"
                :key="project.id"
                :href="project.projectUrl"
                target="_blank"
                rel="noopener noreferrer"
                class="project-card fade-in-on-scroll"
                :style="{ '--animation-delay': (index * 0.15 + 0.1) + 's' }"
            >
                <div class="project-image">
                    <img :src="project.imageUrl" :alt="project.title" loading="lazy" decoding="async">
                </div>
                <div class="project-info">
                    <h3 class="h5">{{ project.title }}</h3>
                    <p class="description">{{ project.description }}</p>
                    <p class="tech">{{ project.tech }}</p>
                </div>
            </a>
            <NuxtLink
                :to="localePath('projects')"
                class="see-all fade-in-on-scroll"
                :style="{ '--animation-delay': (featured.length * 0.15 + 0.1) + 's' }"
            >
                <span class="count" aria-hidden="true">+{{ projects.length - featured.length }}</span>
                <span class="label">{{ t('home.preview.projectsLink') }} <span aria-hidden="true">→</span></span>
            </NuxtLink>
        </div>
    </HomeSection>
</template>

<script setup>
const { t } = useI18n()
const localePath = useLocalePath()

// Same list as the Projects page; the home shows the ones marked "featured" in data/projects.json
const { projects } = await useProjects()
const featured = computed(() => projects.value.filter(project => project.featured))
</script>

<style lang="scss" scoped>
@use '@/assets/style/main.scss' as v;

.projects-grid {
    display: grid;
    grid-template-columns: repeat(3, minmax(0, 1fr));
    gap: 25px;

    @include v.media('1050px') {
        grid-template-columns: repeat(2, minmax(0, 1fr));
        gap: 20px;
    }

    @include v.media('700px') {
        grid-template-columns: minmax(0, 1fr);
    }

    .project-card {
        display: flex;
        flex-direction: column;
        border-radius: var(--border-radius);
        overflow: hidden;
        background-color: var(--dark-color);
        box-shadow: var(--card-shadow);
        color: var(--text-color);

        &:hover {
            background-color: var(--highlight-color-4);

            .project-info h3,
            .project-info p {
                color: var(--on-highlight-color);
            }
        }

        .project-image {
            height: 240px;

            @include v.media('700px') {
                height: 200px;
            }

            img {
                width: 100%;
                height: 100%;
                object-fit: cover;
                object-position: top;
            }
        }

        .project-info {
            padding: 30px;

            @include v.media('700px') {
                padding: 20px;
            }

            h3 {
                font-size: var(--text-medium);
                margin-bottom: 10px;
                transition: var(--transition);
            }

            .description {
                font-size: var(--text-small);
                line-height: 1.4;
                margin-bottom: 15px;
                transition: var(--transition);

                // long descriptions stay on the Projects page; here only the start
                display: -webkit-box;
                -webkit-line-clamp: 3;
                -webkit-box-orient: vertical;
                overflow: hidden;
            }

            .tech {
                font-size: var(--text-small);
                font-family: var(--font-family-bold);
                color: var(--highlight-text-4);
                transition: var(--transition);
            }
        }
    }

    .see-all {
        display: flex;
        flex-direction: column;
        justify-content: center;
        gap: 10px;
        padding: 40px;
        border-radius: var(--border-radius);
        background-color: var(--highlight-color-4);
        color: var(--on-highlight-color);
        transition: var(--transition);

        @include v.media('1050px') {
            grid-column: span 2;
        }

        @include v.media('700px') {
            grid-column: auto;
        }

        &:hover {
            background-color: var(--highlight-color);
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
