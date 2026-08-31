<script setup lang="ts">
import ReferenceGtaMap from '../components/ReferenceGtaMap.vue';
defineEmits<{ 'open-quote':[context?:string] }>();
</script>
<template><main class="bg-[#071e2a] pt-20"><ReferenceGtaMap @open-quote="value=>$emit('open-quote',value)"/></main></template>
