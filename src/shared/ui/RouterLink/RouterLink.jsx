import { BASE_URL } from "../../constants";

const RouterLink = (props) => {
  const { to, children, ...rest } = props;
  const fullPath = `${BASE_URL.replace(/\/$/, "")}/${to.replace(/^\//, "")}`;

  const handleClick = (event) => {
    event.preventDefault();
    window.history.pushState({}, "", fullPath);
    window.dispatchEvent(new PopStateEvent("popstate"));
  };

  return (
    <a href={fullPath} onClick={handleClick} {...rest}>
      {children}
    </a>
  );
};

export default RouterLink;
