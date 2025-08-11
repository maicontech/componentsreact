import Churros from '../components/Churros'
const url = "https://recipesblob.oetker.com.br/assets/e289562a3d9948cbbcca4fedd989d79c/1272x764/bolo-de-chocolate-molhadinho-na-travessa.jpg"

function Chocolate () {
    return(
        <div>
            <h1>Bolo de chocolate</h1>
            <img src={url} alt="bolo de chocolate" />
            <Churros/>
        </div>
    )
}
export default Chocolate