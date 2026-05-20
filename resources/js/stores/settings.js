import { defineStore } from 'pinia'
import { ref, watch } from 'vue'

export const useSettingsStore = defineStore('settings', () => {
    const theme = ref('dark')
    const language = ref('english')
    const mode = ref('time')
    const modeValue = ref(30)
    const animationsEnabled = ref(true)
    const showKeyboardLayout = ref(true)
    const soundEnabled = ref(false)
    const fontSize = ref('medium')
    const correctColor = ref('#a6e3a1')
    const incorrectColor = ref('#f38ba8')

    const persist = () => {
        const state = { theme, language, mode, modeValue, animationsEnabled, showKeyboardLayout, soundEnabled, fontSize, correctColor, incorrectColor }
        for (const [key, val] of Object.entries(state)) {
            localStorage.setItem(`relaxtype_${key}`, JSON.stringify(val.value))
        }
    }

    const load = () => {
        try {
            const raw = localStorage.getItem('relaxtype_theme')
            if (raw) theme.value = JSON.parse(raw)
            const lang = localStorage.getItem('relaxtype_language')
            if (lang) language.value = JSON.parse(lang)
            const m = localStorage.getItem('relaxtype_mode')
            if (m) mode.value = JSON.parse(m)
            const mv = localStorage.getItem('relaxtype_modeValue')
            if (mv) modeValue.value = JSON.parse(mv)
            const anim = localStorage.getItem('relaxtype_animationsEnabled')
            if (anim !== null) animationsEnabled.value = JSON.parse(anim)
            const kb = localStorage.getItem('relaxtype_showKeyboardLayout')
            if (kb !== null) showKeyboardLayout.value = JSON.parse(kb)
            const snd = localStorage.getItem('relaxtype_soundEnabled')
            if (snd !== null) soundEnabled.value = JSON.parse(snd)
            const fs = localStorage.getItem('relaxtype_fontSize')
            if (fs) fontSize.value = JSON.parse(fs)
            const cc = localStorage.getItem('relaxtype_correctColor')
            if (cc) correctColor.value = JSON.parse(cc)
            const ic = localStorage.getItem('relaxtype_incorrectColor')
            if (ic) incorrectColor.value = JSON.parse(ic)
        } catch {
            // defaults are fine
        }
    }

    watch([theme, language, mode, modeValue, animationsEnabled, showKeyboardLayout, soundEnabled, fontSize, correctColor, incorrectColor], persist, { deep: true })

    return { theme, language, mode, modeValue, animationsEnabled, showKeyboardLayout, soundEnabled, fontSize, correctColor, incorrectColor, load, persist }
})
