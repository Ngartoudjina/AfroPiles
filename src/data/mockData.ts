export interface Creator {
  id: string;
  name: string;
  handle: string;
  avatar: string;
  verified: boolean;
  followers: string;
  age?: number;
  category?: string;
  totalViews?: number;
  totalLikes?: number;
  location?: string;
  isAfrica?: boolean;
}

export const mockUsers = [
  {
    id: "me_eligible",
    name: "Moi (Éligible)",
    handle: "@moi_top",
    avatar: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&q=80&w=200",
    verified: false,
    followers: "2.5K",
    rawFollowers: 2500,
    age: 22,
    totalViews: 5000,
    totalLikes: 1500,
    location: "Sénégal",
    isAfrica: true,
  },
  {
    id: "me_underage",
    name: "Moi (Mineur)",
    handle: "@moi_jeune",
    avatar: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&q=80&w=200",
    verified: false,
    followers: "15K",
    rawFollowers: 15000,
    age: 16,
    totalViews: 100000,
    totalLikes: 25000,
    location: "Côte d'Ivoire",
    isAfrica: true,
  },
  {
    id: "me_not_enough_subs",
    name: "Moi (Peu de vues)",
    handle: "@moi_debutant",
    avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=200",
    verified: false,
    followers: "300",
    rawFollowers: 300,
    age: 25,
    totalViews: 500,
    totalLikes: 120,
    location: "Cameroun",
    isAfrica: true,
  },
  {
    id: "me_not_africa",
    name: "Moi (Hors Afrique)",
    handle: "@moi_europe",
    avatar: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&q=80&w=200",
    verified: false,
    followers: "10K",
    rawFollowers: 10000,
    age: 28,
    totalViews: 50000,
    totalLikes: 8000,
    location: "France",
    isAfrica: false,
  }
];

export interface VideoItem {
  id: string;
  creator: Creator;
  description: string;
  hashtags: string[];
  music: string;
  likes: string;
  comments: string;
  shares: string;
  thumbnail: string;
}

export const videos: VideoItem[] = [
  {
    id: "1",
    creator: {
      id: "1",
      name: "Amina Diallo",
      handle: "@amina_dance",
      avatar: "https://images.pexels.com/photos/4355343/pexels-photo-4355343.jpeg",
      verified: true,
      followers: "245K",
      category: "Danse",
    },
    description: "La danse c'est la vie 💃🔥 Nouveau challenge #AfroVibes",
    hashtags: ["AfroVibes", "DanceChallenge", "FastShot"],
    music: "🎵 Burna Boy - City Boys",
    likes: "42.3K",
    comments: "1.2K",
    shares: "3.4K",
    thumbnail: "https://images.pexels.com/photos/4355343/pexels-photo-4355343.jpeg",
  },
  {
    id: "2",
    creator: {
      id: "2",
      name: "Kofi Mensah",
      handle: "@kofi_music",
      avatar: "https://images.pexels.com/photos/167636/pexels-photo-167636.jpeg",
      verified: true,
      followers: "189K",
      category: "Musique",
    },
    description: "Session guitare au marché 🎸 Quel son vous préférez ?",
    hashtags: ["AfroMusic", "LiveSession", "MarketVibes"],
    music: "🎵 Son original - Kofi",
    likes: "38.1K",
    comments: "892",
    shares: "2.1K",
    thumbnail: "https://images.pexels.com/photos/167636/pexels-photo-167636.jpeg",
  },
  {
    id: "3",
    creator: {
      id: "3",
      name: "Chef Mamadou",
      handle: "@chef_mamadou",
      avatar: "https://images.pexels.com/photos/3296273/pexels-photo-3296273.jpeg",
      verified: true,
      followers: "312K",
      category: "Cuisine",
    },
    description: "Recette traditionnelle revisitée 🍲 Thiéboudienne express !",
    hashtags: ["AfroFood", "Recette", "CuisineAfricaine"],
    music: "🎵 Youssou N'Dour - 7 Seconds",
    likes: "56.7K",
    comments: "2.3K",
    shares: "8.9K",
    thumbnail: "https://images.pexels.com/photos/3296273/pexels-photo-3296273.jpeg",
  },
  {
    id: "4",
    creator: {
      id: "4",
      name: "Fatou Couture",
      handle: "@fatou_style",
      avatar: "https://images.pexels.com/photos/794062/pexels-photo-794062.jpeg",
      verified: false,
      followers: "98K",
      category: "Mode",
    },
    description: "Collection wax moderne 🧵✨ Tradition meets fashion",
    hashtags: ["AfroFashion", "WaxStyle", "MadeInAfrica"],
    music: "🎵 Angélique Kidjo - Agolo",
    likes: "28.4K",
    comments: "654",
    shares: "1.8K",
    thumbnail: "https://images.pexels.com/photos/794062/pexels-photo-794062.jpeg",
  },
];

export const trendingCreators: Creator[] = videos.map((v) => v.creator);

export const trendingHashtags = [
  { tag: "#AfroVibes", posts: "1.2M" },
  { tag: "#DanceChallenge", posts: "890K" },
  { tag: "#CuisineAfricaine", posts: "456K" },
  { tag: "#MadeInAfrica", posts: "2.1M" },
  { tag: "#AfroMusic", posts: "3.4M" },
  { tag: "#FastShotChallenge", posts: "678K" },
];

export const categories = [
  { name: "Pour toi", icon: "✨" },
  { name: "Tendances", icon: "🔥" },
  { name: "Musique", icon: "🎵" },
  { name: "Danse", icon: "💃" },
  { name: "Cuisine", icon: "🍲" },
  { name: "Mode", icon: "👗" },
  { name: "Éducation", icon: "📚" },
];

