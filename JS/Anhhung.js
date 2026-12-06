// 1. Thông tin nữ anh hùng
const ten = "Trần Thị Yến Như";
const mssv = "33252020056";

let level = 1;
let xp = 0;
let skillPoints = 5;

// 2. Nâng cấp sau khi hoàn thành bài học
level = level + 1;
xp = 150 * (level - 1) + 200;
skillPoints = skillPoints + xp / 10;

// 3. Hiển thị thông tin chính
document.write("<p>Tôi tên là " + ten + " – MSSV: " + mssv + " sẽ quyết tâm trở thành một nữ anh hùng JavaScript</p>");
document.write("<p>" + ten + " sẽ là Nữ Anh Hùng JavaScript</p>");
document.write("<p>Cấp độ hiện tại của bạn là " + level + "</p>");

// 4. LEVEL UP lên cấp 3
level = level + 1;
xp = xp + 200;
document.write("<p>LEVEL UP! Chúc mừng bạn lên cấp 3! XP +200</p>");

// Tính các chỉ số
let strength = skillPoints * 0.6 + xp * 0.1;
let agility = skillPoints * 0.2 + xp * 0.2;
let intel = skillPoints * 0.2 + level * 10;

document.write("<p>Chỉ số strength của bạn là " + strength + "</p>");
document.write("<p>Chỉ số agility của bạn là " + agility + "</p>");
document.write("<p>Chỉ số intel của bạn là " + intel + "</p>");

// 5. Yêu cầu người dùng nhập lại tên
const tenNhap = prompt("Nhập lại họ và tên của bạn:");

if (tenNhap === ten) {
  console.log("Chính xác! Bạn có trí nhớ rất tốt! intel +5!");
  intel = intel + 5;
  document.write("<p>Chính xác! Bạn có trí nhớ rất tốt! intel +5!</p>");
} else {
  console.log("Bạn chưa nhập đúng tên của mình. intel -5!");
  intel = intel - 5;
  document.write("<p>Bạn chưa nhập đúng tên của mình. intel -5!</p>");
}

// 6. Chọn phân cấp
const luaChon = prompt("Bạn muốn chọn phân cấp nào? a: Chiến Binh | b: Sát Thủ | c: Thợ Săn");
let phancap = "";

if (luaChon === "a") {
  phancap = "Chiến Binh";
  strength = strength + 15;
  agility = agility - 10;
  intel = intel - 5;
} else if (luaChon === "b") {
  phancap = "Sát Thủ";
  strength = strength - 15;
  agility = agility + 10;
  intel = intel + 5;
} else if (luaChon === "c") {
  phancap = "Thợ Săn";
  strength = strength - 15;
  intel = intel + 15;
} else {
  phancap = "Chưa chọn";
}

document.write("<p>Phân cấp Nữ Anh Hùng: " + phancap + "</p>");
document.write("<p>Chỉ số cuối cùng - strength: " + strength + "; agility: " + agility + "; intel: " + intel + "</p>");

