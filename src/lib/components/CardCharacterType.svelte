<script lang="ts">
    import { characterIdxToName } from "$lib/helper/helper";

    let { type }: { type: number } = $props();
    let characterProperties = $derived(characterIdxToName(type));
</script>

{#if characterProperties !== undefined}
    <div class="flex flex-row items-center gap-2 m-2">
        {#await import(`$lib/assets/images/page/chara/${characterProperties.img}.png`) then { default: src }}
            <img {src} class="w-12 h-12" alt={characterProperties.name} />
        {/await}
        <p>{characterProperties.name}-like</p>
    </div>
{:else}
    <p>No Character Type Specified...</p>
{/if}
