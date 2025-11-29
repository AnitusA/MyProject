// Mock data for Instagram clone

export const mockUsers = [
  {
    id: '1',
    username: 'alex_travel',
    fullName: 'Alex Anderson',
    email: 'alex@example.com',
    avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NTY2NzB8MHwxfHNlYXJjaHwxfHxwb3J0cmFpdHxlbnwwfHx8fDE3NjQzMTg3NjF8MA&ixlib=rb-4.1.0&q=85',
    bio: '📸 Travel enthusiast | 🌍 Exploring the world',
    followers: 1234,
    following: 567,
    posts: 89,
    isFollowing: false
  },
  {
    id: '2',
    username: 'emma_lifestyle',
    fullName: 'Emma Wilson',
    email: 'emma@example.com',
    avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NTY2NzB8MHwxfHNlYXJjaHwyfHxwb3J0cmFpdHxlbnwwfHx8fDE3NjQzMTg3NjF8MA&ixlib=rb-4.1.0&q=85',
    bio: '✨ Lifestyle blogger | ☕ Coffee addict',
    followers: 2543,
    following: 432,
    posts: 156,
    isFollowing: true
  },
  {
    id: '3',
    username: 'sarah_wellness',
    fullName: 'Sarah Johnson',
    email: 'sarah@example.com',
    avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NTY2NzB8MHwxfHNlYXJjaHwzfHxwb3J0cmFpdHxlbnwwfHx8fDE3NjQzMTg3NjF8MA&ixlib=rb-4.1.0&q=85',
    bio: '🧘‍♀️ Yoga instructor | 🌱 Wellness coach',
    followers: 3421,
    following: 289,
    posts: 234,
    isFollowing: true
  },
  {
    id: '4',
    username: 'mia_creative',
    fullName: 'Mia Davis',
    email: 'mia@example.com',
    avatar: 'https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NTY2NzB8MHwxfHNlYXJjaHw0fHxwb3J0cmFpdHxlbnwwfHx8fDE3NjQzMTg3NjF8MA&ixlib=rb-4.1.0&q=85',
    bio: '🎨 Digital artist | 📷 Photographer',
    followers: 5678,
    following: 345,
    posts: 312,
    isFollowing: false
  }
];

export const mockPosts = [
  {
    id: 'post1',
    userId: '3',
    username: 'sarah_wellness',
    userAvatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NTY2NzB8MHwxfHNlYXJjaHwzfHxwb3J0cmFpdHxlbnwwfHx8fDE3NjQzMTg3NjF8MA&ixlib=rb-4.1.0&q=85',
    image: 'https://images.unsplash.com/photo-1506126613408-eca07ce68773?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NTY2NzV8MHwxfHNlYXJjaHwxfHxsaWZlc3R5bGV8ZW58MHx8fHwxNzY0Mzg5NTMwfDA&ixlib=rb-4.1.0&q=85',
    caption: 'Morning yoga session by the lake 🧘‍♀️ Finding peace in nature #wellness #yoga #mindfulness',
    likes: 342,
    isLiked: false,
    comments: [
      { id: 'c1', userId: '2', username: 'emma_lifestyle', text: 'So peaceful! 😍', avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NTY2NzB8MHwxfHNlYXJjaHwyfHxwb3J0cmFpdHxlbnwwfHx8fDE3NjQzMTg3NjF8MA&ixlib=rb-4.1.0&q=85' },
      { id: 'c2', userId: '4', username: 'mia_creative', text: 'Love this spot!', avatar: 'https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NTY2NzB8MHwxfHNlYXJjaHw0fHxwb3J0cmFpdHxlbnwwfHx8fDE3NjQzMTg3NjF8MA&ixlib=rb-4.1.0&q=85' }
    ],
    timestamp: '2 hours ago',
    location: 'Mountain Lake'
  },
  {
    id: 'post2',
    userId: '2',
    username: 'emma_lifestyle',
    userAvatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NTY2NzB8MHwxfHNlYXJjaHwyfHxwb3J0cmFpdHxlbnwwfHx8fDE3NjQzMTg3NjF8MA&ixlib=rb-4.1.0&q=85',
    image: 'https://images.unsplash.com/photo-1517487881594-2787fef5ebf7?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NTY2NzV8MHwxfHNlYXJjaHwyfHxsaWZlc3R5bGV8ZW58MHx8fHwxNzY0Mzg5NTMwfDA&ixlib=rb-4.1.0&q=85',
    caption: 'Coffee and contemplation ☕ Perfect way to start the day! #coffeetime #morningvibes',
    likes: 567,
    isLiked: true,
    comments: [
      { id: 'c3', userId: '1', username: 'alex_travel', text: 'Need this right now!', avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NTY2NzB8MHwxfHNlYXJjaHwxfHxwb3J0cmFpdHxlbnwwfHx8fDE3NjQzMTg3NjF8MA&ixlib=rb-4.1.0&q=85' }
    ],
    timestamp: '5 hours ago',
    location: 'Cozy Cafe'
  },
  {
    id: 'post3',
    userId: '1',
    username: 'alex_travel',
    userAvatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NTY2NzB8MHwxfHNlYXJjaHwxfHxwb3J0cmFpdHxlbnwwfHx8fDE3NjQzMTg3NjF8MA&ixlib=rb-4.1.0&q=85',
    image: 'https://images.unsplash.com/photo-1598468872842-d39d85892daf?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NTY2NzV8MHwxfHNlYXJjaHwzfHxsaWZlc3R5bGV8ZW58MHx8fHwxNzY0Mzg5NTMwfDA&ixlib=rb-4.1.0&q=85',
    caption: 'Getting lost in a good book 📚 Cozy afternoon vibes #reading #bookstagram #cozy',
    likes: 234,
    isLiked: false,
    comments: [],
    timestamp: '1 day ago',
    location: 'Home Sweet Home'
  },
  {
    id: 'post4',
    userId: '4',
    username: 'mia_creative',
    userAvatar: 'https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NTY2NzB8MHwxfHNlYXJjaHw0fHxwb3J0cmFpdHxlbnwwfHx8fDE3NjQzMTg3NjF8MA&ixlib=rb-4.1.0&q=85',
    image: 'https://images.pexels.com/photos/1223649/pexels-photo-1223649.jpeg',
    caption: 'Adventure awaits! 🏔️ Never stop exploring #travel #adventure #mountains',
    likes: 891,
    isLiked: true,
    comments: [
      { id: 'c4', userId: '3', username: 'sarah_wellness', text: 'Incredible view!', avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NTY2NzB8MHwxfHNlYXJjaHwzfHxwb3J0cmFpdHxlbnwwfHx8fDE3NjQzMTg3NjF8MA&ixlib=rb-4.1.0&q=85' },
      { id: 'c5', userId: '2', username: 'emma_lifestyle', text: 'Adding to my bucket list! 🌟', avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NTY2NzB8MHwxfHNlYXJjaHwyfHxwb3J0cmFpdHxlbnwwfHx8fDE3NjQzMTg3NjF8MA&ixlib=rb-4.1.0&q=85' }
    ],
    timestamp: '2 days ago',
    location: 'Swiss Alps'
  }
];

export const mockStories = [
  {
    id: 's1',
    userId: '1',
    username: 'alex_travel',
    userAvatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NTY2NzB8MHwxfHNlYXJjaHwxfHxwb3J0cmFpdHxlbnwwfHx8fDE3NjQzMTg3NjF8MA&ixlib=rb-4.1.0&q=85',
    hasStory: true,
    viewed: false
  },
  {
    id: 's2',
    userId: '2',
    username: 'emma_lifestyle',
    userAvatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NTY2NzB8MHwxfHNlYXJjaHwyfHxwb3J0cmFpdHxlbnwwfHx8fDE3NjQzMTg3NjF8MA&ixlib=rb-4.1.0&q=85',
    hasStory: true,
    viewed: true
  },
  {
    id: 's3',
    userId: '3',
    username: 'sarah_wellness',
    userAvatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NTY2NzB8MHwxfHNlYXJjaHwzfHxwb3J0cmFpdHxlbnwwfHx8fDE3NjQzMTg3NjF8MA&ixlib=rb-4.1.0&q=85',
    hasStory: true,
    viewed: false
  },
  {
    id: 's4',
    userId: '4',
    username: 'mia_creative',
    userAvatar: 'https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NTY2NzB8MHwxfHNlYXJjaHw0fHxwb3J0cmFpdHxlbnwwfHx8fDE3NjQzMTg3NjF8MA&ixlib=rb-4.1.0&q=85',
    hasStory: true,
    viewed: false
  }
];

export const currentUser = {
  id: 'current_user',
  username: 'your_username',
  fullName: 'Your Name',
  email: 'you@example.com',
  avatar: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=150&h=150&fit=crop',
  bio: 'Welcome to my Instagram! 👋',
  followers: 432,
  following: 567,
  posts: 42
};