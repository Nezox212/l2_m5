import Form from "./components/Form.jsx";
import List from "./components/List.jsx";
import useStoreToDo from "./store/store.js  ";

const App = () => {
    const posts = useStoreToDo((state) => state.posts);

    return (
        <>
            <Form />
            {posts.map((post) => (
                <List key={post.id} post={post} />
            ))}
        </>
    );
};

export default App;