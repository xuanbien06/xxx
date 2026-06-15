package utils;
import java.util.HashMap;
import java.util.Map;
import java.util.UUID;

public class SessionManager {
    // Lưu trữ token và username của người dùng đang đăng nhập
    private static Map<String, String> activeSessions = new HashMap<>();

    // Tạo phiên đăng nhập mới
    public static String createSession(String username) {
        String token = UUID.randomUUID().toString(); // Tạo một chuỗi ngẫu nhiên làm Token
        activeSessions.put(token, username);
        return token;
    }

    // Kiểm tra xem token có hợp lệ không
    public static String getUsernameByToken(String token) {
        return activeSessions.get(token);
    }

    // Xóa phiên đăng nhập (Đăng xuất)
    public static void endSession(String token) {
        activeSessions.remove(token);
    }
}