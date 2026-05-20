import { ref, onMounted, onUnmounted } from 'vue'

const KEYBOARD_MAP = {
    QWERTY: /^[qwertyuiopasdfghjklzxcvbnm]+$/i,
    DVORAK: /^[pyfgcrlaoeuidhtnsqjkxbmwvz]+$/i,
    AZERTY: /^[azertyuiopqsdfghjklmwxcvbn]+$/i,
    COLEMAK: /^[qwfpgjluyarstdhneiozxcvbkm]+$/i,
}

export function useKeyboardLayout() {
    const layout = ref('QWERTY')
    const isANSI = ref(true)

    function detectLayout() {
        const nav = navigator
        if (nav.keyboard && nav.keyboard.getLayoutMap) {
            nav.keyboard.getLayoutMap().then((map) => {
                const keys = Array.from(map.values()).join('').toLowerCase()
                for (const [name, regex] of Object.entries(KEYBOARD_MAP)) {
                    const match = keys.match(regex)
                    if (match && match[0].length > keys.length * 0.7) {
                        layout.value = name
                        break
                    }
                }
            }).catch(() => {
                // fallback: assume QWERTY
            })
        }

        const ua = navigator.userAgent || ''
        // heuristic: physical keyboard size
        if (ua.includes('Mac') || ua.includes('iPhone') || ua.includes('iPad')) {
            isANSI.value = true
        } else {
            isANSI.value = !ua.includes('ISO')
        }
    }

    onMounted(detectLayout)

    return { layout, isANSI }
}
