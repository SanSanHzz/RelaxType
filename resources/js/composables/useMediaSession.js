import { ref, onMounted, onUnmounted } from 'vue'

export function useMediaSession() {
    const currentTrack = ref('')
    const currentArtist = ref('')
    const currentAlbum = ref('')
    const isPlaying = ref(false)
    const platform = ref('')
    let pollInterval = null

    function detectPlatform(meta) {
        const videos = document.querySelectorAll('video')
        for (const v of videos) {
            if (!v.paused && v.currentTime > 0) return 'youtube'
        }
        if (!meta) return ''
        const title = (meta.title || '').toLowerCase()
        const album = (meta.album || '').toLowerCase()
        if (album && !album.includes('youtube') && !album.includes('video')) {
            return 'spotify'
        }
        if (title.length > 40) return 'youtube'
        return 'unknown'
    }

    function detectMedia() {
        const meta = navigator.mediaSession?.metadata
        if (meta) {
            currentTrack.value = meta.title || ''
            currentArtist.value = meta.artist || ''
            currentAlbum.value = meta.album || ''
            isPlaying.value = navigator.mediaSession.playbackState !== 'paused'
            platform.value = detectPlatform(meta)
            return
        }

        const videos = document.querySelectorAll('video')
        for (const video of videos) {
            if (!video.paused && video.currentTime > 0) {
                currentTrack.value = video.title || video.getAttribute('data-title') || ''
                currentArtist.value = ''
                currentAlbum.value = ''
                isPlaying.value = true
                platform.value = 'youtube'
                return
            }
        }

        currentTrack.value = ''
        currentArtist.value = ''
        currentAlbum.value = ''
        isPlaying.value = false
        platform.value = ''
    }

    function getActiveVideoElements() {
        const videos = document.querySelectorAll('video')
        const active = []
        for (const v of videos) {
            if (!v.paused && v.currentTime > 0) active.push(v)
        }
        return active
    }

    function getAllVideoElements() {
        return Array.from(document.querySelectorAll('video'))
    }

    function play() {
        const paused = getAllVideoElements().filter(v => v.paused)
        for (const v of paused) {
            v.play().catch(() => {})
        }
        if (paused.length > 0) {
            isPlaying.value = true
        }
    }

    function pause() {
        const playing = getActiveVideoElements()
        for (const v of playing) {
            v.pause()
        }
        if (playing.length > 0) {
            isPlaying.value = false
        }
    }

    function togglePlay() {
        if (isPlaying.value) pause()
        else play()
    }

    function sendMediaAction(action) {
        const video = getActiveVideoElements()[0] || getAllVideoElements()[0]
        if (!video) return
        if (action === 'nexttrack') {
            try {
                video.dispatchEvent(new KeyboardEvent('keydown', { key: 'MediaTrackNext', code: 'MediaTrackNext' }))
            } catch { /* fallback */ }
        }
        if (action === 'previoustrack') {
            try {
                video.dispatchEvent(new KeyboardEvent('keydown', { key: 'MediaTrackPrevious', code: 'MediaTrackPrevious' }))
            } catch { /* fallback */ }
        }
    }

    function nextTrack() {
        sendMediaAction('nexttrack')
        detectMedia()
    }

    function previousTrack() {
        sendMediaAction('previoustrack')
        detectMedia()
    }

    function startPolling() {
        pollInterval = setInterval(detectMedia, 2000)
    }

    function stopPolling() {
        if (pollInterval) {
            clearInterval(pollInterval)
            pollInterval = null
        }
    }

    onMounted(startPolling)
    onUnmounted(stopPolling)

    return { currentTrack, currentArtist, currentAlbum, isPlaying, platform, play, pause, togglePlay, nextTrack, previousTrack }
}
