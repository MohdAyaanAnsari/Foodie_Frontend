import api from "@/api/base";

export interface User {
  id: number;
  name?: string;
  mobile?: string;
  email: string;
  dob?: string;
}

interface MeResponse {
  success: boolean;
  data: User;
}

const authChecker = async (): Promise<User | null> => {
  try {
    const response = await api.get<MeResponse>("/auth/me");

    if (response.data.success) {
      return response.data.data;
    }

    return null;
  } catch (error) {
    return null;
  }
};

export default authChecker;
