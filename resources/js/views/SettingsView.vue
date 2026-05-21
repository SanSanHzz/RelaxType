<template>
    <div class="max-w-2xl mx-auto pt-8 md:pt-16">
        <h1 class="text-2xl font-bold mb-8">settings</h1>

        <div class="space-y-6">
            <!-- Theme -->
            <div class="flex items-center justify-between py-3 border-b"
                 :class="store.theme === 'dark' ? 'border-[#313244]' : 'border-[#ccd0da]'">
                <div>
                    <div class="font-medium">theme</div>
                    <div class="text-sm opacity-50 mt-0.5">dark / light mode</div>
                </div>
                <button @click="toggleTheme"
                        class="px-4 py-1.5 rounded-lg text-sm font-medium transition-all"
                        :class="store.theme === 'dark'
                            ? 'bg-[#f5c2e7] text-[#1e1e2e]'
                            : 'bg-[#8839ef] text-white'">
                    {{ store.theme === 'dark' ? 'dark' : 'light' }}
                </button>
            </div>

            <!-- Animations -->
            <div class="flex items-center justify-between py-3 border-b"
                 :class="store.theme === 'dark' ? 'border-[#313244]' : 'border-[#ccd0da]'">
                <div>
                    <div class="font-medium">animations</div>
                    <div class="text-sm opacity-50 mt-0.5">character bounce & shake effects</div>
                </div>
                <button @click="store.animationsEnabled = !store.animationsEnabled"
                        class="w-12 h-6 rounded-full transition-colors relative"
                        :class="store.animationsEnabled ? 'bg-[#f5c2e7]' : 'bg-[#45475a]'">
                    <div class="w-5 h-5 rounded-full bg-white absolute top-0.5 transition-transform"
                         :class="store.animationsEnabled ? 'translate-x-6' : 'translate-x-0.5'">
                    </div>
                </button>
            </div>

            <!-- Keyboard layout indicator -->
            <div class="flex items-center justify-between py-3 border-b"
                 :class="store.theme === 'dark' ? 'border-[#313244]' : 'border-[#ccd0da]'">
                <div>
                    <div class="font-medium">keyboard layout indicator</div>
                    <div class="text-sm opacity-50 mt-0.5">show current keyboard layout</div>
                </div>
                <button @click="store.showKeyboardLayout = !store.showKeyboardLayout"
                        class="w-12 h-6 rounded-full transition-colors relative"
                        :class="store.showKeyboardLayout ? 'bg-[#f5c2e7]' : 'bg-[#45475a]'">
                    <div class="w-5 h-5 rounded-full bg-white absolute top-0.5 transition-transform"
                         :class="store.showKeyboardLayout ? 'translate-x-6' : 'translate-x-0.5'">
                    </div>
                </button>
            </div>

            <!-- Sound -->
            <div class="flex items-center justify-between py-3 border-b"
                 :class="store.theme === 'dark' ? 'border-[#313244]' : 'border-[#ccd0da]'">
                <div>
                    <div class="font-medium">sound effects</div>
                    <div class="text-sm opacity-50 mt-0.5">keypress sounds</div>
                </div>
                <button @click="store.soundEnabled = !store.soundEnabled"
                        class="w-12 h-6 rounded-full transition-colors relative"
                        :class="store.soundEnabled ? 'bg-[#f5c2e7]' : 'bg-[#45475a]'">
                    <div class="w-5 h-5 rounded-full bg-white absolute top-0.5 transition-transform"
                         :class="store.soundEnabled ? 'translate-x-6' : 'translate-x-0.5'">
                    </div>
                </button>
            </div>

            <!-- Font size -->
            <div class="flex items-center justify-between py-3 border-b"
                 :class="store.theme === 'dark' ? 'border-[#313244]' : 'border-[#ccd0da]'">
                <div>
                    <div class="font-medium">font size</div>
                    <div class="text-sm opacity-50 mt-0.5">typing area text size</div>
                </div>
                <select v-model="store.fontSize"
                        class="px-3 py-1.5 rounded-lg text-sm bg-transparent border outline-none
                               focus:border-[#f5c2e7]"
                        :class="store.theme === 'dark' ? 'border-[#45475a]' : 'border-[#ccd0da]'">
                    <option value="small">small</option>
                    <option value="medium">medium</option>
                    <option value="large">large</option>
                </select>
            </div>

            <!-- Correct color -->
            <div class="flex items-center justify-between py-3 border-b"
                 :class="store.theme === 'dark' ? 'border-[#313244]' : 'border-[#ccd0da]'">
                <div>
                    <div class="font-medium">correct color</div>
                    <div class="text-sm opacity-50 mt-0.5">color for correctly typed characters</div>
                </div>
                <input type="color" v-model="store.correctColor"
                       class="w-10 h-10 rounded-lg border-0 cursor-pointer bg-transparent p-0" />
            </div>

            <!-- Incorrect color -->
            <div class="flex items-center justify-between py-3 border-b"
                 :class="store.theme === 'dark' ? 'border-[#313244]' : 'border-[#ccd0da]'">
                <div>
                    <div class="font-medium">incorrect color</div>
                    <div class="text-sm opacity-50 mt-0.5">color for incorrectly typed characters</div>
                </div>
                <input type="color" v-model="store.incorrectColor"
                       class="w-10 h-10 rounded-lg border-0 cursor-pointer bg-transparent p-0" />
            </div>

            <!-- Background color -->
            <div class="flex items-center justify-between py-3 border-b"
                 :class="store.theme === 'dark' ? 'border-[#313244]' : 'border-[#ccd0da]'">
                <div>
                    <div class="font-medium">background color</div>
                    <div class="text-sm opacity-50 mt-0.5">custom background (overrides theme)</div>
                </div>
                <div class="flex items-center gap-2">
                    <input type="color" v-model="store.backgroundColor"
                           class="w-10 h-10 rounded-lg border-0 cursor-pointer bg-transparent p-0" />
                    <button v-if="store.backgroundColor"
                            @click="store.backgroundColor = ''"
                            class="text-xs opacity-40 hover:opacity-100 transition-opacity">
                        reset
                    </button>
                </div>
            </div>

            <!-- Timer color -->
            <div class="flex items-center justify-between py-3 border-b"
                 :class="store.theme === 'dark' ? 'border-[#313244]' : 'border-[#ccd0da]'">
                <div>
                    <div class="font-medium">timer color</div>
                    <div class="text-sm opacity-50 mt-0.5">color of the countdown timer</div>
                </div>
                <input type="color" v-model="store.timerColor"
                       class="w-10 h-10 rounded-lg border-0 cursor-pointer bg-transparent p-0" />
            </div>

            <!-- Words font family -->
            <div class="flex items-center justify-between py-3 border-b"
                 :class="store.theme === 'dark' ? 'border-[#313244]' : 'border-[#ccd0da]'">
                <div>
                    <div class="font-medium">words font</div>
                    <div class="text-sm opacity-50 mt-0.5">font family for the typing area</div>
                </div>
                <select v-model="store.wordsFontFamily"
                        class="px-3 py-1.5 rounded-lg text-sm bg-transparent border outline-none max-w-48
                               focus:border-[#f5c2e7]"
                        :class="store.theme === 'dark' ? 'border-[#45475a]' : 'border-[#ccd0da]'">
                    <option value="JetBrains Mono, Fira Code, ui-monospace, monospace">JetBrains Mono</option>
                    <option value="Fira Code, ui-monospace, monospace">Fira Code</option>
                    <option value="Cascadia Code, ui-monospace, monospace">Cascadia Code</option>
                    <option value="'Instrument Sans', ui-sans-serif, sans-serif">Instrument Sans</option>
                    <option value="ui-monospace, monospace">Default Monospace</option>
                    <option value="ui-sans-serif, sans-serif">System Sans</option>
                </select>
            </div>
        </div>

        <div class="mt-10 text-center">
            <router-link to="/"
                         class="text-sm opacity-40 hover:opacity-100 transition-opacity font-mono">
                ← back to typing
            </router-link>
        </div>
    </div>
</template>

<script setup>
import { useSettingsStore } from '@/stores/settings'

const store = useSettingsStore()

function toggleTheme() {
    store.theme = store.theme === 'dark' ? 'light' : 'dark'
}
</script>
