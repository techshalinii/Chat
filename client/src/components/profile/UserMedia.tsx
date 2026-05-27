import React from "react";

interface Media {
  id: string;
  url: string;
  type: "image" | "video";
}

interface UserMediaProps {
  media: Media[];
}

export const UserMedia: React.FC<UserMediaProps> = ({ media }) => {
  return (
    <div className="grid grid-cols-3 gap-2">
      {media.map((item) => (
        <img key={item.id} src={item.url} alt="Media" className="w-full h-24 object-cover rounded-lg" />
      ))}
    </div>
  );
};
