import { useState } from "react";
import { User, Mail, Phone, MapPin, Lock, Save, Camera, CheckCircle2, AlertCircle } from "lucide-react";
import { Button } from "../ui/button";
import { Input } from "../ui/input";
import { Label } from "../ui/label";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "../ui/card";
import { Separator } from "../ui/separator";
import { toast } from "sonner";

interface ProfileData {
  fullName: string;
  email: string;
  phone: string;
  address: string;
  role: string;
  avatar: string;
}

interface PasswordData {
  currentPassword: string;
  newPassword: string;
  confirmPassword: string;
}

const MOCK_PROFILE: ProfileData = {
  fullName: "Nguyễn Văn Admin",
  email: "admin@bookstore.vn",
  phone: "0912 345 678",
  address: "123 Nguyễn Huệ, Quận 1, TP. Hồ Chí Minh",
  role: "Quản trị viên",
  avatar: "",
};

// Simulated API call
async function updateProfileAPI(data: ProfileData): Promise<{ success: boolean }> {
  return new Promise((resolve) => {
    setTimeout(() => resolve({ success: true }), 800);
  });
}

async function updatePasswordAPI(data: PasswordData): Promise<{ success: boolean; message?: string }> {
  return new Promise((resolve) => {
    setTimeout(() => {
      if (data.currentPassword !== "admin123") {
        resolve({ success: false, message: "Mật khẩu hiện tại không đúng." });
      } else {
        resolve({ success: true });
      }
    }, 800);
  });
}

export function ProfilePage() {
  const [profile, setProfile] = useState<ProfileData>(MOCK_PROFILE);
  const [formData, setFormData] = useState<ProfileData>(MOCK_PROFILE);
  const [passwords, setPasswords] = useState<PasswordData>({
    currentPassword: "",
    newPassword: "",
    confirmPassword: "",
  });
  const [isProfileSaving, setIsProfileSaving] = useState(false);
  const [isPasswordSaving, setIsPasswordSaving] = useState(false);
  const [profileDirty, setProfileDirty] = useState(false);

  function handleProfileChange(field: keyof ProfileData, value: string) {
    setFormData((prev) => ({ ...prev, [field]: value }));
    setProfileDirty(true);
  }

  async function handleSaveProfile() {
    if (!formData.fullName.trim()) {
      toast.error("Họ tên không được để trống.");
      return;
    }
    if (!formData.email.includes("@")) {
      toast.error("Email không hợp lệ.");
      return;
    }
    setIsProfileSaving(true);
    try {
      const result = await updateProfileAPI(formData);
      if (result.success) {
        setProfile(formData);
        setProfileDirty(false);
        toast.success("Cập nhật thông tin thành công!");
      }
    } catch {
      toast.error("Có lỗi xảy ra. Vui lòng thử lại.");
    } finally {
      setIsProfileSaving(false);
    }
  }

  async function handleChangePassword() {
    if (!passwords.currentPassword || !passwords.newPassword || !passwords.confirmPassword) {
      toast.error("Vui lòng điền đầy đủ thông tin.");
      return;
    }
    if (passwords.newPassword.length < 6) {
      toast.error("Mật khẩu mới phải có ít nhất 6 ký tự.");
      return;
    }
    if (passwords.newPassword !== passwords.confirmPassword) {
      toast.error("Xác nhận mật khẩu không khớp.");
      return;
    }
    setIsPasswordSaving(true);
    try {
      const result = await updatePasswordAPI(passwords);
      if (result.success) {
        setPasswords({ currentPassword: "", newPassword: "", confirmPassword: "" });
        toast.success("Đổi mật khẩu thành công!");
      } else {
        toast.error(result.message ?? "Đổi mật khẩu thất bại.");
      }
    } catch {
      toast.error("Có lỗi xảy ra. Vui lòng thử lại.");
    } finally {
      setIsPasswordSaving(false);
    }
  }

  const initials = profile.fullName
    .split(" ")
    .slice(-2)
    .map((w) => w[0])
    .join("")
    .toUpperCase();

  return (
    <div className="p-8 max-w-4xl mx-auto space-y-8">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold text-gray-900">Thông tin cá nhân</h1>
        <p className="text-sm text-gray-500 mt-1">Quản lý thông tin tài khoản và bảo mật</p>
      </div>

      {/* Profile card */}
      <Card>
        <CardHeader className="pb-4">
          <CardTitle className="text-base flex items-center gap-2">
            <User className="h-4 w-4 text-blue-600" />
            Thông tin cơ bản
          </CardTitle>
          <CardDescription>Cập nhật họ tên và thông tin liên hệ của bạn</CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          {/* Avatar row */}
          <div className="flex items-center gap-6">
            <div className="relative">
              <div className="h-20 w-20 rounded-full bg-blue-600 flex items-center justify-center text-white text-2xl font-bold select-none">
                {initials}
              </div>
              <button
                className="absolute -bottom-1 -right-1 h-7 w-7 rounded-full bg-white border-2 border-gray-200 flex items-center justify-center hover:bg-gray-50 transition-colors"
                title="Đổi ảnh đại diện"
              >
                <Camera className="h-3.5 w-3.5 text-gray-600" />
              </button>
            </div>
            <div>
              <p className="font-semibold text-gray-900">{profile.fullName}</p>
              <span className="inline-flex items-center gap-1 mt-1 text-xs bg-blue-50 text-blue-700 px-2 py-0.5 rounded-full font-medium">
                <CheckCircle2 className="h-3 w-3" />
                {profile.role}
              </span>
            </div>
          </div>

          <Separator />

          {/* Form grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            <div className="space-y-1.5">
              <Label htmlFor="fullName">Họ và tên</Label>
              <div className="relative">
                <User className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
                <Input
                  id="fullName"
                  className="pl-9"
                  placeholder="Nhập họ và tên"
                  value={formData.fullName}
                  onChange={(e) => handleProfileChange("fullName", e.target.value)}
                />
              </div>
            </div>

            <div className="space-y-1.5">
              <Label htmlFor="email">Email</Label>
              <div className="relative">
                <Mail className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
                <Input
                  id="email"
                  type="email"
                  className="pl-9"
                  placeholder="example@email.com"
                  value={formData.email}
                  onChange={(e) => handleProfileChange("email", e.target.value)}
                />
              </div>
            </div>

            <div className="space-y-1.5">
              <Label htmlFor="phone">Số điện thoại</Label>
              <div className="relative">
                <Phone className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
                <Input
                  id="phone"
                  className="pl-9"
                  placeholder="0900 000 000"
                  value={formData.phone}
                  onChange={(e) => handleProfileChange("phone", e.target.value)}
                />
              </div>
            </div>

            <div className="space-y-1.5">
              <Label htmlFor="address">Địa chỉ</Label>
              <div className="relative">
                <MapPin className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
                <Input
                  id="address"
                  className="pl-9"
                  placeholder="Nhập địa chỉ"
                  value={formData.address}
                  onChange={(e) => handleProfileChange("address", e.target.value)}
                />
              </div>
            </div>
          </div>

          <div className="flex justify-end pt-1">
            <Button
              onClick={handleSaveProfile}
              disabled={isProfileSaving || !profileDirty}
              className="gap-2"
            >
              <Save className="h-4 w-4" />
              {isProfileSaving ? "Đang lưu..." : "Lưu thay đổi"}
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Password card */}
      <Card>
        <CardHeader className="pb-4">
          <CardTitle className="text-base flex items-center gap-2">
            <Lock className="h-4 w-4 text-blue-600" />
            Đổi mật khẩu
          </CardTitle>
          <CardDescription>Để bảo mật tài khoản, hãy sử dụng mật khẩu mạnh và không chia sẻ với người khác</CardDescription>
        </CardHeader>
        <CardContent className="space-y-5">
          <div className="bg-amber-50 border border-amber-200 rounded-lg px-4 py-3 flex items-start gap-3">
            <AlertCircle className="h-4 w-4 text-amber-600 mt-0.5 shrink-0" />
            <p className="text-sm text-amber-700">
              Mật khẩu demo: <span className="font-mono font-semibold">admin123</span>
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            <div className="space-y-1.5">
              <Label htmlFor="currentPassword">Mật khẩu hiện tại</Label>
              <div className="relative">
                <Lock className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
                <Input
                  id="currentPassword"
                  type="password"
                  className="pl-9"
                  placeholder="••••••••"
                  value={passwords.currentPassword}
                  onChange={(e) => setPasswords((p) => ({ ...p, currentPassword: e.target.value }))}
                />
              </div>
            </div>

            <div className="space-y-1.5">
              <Label htmlFor="newPassword">Mật khẩu mới</Label>
              <div className="relative">
                <Lock className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
                <Input
                  id="newPassword"
                  type="password"
                  className="pl-9"
                  placeholder="••••••••"
                  value={passwords.newPassword}
                  onChange={(e) => setPasswords((p) => ({ ...p, newPassword: e.target.value }))}
                />
              </div>
              {passwords.newPassword.length > 0 && passwords.newPassword.length < 6 && (
                <p className="text-xs text-red-500">Tối thiểu 6 ký tự</p>
              )}
            </div>

            <div className="space-y-1.5">
              <Label htmlFor="confirmPassword">Xác nhận mật khẩu</Label>
              <div className="relative">
                <Lock className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
                <Input
                  id="confirmPassword"
                  type="password"
                  className="pl-9"
                  placeholder="••••••••"
                  value={passwords.confirmPassword}
                  onChange={(e) => setPasswords((p) => ({ ...p, confirmPassword: e.target.value }))}
                />
              </div>
              {passwords.confirmPassword.length > 0 &&
                passwords.newPassword !== passwords.confirmPassword && (
                  <p className="text-xs text-red-500">Mật khẩu không khớp</p>
                )}
            </div>
          </div>

          <div className="flex justify-end pt-1">
            <Button
              onClick={handleChangePassword}
              disabled={isPasswordSaving}
              variant="outline"
              className="gap-2"
            >
              <Lock className="h-4 w-4" />
              {isPasswordSaving ? "Đang cập nhật..." : "Đổi mật khẩu"}
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
