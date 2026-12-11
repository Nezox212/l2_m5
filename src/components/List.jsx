import classes from "./List.module.css";
import useStoreToDo from "../store/store.js";

const List = (props) => {
    const deletePost = useStoreToDo((state) => state.deletePost);
    const togglePost = useStoreToDo((state) => state.togglePost);

    return (
        <div className={`${classes.post} ${props.post.completed ? classes.completedPost : ""}`}>
            <input
                type="checkbox"
                className={classes.checkbox}
                checked={props.post.completed}
                onChange={() => togglePost(props.post.id)}
            />
            <div className={classes.content}>
                <div className={classes.id}>{props.post.id}</div>
                <div className={classes.title}>{props.post.title}</div>
                <div className={classes.description}>{props.post.description}</div>
            </div>
            <button
                className={classes.delete}
                onClick={() => deletePost(props.post.id)}
            >
                Удалить
            </button>
        </div>
    );
};

export default List;