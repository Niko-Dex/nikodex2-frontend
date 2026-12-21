<script lang="ts">
    import FilterIcon from "$lib/assets/images/components/FilterIcon.svelte";
    import Background from "$lib/assets/images/page/noik/bg1.png";
    import Card from "$lib/components/Card.svelte";
    import CardContainer from "$lib/components/CardContainer.svelte";
    import CharacterSelector from "$lib/components/CharacterSelector.svelte";
    import MetaTags from "$lib/components/MetaTags.svelte";
    import PageChanger from "$lib/components/PageChanger.svelte";
    import { api } from "$lib/helper/helper";
    import type { Niko } from "$lib/types/nikosona";
    import { onMount } from "svelte";
    import toast from "svelte-french-toast";

    let isDataLoaded = $state(false);
    let hasErrorFromData = $state(false);
    let apiData: Niko[] = $state([]);
    let countData = $state(0);
    let maxPages = $state(1);
    let currentPage = $state(1);
    let searchQuery = $state("");
    let orderingOpt = $state("oldest_added");
    let characterOpt = $state(-1);

    function mapping(d: Omit<Niko, "author"> & { author_name: string }): Niko {
        return {
            name: d.name,
            type: d.type,
            author_name: d.author_name,
            full_desc: d.full_desc,
            description: d.description,
            abilities: d.abilities,
            id: d.id,
            author_id: d.author_id,
            is_blacklisted: d.is_blacklisted,
        };
    }

    async function getData() {
        if (currentPage < 1 || currentPage > maxPages) return;

        isDataLoaded = false;
        hasErrorFromData = false;

        try {
            const data = await api(
                `/api/data/page?page=${currentPage}&sort_by=${orderingOpt}&char_type=${characterOpt}`
            );
            apiData = data.map(mapping);
            isDataLoaded = true;
        } catch (err) {
            toast.error((err as Error).message);
            hasErrorFromData = true;
        }
    }

    async function getMaxPages() {
        try {
            const data = await api(`/api/data/count`);
            countData = Number(data);
            maxPages = Math.ceil(countData / 14.0);
        } catch (err) {
            toast.error((err as Error).message);
            hasErrorFromData = true;
        }
    }

    async function getSearchData() {
        if (searchQuery.length === 0) return;

        currentPage = 1;
        isDataLoaded = false;
        hasErrorFromData = false;

        try {
            const data = await api(`/api/data/name?name=${searchQuery}`);
            apiData = data.map(mapping);
            isDataLoaded = true;
        } catch (err) {
            toast.error((err as Error).message);
            hasErrorFromData = true;
        }
    }

    async function clearSearch() {
        searchQuery = "";
        await getData();
    }

    onMount(async () => {
        await getMaxPages();
        await getData();
    });
</script>

<MetaTags
    description="It's exactly what the title stated lol."
    title="The Nikodex // The Character List!"
    image="https://github.com/Niko-Dex/nikodex2-frontend/blob/main/src/lib/assets/images/logo.png?raw=true"
    type="website"
    url="https://nikodex.net/noik"
/>

<section class="w-full relative flex justify-center p-4">
    <div
        style="background-image: url({Background})"
        class="absolute -z-1 top-0 left-0 w-full h-full bg-no-repeat bg-cover bg-center no-antialias bg-fixed"
    ></div>
    <div class="max-w-300 w-300 flex flex-col gap-4 min-h-screen">
        <h1 class="h1-txt-size">The Character List!</h1>
        <p><em>click on any of the characters to patpat! :3</em></p>

        <div class="w-full flex flex-row gap-4">
            <input
                class="w-full"
                placeholder="Search characters by name..."
                bind:value={searchQuery}
            />
            <button class="btn" onclick={async () => await getSearchData()}>Search</button>
            {#if searchQuery.length > 0}
                <button class="btn" onclick={async () => await clearSearch()}>Close</button>
            {/if}
        </div>
        <div
            aria-label="Filtering Options"
            class="md:items-center w-full flex md:flex-row flex-col gap-3"
        >
            <FilterIcon>
                <h2 class="md:hidden">Filtering Options</h2>
            </FilterIcon>
            <select
                bind:value={orderingOpt}
                onchange={async () => await getData()}
                aria-label="Sort by"
            >
                <option selected value="oldest_added">Sort by: oldest added</option>
                <option value="recently_added">Sort by: recently added</option>
                <option value="name_ascending">Sort by: name ascending</option>
                <option value="name_descending">Sort by: name descending</option>
            </select>
            <CharacterSelector
                onSearchChanged={async (idx: number) => {
                    characterOpt = idx;

                    await getData();
                }}
                bind:value={characterOpt}
            />
        </div>
        {#if countData == 0}
            <p class="text-center">
                <em>oops, nothing here yet :c</em>
            </p>
        {:else if isDataLoaded}
            <CardContainer>
                {#each apiData as data (data.id)}
                    <Card
                        type={data.type}
                        abilities={data.abilities}
                        author={data.author_name}
                        description={data.full_desc}
                        name={data.name}
                        short_desc={data.description}
                        id={data.id}
                        is_blacklisted={data.is_blacklisted}
                        author_id={data.author_id}
                    />
                {:else}
                    <em>No characters found! 3:</em>
                {/each}
            </CardContainer>
        {:else if hasErrorFromData}
            <p class="text-center">
                <em>
                    woops! something has gone wrong while connecting to the API server :83c... check
                    developer console for more info
                </em>
            </p>
        {:else}
            <p class="text-center">
                <em>loading data from API, please wait...</em>
            </p>
        {/if}
    </div>
</section>
<PageChanger
    {maxPages}
    onupdate={async (page) => {
        currentPage = page;
        await getData();
    }}
    disabled={!isDataLoaded || hasErrorFromData}
/>
