package utils;
import java.sql.Connection;
import java.sql.DriverManager;
import java.sql.SQLException;

public class DatabaseConnection {
    // Cấu hình chuỗi kết nối cho SQL Server (cổng mặc định 1433)
    private static final String URL = "jdbc:sqlserver://localhost:1433;databaseName=BookstoreDB;encrypt=true;trustServerCertificate=true;";
    private static final String USER = ""; // Đổi thành tài khoản SQL của bạn nếu có
    private static final String PASSWORD = ""; // Đổi thành mật khẩu của bạn

    public static Connection getConnection() throws SQLException {
        return DriverManager.getConnection(URL, USER, PASSWORD);
    }
}