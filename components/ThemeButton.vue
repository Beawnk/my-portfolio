<template>
    <button type="button" class="btn" :aria-label="t('theme.toggle')" @click="toggle">
        <!-- The CSS picks the icon (--show-in-light / --show-in-dark), so the server and the
             browser render the same thing even before the visitor has chosen a theme.
             The icon shows the theme the button switches to. -->
        <svg class="icon moon" viewBox="0 0 24 24" aria-hidden="true">
            <path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z" />
        </svg>
        <svg class="icon sun" viewBox="0 0 24 24" aria-hidden="true">
            <circle cx="12" cy="12" r="4.5" />
            <path d="M12 1.5v2.5M12 20v2.5M4.6 4.6l1.8 1.8M17.6 17.6l1.8 1.8M1.5 12h2.5M20 12h2.5M4.6 19.4l1.8-1.8M17.6 6.4l1.8-1.8" />
        </svg>
    </button>
</template>

<script setup>
const { t } = useI18n()
const { toggle } = useTheme()
</script>

<style lang="scss" scoped>
button {
    position: fixed;
    bottom: 86px;
    right: 20px;
    z-index: 1000;
    display: flex;
    align-items: center;
    justify-content: center;
    padding: 18px;

    &:hover {
        background-color: var(--highlight-color-3);
    }

    .icon {
        width: 22px;
        height: 22px;
        fill: none;
        stroke: currentColor;
        stroke-width: 2;
        stroke-linecap: round;
        stroke-linejoin: round;
    }

    .moon {
        display: var(--show-in-light);
    }

    .sun {
        display: var(--show-in-dark);
    }
}
</style>
