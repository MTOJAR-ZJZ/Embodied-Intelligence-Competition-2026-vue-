<template>
  <div id="app-root">
    <NavBar />
    <HeroSection />
    <IntroSection />
    <TracksSection />
    <SupportSection />
    <TimelineSection />
    <AwardsSection />
    <JudgingSection />
    <RegisterSection />
    <FaqSection />
    <DownloadSection />
    <FooterSection />
  </div>
</template>

<script setup>
import NavBar from './components/NavBar.vue'
import HeroSection from './components/HeroSection.vue'
import IntroSection from './components/IntroSection.vue'
import TracksSection from './components/TracksSection.vue'
import SupportSection from './components/SupportSection.vue'
import TimelineSection from './components/TimelineSection.vue'
import AwardsSection from './components/AwardsSection.vue'
import JudgingSection from './components/JudgingSection.vue'
import RegisterSection from './components/RegisterSection.vue'
import FaqSection from './components/FaqSection.vue'
import DownloadSection from './components/DownloadSection.vue'
import FooterSection from './components/FooterSection.vue'
import { useScrollReveal } from './composables/useScrollReveal.js'

useScrollReveal()
</script>
