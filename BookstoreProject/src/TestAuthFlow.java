import controllers.UserController;

public class TestAuthFlow {
    public static void main(String[] args) {
        UserController controller = new UserController();

        System.out.println("--- BẮT ĐẦU TEST LUỒNG TÀI KHOẢN ---");
        
        // 1. Test Đăng ký
        // Lưu ý: Dũng sẽ là người lo phần mã hóa, ở đây giả lập mật khẩu đã được băm (hash)
        String mockHashedPassword = "hashed_123456"; 
        System.out.println("1. Khách hàng bấm Đăng ký...");
        controller.handleRegisterRequest("xuanbien", mockHashedPassword, "Lại Xuân Biển", "bien@example.com");

        // 2. Test Đăng nhập sai
        System.out.println("\n2. Khách hàng nhập sai mật khẩu...");
        controller.handleLoginRequest("xuanbien", "sai_mat_khau");

        // 3. Test Đăng nhập đúng
        System.out.println("\n3. Khách hàng nhập đúng tài khoản...");
        controller.handleLoginRequest("xuanbien", mockHashedPassword);
    }
}