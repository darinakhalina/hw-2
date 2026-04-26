import css from './Notification.module.css';

function Notification({ message }) {
  return <p className={css.text}>{message}</p>;
}

export default Notification;
