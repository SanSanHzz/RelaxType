<template>
    <div v-if="currentTrack"
         class="flex items-center gap-2 px-3 py-1.5 rounded-full text-xs"
         :class="store.theme === 'dark' ? 'bg-[#313244]' : 'bg-[#ccd0da]'">
        <span>{{ platform === 'youtube' ? '▶' : '♫' }}</span>
        <span class="max-w-32 truncate">{{ currentTrack }}</span>
        <span v-if="currentArtist" class="opacity-50 truncate max-w-20">· {{ currentArtist }}</span>
        <div class="flex items-center gap-1 ml-1">
            <button @click="pause"
                    class="px-1.5 py-0.5 rounded hover:bg-black/10 transition-colors"
                    :disabled="!isPlaying"
                    :class="{ 'opacity-30': !isPlaying }">⏸</button>
            <button @click="play"
                    class="px-1.5 py-0.5 rounded hover:bg-black/10 transition-colors"
                    :class="{ 'opacity-30': isPlaying }">▶</button>
            <button @click="nextTrack"
                    class="px-1.5 py-0.5 rounded hover:bg-black/10 transition-colors">⏭</button>
        </div>
    </div>
</template>

<script setup>
import { useMediaSession } from '@/composables/useMediaSession'
import { useSettingsStore } from '@/stores/settings'

const store = useSettingsStore()
const { currentTrack, currentArtist, isPlaying, platform, play, pause, nextTrack } = useMediaSession()
</script>
