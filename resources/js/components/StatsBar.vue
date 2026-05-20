<template>
    <div class="flex items-center justify-center gap-8 text-sm font-mono">
        <div class="text-center">
            <div class="text-3xl font-bold text-[#f5c2e7]">{{ wpm }}</div>
            <div class="opacity-50 text-xs uppercase tracking-wider">wpm</div>
        </div>
        <div class="text-center">
            <div class="text-3xl font-bold text-[#a6e3a1]">{{ accuracy }}%</div>
            <div class="opacity-50 text-xs uppercase tracking-wider">accuracy</div>
        </div>
        <div class="text-center">
            <div class="text-3xl font-bold text-[#89b4fa]">{{ rawWpm }}</div>
            <div class="opacity-50 text-xs uppercase tracking-wider">raw</div>
        </div>
        <div class="text-center">
            <div class="text-3xl font-bold text-[#fab387]">{{ language === 'english' ? 'EN' : 'ES' }}</div>
            <div class="opacity-50 text-xs uppercase tracking-wider">lang</div>
        </div>
    </div>
</template>

<script setup>
defineProps({
    wpm: { type: Number, default: 0 },
    rawWpm: { type: Number, default: 0 },
    accuracy: { type: Number, default: 100 },
    language: { type: String, default: 'english' },
})
</script>
