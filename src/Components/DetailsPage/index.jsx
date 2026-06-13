import Image from 'next/image';
import styles from '../HomeContent.module.css';

const DetailsPage = ({ item }) => {
  if (!item) return null;

  const articleContent = item.content
    ?.split(/\r?\n\r?\n/)
    .map((paragraph) => paragraph.trim())
    .filter(Boolean);

  return (
    <article className={styles.articlePane}>
      <div className={styles.heroImageWrap}>
        <Image
          src={item.image_url}
          alt={item.title}
          fill
          sizes="(max-width: 980px) 100vw, 52vw"
          className={styles.heroImage}
          priority
        />
      </div>

      <div className={styles.articleBody}>
        <span className={styles.articleTag}>{item.prompt}</span>
        <h1>{item.title}</h1>
        <p className={styles.lead}>{item.short_description}</p>
        {articleContent?.map((paragraph, index) => (
          <p key={`${item.id}-${index}`}>{paragraph}</p>
        ))}
      </div>
    </article>
  );
};

export default DetailsPage;
