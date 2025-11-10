# 🎨 MMA - ART TOOL

Dự án **MMA - ART TOOL** được phát triển bằng **React Native**, sử dụng **Expo**, **Gluestack UI**, và **NativeWind**. Ứng dụng cho phép người dùng:

- Xem danh sách các tool.
- Đánh dấu tool yêu thích.
- Tìm kiếm và lọc tool theo loại.

---







## ⚡ Tính năng chính

- 🚀 **Hiển thị danh sách:** Xem danh sách các tool từ `mock-data.js`.
- 🔍 **Tìm kiếm & Lọc:** Tìm kiếm tool theo tên hoặc lọc theo loại.
- ⭐️ **Yêu thích:** Đánh dấu tool yêu thích và lưu trữ local bằng AsyncStorage.
- ⚛️ **Quản lý State:** Quản lý trạng thái Favorites bằng React Context.
- 📱 **Giao diện hiện đại:** Mobile responsive với NativeWind và Gluestack UI.

---

## 📚 Công nghệ sử dụng

- **React Native:** Framework chính.
- **Expo:** Môi trường phát triển và build app.
- **Gluestack UI:** Bộ thư viện component UI hiện đại.
- **NativeWind:** Tailwind CSS trong React Native.
- **React Context:** Quản lý state toàn cục (Favorites).
- **AsyncStorage:** Lưu trữ dữ liệu local (danh sách yêu thích).

---




## 🚀 Cài đặt và Chạy dự án

### 1. Clone Repository

```bash
git clone https://github.com/Ushio12345/Ushio12345-MMA301-ART-TOOLS.git
cd Ushio12345-MMA301-ART-TOOLS
2. Cài đặt Dependencies
Sử dụng npm:


Copy code
npm install

3. Chạy ứng dụng
npx expo start
Hoặc:
npm start
Sau đó, quét mã QR bằng Expo Go, hoặc chọn:

a mở trên Android Emulator hoặc thiết bị thật

i mở trên iOS simulator

w mở trên Web

🔧 Quản lý trạng thái (Favorites)
Context: State được quản lý toàn cục qua FavoritesContext.

Lưu trữ: Dữ liệu được lưu trong AsyncStorage để giữ danh sách yêu thích giữa các phiên sử dụng.

Chức năng: Thêm/Xóa tool khỏi danh sách yêu thích, lọc danh sách tool chỉ hiển thị các mục đã yêu thích.
