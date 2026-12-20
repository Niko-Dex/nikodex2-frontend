import type { CharacterType } from "./characterDefinitions";

export type Niko = {
    id: number;
    type: CharacterType;
    name: string;
    author_name: string;
    full_desc: string;
    description: string;
    abilities: {
        id: number;
        name: string;
        niko_id: number;
    }[];
    is_blacklisted: boolean;
    author_id: number | undefined;
};
