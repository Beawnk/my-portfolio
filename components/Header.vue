<template>
  <header class="header" :class="{ 'open': menuOpen }" ref="header">
    <nav class="container" :aria-label="t('header.nav')">
        <button
            type="button"
            class="menu-btn"
            :aria-label="menuOpen ? t('header.closeMenu') : t('header.openMenu')"
            :aria-expanded="menuOpen"
            aria-controls="main-menu"
            @click="menuOpen = !menuOpen"
        >
            <span></span>
            <span></span>
            <span></span>
        </button>
        <ul id="main-menu" @click="menuOpen = false">
            <li><NuxtLink :to="localePath('index')">{{ t('header.home') }}</NuxtLink></li>
            <li><NuxtLink :to="localePath('about')">{{ t('header.about') }}</NuxtLink></li>
            <li><NuxtLink :to="localePath('tech')">{{ t('header.skills') }}</NuxtLink></li>
            <li><NuxtLink :to="localePath('projects')">{{ t('header.projects') }}</NuxtLink></li>
            <li><NuxtLink :to="localePath('contact')">{{ t('header.contact') }}</NuxtLink></li>
        </ul>
    </nav>
  </header>
</template>

<script setup>
const { t } = useI18n()

const localePath = useLocalePath()

const menuOpen = ref(false);

const header = useTemplateRef('header');

onClickOutside(header, () => {
    menuOpen.value = false;
});
</script>

<style lang="scss" scoped>
@use '@/assets/style/main.scss' as v;

.header {
    position: absolute;
    top: 0;
    left: var(--side);
    right: var(--side);
    z-index: 1000;

    &.open {

        .menu-btn {
          $shift: 8.5px;

          span:nth-child(1) { transform: translateY($shift) rotate(45deg); }
          span:nth-child(2) { opacity: 0; transform: scaleX(0.6); }
          span:nth-child(3) { transform: translateY(-$shift) rotate(-45deg); }
        }

        .container ul {
            @include v.media('765px') {
                top: calc(100% + 10px);
                opacity: 1;
                visibility: visible;
            }
        }
    }

    .container {
        background-color: var(--dark-color);
        box-shadow: var(--card-shadow);
        border-radius: 0 0 var(--border-radius) var(--border-radius);
        overflow: hidden;
        // position: relative;

        .menu-btn {
            display: none;
            flex-direction: column;
            justify-content: center;
            align-items: center;
            cursor: pointer;
            padding: 10px;
            width: 100%;
            background: none;
            border: none;

            @include v.media('765px') {
                display: flex;
            }

            span {
                width: 28px;
                height: 3px;
                background-color: var(--text-color);
                margin: 3px 0;
                border-radius: 3px;
                transition: all 0.3s ease-in-out;
                transform-origin: center;

                &:nth-child(1) { background-color: var(--highlight-text-3); }
                &:nth-child(2) { background-color: var(--highlight-text-2); }
                &:nth-child(3) { background-color: var(--highlight-text); }
            }
        }

        ul {
            display: flex;
            justify-content: space-around;
            transition: var(--transition);

            @include v.media('765px') {
                flex-direction: column;
                align-items: center;
                position: absolute;
                top: -1000px;
                opacity: 0;
                // hidden menu also leaves the Tab order, not just the screen
                visibility: hidden;
                left: 0;
                background-color: var(--dark-color);
                width: 100%;
                border-radius: var(--border-radius);
                box-shadow: 0 4px 8px rgba(0, 0, 0, 0.2);
                overflow: hidden;
            }

            li {
                transition: var(--transition);
                flex: 1;

                @include v.media('765px') {
                    width: 100%;
                }

                &:hover {

                    &:nth-child(1) {
                        background-color: var(--highlight-color);
                    }
                    &:nth-child(2) {
                        background-color: var(--highlight-color-2);
                    }
                    &:nth-child(3) {
                        background-color: var(--highlight-color-3);
                    }
                    &:nth-child(4) {
                        background-color: var(--highlight-color-4);
                    }
                    &:nth-child(5) {
                        background-color: var(--highlight-color-5);
                    }

                    a {
                        color: var(--on-highlight-color);
                    }
                }

                a {
                    width: 100%;
                    display: block;
                    text-align: center;
                    padding: 20px;
                    color: var(--text-color);
                    font-family: var(--font-family-semi-bold);
                    transition: var(--transition);

                    @include v.media('765px') {
                        width: 100%;
                    }
                }
            }
        }
    }
}
</style>