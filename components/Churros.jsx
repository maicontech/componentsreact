import Laranja from '../components/Laranja'
const url6 = "https://guiadacozinha.com.br/wp-content/uploads/2019/10/bolo-churros-decorado.jpg"

function Churros () {
    return(
        <div>
            <h1>Bolo de Churros</h1>
            <img src={url6} alt="bolo de churros" />
            <Laranja/>
        </div>
    )
}
export default Churros