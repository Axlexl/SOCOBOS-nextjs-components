import styles from './ProfileCard.module.css';

export default function ProfileCard() {
  return (
    <div className={styles.card}>
      <img src="https://picsum.photos/200" alt="Profile" className={styles.image} />
      <h3>Axel Socobos</h3>
      <p>Age: 19</p>
      <p>Adventurer | Web Developer | Fitness </p>
    </div>
  );
}
