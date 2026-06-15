package services;

import utils.DatabaseConnection;
import java.sql.Connection;
import java.sql.PreparedStatement;
import java.sql.ResultSet;

public class UserService {

    // 1. Logic Đăng ký (Thêm User vào SQL Server)
    public boolean registerUser(String username, String passwordHash, String fullName, String email) {
        // Câu lệnh SQL chèn dữ liệu
        String sql = "INSERT INTO Users (Username, PasswordHash, FullName, Email, Role) VALUES (?, ?, ?, ?, 'Customer')";
        
        try (Connection conn = DatabaseConnection.getConnection();
             PreparedStatement pstmt = conn.prepareStatement(sql)) {
            
            pstmt.setString(1, username);
            pstmt.setString(2, passwordHash); // Mật khẩu này Đặng Tuấn Dũng sẽ mã hóa trước khi truyền vào
            pstmt.setString(3, fullName);
            pstmt.setString(4, email);
            
            int rowsAffected = pstmt.executeUpdate();
            return rowsAffected > 0; // Trả về true nếu thêm thành công
            
        } catch (Exception e) {
            System.out.println("Lỗi khi đăng ký: " + e.getMessage());
            return false;
        }
    }

    // 2. Logic Đăng nhập (Kiểm tra dữ liệu trong SQL Server)
    public boolean loginUser(String username, String passwordHash) {
        String sql = "SELECT * FROM Users WHERE Username = ? AND PasswordHash = ?";
        
        try (Connection conn = DatabaseConnection.getConnection();
             PreparedStatement pstmt = conn.prepareStatement(sql)) {
            
            pstmt.setString(1, username);
            pstmt.setString(2, passwordHash);
            
            ResultSet rs = pstmt.executeQuery();
            return rs.next(); // Nếu có kết quả trả về nghĩa là tài khoản/mật khẩu đúng
            
        } catch (Exception e) {
            System.out.println("Lỗi khi đăng nhập: " + e.getMessage());
            return false;
        }
    }
}