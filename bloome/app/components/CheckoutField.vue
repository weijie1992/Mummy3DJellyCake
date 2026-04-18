<script setup lang="ts">
defineProps<{
  label: string
  modelValue: string
  placeholder?: string
  textarea?: boolean
}>()

defineEmits<{ 'update:modelValue': [value: string] }>()
</script>

<template>
  <label class="flex flex-col gap-2">
    <span class="font-mono-design" style="color: var(--ink-mute)">{{ label }}</span>
    <textarea
      v-if="textarea"
      :value="modelValue"
      :placeholder="placeholder"
      rows="3"
      class="px-4 py-3 rounded-[10px] text-[14px] outline-none resize-y"
      style="background: var(--bg-card); border: 1px solid var(--line); font-family: inherit"
      @input="$emit('update:modelValue', ($event.target as HTMLTextAreaElement).value)"
    />
    <input
      v-else
      :value="modelValue"
      :placeholder="placeholder"
      class="px-4 py-3 rounded-[10px] text-[14px] outline-none"
      style="background: var(--bg-card); border: 1px solid var(--line)"
      @input="$emit('update:modelValue', ($event.target as HTMLInputElement).value)"
    />
  </label>
</template>
