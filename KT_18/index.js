let lists = [
    { id: 1, name: "Nguyễn Văn An", phoneNumber: "0901234567", email: "nguyenvanan@gmail.com"},
    { id: 2, name: "Trần Thị Bình", phoneNumber: "0912345678", email: "tranthibinh@email.com"},
    { id: 3, name: "Lê Văn Cường", phoneNumber: "0923456789", email: "levancuong@email.com"},
    { id: 4, name: "Phạm Thị Dung", phoneNumber: "0934567890", email: "phamthidung@email.com"},
    { id: 5, name: "Hoàng Văn Em", phoneNumber: "0945678901", email: "hoangvanem@gmail.com"},
    

];

let contactForm = document.getElementById("contact-form");

function render(){
    let show = document.getElementById("contact-tbody");
    show.innerHTML = "";
    for( i = 0 ; i < lists.length; i++){
    show.innerHTML += (`   
            <tr>
                <td> ${lists[i].id}</td>
                <td> ${lists[i].name}</td>
                <td>${lists[i].phoneNumber}</td>
                <td>${lists[i].email}</td>
                <td>
                  <div class="action-buttons">
                    <button class="btn-edit">Sửa</button>
                    <button class="btn-delete">Xóa</button>
                  </div>
                </td>
              </tr>
            `)}
}
render();

function delete(){
    let 
}