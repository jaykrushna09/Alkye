import React, { useMemo } from 'react';
import Card from './Cards';
import PageHeader from './PageHeader';
import styles from './HomeContent.module.css';

const HomeContent = ({ data }) => {
  const cards = useMemo(() => {
    if (Array.isArray(data?.value)) return data.value;
    if (Array.isArray(data)) return data;
    return [];
  }, [data]);

  return (
    <main className={styles.shell}>
      <PageHeader />

      {cards.length ? (
        <section className={styles.cardPage} aria-label="Stories">
          <div className={styles.cardScroller}>
            {cards.map((item, index) => (
              <Card key={item.id} item={item} priority={index === 0} />
            ))}
          </div>
        </section>
      ) : (
        <div className={styles.emptyState}>
          <p>No stories are available right now.</p>
        </div>
      )}
    </main>
  );
};

export default HomeContent;
