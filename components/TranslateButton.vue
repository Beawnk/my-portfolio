<template>
    <button
        type="button"
        class="btn"
        :aria-label="t('language.switch')"
        @click="setLocale(locale === 'pt' ? 'en' : 'pt')"
    >
        {{ locale === 'pt' ? 'EN' : 'PT' }}
    </button>
</template>

<script setup>
const { t, locale, setLocale } = useI18n()
</script>

<style lang="scss" scoped>
button {
    background-image: url('/assets/images/icons/translate.png');
    background-size: contain;
    background-repeat: no-repeat;
    background-position: 20px center;
    background-size: 25px;
    padding-left: 50px;
    position: fixed;
    bottom: 20px;
    right: 20px;
    z-index: 1000;

    &:hover {
        background-color: var(--highlight-color-3);
    }
}
</style>