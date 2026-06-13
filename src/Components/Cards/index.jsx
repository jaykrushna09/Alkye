import Image from 'next/image';
import Link from 'next/link';
import styles from './Card.module.css';

const Card = ({ item, priority = false }) => {
  return (
    <Link
      href={`/home/${encodeURIComponent(item.id)}`}
      className={styles.card}
      aria-label={`Open ${item.title}`}
    >
      <Image
        src={item.image_url}
        alt={item.title}
        fill
        sizes="(max-width: 768px) 80vw, 310px"
        className={styles.cardImage}
        priority={priority}
      />
      <span className={styles.cardOverlay} />
      <span className={styles.cardContent}>
        <span className={styles.cardTag}>{item.prompt}</span>
        <span className={styles.cardTitle}>{item.title}</span>
        <span className={styles.cardDescription}>{item.short_description}</span>
      </span>
    </Link>
  );
};

export default Card;
