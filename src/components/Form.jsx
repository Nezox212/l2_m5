import classes from "./Form.module.css";
import useStoreToDo from "../store/store.js";

const Form = () => {
    const title = useStoreToDo((state) => state.title);
    const description = useStoreToDo((state) => state.description);
    const completed = useStoreToDo((state) => state.completed);
    const setTitle = useStoreToDo((state) => state.setTitle);
    const setDescription = useStoreToDo((state) => state.setDescription);
    const setCompleted = useStoreToDo((state) => state.setCompleted);
    const createPost = useStoreToDo((state) => state.createPost);

    return (
        <>
            <input
                type="text"
                placeholder="Title"
                className={classes.title}
                value={title}
                onChange={(e) => setTitle(e.target.value)}
            />
            <input
                type="text"
                placeholder="Description"
                className={classes.description}
                value={description}
                onChange={(e) => setDescription(e.target.value)}
            />
            <label className={classes.checkboxLabel}>
                <input
                    type="checkbox"
                    checked={completed}
                    onChange={(e) => setCompleted(e.target.checked)}
                />
                Выполнено
            </label>
            <button onClick={createPost} className={classes.btn}>
                Создать пост
            </button>
        </>
    );
};

export default Form;