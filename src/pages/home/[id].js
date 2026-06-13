import DetailsPage from '../../Components/DetailsPage';
import PageHeader from '../../Components/PageHeader';
import styles from '../../Components/HomeContent.module.css';

const API_URL = 'https://alkyetest-738240239910.us-central1.run.app/myapp/list/';

const HomeDetails = ({ item }) => {
  return (
    <main className={styles.shell}>
      <PageHeader />

      {item ? (
        <DetailsPage item={item} />
      ) : (
        <div className={styles.emptyState}>
          <p>This story could not be found.</p>
        </div>
      )}
    </main>
  );
};

export async function getServerSideProps({ params }) {
  const res = await fetch(API_URL);
  const listData = await res.json();
  const cards = Array.isArray(listData?.value)
    ? listData.value
    : Array.isArray(listData)
      ? listData
      : [];
  const item = cards.find((card) => String(card.id) === String(params.id)) || null;

  if (!item) {
    return {
      redirect: {
        destination: '/home',
        permanent: false,
      },
    };
  }

  return {
    props: { item },
  };
}

export default HomeDetails;
