async function Pegardado(){
 let estado = document.getElementById("estado").value
        console.log(estado);
        

        fetch('https://apis.codante.io/bandeiras-dos-estados')
        .then(res => res.json())
        .then (data =>{
            const bandeira = data.find(item => item.uf === estado);
            const url = bandeira.flag_url_rounded;

            document.getElementById("img").src = url
        });
}
