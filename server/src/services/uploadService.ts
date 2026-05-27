import cloudinary from "../config/cloudinary";


// Upload File Service
export const uploadFileService =
  async (filePath: string) => {
    try {
      const result =
        await cloudinary.uploader.upload(
          filePath,
          {
            folder: "chat-app",
          }
        );

      return {
        url: result.secure_url,

        public_id:
          result.public_id,
      };
    } catch (error) {
      console.error(error);

      throw new Error(
        "File upload failed"
      );
    }
  };


// Delete File Service
export const deleteFileService =
  async (
    publicId: string
  ) => {
    try {
      const result =
        await cloudinary.uploader.destroy(
          publicId
        );

      return result;
    } catch (error) {
      console.error(error);

      throw new Error(
        "File deletion failed"
      );
    }
  };