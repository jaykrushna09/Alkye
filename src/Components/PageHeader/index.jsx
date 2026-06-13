import Image from 'next/image';
import TestLogo from '../../../public/logo/Logo_white.png';
import Alkye from '../../../public/logo/alkye.svg';
import styles from '../HomeContent.module.css';

const PageHeader = () => {
  return (
    <section className={styles.logoHeader} aria-label="Alkye">
      <Image
        src={TestLogo}
        alt="Test"
        width={64}
        height={32}
        className={styles.testLogo}
        priority
      />
      <Image src={Alkye} alt="Alkye" width={145} height={56} priority />
      <p>The easiest test you will ever do</p>
    </section>
  );
};

export default PageHeader;
