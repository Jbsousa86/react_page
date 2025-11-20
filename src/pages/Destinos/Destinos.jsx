import { Link } from 'react-router-dom'
import styles from './Destinos.module.css'

export function Destinos() {  // Componente Destinos

  return(
    <div className={styles.nav}>
      <h1 className={styles.titulo}>Seja Bem Vindo a Página de Destinos!</h1>

        <Link to="/">🏠</Link>


    </div>
       
  )
}