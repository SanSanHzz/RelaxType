import { ref, onMounted, onUnmounted } from 'vue'

export function useMediaSession() {
    const currentTrack = ref('')
    const currentArtist = ref('')
    const isPlaying = ref(false)
    const platform = ref('') // 'youtube' | 'spotify' | ''
    let pollInterval = null

    function startPolling() {
        pollInterval = setInterval(() => {
            detectMedia()
        }, 2000)
    }

    function stopPolling() {
        if (pollInterval) {
            clearInterval(pollInterval)
            pollInterval = null
        }
    }

    function detectMedia() {
        if ('mediaSession' in navigator) {
            const metadata = navigator.mediaSession.metadata
            if (metadata) {
                currentTrack.value = metadata.title || ''
                currentArtist.value = metadata.artist || ''
                isPlaying.value = true
                platform.value = metadata.album?.includes('youtube') ? 'youtube' : 'spotify'
                return
            }
        }

        const videos = document.querySelectorAll('video')
        for (const video of videos) {
            if (!video.paused && video.currentTime > 0) {
                currentTrack.value = video.title || video.getAttribute('data-title') || 'Unknown'
                currentArtist.value = ''
                isPlaying.value = true
                platform.value = 'youtube'
                return
            }
        }

        currentTrack.value = ''
        currentArtist.value = ''
        isPlaying.value = false
        platform.value = ''
    }

    function play() {
        if ('mediaSession' in navigator) {
            navigator.mediaSession.playbackState = 'playing'
            isPlaying.value = true
        }
        const videos = document.querySelectorAll('video')
        for (const video of videos) {
            if (video.paused) video.play().catch(() => {})
        }
    }

    function pause() {
        if ('mediaSession' in navigator) {
            navigator.mediaSession.playbackState = 'paused'
            isPlaying.value = false
        }
        const videos = document.querySelectorAll('video')
        for (const video of videos) {
            if (!video.paused) video.pause()
        }
    }

    function nextTrack() {
        if ('mediaSession' in navigator) {
            navigator.mediaSession.actionHandlers?.nexttrack?.()
        }
    }

    onMounted(startPolling)
    onUnmounted(stopPolling)

    return { currentTrack, currentArtist, isPlaying, platform, play, pause, nextTrack }
}
