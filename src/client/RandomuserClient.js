import axios from "axios";

const consumirApi = async () => {
    const respuesta = await axios.get('https://randomuser.me/api/').then(r => r.data);
    return respuesta;
}

export async function consumirApiFacade(){
    return await consumirApi();
}