import { env } from "$env/dynamic/private";
import { fail } from "@sveltejs/kit";
import type { Actions } from "./$types";
import { characterIdxToName } from "$lib/helper/helper";

export const actions = {
    default: async ({ fetch, cookies, request }) => {
        const data = await request.formData();
        data.get("file");
        if (!data.has("is_blacklisted")) data.set("is_blacklisted", "false");

        const res = await fetch(`${env.API_SERVER_URL}/submissions`, {
            method: "POST",
            body: data,
            headers: {
                Authorization: `Bearer ${cookies.get("token")}`,
            },
        });
        if (!res.ok) {
            const text = await res.json();
            console.log(`backend error! ${res.status}: ${text}`);
            return fail(res.status, { msg: text["error"], error: true });
        } else {
            const formData = new FormData();
            formData.append("title", "Submission");
            formData.append("msg", "A new Character was submitted! More info on dashboard!");
            formData.append("fields[n]", "4");
            formData.append("fields[0]", `Name;${data.get("name")}`);
            formData.append("fields[1]", `Desc;${data.get("description")}`);
            formData.append("fields[2]", `Full Desc;${data.get("full_desc")}`);
            formData.append(
                "fields[3]",
                `Is Pattable;${data.get("is_blacklisted") == "false" ? "patpat :3" : "no patpat..."}`
            );

            const b_res = await fetch(`${env.BOT_SERVER_URL}/audit`, {
                method: "POST",
                body: formData,
            });

            if (!b_res.ok) {
                console.log(`Error while trying to audit the action.. ${await b_res.text()}`);
            }
        }

        return { success: true };
    },
} satisfies Actions;
