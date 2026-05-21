<template>
    <div v-if="currentTrack"
         class="w-full max-w-md mx-auto mt-8 px-4 py-3 rounded-xl transition-colors"
         :class="store.theme === 'dark'
             ? 'bg-[#313244]/60 border border-[#45475a]/40'
             : 'bg-[#ccd0da]/60 border border-[#bcc0cc]/40'">
        <div class="flex items-center gap-3">
            <!-- Platform icon -->
            <div class="w-10 h-10 rounded-lg flex items-center justify-center text-lg shrink-0"
                 :class="platformColor">
                {{ platformIcon }}
            </div>

            <!-- Track info -->
            <div class="flex-1 min-w-0">
                <div class="text-sm font-medium truncate">{{ currentTrack }}</div>
                <div v-if="currentArtist" class="text-xs opacity-50 truncate mt-0.5">
                    {{ currentArtist }}
                    <span v-if="currentAlbum"> · {{ currentAlbum }}</span>
                </div>
            </div>

            <!-- Controls -->
            <div class="flex items-center gap-1 shrink-0">
                <button @click="previousTrack"
                        class="w-8 h-8 flex items-center justify-center rounded-lg transition-all
                               hover:bg-black/10 active:scale-90"
                        :class="isPlaying ? 'opacity-70 hover:opacity-100' : 'opacity-40'"
                        title="Previous track">
                    <svg class="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2">
                        <path stroke-linecap="round" stroke-linejoin="round" d="M12.066 11.2a1 1 0 000 1.6l5.334 4A1 1 0 0019 16V8a1 1 0 00-1.6-.8l-5.333 4zM4.066 11.2a1 1 0 000 1.6l5.334 4A1 1 0 0011 16V8a1 1 0 00-1.6-.8l-5.334 4z"/>
                    </svg>
                </button>

                <button @click="togglePlay"
                        class="w-10 h-10 flex items-center justify-center rounded-xl transition-all
                               hover:bg-black/10 active:scale-90"
                        :class="isPlaying ? 'opacity-70 hover:opacity-100' : 'opacity-100'"
                        :title="isPlaying ? 'Pause' : 'Play'">
                    <svg v-if="isPlaying" class="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                        <path d="M6 4h4v16H6V4zm8 0h4v16h-4V4z"/>
                    </svg>
                    <svg v-else class="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                        <path d="M8 5v14l11-7z"/>
                    </svg>
                </button>

                <button @click="nextTrack"
                        class="w-8 h-8 flex items-center justify-center rounded-lg transition-all
                               hover:bg-black/10 active:scale-90"
                        :class="isPlaying ? 'opacity-70 hover:opacity-100' : 'opacity-40'"
                        title="Next track">
                    <svg class="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2">
                        <path stroke-linecap="round" stroke-linejoin="round" d="M11.933 12.8a1 1 0 000-1.6L6.6 7.2A1 1 0 005 8v8a1 1 0 001.6.8l5.333-4zM19.933 12.8a1 1 0 000-1.6l-5.333-4A1 1 0 0013 8v8a1 1 0 001.6.8l5.333-4z"/>
                    </svg>
                </button>
            </div>
        </div>
    </div>


</template>

<script setup>
import { computed } from 'vue'
import { useMediaSession } from '@/composables/useMediaSession'
import { useSettingsStore } from '@/stores/settings'

const store = useSettingsStore()
const { currentTrack, currentArtist, currentAlbum, isPlaying, platform, togglePlay, nextTrack, previousTrack } = useMediaSession()

const platformIcon = computed(() => {
    switch (platform.value) {
        case 'youtube': return '▶'
        case 'spotify': return '♫'
        default: return '♪'
    }
})

const platformColor = computed(() => {
    if (store.theme === 'dark') {
        switch (platform.value) {
            case 'youtube': return 'bg-[#f38ba8]/20 text-[#f38ba8]'
            case 'spotify': return 'bg-[#a6e3a1]/20 text-[#a6e3a1]'
            default: return 'bg-[#89b4fa]/20 text-[#89b4fa]'
        }
    }
    switch (platform.value) {
        case 'youtube': return 'bg-[#d20f39]/10 text-[#d20f39]'
        case 'spotify': return 'bg-[#40a02b]/10 text-[#40a02b]'
        default: return 'bg-[#1e66f5]/10 text-[#1e66f5]'
    }
})
</script>
