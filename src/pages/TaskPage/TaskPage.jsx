import { useEffect, useState } from "react";
import tasksAPI from "@/shared/api/tasks/api";

const TaskPage = (props) => {
  const { params } = props;

  const taskId = params.id;

  const [task, setTask] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [hasError, setHasError] = useState(false);

  useEffect(() => {
    setIsLoading(true);
    tasksAPI
      .getById(taskId)
      .then((taskData) => {
        if (!taskData) {
          setTask(null);
          setHasError(true);
          return;
        }
        setTask(taskData);
        setHasError(false);
      })
      .catch(() => setHasError(true))
      .finally(() => {
        setIsLoading(false);
      });
  }, [taskId]);

  if (isLoading) {
    return <div>Is Loading...</div>;
  }

  if (hasError || !task) {
    return <div>Task not found!</div>;
  }

  return (
    <div>
      <h1>{task.title}</h1>
      <p>{task.isDone ? "Task is done!" : "Task is not done!"}</p>
    </div>
  );
};

export default TaskPage;
