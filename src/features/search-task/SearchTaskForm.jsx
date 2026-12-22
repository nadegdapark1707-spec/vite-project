import { memo, useContext } from "react";
import Field from "@/shared/ui/Field";
import { TasksContext } from "@/entities/todo";

const SearchTaskForm = (props) => {
  const { styles } = props;

  const { searchQuery, setSearchQuery } = useContext(TasksContext);
  return (
    <form className={styles.form} onSubmit={(event) => event.preventDefault()}>
      <Field
        onInput={(event) => setSearchQuery(event.target.value)}
        value={searchQuery}
        className={styles.field}
        label="Search type"
        id="search-task"
        type="search"
      />
    </form>
  );
};

export default memo(SearchTaskForm);
