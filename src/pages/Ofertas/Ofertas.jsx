import { Link } from 'react-router-dom'
import styles from './Ofertas.module.css'

export function Ofertas() { // Componente de ofertas

  return(
    <div className={styles.nave}>

       <h1 className={styles.titulo}>Seja Bem Vindo a Pagina de Ofertas!</h1>

        <Link to="/">🏠</Link>
    
    </div>
       
  )
}