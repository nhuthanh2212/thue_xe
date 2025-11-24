import { useEffect } from "react";
import { useSearchParams, useNavigate } from "react-router-dom";
import { account } from "../../apis/userAPI";
import { toast } from "react-toastify";

export default function VerifyEmail() {
  const [params] = useSearchParams();
  const navigate = useNavigate();

  useEffect(() => {
    const token = params.get("token");
    if (!token) return;

    const verify = async () => {
      await account.verifyEmail(token);
      toast("Xác thực email thành công!");
      navigate("/sign-in");
    };

    verify();
  }, []);

  return (
    <div className="w-full h-screen flex items-center justify-center text-xl">
      Đang xác thực email...
    </div>
  );
}
