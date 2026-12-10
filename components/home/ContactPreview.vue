<template>
    <HomeSection :title="t('contact.title')" :accent="5">
        <div class="contact-grid">
            <div class="invite card fade-in-on-scroll" style="--animation-delay: 0.1s;">
                <h3 class="h5">{{ t('home.preview.contactTitle') }}</h3>
                <p>{{ t('home.preview.contactText') }}</p>
                <NuxtLink :to="localePath('contact')" class="btn">
                    {{ t('home.preview.contactButton') }} <span aria-hidden="true">→</span>
                </NuxtLink>
            </div>
            <div class="links card fade-in-on-scroll" style="--animation-delay: 0.25s;">
                <SocialLinks />
            </div>
            <div class="emote fade-in-on-scroll" style="--animation-delay: 0.4s;">
                <img src="/images/icons/waving-hand.png" alt="" loading="lazy" decoding="async">
            </div>
        </div>
    </HomeSection>
</template>

<script setup>
const { t } = useI18n()
const localePath = useLocalePath()
</script>

<style lang="scss" scoped>
@use '@/assets/style/main.scss' as v;

.contact-grid {
    display: grid;
    grid-template-columns: repeat(6, minmax(0, 1fr));
    gap: 25px;

    @include v.media('1050px') {
        grid-template-columns: repeat(3, minmax(0, 1fr));
        gap: 20px;
    }

    @include v.media('700px') {
        grid-template-columns: minmax(0, 1fr);

        > div {
            grid-column: auto !important;
        }

        .emote {
            height: 120px;
        }
    }

    > div {
        border-radius: var(--border-radius);
    }

    .card {
        padding: 50px;
        background-color: var(--dark-color);
        box-shadow: var(--card-shadow);

        @include v.media('500px') {
            padding: 30px;
        }
    }

    .invite {
        grid-column: span 3;
        display: flex;
        flex-direction: column;
        align-items: flex-start;
        gap: 20px;

        @include v.media('1050px') {
            grid-column: span 3;
        }

        h3 {
            color: var(--text-color);
        }

        p {
            font-size: var(--text-medium);
            line-height: 1.6;
            color: var(--text-color);
        }

        .btn {
            margin-top: 10px;
            background-color: var(--highlight-color-5);

            &:hover {
                background-color: var(--highlight-color-4);
            }
        }
    }

    .links {
        grid-column: span 2;
        display: flex;
        align-items: center;

        @include v.media('1050px') {
            grid-column: span 2;
        }
    }

    .emote {
        display: flex;
        justify-content: center;
        align-items: center;
        background-color: var(--highlight-color-5);

        img {
            width: 90px;
            height: 90px;

            @include v.media('700px') {
                width: 60px;
                height: 60px;
            }
        }
    }
}
</style>
