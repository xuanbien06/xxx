import utils.DatabaseConnection;
import java.sql.Connection;
import java.sql.ResultSet;
import java.sql.Statement;

public class TestDB {
    public static void main(String[] args) {
        try (Connection conn = DatabaseConnection.getConnection();
             Statement stmt = conn.createStatement();
             ResultSet rs = stmt.executeQuery("SELECT * FROM Categories")) {
            
            System.out.println("Kết nối SQL Server thành công!");
            while (rs.next()) {
                System.out.println("Danh mục: " + rs.getString("CategoryName"));
            }
        } catch (Exception e) {
            e.printStackTrace();
        }
    }
}