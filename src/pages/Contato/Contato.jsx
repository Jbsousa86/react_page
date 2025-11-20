import { Link } from 'react-router-dom'
import styles from './Contato.module.css';


export function Contato() { // Componente Contato

  return(
    
    <div className={styles.conteiner}>
      
       <h1 className={styles.titulo}>Seja Bem Vindo a Página de Contatos!</h1>


      <Link to="/">🏠</Link>
     

    </div>
     

    
  )
}