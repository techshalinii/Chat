// Validate Email
export const isValidEmail = (
  email: string
): boolean => {

  const emailRegex =
    /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  return emailRegex.test(email);
};


// Validate Password
export const isValidPassword = (
  password: string
): boolean => {

  // Minimum 6 chars
  return password.length >= 6;
};


// Validate Username
export const isValidUsername = (
  username: string
): boolean => {

  return (
    username.length >= 3 &&
    username.length <= 30
  );
};


// Validate MongoDB ObjectId
export const isValidObjectId = (
  id: string
): boolean => {

  return /^[0-9a-fA-F]{24}$/.test(
    id
  );
};


// Validate Empty String
export const isNotEmpty = (
  value: string
): boolean => {

  return value.trim() !== "";
};


// Validate Group Members
export const isValidMembersArray = (
  members: string[]
): boolean => {

  return (
    Array.isArray(members) &&
    members.length >= 2
  );
};