{
    let sessionList = JSON.parse(localStorage.getItem('sessionList') || '[]');
    let divElement = document.getElementById('list');
    let ulList = document.createElement('ul');
    for (const item of sessionList) {
        const liElement = document.createElement('li');
        liElement.innerText=item;
        ulList.appendChild(liElement);
            }


    divElement.appendChild(ulList);


}


