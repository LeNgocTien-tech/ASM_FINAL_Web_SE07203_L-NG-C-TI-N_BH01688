const products = [
  {
    id: "1",
    name: "Dây chuyền titan hình sét",
    image: "uploads/day1.webp",
    price: "200.000đ",
    old_price: "",
    content: "Dây chuyền titan hình sét thời trang nam, thiết kế độc đáo với mặt sét nổi bật. Chất liệu titan cao cấp, không han gỉ, bền đẹp theo thời gian.",
    detail: "❄ Chất liệu: Titan cao cấp không han gỉ\n❄ Kích thước: Dài 55cm\n❄ Mặt dây: Hình sét 3D nổi bật\n❄ Bảo hành: 12 tháng\n❄ Giao hàng: Toàn quốc\n❄ Thanh toán: Khi nhận hàng"
  },
  {
    id: "2", 
    name: "Dây chuyền mặt chữ H",
    image: "uploads/day2.webp",
    price: "800.000đ",
    old_price: "1000.000đ",
    content: "Dây chuyền bạc nam mặt chữ H đính đá cao cấp DCA0079 - Dây chuyền bạc nam mặt chữ H đính đá cao cấp DCA0079 được khách hàng lựa chọn nhiều nhất",
    detail: "❄ Chất liệu bạc nguyên chất 925. Độ trắng sáng cao, không lo bị đen, xỉn màu. Chất liệu bạc 925: 92,5% bạc nguyên chất phần còn lại là hợp chất làm tăng độ cứng và sáng bóng cho sản phẩm. ❄ Bảo hành miễn phí trọn đời đánh bóng, làm mới hoặc gắn lại đá ❄ Giá trên là giá cho 1 dây kèm mặt ( làm chữ cái theo yêu cầu ) ❄ Đường kính mặt dây dài 2.8cm, rộng 3cm ❄ Dây chuyền dài khoảng 55cm rất phù hợp cho anh em khi đeo ❄ Giao hàng toàn quốc và thanh toán khi nhận được hàng ❄ Hoàn tiền 100% nếu không đúng mẫu mã và chất lượng"
  },
  {
    id: "3",
    name: "Dây chuyền Titan",
    image: "uploads/dây chuyền.webp", 
    price: "300.000đ",
    old_price: "",
    content: "Dây chuyền Titan đơn giản, thanh lịch phù hợp với mọi phong cách thời trang nam. Chất liệu titan cao cấp, bền đẹp.",
    detail: "❄ Chất liệu: Titan cao cấp\n❄ Kích thước: Dài 55cm\n❄ Kiểu dáng: Đơn giản, thanh lịch\n❄ Bảo hành: 12 tháng\n❄ Giao hàng: Toàn quốc\n❄ Thanh toán: Khi nhận hàng"
  },
  {
    id: "4",
    name: "Dây chuyền bạc mặt thánh giá",
    image: "uploads/day3.webp",
    price: "1.250.000đ", 
    old_price: "",
    content: "Dây chuyền bạc mặt thánh giá cao cấp, thiết kế tinh xảo với đá quý. Phù hợp cho những người theo đạo hoặc yêu thích phong cách cổ điển.",
    detail: "❄ Chất liệu: Bạc 925 nguyên chất\n❄ Mặt dây: Thánh giá đính đá quý\n❄ Kích thước: Dài 55cm\n❄ Bảo hành: Trọn đời\n❄ Giao hàng: Toàn quốc\n❄ Thanh toán: Khi nhận hàng"
  },
  {
    id: "5",
    name: "Dây chuyền titan hình thánh giá",
    image: "uploads/day4.webp",
    price: "250.000đ",
    old_price: "",
    content: "Dây chuyền titan hình thánh giá thời trang, kết hợp giữa vẻ đẹp tâm linh và phong cách hiện đại.",
    detail: "❄ Chất liệu: Titan cao cấp\n❄ Mặt dây: Hình thánh giá 3D\n❄ Kích thước: Dài 55cm\n❄ Bảo hành: 12 tháng\n❄ Giao hàng: Toàn quốc\n❄ Thanh toán: Khi nhận hàng"
  },
  {
    id: "6",
    name: "Dây chuyền titan hình thanh gươm",
    image: "uploads/day5.webp",
    price: "200.000đ",
    old_price: "",
    content: "Dây chuyền titan hình thanh gươm độc đáo, thể hiện sự mạnh mẽ và nam tính. Thiết kế 3D sắc nét.",
    detail: "❄ Chất liệu: Titan cao cấp\n❄ Mặt dây: Hình thanh gươm 3D\n❄ Kích thước: Dài 55cm\n❄ Bảo hành: 12 tháng\n❄ Giao hàng: Toàn quốc\n❄ Thanh toán: Khi nhận hàng"
  },
  {
    id: "7",
    name: "Dây chuyền titan hình bộ giáp",
    image: "uploads/day6.webp",
    price: "250.000đ",
    old_price: "",
    content: "Dây chuyền titan hình bộ giáp thời trung cổ, thiết kế độc đáo cho những người yêu thích phong cách cổ điển.",
    detail: "❄ Chất liệu: Titan cao cấp\n❄ Mặt dây: Hình bộ giáp 3D\n❄ Kích thước: Dài 55cm\n❄ Bảo hành: 12 tháng\n❄ Giao hàng: Toàn quốc\n❄ Thanh toán: Khi nhận hàng"
  },
  {
    id: "8",
    name: "Dây chuyền titan",
    image: "uploads/day7.webp",
    price: "200.000đ",
    old_price: "",
    content: "Dây chuyền titan đơn giản, thanh lịch phù hợp với mọi phong cách thời trang nam.",
    detail: "❄ Chất liệu: Titan cao cấp\n❄ Kích thước: Dài 55cm\n❄ Kiểu dáng: Đơn giản\n❄ Bảo hành: 12 tháng\n❄ Giao hàng: Toàn quốc\n❄ Thanh toán: Khi nhận hàng"
  },
  {
    id: "9",
    name: "Dây chuyền nam thời trang",
    image: "uploads/day8.webp",
    price: "200.000đ",
    old_price: "",
    content: "Dây chuyền nam thời trang hiện đại, thiết kế trẻ trung phù hợp với giới trẻ.",
    detail: "❄ Chất liệu: Titan cao cấp\n❄ Kích thước: Dài 55cm\n❄ Kiểu dáng: Thời trang\n❄ Bảo hành: 12 tháng\n❄ Giao hàng: Toàn quốc\n❄ Thanh toán: Khi nhận hàng"
  },
  {
    id: "10",
    name: "Dây chuyền titan chìa khóa",
    image: "uploads/day9.webp",
    price: "400.000đ",
    old_price: "",
    content: "Dây chuyền titan hình chìa khóa độc đáo, tượng trưng cho sự mở ra những cánh cửa mới trong cuộc sống.",
    detail: "❄ Chất liệu: Titan cao cấp\n❄ Mặt dây: Hình chìa khóa 3D\n❄ Kích thước: Dài 55cm\n❄ Bảo hành: 12 tháng\n❄ Giao hàng: Toàn quốc\n❄ Thanh toán: Khi nhận hàng"
  },
  {
    id: "11",
    name: "Dây chuyền nam thời trang",
    image: "uploads/day10.webp",
    price: "175.000đ",
    old_price: "200.000đ",
    content: "Dây chuyền nam thời trang khuyến mãi, thiết kế hiện đại với giá tốt.",
    detail: "❄ Chất liệu: Titan cao cấp\n❄ Kích thước: Dài 55cm\n❄ Kiểu dáng: Thời trang\n❄ Bảo hành: 12 tháng\n❄ Giao hàng: Toàn quốc\n❄ Thanh toán: Khi nhận hàng"
  },
  {
    id: "12",
    name: "Dây chuyền titan không han gỉ",
    image: "uploads/day11.webp",
    price: "175.000đ",
    old_price: "200.000đ",
    content: "Dây chuyền titan không han gỉ, chất lượng cao với công nghệ chống oxy hóa tiên tiến.",
    detail: "❄ Chất liệu: Titan không han gỉ\n❄ Kích thước: Dài 55cm\n❄ Công nghệ: Chống oxy hóa\n❄ Bảo hành: 12 tháng\n❄ Giao hàng: Toàn quốc\n❄ Thanh toán: Khi nhận hàng"
  },
  {
    id: "13",
    name: "Mặt dây chuyền titan",
    image: "uploads/day12.webp",
    price: "175.000đ",
    old_price: "200.000đ",
    content: "Mặt dây chuyền titan độc đáo, có thể kết hợp với nhiều loại dây chuyền khác nhau.",
    detail: "❄ Chất liệu: Titan cao cấp\n❄ Kích thước: Mặt 2.5cm\n❄ Kiểu dáng: Độc đáo\n❄ Bảo hành: 12 tháng\n❄ Giao hàng: Toàn quốc\n❄ Thanh toán: Khi nhận hàng"
  },
  {
    id: "14",
    name: "Mặt dây chuyền ngọc xanh may mắn",
    image: "uploads/day13.webp",
    price: "205.000đ",
    old_price: "400.000đ",
    content: "Mặt dây chuyền ngọc xanh may mắn, mang lại tài lộc và bình an cho người đeo.",
    detail: "❄ Chất liệu: Ngọc xanh tự nhiên\n❄ Kích thước: Mặt 2.8cm\n❄ Ý nghĩa: May mắn, tài lộc\n❄ Bảo hành: 12 tháng\n❄ Giao hàng: Toàn quốc\n❄ Thanh toán: Khi nhận hàng"
  },
  {
    id: "15",
    name: "Dây chuyền bạc tia sét đính đá",
    image: "uploads/day14.webp",
    price: "375.000đ",
    old_price: "1.200.000đ",
    content: "Dây chuyền bạc tia sét đính đá quý, thiết kế độc đáo và sang trọng.",
    detail: "❄ Chất liệu: Bạc 925 + đá quý\n❄ Mặt dây: Tia sét đính đá\n❄ Kích thước: Dài 55cm\n❄ Bảo hành: Trọn đời\n❄ Giao hàng: Toàn quốc\n❄ Thanh toán: Khi nhận hàng"
  },
  {
    id: "16",
    name: "Dây chuyền Heart Of Dawn",
    image: "uploads/day15.webp",
    price: "175.000đ",
    old_price: "300.000đ",
    content: "Dây chuyền Heart Of Dawn với thiết kế trái tim độc đáo, tượng trưng cho tình yêu và hy vọng.",
    detail: "❄ Chất liệu: Titan cao cấp\n❄ Mặt dây: Hình trái tim 3D\n❄ Kích thước: Dài 55cm\n❄ Bảo hành: 12 tháng\n❄ Giao hàng: Toàn quốc\n❄ Thanh toán: Khi nhận hàng"
  },
  {
    id: "17",
    name: "Dây chuyền ngọc xanh lục bảo",
    image: "uploads/day17.webp",
    price: "575.000đ",
    old_price: "1.200.000đ",
    content: "Dây chuyền ngọc xanh lục bảo quý hiếm, mang lại may mắn và sức khỏe cho người đeo.",
    detail: "❄ Chất liệu: Ngọc lục bảo tự nhiên\n❄ Kích thước: Dài 55cm\n❄ Ý nghĩa: May mắn, sức khỏe\n❄ Bảo hành: 12 tháng\n❄ Giao hàng: Toàn quốc\n❄ Thanh toán: Khi nhận hàng"
  },
  {
    id: "18",
    name: "Dây titan mặt lưỡi lam",
    image: "uploads/day18.jpg",
    price: "175.000đ",
    old_price: "200.000đ",
    content: "Dây chuyền titan mặt lưỡi lam độc đáo, thể hiện sự mạnh mẽ và quyết đoán.",
    detail: "❄ Chất liệu: Titan cao cấp\n❄ Mặt dây: Hình lưỡi lam 3D\n❄ Kích thước: Dài 55cm\n❄ Bảo hành: 12 tháng\n❄ Giao hàng: Toàn quốc\n❄ Thanh toán: Khi nhận hàng"
  },
  {
    id: "19",
    name: "Dây titan mặt khiên",
    image: "uploads/day19.jpg",
    price: "175.000đ",
    old_price: "200.000đ",
    content: "Dây chuyền titan mặt khiên thời trung cổ, tượng trưng cho sự bảo vệ và che chở.",
    detail: "❄ Chất liệu: Titan cao cấp\n❄ Mặt dây: Hình khiên 3D\n❄ Kích thước: Dài 55cm\n❄ Bảo hành: 12 tháng\n❄ Giao hàng: Toàn quốc\n❄ Thanh toán: Khi nhận hàng"
  },
  {
    id: "20",
    name: "Dây bạc basic",
    image: "uploads/day20.jpg",
    price: "775.000đ",
    old_price: "1000.000đ",
    content: "Dây chuyền bạc basic đơn giản, thanh lịch phù hợp với mọi phong cách thời trang.",
    detail: "❄ Chất liệu: Bạc 925 nguyên chất\n❄ Kích thước: Dài 55cm\n❄ Kiểu dáng: Basic, thanh lịch\n❄ Bảo hành: Trọn đời\n❄ Giao hàng: Toàn quốc\n❄ Thanh toán: Khi nhận hàng"
  }
];
