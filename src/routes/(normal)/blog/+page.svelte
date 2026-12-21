<script lang="ts">
    import BlogCard from "$lib/components/BlogCard.svelte";
    import Background from "$lib/assets/images/page/blog/tower.png";
    import { onMount } from "svelte";
    import { api } from "$lib/helper/helper";
    import toast from "svelte-french-toast";
    import MetaTags from "$lib/components/MetaTags.svelte";

    let apiData: {
        id: number;
        title: string;
        author: string;
        content: string;
        post_datetime: string;
    }[] = $state([]);

    let dataLoaded = $state(false);
    let dataErr = $state(false);
    let countData = $state(0);

    onMount(async () => {
        try {
            apiData = await api("/api/data/blogs");
            countData = apiData.length;
            dataLoaded = true;
        } catch (err) {
            toast.error((err as Error).message);
            dataErr = true;
        }
    });
</script>

<MetaTags
    description="Does anyone even read this -.-"
    title="The Nikodex // Blogs"
    image="https://github.com/Niko-Dex/nikodex2-frontend/blob/main/src/lib/assets/images/logo.png?raw=true"
    type="website"
    url="https://nikodex.net/blog"
/>

<section class="w-full relative flex justify-center p-4">
    <div
        style="background-image: url({Background})"
        class="absolute -z-1 top-0 left-0 w-full h-full bg-no-repeat bg-cover bg-center no-antialias bg-fixed"
    ></div>
    <div class="max-w-300 w-300 flex flex-col gap-4 min-h-screen">
        <h1 class="h1-txt-size">Blog!</h1>
        <p><em>Does anyone even read this?</em> -.-</p>
        {#if countData == 0}
            <p class="text-center">
                <em>oops, nothing here yet :c</em>
            </p>
        {:else if dataLoaded}
            <div class="flex flex-col gap-2">
                {#each apiData as blog (blog.id)}
                    <BlogCard
                        title={blog.title}
                        author={blog.author}
                        content={blog.content}
                        post_datetime={blog.post_datetime}
                    ></BlogCard>
                {/each}
            </div>
        {:else if dataErr}
            <p class="text-center">
                <em
                    >woops! something has gone wrong while connecting to the API server :83c...
                    check developer console for more info</em
                >
            </p>
        {:else}
            <p class="text-center">
                <em>loading data from API, please wait...</em>
            </p>
        {/if}
    </div>
</section>
