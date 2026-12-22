import { useRef } from "react";

const useIncompeleteTaskScroll = (tasks) => {
  const firstIncompleteTaskRef = useRef(null);
  const firstIncompleteTaskID = tasks.find(({ isDone }) => !isDone)?.id;

  return { firstIncompleteTaskID, firstIncompleteTaskRef };
};

export default useIncompeleteTaskScroll;
