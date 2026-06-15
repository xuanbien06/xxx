package controllers;
import services.UserService;
import utils.SessionManager;

public class UserController {
    private UserService userService = new UserService();

    public void handleRegisterRequest(String username, String password, String fullName, String email) {
        boolean isSuccess = userService.registerUser(username, password, fullName, email);
        if (isSuccess) {
            System.out.println("Đăng ký thành công!");
        } else {
            System.out.println("Đăng ký thất bại!");
        }
    }

    public void handleLoginRequest(String username, String passwordHash) {
        boolean isSuccess = userService.loginUser(username, passwordHash);
        if (isSuccess) {
            // Tạo token lưu trạng thái
            String token = SessionManager.createSession(username);
            System.out.println("Đăng nhập thành công! Token phiên làm việc của bạn là: " + token);
        } else {
            System.out.println("Sai tài khoản hoặc mật khẩu.");
        }
    }
}