        let btn = document.getElementById("change-color-btn");

        document.addEventListener("DOMContentLoaded" , (event) => {

        })

        function getRandomColor(){
            let r = Math.floor(Math.random() * 256); 
            let g = Math.floor(Math.random() * 256);
            let b = Math.floor(Math.random() * 256);
document.body.style.backgroundColor ='rgb(' + r + ',' + g + ',' + b + ')';
        }

        btn.addEventListener("click", getRandomColor)