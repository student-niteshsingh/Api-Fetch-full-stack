import style from "./Message.module.css";

const Message = ({ todolen }) => {
  return (
    todolen.length === 0 && (
      <h3 className={style.message}>Todo is not avilable </h3>
    )
  );
};
export default Message;
