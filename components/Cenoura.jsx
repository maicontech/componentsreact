import Chocolate from '../components/chocolate'
const url2 = "https://img.cybercook.com.br/receitas/975/bolo-de-cenoura-31.jpeg"
function Cenoura () {
    return(
        <div>
            <h1>Bolo de Cenoura</h1>
            <img src={url2} alt="bolo de cenoura" />
            <Chocolate/>
        </div>
    )
}
export default Cenoura