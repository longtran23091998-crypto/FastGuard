// HeroQuest interaction logic

let playerName = prompt("Chào mừng đến với HeroQuest! Nhập tên của bạn:");

if (playerName === null) {
    alert("Bạn đã hủy nhập tên. Không thể tiếp tục.");
} else if (playerName.trim() === "") {
    alert("Tên người chơi không được để trống.");
} else {
    let isAdult = confirm("Bạn đã đủ 18 tuổi chưa?");

    if (isAdult === true) {
        alert("Chào " + playerName + "! Chúc bạn chơi game vui vẻ!");
    } else {
        alert("Bạn chưa đủ 18 tuổi. Truy cập bị từ chối.");
    }
}