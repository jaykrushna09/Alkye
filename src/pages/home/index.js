import React from 'react';
import HomeContent from '../../Components/Home';

const Home = ({ listData }) => {
  return (
    <div>
       <HomeContent data={listData} />
    </div>
  )
};

export async function getServerSideProps() {
  const res = await fetch('https://alkyetest-738240239910.us-central1.run.app/myapp/list/');
  const listData = await res.json();

  return {
    props: { listData },
  };
}

export default Home;
