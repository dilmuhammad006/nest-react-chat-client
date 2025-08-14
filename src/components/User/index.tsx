import cls from "./user.module.css";
const UserComp = (props: { userName: string }) => {
  return (
    <div className={cls["user"]}>
      <img
        alt="user avatar"
        src="/avatar.jpg"
      />
      <p>{props.userName}</p>
    </div>
  );
};

export default UserComp;
