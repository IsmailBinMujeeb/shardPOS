export const loginAPI = async (data: {
  email: string;
  password: string;
}): Promise<{ accessToken: string; success: boolean }> => {
  console.log(data);
  return { accessToken: "1234567890", success: true };
};

export const registerAPI = async (data: {
  email: string;
  password: string;
}): Promise<{ accessToken: string; success: boolean }> => {
  console.log(data);
  return { accessToken: "1234567890", success: true };
};

export const logoutAPI = async (): Promise<{
  message: string;
  success: true;
}> => {
  return {
    message: "Logged out successfully",
    success: true,
  };
};
