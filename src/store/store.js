import { create } from "zustand";

const useStoreToDo = create((set, get) => ({
    posts: [
        { id: 1, title: "Javascript", description: "Javascript is ...", completed: false },
        { id: 2, title: "Python", description: "Python is ...", completed: false },
        { id: 3, title: "C++", description: "C++ is ...", completed: false },
    ],
    title: "",
    description: "",
    completed: false,

    setTitle: (value) => set({ title: value }),
    setDescription: (value) => set({ description: value }),
    setCompleted: (value) => set({ completed: value }),

    createPost: () => {
        const { title, description, completed, posts } = get();

        if (!title.trim() || !description.trim()) return;

        const nextId = posts.length > 0
            ? Math.max(...posts.map((post) => post.id)) + 1
            : 1;

        const newPost = {
            id: nextId,
            title: title,
            description: description,
            completed: completed,
        };

        set({
            posts: [...posts, newPost],
            title: "",
            description: "",
            completed: false,
        });
    },

    togglePost: (id) =>
        set((state) => ({
            posts: state.posts.map((post) =>
                post.id === id ? { ...post, completed: !post.completed } : post
            ),
        })),

    deletePost: (id) =>
        set((state) => ({
            posts: state.posts.filter((post) => post.id !== id),
        })),
}));

export default useStoreToDo;