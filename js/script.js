const button = document.querySelector('#button');
button.addEventListener('click', () =>{
    document.body.classList.toggle('dark-theme');
    if(button.textContent === 'ダークモード'){
        button.textContent = 'ライトモード';
    }else{
        button.textContent = 'ダークモード';
    }
});

const loading = document.querySelector('#loading');
window.addEventListener('change',() => {
    loading.classList.add('loaded');
});

console.log('出力確認');