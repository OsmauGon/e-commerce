import '../estilos/footer.css'
import { ThemeContext} from '../Contextos/ThemeContext';
import { useContext } from 'react';

export const Footer = () => {
 
   //const {darkmode} = useContext(ThemeContext)
   const themeContext = useContext(ThemeContext)
  if (themeContext){
    const {darkmode} = themeContext
      return (
    <footer className={darkmode ? "footer darkmode-footer" : "footer" }>
        
        <div >
          <p>
            <small className='footer-text'>Desarrollado por Mauricio -</small>
            <a href="https://maurixcv.netlify.app/" target='_blank' title='Visita mi porfolio'>Porfolio Web</a>
            <small className='footer-text2'>- E-commerce ficticio 2025</small>
          </p>
        </div>
    </footer>
  );
  }
};