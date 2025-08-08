import './App.css'
import Chocolate from '../components/chocolate'
import Cenoura from '../components/Cenoura'
import Aipim from '../components/Aipim'
import RedVelvet from '../components/RedVelvet'
import Ninho from '../components/Ninho'
import Churros from '../components/Churros'
import Laranja from '../components/Laranja'

function App() {

  const name = 'Bolos'
  const url = "https://recipesblob.oetker.com.br/assets/e289562a3d9948cbbcca4fedd989d79c/1272x764/bolo-de-chocolate-molhadinho-na-travessa.jpg"
  const url2 = "https://img.cybercook.com.br/receitas/975/bolo-de-cenoura-31.jpeg"
  const url3 = "https://guiadacozinha.com.br/wp-content/uploads/2019/11/bolo-de-macaxeira.jpg"
  const url4 = "https://cms.cooknenjoy.com/wp-content/uploads/2023/10/Slice-Cake-Red-Velvet-01-1200x676.jpg"
  const url5 = "https://i.pinimg.com/736x/d7/d5/c2/d7d5c24566d4b783b56e9392d31028b6.jpg"
  const url6 = "https://guiadacozinha.com.br/wp-content/uploads/2019/10/bolo-churros-decorado.jpg"
  const url7 = "https://cdn.casaeculinaria.com/wp-content/uploads/2024/07/04104618/Bolo-de-laranja-sem-gluten-e-sem-lactose.webp"

  return (
    <div className="App">
      <h1>{name}</h1>
      <Chocolate/>
      <img src={url} alt="bolo de chocolate" />
      <Cenoura/>
      <img src={url2} alt="bolo de cenoura" />
      <Aipim/>
      <img src={url3} alt="bolo de aipim" />
      <RedVelvet/>
      <img src={url4} alt="bolo de red velvet" />
      <Ninho/>
      <img src={url5} alt="bolo de ninho" />
      <Churros/>
      <img src={url6} alt="bolo de churros" />
      <Laranja/>
      <img src={url7} alt="bolo de laranja" />
      </div>
  )

  
}

export default App