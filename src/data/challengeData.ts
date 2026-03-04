export interface Participant {
    id: string;
    name: string;
    avatar: string;
    votes: number;
}

export interface Challenge {
    id: string;
    title: string;
    description: string;
    reward: string;
    status: "active" | "expired";
    endDate?: string; // e.g., "2024-05-01"
    participants: Participant[];
}

export const mockChallenges: Challenge[] = [
    {
        id: "c1",
        title: "Danse Afrobeats de la Semaine",
        description: "Montrez-nous votre meilleure chorégraphie sur le hit du moment !",
        reward: "50 000 Points & Mise en avant",
        status: "active",
        endDate: "Dans 2 jours",
        participants: [
            {
                id: "p1",
                name: "sarah_dance",
                avatar: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&q=80&w=200",
                votes: 12450,
            },
            {
                id: "p2",
                name: "chef_koffi",
                avatar: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&q=80&w=200",
                votes: 8900,
            },
            {
                id: "p3",
                name: "amina_style",
                avatar: "https://images.unsplash.com/photo-1531123897727-8f129e1eb456?auto=format&fit=crop&q=80&w=200",
                votes: 5600,
            },
            {
                id: "p4",
                name: "dj_ibrahim",
                avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=200",
                votes: 3200,
            },
        ],
    },
    {
        id: "c2",
        title: "Meilleure Recette Locale",
        description: "Préparez un plat traditionnel de votre région en moins de 60 secondes.",
        reward: "100 000 Points",
        status: "active",
        endDate: "Dans 5 jours",
        participants: [
            {
                id: "p5",
                name: "mama_kitchen",
                avatar: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&q=80&w=200",
                votes: 21000,
            },
            {
                id: "p6",
                name: "tasty_africa",
                avatar: "https://images.unsplash.com/photo-1531123897727-8f129e1eb456?auto=format&fit=crop&q=80&w=200",
                votes: 19500,
            },
        ],
    },
    {
        id: "c3",
        title: "Le Comedy Club Mobile",
        description: "Faites-nous rire avec un sketch original.",
        reward: "Sponsor officiel pour un mois",
        status: "expired",
        participants: [
            {
                id: "p7",
                name: "le_comique_225",
                avatar: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&q=80&w=200",
                votes: 55000,
            },
            {
                id: "p8",
                name: "rire_ensemble",
                avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=200",
                votes: 48000,
            },
            {
                id: "p9",
                name: "justine_jokes",
                avatar: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&q=80&w=200",
                votes: 47500,
            },
            {
                id: "p10",
                name: "un_gars_cool",
                avatar: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&q=80&w=200",
                votes: 22000,
            }
        ],
    },
];
