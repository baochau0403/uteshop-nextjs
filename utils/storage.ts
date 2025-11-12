export const saveUser = (data: any) => {
  localStorage.setItem("user", JSON.stringify(data));
};

export const getUser = () => {
  const user = localStorage.getItem("user");
  return user ? JSON.parse(user) : null;
};

export const clearUser = () => {
  localStorage.removeItem("user");
};
