<script setup lang="ts">
import { useControlBoard } from '@/composables/useControlBoard';
import DMLoadBar from '@/components/DMLoadBar.vue';
import SessionCard from '@/components/SessionCard.vue';

const { sortedSessions, state } = useControlBoard();

const today = new Date();
const dateStr = `${today.getFullYear()}年${today.getMonth() + 1}月${today.getDate()}日`;
const weekDays = ['星期日', '星期一', '星期二', '星期三', '星期四', '星期五', '星期六'];
const weekDay = weekDays[today.getDay()];
</script>

<template>
  <div class="min-h-screen py-8 px-4 md:px-8">
    <div class="max-w-6xl mx-auto">
      <header class="mb-8">
        <div class="flex items-end justify-between flex-wrap gap-4">
          <div>
            <h1
              class="text-3xl font-bold text-stone-800 mb-2"
              style="font-family: 'Noto Serif SC', serif;"
            >
              🎬 剧本杀控车看板
            </h1>
            <p class="text-stone-500 text-sm">
              {{ dateStr }} · {{ weekDay }} · 共 {{ sortedSessions.length }} 场
            </p>
          </div>
          <div class="flex items-center gap-2">
            <span class="text-xs text-stone-500 bg-white px-3 py-1.5 rounded-full border border-stone-200 shadow-sm">
              📋 实时同步
            </span>
          </div>
        </div>
      </header>

      <section class="mb-8">
        <DMLoadBar />
      </section>

      <section>
        <div class="flex items-center justify-between mb-4">
          <h2
            class="text-lg font-semibold text-stone-800"
            style="font-family: 'Noto Serif SC', serif;"
          >
            📋 今日场次
          </h2>
          <span class="text-xs text-stone-500 bg-stone-100 px-3 py-1 rounded-full">
            按开场时间排序
          </span>
        </div>

        <div class="grid grid-cols-1 lg:grid-cols-2 gap-4">
          <SessionCard
            v-for="(session, index) in sortedSessions"
            :key="session.id"
            :session="session"
            :style="{ animationDelay: `${index * 60}ms` }"
            class="animate-fade-in-up"
          />
        </div>
      </section>

      <footer class="mt-12 text-center text-xs text-stone-400">
        <p>剧本杀门店内部调度工具 · 每日场次最多 {{ state.maxSessionsPerDM }} 车/DM</p>
      </footer>
    </div>
  </div>
</template>
