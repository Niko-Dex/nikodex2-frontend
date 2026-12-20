import { env } from "$env/dynamic/private";
import { errSrv } from "../../helper";

export async function GET({ request, fetch }) {
    try {
        const url = new URL(request.url);
        const res = await fetch(
            `${env.API_SERVER_URL}/nikos/page?page=${url.searchParams.get("page")}&sort_by=${url.searchParams.get("sort_by")}&char_type=${url.searchParams.get("char_type") ?? "-1"}`
        );

        return res;
    } catch (e) {
        return errSrv(e);
    }
}
