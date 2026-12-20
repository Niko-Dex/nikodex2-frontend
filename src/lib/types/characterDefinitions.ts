export interface CharacterDefiniton {
    name: string;
    img: string;
    value: CharacterType;
}

/**
 * Type specifiers for the Character type that can be submitted into the database.
 * NOTE: In the search system, Unspecified means that everything will be pulled!
 */
export const enum CharacterType {
    Unspecified = -1,
    Niko = 0,
    Prophetbot = 1,
    Silver = 2,
    Maize = 3,
    Alula = 4,
    Calamus = 5,
    Shepherd = 6,
    Magpie = 7,
    Plight = 8,
    Ling = 9,
    Kip = 10,
    George = 11,
    Prototype = 12,
    Cedric = 13,
    Rue = 14,
    TWM = 15,
}

/**
 * The array of OneShot characters that the users can search for.
 * Each ID represents the value in the enum to use.
 */
export const characters: Array<CharacterDefiniton> = [
    {
        name: "Everything",
        img: "all",
        value: CharacterType.Unspecified,
    },
    {
        name: "Niko",
        img: "niko",
        value: CharacterType.Niko,
    },
    {
        name: "Prophetbot",
        img: "prophet",
        value: CharacterType.Prophetbot,
    },
    {
        name: "Silver",
        img: "silver",
        value: CharacterType.Silver,
    },
    {
        name: "Maize",
        img: "maize",
        value: CharacterType.Maize,
    },
    {
        name: "Alula",
        img: "alula",
        value: CharacterType.Alula,
    },
    {
        name: "Calamus",
        img: "calamus",
        value: CharacterType.Calamus,
    },
    {
        name: "Shepherd",
        img: "shepherd",
        value: CharacterType.Shepherd,
    },
    {
        name: "Magpie",
        img: "magpie",
        value: CharacterType.Magpie,
    },
    {
        name: "Plight",
        img: "plight",
        value: CharacterType.Plight,
    },
    {
        name: "Ling",
        img: "ling",
        value: CharacterType.Ling,
    },
    {
        name: "Kip",
        img: "kip",
        value: CharacterType.Kip,
    },
    {
        name: "George",
        img: "george",
        value: CharacterType.George,
    },
    {
        name: "Prototype",
        img: "proto",
        value: CharacterType.Prototype,
    },
    {
        name: "Cedric",
        img: "cedric",
        value: CharacterType.Cedric,
    },
    {
        name: "Rue",
        img: "rue",
        value: CharacterType.Rue,
    },
    {
        name: "TWM",
        img: "twm",
        value: CharacterType.TWM,
    },
];
