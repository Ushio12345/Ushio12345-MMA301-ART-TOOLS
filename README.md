MMA - ART TOOL

Dự án MMA - ART TOOL được phát triển bằng React Native, sử dụng Expo, Gluestack UI, và NativeWind. Dự án cho phép người dùng xem danh sách các tool, đánh dấu yêu thích, tìm kiếm và lọc theo loại tool.

📂 Cấu trúc dự án
mma/
├─ assets/             # Hình ảnh và tài nguyên
├─ app/                # Screens, navigation
├─ components/         # Các component UI
├─ constants/          # Các hằng số, enums
├─ context/            # React Context (Favorites, Booking)
├─ services/           # API hoặc dữ liệu mock
├─ mock-data.js        # Dữ liệu mẫu cho các tool
├─ package.json
└─ README.md

⚡ Tính năng chính

Hiển thị danh sách tool từ mock-data.js.

Lọc tool theo loại hoặc tìm kiếm theo tên.

Đánh dấu tool là yêu thích và lưu vào AsyncStorage.

Quản lý state Favorites bằng React Context.

Giao diện mobile với NativeWind và UI hiện đại.




🚀 Cài đặt dự án
1. Clone repository
git clone https://github.com/Ushio12345/Ushio12345-MMA301-ART-TOOLS.git
cd Ushio12345-MMA301-ART-TOOLS

2. Cài đặt dependencies
npm install


Hoặc dùng yarn:

yarn install


Lưu ý: Đảm bảo không commit file .env và node_modules vào repo.

3. Chạy ứng dụng
npx expo start hoặc npm start


Sau đó chọn:

a để mở Android

i để mở iOS simulator

w để mở trên web

Dùng Expo Go trên điện thoại để quét QR code và chạy app.

🔧 Quản lý trạng thái yêu thích

Favorites được lưu trong AsyncStorage.

State được quản lý qua FavoritesContext.

Bạn có thể dễ dàng thêm/remove tool yêu thích, filter danh sách theo favorite = true.

📚 Thư viện sử dụng

React Native: Framework mobile

Expo: Chạy và build app nhanh

Gluestack UI: Component UI hiện đại

NativeWind: Tailwind cho React Native

AsyncStorage: Lưu trữ dữ liệu local

React Context: Quản lý state toàn cục
