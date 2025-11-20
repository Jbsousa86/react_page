import img1 from '../../Assets/img1.svg';
import styles from './Home.module.css';

export function Home() { // Componente Home seção principal da página inicial
  return (
    <section className={styles.container}>
      <div className={styles.home_container}>

         <img src={img1} alt="Imagem ilustrando viagens" className={styles.image} />
        <h2>
          O seu próximo <span className={styles.destaque}>destino</span> pode estar aqui...
        </h2>

        <p className={styles.margens}>
          Aqui você encontrará uma seleção de <strong className={styles.preco}>pacotes completos</strong> para as suas férias!
        </p>

        <p className={styles.margem1}>
          No <strong>ConnectFlight</strong> você encontra pacotes de viagens nacionais e  </p>
        <p className={styles.margem2}>internacionais que incluem: passagens aéreas, hotéis, café da manhã,</p>
        <p className={styles.margem3}>e até seguro viagem com <strong className={styles.preco}>preços arrasadores</strong>!</p>

        <p className={styles.margem4}>
          Se você ainda não tem um destino definido, confira nossa seção de ofertas.
        </p>
      </div>

     
    </section>
  );
}
