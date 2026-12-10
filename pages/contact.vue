<template>
  <section id="contact" class="container">
    <div class="fade-in-on-scroll" style="--animation-delay: 0.1s;">
        <h1 class="h3">{{ t('contact.title') }}</h1>
    </div>
    <div class="contact-grid">
        <div class="contact-links card fade-in-on-scroll" style="--animation-delay: 0.2s;">
            <h2 class="h5">{{ t('contact.cardTitle') }}</h2>
            <p>{{ t('contact.cardDescription') }}</p>
            <SocialLinks class="links" />
        </div>
        <div class="contact-form card fade-in-on-scroll" style="--animation-delay: 0.4s;">
            <form action="https://formspree.io/f/manjrjqd" method="POST" @submit.prevent="sendMessage">
                <div class="input-group">
                    <input type="text" id="name" name="name" required placeholder=" ">
                    <label for="name">{{ t('contact.inputName') }}</label>
                </div>
                <div class="input-group">
                    <input type="email" id="email" name="_replyto" required placeholder=" ">
                    <label for="email">{{ t('contact.inputEmail') }}</label>
                </div>
                <div class="input-group">
                    <textarea id="message" name="message" rows="4" required placeholder=" "></textarea>
                    <label for="message">{{ t('contact.inputMessage') }}</label>
                </div>
                <!-- Honeypot: hidden from people, bots fill it and Formspree drops the message -->
                <input type="text" name="_gotcha" class="honeypot" tabindex="-1" autocomplete="off" aria-hidden="true">
                <div class="btn-flex">
                    <button type="submit" class="btn" :disabled="status === 'sending'">
                        {{ status === 'sending' ? t('contact.sending') : t('contact.buttonSend') }}
                    </button>
                </div>
                <p class="form-status" :class="status" role="status">{{ statusMessage }}</p>
            </form>
        </div>
    </div>
  </section>
</template>

<script setup>
usePageSeo('contact');
useAnimateOnScroll('.fade-in-on-scroll');
const { t } = useI18n()

// idle | sending | sent | error
const status = ref('idle')

const statusMessage = computed(() => {
    if (status.value === 'sent') return t('contact.sent')
    if (status.value === 'error') return t('contact.error')
    return ''
})

// Sends through Formspree's JSON API so the visitor stays on the page.
// Without JavaScript the form still posts normally to the same action URL.
async function sendMessage(event) {
    const form = event.target
    status.value = 'sending'

    try {
        const response = await fetch(form.action, {
            method: 'POST',
            body: new FormData(form),
            headers: { Accept: 'application/json' },
        })

        if (!response.ok) throw new Error(`Formspree responded ${response.status}`)

        form.reset()
        status.value = 'sent'
    } catch {
        status.value = 'error'
    }
}
</script>

<style lang="scss" scoped>
@use '@/assets/style/main.scss' as v;

#contact {

    h1 {
        margin-bottom: 50px;
        text-align: center;
        color: var(--highlight-title-5);

        @include v.media('700px') {
            margin-bottom: 30px;
        }
    }

    .contact-grid {
        display: grid;
        grid-template-columns: repeat(6, 1fr);
        grid-template-rows: repeat(6, 1fr);
        gap: 25px;

        @include v.media('1050px') {
            display: flex;
            flex-direction: column;
        }

        .card {
            background-color: var(--dark-color);
            box-shadow: var(--card-shadow);
            padding: 50px;
            border-radius: var(--border-radius);

            @include v.media('500px') {
                padding: 30px;
            }
        }

        .contact-links {
            padding: 100px;
            grid-column: span 3 / span 3;
            grid-row: span 6 / span 6;

            @include v.media('700px') {
                padding: 80px;
            }

            @include v.media('500px') {
                padding: 50px;
            }

            h2 {
                color: var(--text-color);
                margin-bottom: 20px;
            }

            p {
                color: var(--text-color);
                font-size: var(--text-medium);
            }

            .links {
                margin-top: 30px;
            }
        }

        .contact-form {
            grid-column: span 3 / span 3;
            grid-row: span 6 / span 6;

            form {

                .input-group {
                    position: relative;
                    height: 48px;
                    margin-bottom: 30px;

                    &:has(textarea) {
                        height: 150px;

                        label {
                            color: var(--highlight-text);
                        }
                    }

                    &:first-child input {
                        border-color: var(--highlight-text-3);

                        &+ label {
                            color: var(--highlight-text-3);
                        }
                    }

                    &:nth-child(2) input {
                        border-color: var(--highlight-text-2);

                        &+ label {
                            color: var(--highlight-text-2);
                        }
                    }

                    input, textarea {
                        position: absolute;
                        top: 0;
                        left: 0;
                        width: 100%;
                        height: 100%;
                        padding: 15px;
                        border: 1px solid var(--highlight-text-5);
                        border-radius: 15px;
                        background-color: transparent;
                        color: var(--text-color);
                        font-size: var(--text-small);
                        outline: none;
                        transition: var(--transition);
                        font-family: var(--font-family-regular);

                        &:focus + label {
                            top: -13px;
                            left: 5px;
                            font-size: var(--text-tiny);
                        }

                        &:not(:placeholder-shown) + label {
                            top: -13px;
                            left: 5px;
                        } 
                    }

                    textarea {
                        resize: none;
                        min-height: 150px;
                        border-color: var(--highlight-text);
                    }

                    label {
                        position: absolute;
                        left: 10px;
                        top: 10px;
                        background-color: var(--dark-color);
                        color: var(--highlight-text-5);
                        font-size: var(--text-small);
                        transition: var(--transition);
                        padding: 5px;
                    }
                }

                .btn-flex {
                    width: 100%;
                    display: flex;
                    justify-content: center;
                    align-items: center;

                    .btn {
                        width: 50%;
                        background-color: var(--highlight-color-5);

                        &:hover {
                            background-color: var(--highlight-color-4);
                        }

                        &:disabled {
                            opacity: 0.6;
                            cursor: wait;
                        }
                    }
                }

                .honeypot {
                    position: absolute;
                    left: -9999px;
                    width: 1px;
                    height: 1px;
                    opacity: 0;
                }

                .form-status {
                    margin-top: 20px;
                    text-align: center;
                    font-size: var(--text-small);
                    line-height: 1.4;

                    // stays in the DOM (empty) so screen readers announce the message when it appears
                    &:empty {
                        margin-top: 0;
                    }

                    &.sent {
                        color: var(--highlight-text-4);
                    }

                    &.error {
                        color: var(--highlight-text-3);
                    }
                }
            }
        }
    }
}
</style>