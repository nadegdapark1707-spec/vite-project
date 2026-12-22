import { memo, useRef } from "react";
import { useContext } from "react";
import { TasksContext } from "@/entities/todo";
import RouterLink from "@/shared/ui/RouterLink";
import styles from "./ToDoItem.module.scss";

const ToDoItem = (props) => {
  const { className = "", title, id, isDone } = props;
  const {
    firstIncompleteTaskID,
    firstIncompleteTaskRef,
    deleteTask,
    toggleTaskComplete,
    disappearingTaskId,
    appearingTaskId,
    searchQuery,
  } = useContext(TasksContext);

  const renderHighlightedTitle = () => {
    const trimmedSearchQuery = searchQuery.trim();
    if (!trimmedSearchQuery) {
      return title;
    }

    const escapedSearchQuery = trimmedSearchQuery.replace(
      /[.*+?^${}()|[\]\\]/g,
      "\\$&"
    );
    const regex = new RegExp(`(${escapedSearchQuery})`, "gi");

    return title.split(regex).map((part, index) =>
      part.toLowerCase() === trimmedSearchQuery.toLowerCase() ? (
        <mark key={index}>{part}</mark>
      ) : (
        part
      )
    );
  };

  return (
    <li
      className={`
        ${styles.item} 
        ${className} 
      ${disappearingTaskId === id ? styles.isDisappearing : ""}
      ${appearingTaskId === id ? styles.isAppearing : ""}`}
      ref={id === firstIncompleteTaskID ? firstIncompleteTaskRef : null}
    >
      <input
        className={styles.checkbox}
        id={id}
        type="checkbox"
        checked={isDone}
        onChange={({ target }) => toggleTaskComplete(id, target.checked)}
      />
      <label className={`${styles.label} visually-hidden`} htmlFor={id}>
        {title}
      </label>
      <RouterLink to={`tasks/${id}`} aria-label={`Task detail page`}>
        {/* {title} */}
        <span>{renderHighlightedTitle()}</span>
      </RouterLink>
      <button
        className={styles.deleteButton}
        aria-label="Delete"
        title="Delete"
        onClick={() => deleteTask(id)}
      >
        <svg
          width="20"
          height="20"
          viewBox="0 0 20 20"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M15 5L5 15M5 5L15 15"
            stroke="#757575"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </button>
    </li>
  );
};

export default memo(ToDoItem);
