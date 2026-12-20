<script lang="ts">
    let {
        value = $bindable(),
        onSearchChanged = $bindable(),
        className,
        disabled = false,
        characterSelector = false,
    }: {
        value: number;
        onSearchChanged?: (idx: number) => void;
        disabled?: boolean;
        className?: string;
        characterSelector?: boolean;
    } = $props();
    import {
        characters,
        CharacterType,
        type CharacterDefiniton,
    } from "$lib/types/characterDefinitions";

    let selectionElement: HTMLSelectElement;
    let listView = $state(false);
    let characterSelectorOffset = $derived(characterSelector ? 0 : 1);
    let valueOffset = $derived(value + characterSelectorOffset);
    let beforeSelection = $state<{
        idx: number;
        character?: CharacterDefiniton;
    }>({
        idx: value + 1,
        character: undefined,
    });

    $effect(() => {
        selectionElement.selectedIndex = valueOffset;
    });

    function handleInitialMenuClose() {
        isMenuOpen = false;
        beforeSelection.character = undefined;
    }

    let isMenuOpen = $state(false);
</script>

<select
    {disabled}
    class={className}
    name="type"
    bind:this={selectionElement}
    onkeydown={(ev) => {
        ev.preventDefault();
        if (ev.key == "Enter") isMenuOpen = true;
    }}
    onmousedown={(ev) => {
        ev.preventDefault();
        if (ev.button == 0) isMenuOpen = true;
    }}
>
    {#each characters as character, index (index)}
        {#if !(characterSelector && character.value == CharacterType.Unspecified)}
            <option value={character.value + characterSelectorOffset}>
                {characterSelector ? "Select: " : "Search for:"}
                {character.name}
            </option>
        {/if}
    {/each}
</select>

{#if isMenuOpen}
    <div class="bg-black/50 z-20 w-screen h-screen flex left-0 top-0 fixed">
        <div
            class="m-auto w-max flex flex-col gap-5 p-4 min-h-30 bg-black border-4 border-(--theme-color)"
        >
            <button class="btn" onclick={() => (listView = !listView)}>
                {listView ? "Use Grid Layout" : "Use List Layout"}
            </button>

            <h2 class="h2-text-size">Choose one or not choose one!</h2>
            <div
                class={`${!listView ? "grid grid-cols-4" : "max-h-100 min-w-80 w-full overflow-scroll flex flex-col p-2"} gap-2`}
            >
                {#each characters as character, index (index)}
                    {#if !(characterSelector && character.value == CharacterType.Unspecified)}
                        {#await import(`$lib/assets/images/page/chara/${character.img}.png`) then { default: src }}
                            <button
                                class={`flex ${listView ? "w-full gap-5" : "justify-center"} items-center ${value + 1 == index && "pointer-events-none opacity-10"} cursor-pointer ${beforeSelection.idx == index ? "ring-4 -translate-y-1" : "hover:ring-2 ring-white"} ring-(--theme-color) transition-all`}
                                onclick={() => {
                                    beforeSelection = {
                                        idx: index,
                                        character: character,
                                    };
                                }}
                            >
                                <img class="not-md:max-w-20" {src} alt={character.name} />
                                <p class={`${!listView && "hidden"}`}>{character.name}</p>
                            </button>
                        {/await}
                    {/if}
                {/each}
            </div>

            {#if beforeSelection.character}
                <p class="text-center wrap-anywhere">
                    Are you sure to {characterSelector ? "select" : "search for"}
                    <em>{beforeSelection.character?.name}?</em>
                </p>
                <div class="grid grid-cols-2 gap-2">
                    <button
                        class="btn"
                        onclick={() => {
                            handleInitialMenuClose();
                            value = beforeSelection.idx - 1;
                            onSearchChanged?.(beforeSelection.idx - 1);
                            selectionElement.selectedIndex = valueOffset;
                        }}
                    >
                        Yes
                    </button>
                    <button
                        class="btn"
                        onclick={() => {
                            handleInitialMenuClose();
                            beforeSelection.idx = value;
                        }}
                    >
                        No
                    </button>
                </div>
            {:else}
                <button class="btn" onclick={() => handleInitialMenuClose()}> Cancel </button>
            {/if}
        </div>
    </div>
{/if}
