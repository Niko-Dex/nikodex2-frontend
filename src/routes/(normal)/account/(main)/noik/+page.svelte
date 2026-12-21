<script lang="ts">
    import Card from "$lib/components/Card.svelte";
    import CardContainer from "$lib/components/CardContainer.svelte";
    import { fetchNikos } from "$lib/helper/helper";
    import { onMount } from "svelte";
    import type { PageProps } from "./$types";
    import type { Niko } from "$lib/types/nikosona";
    let loaded = $state(false);
    let apiData: Niko[] = $state([]);
    let countData = $state(0);
    let { data }: PageProps = $props();

    async function refetchNikos() {
        loaded = false;

        apiData = await fetchNikos(data.currentUser?.id ?? -1);
        countData = apiData.length;
        loaded = true;
    }

    onMount(async () => {
        await refetchNikos();
    });
</script>

<div class="flex flex-col gap-4">
    <h2 class="h2-txt-size">Your Character{apiData.length > 1 ? "s!" : "!"}</h2>
    {#if countData == 0}
        <p>
            <em>oops, nothing here yet :c</em>
        </p>
    {:else if loaded}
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
                    author_id={data.author_id}
                    is_blacklisted={data.is_blacklisted}
                    edit_allow={true}
                    full_expand={true}
                    on_delete={async () => {
                        refetchNikos();
                    }}
                />
            {/each}
        </CardContainer>
    {:else}
        <p><em>loading...</em></p>
    {/if}
</div>
